import React, { useState, useRef } from 'react';
import { Mic, Type, Send, Scan } from 'lucide-react';
import axios from 'axios';
import FaceScanner from './FaceScanner';
import MismatchCard from './MismatchCard';

export default function CheckInPanel({ onCheckInComplete }) {
  const [isRecording, setIsRecording] = useState(false);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [inputMode, setInputMode] = useState('none');
  const [conflictData, setConflictData] = useState(null);
  const [mismatchUnlocked, setMismatchUnlocked] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const mediaRecorder = useRef(null);
  const audioChunks = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder.current = new MediaRecorder(stream);
      
      mediaRecorder.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunks.current.push(event.data);
        }
      };

      mediaRecorder.current.onstop = async () => {
        const audioBlob = new Blob(audioChunks.current, { type: 'audio/webm' });
        audioChunks.current = [];
        await sendAudioCheckIn(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      audioChunks.current = [];
      mediaRecorder.current.start();
      setIsRecording(true);
      setInputMode('voice');
    } catch (err) {
      console.error("Microphone access denied or error:", err);
      alert("Microphone access is required for voice check-ins.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current && isRecording) {
      mediaRecorder.current.stop();
      setIsRecording(false);
      setInputMode('none');
    }
  };

  const sendAudioCheckIn = async (audioBlob) => {
    setLoading(true);
    const formData = new FormData();
    formData.append('audio', audioBlob, 'recording.webm');
    
    try {
      const token = localStorage.getItem('neuralnest_token');
      const res = await axios.post('http://localhost:3001/api/check-in-audio', formData, {
        headers: { 
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.data.success) {
        if (mismatchUnlocked) {
          setShowScanner(true);
          setMismatchUnlocked(false);
        } else {
          if (onCheckInComplete) onCheckInComplete();
        }
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleTextCheckIn = async () => {
    if (!text.trim()) return;

    if (text.trim().toLowerCase() === '/aura') {
      setMismatchUnlocked(true);
      setText('');
      setInputMode('none');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('neuralnest_token');
      const res = await axios.post('http://localhost:3001/api/check-in', { text }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.data.success) {
        setText('');
        setInputMode('none');
        if (onCheckInComplete) onCheckInComplete();
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleEmotionDetected = async (detectedEmotion) => {
    setShowScanner(false);
    setLoading(true);
    try {
      const token = localStorage.getItem('neuralnest_token');
      const res = await axios.post('http://localhost:3001/api/check-in', { 
        text: `Face scan detected: ${detectedEmotion}`,
        directEmotion: detectedEmotion,
        source: 'face'
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.data.conflict) {
        setConflictData(res.data.conflict);
      } else {
        if (onCheckInComplete) onCheckInComplete();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (showScanner) {
    return <FaceScanner onEmotionDetected={handleEmotionDetected} onClose={() => { setShowScanner(false); if (onCheckInComplete) onCheckInComplete(); }} />;
  }

  if (conflictData) {
    return (
      <MismatchCard 
        voiceEmotion={conflictData.voiceLabel}
        faceEmotion={conflictData.faceLabel}
        voiceText={conflictData.voiceLabel}
        onDismiss={() => { setConflictData(null); if (onCheckInComplete) onCheckInComplete(); }}
        onReflect={() => { setConflictData(null); if (onCheckInComplete) onCheckInComplete(); }}
      />
    );
  }

  return (
    <div className="z-10 w-full px-4 mb-4 mt-6 relative">
      {showToast && (
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex justify-center z-50 pointer-events-none animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="bg-[#0A0710]/90 backdrop-blur-md border border-[#E94BD4]/50 px-6 py-2.5 rounded-full shadow-[0_0_20px_rgba(233,75,212,0.3)] flex items-center gap-3">
            <span className="text-[#E94BD4] text-xs">✦</span>
            <span className="font-cinzel text-[#F0EBFF] text-[10px] tracking-widest whitespace-nowrap">AURA CHECK UNLOCKED</span>
            <span className="text-[#E94BD4] text-xs">✦</span>
          </div>
        </div>
      )}
      <div className="flex flex-col items-center">
        {inputMode === 'none' && (
          <div className="flex flex-col items-center">
            <div className="flex justify-center gap-4 mb-8">
              <button 
                onClick={() => { setShowScanner(true); setMismatchUnlocked(false); }}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-[#0A0710]/80 border border-[#2EE6D6]/50 text-[#2EE6D6] hover:bg-[#2EE6D6]/10 transition-all hover:-translate-y-1 shadow-[0_0_15px_rgba(46,230,214,0.15)] group animate-in zoom-in"
              >
                <Scan className="w-8 h-8 group-hover:scale-110 transition-transform" />
                <span className="font-space text-[10px] uppercase tracking-widest">Scan Face</span>
              </button>
              <button 
                onClick={startRecording}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-[#0A0710]/80 border border-[#251D38] text-[#F0EBFF] hover:border-gold/50 transition-all hover:-translate-y-1 shadow-lg group"
              >
                <Mic className="w-8 h-8 text-gold group-hover:scale-110 transition-transform" />
                <span className="font-space text-[10px] uppercase tracking-widest">Voice Sync</span>
              </button>
              <button 
                onClick={() => setInputMode('text')}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-[#0A0710]/80 border border-[#251D38] text-[#F0EBFF] hover:border-cyan/50 transition-all hover:-translate-y-1 shadow-lg group"
              >
                <Type className="w-8 h-8 text-cyan group-hover:scale-110 transition-transform" />
                <span className="font-space text-[10px] uppercase tracking-widest">Text Sync</span>
              </button>
          </div>
          </div>
        )}

        {inputMode === 'text' && (
          <div className="flex w-full max-w-sm relative">
            <input 
              type="text" 
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Or type your feelings..."
              disabled={loading}
              onKeyDown={(e) => e.key === 'Enter' && handleTextCheckIn()}
              className="w-full bg-[#1A1530] border border-[#3A2E5C] rounded-lg px-4 py-3 text-white font-space text-sm focus:outline-none focus:border-cyan transition-colors placeholder-[#6B5FB0] disabled:opacity-50"
            />
            <button 
              onClick={handleTextCheckIn}
              disabled={loading || !text.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-cyan disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        )}

        {isRecording && (
          <div className="flex flex-col items-center">
            <div 
              className="w-[70px] h-[70px] bg-[#E94BD4]/20 border-[1.5px] border-[#E94BD4] rounded-full flex items-center justify-center cursor-pointer pulse-scan"
              onClick={stopRecording}
            >
              <div className="w-6 h-6 bg-[#E94BD4] rounded-sm" />
            </div>
            <p className="font-cinzel text-center text-[#E94BD4] text-[10px] tracking-[1.5px] mt-4">LISTENING...</p>
          </div>
        )}
      </div>
    </div>
  );
}
