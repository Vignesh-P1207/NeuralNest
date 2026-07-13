import React, { useState, useEffect, useRef } from 'react';
import { Camera, X, Check, Loader2 } from 'lucide-react';

import * as faceapi from 'face-api.js';

export default function FaceScanner({ onEmotionDetected, onClose }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  // Store weighted emotion scores per frame instead of just labels
  const emotionHistory = useRef([]);
  const [initializing, setInitializing] = useState(true);
  const [detectedEmotion, setDetectedEmotion] = useState(null);
  const [loadingText, setLoadingText] = useState('Loading AI Models...');
  const [debugInfo, setDebugInfo] = useState('');

  // Neutral penalty: face-api.js has a strong inherent bias toward "neutral".
  // Even clearly angry/sad faces get neutral scores of 0.3-0.5.
  // This factor reduces neutral's weight so real emotions can surface.
  const NEUTRAL_PENALTY = 0.35;
  // Minimum confidence for any single emotion to count
  const MIN_EMOTION_CONFIDENCE = 0.15;
  // Number of frames to accumulate before deciding
  const REQUIRED_FRAMES = 10;
  // How many frames to keep in the sliding window
  const MAX_HISTORY = 12;

  useEffect(() => {
    const loadModelsAndStart = async () => {
      try {
        setLoadingText('Loading High-Accuracy Models...');
        // Load SSD MobileNet (much more accurate than TinyFaceDetector)
        // plus face landmarks (improves expression recognition significantly)
        // plus expression model
        await Promise.all([
          faceapi.nets.ssdMobilenetv1.loadFromUri('/models'),
          faceapi.nets.faceLandmark68Net.loadFromUri('/models'),
          faceapi.nets.faceExpressionNet.loadFromUri('/models'),
          // Also keep TinyFaceDetector as fallback
          faceapi.nets.tinyFaceDetector.loadFromUri('/models')
        ]);
        
        setLoadingText('Initializing Camera...');
        startVideo();
      } catch (err) {
        console.error('Error loading models:', err);
        // Fallback: try with just tiny detector if SSD fails
        try {
          setLoadingText('Falling back to lightweight models...');
          await Promise.all([
            faceapi.nets.tinyFaceDetector.loadFromUri('/models'),
            faceapi.nets.faceExpressionNet.loadFromUri('/models')
          ]);
          setLoadingText('Initializing Camera...');
          startVideo();
        } catch (err2) {
          setLoadingText(`Error loading AI models: ${err2.message}`);
        }
      }
    };

    loadModelsAndStart();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const startVideo = () => {
    // Request higher resolution for better face detection accuracy
    navigator.mediaDevices.getUserMedia({ 
      video: { 
        width: { ideal: 640 },
        height: { ideal: 480 },
        facingMode: 'user'
      } 
    })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch((err) => {
        console.error("Camera error:", err);
        setLoadingText('Camera access denied or unavailable.');
      });
  };

  // Apply neutral penalty and normalize scores
  const adjustExpressionScores = (expressions) => {
    const adjusted = {};
    let total = 0;

    for (const [emotion, score] of Object.entries(expressions)) {
      if (emotion === 'neutral') {
        // Penalize neutral to counteract inherent bias
        adjusted[emotion] = score * NEUTRAL_PENALTY;
      } else {
        adjusted[emotion] = score;
      }
      total += adjusted[emotion];
    }

    // Re-normalize so scores sum to 1
    if (total > 0) {
      for (const emotion of Object.keys(adjusted)) {
        adjusted[emotion] /= total;
      }
    }

    return adjusted;
  };

  // Aggregate weighted scores across all frames in history
  const getWeightedEmotion = () => {
    const aggregated = {};
    let totalWeight = 0;

    // Give more weight to recent frames (recency weighting)
    emotionHistory.current.forEach((frame, index) => {
      const recencyWeight = 1 + (index / emotionHistory.current.length); // 1.0 to ~2.0
      
      for (const [emotion, score] of Object.entries(frame)) {
        if (!aggregated[emotion]) aggregated[emotion] = 0;
        aggregated[emotion] += score * recencyWeight;
        totalWeight += score * recencyWeight;
      }
    });

    // Normalize
    if (totalWeight > 0) {
      for (const emotion of Object.keys(aggregated)) {
        aggregated[emotion] /= totalWeight;
      }
    }

    return aggregated;
  };

  const handleVideoPlay = () => {
    setInitializing(false);
    const scanStartTime = Date.now();
    
    // Determine which detector is available
    const useSSD = faceapi.nets.ssdMobilenetv1.isLoaded;
    const useLandmarks = faceapi.nets.faceLandmark68Net.isLoaded;
    
    // Check every 300ms (slightly slower for SSD accuracy)
    const interval = setInterval(async () => {
      if (!videoRef.current || videoRef.current.videoWidth === 0) {
        return;
      }
      
      let detections;
      try {
        if (useSSD) {
          // SSD MobileNet: much more accurate face localization
          const chain = faceapi.detectSingleFace(
            videoRef.current, 
            new faceapi.SsdMobilenetv1Options({ minConfidence: 0.5 })
          );
          // Add landmarks if available (improves expression accuracy)
          detections = useLandmarks 
            ? await chain.withFaceLandmarks().withFaceExpressions()
            : await chain.withFaceExpressions();
        } else {
          // Fallback to TinyFaceDetector with higher threshold
          detections = await faceapi.detectSingleFace(
            videoRef.current, 
            new faceapi.TinyFaceDetectorOptions({ scoreThreshold: 0.5 })
          ).withFaceExpressions();
        }
      } catch (e) {
        console.warn('Detection error:', e);
        return;
      }

      // Draw detection overlay
      if (canvasRef.current && videoRef.current) {
        const displaySize = { width: videoRef.current.videoWidth, height: videoRef.current.videoHeight };
        faceapi.matchDimensions(canvasRef.current, displaySize);
        const ctx = canvasRef.current.getContext('2d');
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
        if (detections) {
          const resizedDetections = faceapi.resizeResults(detections, displaySize);
          faceapi.draw.drawDetections(canvasRef.current, resizedDetections);
          if (useLandmarks && detections.landmarks) {
            faceapi.draw.drawFaceLandmarks(canvasRef.current, resizedDetections);
          }
        }
      }

      if (detections) {
        // Get raw expression scores
        const rawExpressions = detections.expressions;
        
        // Apply neutral penalty and re-normalize
        const adjustedExpressions = adjustExpressionScores(rawExpressions);
        
        // Find the top emotion after adjustment
        const sortedEmotions = Object.entries(adjustedExpressions)
          .sort(([,a], [,b]) => b - a);
        
        const topEmotion = sortedEmotions[0][0];
        const topScore = sortedEmotions[0][1];
        const rawTopScore = rawExpressions[topEmotion];
        
        // Debug: show raw vs adjusted scores for top 3
        const debugTop3 = sortedEmotions.slice(0, 3)
          .map(([e, s]) => `${e}: ${Math.round(s * 100)}% (raw: ${Math.round(rawExpressions[e] * 100)}%)`)
          .join(' | ');
        setDebugInfo(debugTop3);

        // Only add to history if the top emotion has reasonable confidence
        if (topScore > MIN_EMOTION_CONFIDENCE) {
          // Store the full adjusted score distribution for this frame
          emotionHistory.current.push({ ...adjustedExpressions });
          if (emotionHistory.current.length > MAX_HISTORY) {
            emotionHistory.current.shift();
          }

          // Get weighted aggregate across all frames
          const aggregated = getWeightedEmotion();
          const aggregatedSorted = Object.entries(aggregated)
            .sort(([,a], [,b]) => b - a);
          
          const bestEmotion = aggregatedSorted[0][0];
          const bestScore = aggregatedSorted[0][1];
          const secondBest = aggregatedSorted[1] ? aggregatedSorted[1] : ['none', 0];

          // Map to our system's core emotions
          const emotionMap = {
            neutral: 'Calm',
            happy: 'Happy',
            sad: 'Sad',
            angry: 'Anger',
            fearful: 'Anxiety',
            disgusted: 'Frustration',
            surprised: 'Surprise'
          };

          const finalEmotion = emotionMap[bestEmotion] || 'Calm';
          
          // Need enough frames AND the winner must be clearly dominant
          // (at least 10% gap between #1 and #2, or #1 above 40%)
          const isConfident = emotionHistory.current.length >= REQUIRED_FRAMES 
            && (bestScore > 0.40 || (bestScore - secondBest[1]) > 0.10);

          if (isConfident) {
            const timeElapsed = Date.now() - scanStartTime;
            if (timeElapsed < 8000) { // 8 seconds scan time
              const progress = Math.min(99, Math.floor((timeElapsed / 8000) * 100));
              setDetectedEmotion(`Analyzing aura signature... ${progress}%`);
            } else {
              setDetectedEmotion(finalEmotion);
              clearInterval(interval);
              setTimeout(() => onEmotionDetected(finalEmotion), 1000);
            }
          } else {
            const frameCount = emotionHistory.current.length;
            setDetectedEmotion(`Deep scanning... ${frameCount}/${REQUIRED_FRAMES} frames (${finalEmotion} ${Math.round(bestScore * 100)}%)`);
          }
        } else {
          // Face detected, but expression confidence too low
          setDetectedEmotion(`Scanning: refining... (${Math.round(topScore * 100)}%)`);
        }
      } else {
        // No face detected at all — clear history
        emotionHistory.current = [];
        setDetectedEmotion('Looking for face...');
      }
    }, 300);

    return () => clearInterval(interval);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050308]/90 backdrop-blur-md">
      <div className="w-[90%] max-w-sm bg-[#0A0710]/80 border border-[#2EE6D6]/50 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(46,230,214,0.15)] relative">
        
        <button onClick={onClose} className="absolute top-4 right-4 z-10 p-2 bg-[#0A0710]/50 rounded-full text-[#F0EBFF] hover:bg-[#E94BD4]/20 transition-colors">
          <X className="w-5 h-5" />
        </button>

        <div className="p-4 text-center border-b border-[#251D38]">
          <h3 className="font-cinzel text-cyan tracking-[2px] text-sm flex items-center justify-center gap-2">
            <Camera className="w-4 h-4" /> BIOMETRIC SCANNER
          </h3>
          {/* ON-DEVICE CONSTRAINT: This feature must process all face data entirely client-side. No raw images are sent to the backend. */}
        </div>

        <div className="relative w-full aspect-square bg-[#050308] overflow-hidden flex items-center justify-center">
          {initializing && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#0A0710]">
              <Loader2 className="w-8 h-8 text-cyan animate-spin mb-4" />
              <p className="font-space text-xs text-[#6B5FB0] uppercase tracking-widest">{loadingText}</p>
            </div>
          )}
          
          <video 
            ref={videoRef}
            autoPlay 
            muted 
            onPlay={handleVideoPlay}
            className={`absolute top-0 left-0 w-full h-full object-cover ${initializing ? 'opacity-0' : 'opacity-100'} transition-opacity duration-1000`}
          />
          
          <canvas 
            ref={canvasRef}
            className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
          />

          {/* Sci-fi Overlay */}
          {!initializing && (
            <div className="absolute inset-0 pointer-events-none border-[1px] border-[#2EE6D6]/30 m-8">
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#2EE6D6]"></div>
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#2EE6D6]"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#2EE6D6]"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#2EE6D6]"></div>
            </div>
          )}
        </div>

        <div className="p-6 text-center">
          <p className="font-space text-[10px] text-[#6B5FB0] uppercase tracking-widest mb-2">Detected State</p>
          <div className="h-10 flex items-center justify-center">
            {detectedEmotion ? (
              <span className="font-cormorant text-2xl text-[#E94BD4] italic tracking-wide">{detectedEmotion}</span>
            ) : (
              <span className="font-space text-xs text-[#6B5FB0] animate-pulse">Scanning facial landmarks...</span>
            )}
          </div>

          {/* Debug: show raw detection scores */}
          {debugInfo && (
            <p className="font-space text-[9px] text-[#4A4070] mt-1 tracking-wide">{debugInfo}</p>
          )}

          <button 
            onClick={() => detectedEmotion && onEmotionDetected(detectedEmotion)}
            disabled={true}
            className={`w-full mt-6 py-3 rounded-xl font-cinzel text-sm tracking-[2px] transition-all flex items-center justify-center gap-2 bg-transparent border border-[#251D38] text-[#6B5FB0] opacity-50 cursor-not-allowed`}
          >
            <Check className="w-4 h-4" /> AUTO SYNCING...
          </button>
        </div>

      </div>
    </div>
  );
}
