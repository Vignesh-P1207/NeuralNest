import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/components/FaceScanner.jsx");const React = __vite__cjsImport0_react; const useState = __vite__cjsImport0_react["useState"]; const useEffect = __vite__cjsImport0_react["useEffect"]; const useRef = __vite__cjsImport0_react["useRef"];const _jsxDEV = __vite__cjsImport3_react_jsxDevRuntime["jsxDEV"];import __vite__cjsImport0_react from "/node_modules/.vite/deps/react.js?v=23e8bfcf";
import { Camera, X, Check, Loader2 } from "/node_modules/.vite/deps/lucide-react.js?v=23e8bfcf";
import * as faceapi from "/node_modules/.vite/deps/@vladmandic_face-api_dist_face-api__esm__js.js?v=23e8bfcf";
var _jsxFileName = "C:/Users/vignesh/Downloads/neuralnest/frontend/src/components/FaceScanner.jsx";
import __vite__cjsImport3_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=23e8bfcf";
var _s = $RefreshSig$();
export default function FaceScanner({ onEmotionDetected, onClose }) {
	_s();
	const videoRef = useRef(null);
	const [initializing, setInitializing] = useState(true);
	const [detectedEmotion, setDetectedEmotion] = useState(null);
	const [loadingText, setLoadingText] = useState("Loading AI Models...");
	useEffect(() => {
		const loadModelsAndStart = async () => {
			try {
				setLoadingText("Loading Edge Models...");
				await Promise.all([faceapi.nets.tinyFaceDetector.loadFromUri("/models"), faceapi.nets.faceExpressionNet.loadFromUri("/models")]);
				setLoadingText("Initializing Camera...");
				startVideo();
			} catch (err) {
				console.error("Error loading models:", err);
				setLoadingText(`Error loading AI models: ${err.message}`);
			}
		};
		loadModelsAndStart();
		return () => {
			if (videoRef.current && videoRef.current.srcObject) {
				videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
			}
		};
	}, []);
	const startVideo = () => {
		navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
			if (videoRef.current) {
				videoRef.current.srcObject = stream;
			}
		}).catch((err) => {
			console.error("Camera error:", err);
			setLoadingText("Camera access denied or unavailable.");
		});
	};
	const handleVideoPlay = () => {
		setInitializing(false);
		// Check every 500ms
		const interval = setInterval(async () => {
			if (!videoRef.current) return;
			const detections = await faceapi.detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions()).withFaceExpressions();
			if (detections) {
				const expressions = detections.expressions;
				// Find the emotion with the highest probability
				const maxEmotion = Object.keys(expressions).reduce((a, b) => expressions[a] > expressions[b] ? a : b);
				if (expressions[maxEmotion] > .6) {
					// Map to our system's core emotions
					const emotionMap = {
						neutral: "Calm",
						happy: "Happy",
						sad: "Sad",
						angry: "Anger",
						fearful: "Anxiety",
						disgusted: "Frustration",
						surprised: "Surprise"
					};
					setDetectedEmotion(emotionMap[maxEmotion] || "Calm");
				}
			}
		}, 500);
		return () => clearInterval(interval);
	};
	return /* @__PURE__ */ _jsxDEV("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-[#050308]/90 backdrop-blur-md",
		children: /* @__PURE__ */ _jsxDEV("div", {
			className: "w-[90%] max-w-sm bg-[#0A0710]/80 border border-[#2EE6D6]/50 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(46,230,214,0.15)] relative",
			children: [
				/* @__PURE__ */ _jsxDEV("button", {
					onClick: onClose,
					className: "absolute top-4 right-4 z-10 p-2 bg-[#0A0710]/50 rounded-full text-[#F0EBFF] hover:bg-[#E94BD4]/20 transition-colors",
					children: /* @__PURE__ */ _jsxDEV(X, { className: "w-5 h-5" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 94,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 93,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ _jsxDEV("div", {
					className: "p-4 text-center border-b border-[#251D38]",
					children: /* @__PURE__ */ _jsxDEV("h3", {
						className: "font-cinzel text-cyan tracking-[2px] text-sm flex items-center justify-center gap-2",
						children: [/* @__PURE__ */ _jsxDEV(Camera, { className: "w-4 h-4" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 99,
							columnNumber: 13
						}, this), " BIOMETRIC SCANNER"]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 98,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 97,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ _jsxDEV("div", {
					className: "relative w-full aspect-square bg-[#050308] overflow-hidden flex items-center justify-center",
					children: [
						initializing && /* @__PURE__ */ _jsxDEV("div", {
							className: "absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#0A0710]",
							children: [/* @__PURE__ */ _jsxDEV(Loader2, { className: "w-8 h-8 text-cyan animate-spin mb-4" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 106,
								columnNumber: 15
							}, this), /* @__PURE__ */ _jsxDEV("p", {
								className: "font-space text-xs text-[#6B5FB0] uppercase tracking-widest",
								children: loadingText
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 107,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 105,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ _jsxDEV("video", {
							ref: videoRef,
							autoPlay: true,
							muted: true,
							onPlay: handleVideoPlay,
							className: `w-full h-full object-cover ${initializing ? "opacity-0" : "opacity-100"} transition-opacity duration-1000`
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 111,
							columnNumber: 11
						}, this),
						!initializing && /* @__PURE__ */ _jsxDEV("div", {
							className: "absolute inset-0 pointer-events-none border-[1px] border-[#2EE6D6]/30 m-8 relative",
							children: [
								/* @__PURE__ */ _jsxDEV("div", { className: "absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#2EE6D6]" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 122,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ _jsxDEV("div", { className: "absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#2EE6D6]" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 123,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ _jsxDEV("div", { className: "absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#2EE6D6]" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 124,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ _jsxDEV("div", { className: "absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#2EE6D6]" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 125,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 121,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 103,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ _jsxDEV("div", {
					className: "p-6 text-center",
					children: [
						/* @__PURE__ */ _jsxDEV("p", {
							className: "font-space text-[10px] text-[#6B5FB0] uppercase tracking-widest mb-2",
							children: "Detected State"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 131,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ _jsxDEV("div", {
							className: "h-10 flex items-center justify-center",
							children: detectedEmotion ? /* @__PURE__ */ _jsxDEV("span", {
								className: "font-cormorant text-2xl text-[#E94BD4] italic tracking-wide",
								children: detectedEmotion
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 134,
								columnNumber: 15
							}, this) : /* @__PURE__ */ _jsxDEV("span", {
								className: "font-space text-xs text-[#6B5FB0] animate-pulse",
								children: "Scanning facial landmarks..."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 136,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 132,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ _jsxDEV("button", {
							onClick: () => detectedEmotion && onEmotionDetected(detectedEmotion),
							disabled: !detectedEmotion,
							className: `w-full mt-6 py-3 rounded-xl font-cinzel text-sm tracking-[2px] transition-all flex items-center justify-center gap-2
              ${detectedEmotion ? "bg-cyan/10 border border-cyan text-cyan hover:bg-cyan/20 shadow-[0_0_15px_rgba(46,230,214,0.2)]" : "bg-transparent border border-[#251D38] text-[#6B5FB0] opacity-50 cursor-not-allowed"}`,
							children: [/* @__PURE__ */ _jsxDEV(Check, { className: "w-4 h-4" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 149,
								columnNumber: 13
							}, this), " SYNC EMOTION"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 140,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 130,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 91,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 90,
		columnNumber: 5
	}, this);
}
_s(FaceScanner, "8oxjKTW+TfVVsqnmeXEiatXdRGQ=");
_c = FaceScanner;
var _c;
$RefreshReg$(_c, "FaceScanner");
import * as RefreshRuntime from "/@react-refresh";
const inWebWorker = typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope;
import * as __vite_react_currentExports from "/src/components/FaceScanner.jsx";
if (import.meta.hot && !inWebWorker) {
  if (!window.$RefreshReg$) {
    throw new Error(
      "@vitejs/plugin-react can't detect preamble. Something is wrong."
    );
  }

  const currentExports = __vite_react_currentExports;
  queueMicrotask(() => {
    RefreshRuntime.registerExportsForReactRefresh("C:/Users/vignesh/Downloads/neuralnest/frontend/src/components/FaceScanner.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("C:/Users/vignesh/Downloads/neuralnest/frontend/src/components/FaceScanner.jsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}
function $RefreshReg$(type, id) { return RefreshRuntime.register(type, "C:/Users/vignesh/Downloads/neuralnest/frontend/src/components/FaceScanner.jsx" + ' ' + id); }
function $RefreshSig$() { return RefreshRuntime.createSignatureFunctionForTransform(); }

//# sourceMappingURL=data:application/json;base64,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QVU7a0JBQStEO09BQWU7Ozs7ZUFDeEY7Ozs7OztNQUdQLHdCQUFDLFNBQUQ7T0FDRSxLQUFLO09BQ0w7T0FDQTtPQUNBLFFBQVE7T0FDUixXQUFXLDhCQUE4QixlQUFlLGNBQWMsY0FBYztNQUNyRjs7Ozs7TUFHQSxDQUFDLGdCQUNBLHdCQUFDLE9BQUQ7T0FBSyxXQUFVO2lCQUFmO1FBQ0Usd0JBQUMsT0FBRCxFQUFLLFdBQVUsdUVBQTRFOzs7OztRQUMzRix3QkFBQyxPQUFELEVBQUssV0FBVSx3RUFBNkU7Ozs7O1FBQzVGLHdCQUFDLE9BQUQsRUFBSyxXQUFVLDBFQUErRTs7Ozs7UUFDOUYsd0JBQUMsT0FBRCxFQUFLLFdBQVUsMkVBQWdGOzs7OztPQUM1Rjs7Ozs7O0tBRUo7Ozs7OztJQUVMLHdCQUFDLE9BQUQ7S0FBSyxXQUFVO2VBQWY7TUFDRSx3QkFBQyxLQUFEO09BQUcsV0FBVTtpQkFBdUU7TUFBaUI7Ozs7O01BQ3JHLHdCQUFDLE9BQUQ7T0FBSyxXQUFVO2lCQUNaLGtCQUNDLHdCQUFDLFFBQUQ7UUFBTSxXQUFVO2tCQUErRDtPQUFzQjs7OztrQkFFckcsd0JBQUMsUUFBRDtRQUFNLFdBQVU7a0JBQWtEO09BQWtDOzs7OztNQUVuRzs7Ozs7TUFFTCx3QkFBQyxVQUFEO09BQ0UsZUFBZSxtQkFBbUIsa0JBQWtCLGVBQWU7T0FDbkUsVUFBVSxDQUFDO09BQ1gsV0FBVztnQkFDUCxrQkFDRSxvR0FDQTtpQkFOUixDQVNFLHdCQUFDLE9BQUQsRUFBTyxXQUFVLFVBQVc7Ozs7aUJBQUMsZUFDdkI7Ozs7OztLQUNMOzs7Ozs7R0FFRjs7Ozs7O0NBQ0Y7Ozs7O0FBRVQiLCJuYW1lcyI6W10sInNvdXJjZXMiOlsiRmFjZVNjYW5uZXIuanN4Il0sInZlcnNpb24iOjMsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBSZWFjdCwgeyB1c2VTdGF0ZSwgdXNlRWZmZWN0LCB1c2VSZWYgfSBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyBDYW1lcmEsIFgsIENoZWNrLCBMb2FkZXIyIH0gZnJvbSAnbHVjaWRlLXJlYWN0JztcblxuaW1wb3J0ICogYXMgZmFjZWFwaSBmcm9tICdAdmxhZG1hbmRpYy9mYWNlLWFwaS9kaXN0L2ZhY2UtYXBpLmVzbS5qcyc7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIEZhY2VTY2FubmVyKHsgb25FbW90aW9uRGV0ZWN0ZWQsIG9uQ2xvc2UgfSkge1xuICBjb25zdCB2aWRlb1JlZiA9IHVzZVJlZihudWxsKTtcbiAgY29uc3QgW2luaXRpYWxpemluZywgc2V0SW5pdGlhbGl6aW5nXSA9IHVzZVN0YXRlKHRydWUpO1xuICBjb25zdCBbZGV0ZWN0ZWRFbW90aW9uLCBzZXREZXRlY3RlZEVtb3Rpb25dID0gdXNlU3RhdGUobnVsbCk7XG4gIGNvbnN0IFtsb2FkaW5nVGV4dCwgc2V0TG9hZGluZ1RleHRdID0gdXNlU3RhdGUoJ0xvYWRpbmcgQUkgTW9kZWxzLi4uJyk7XG5cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBjb25zdCBsb2FkTW9kZWxzQW5kU3RhcnQgPSBhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBzZXRMb2FkaW5nVGV4dCgnTG9hZGluZyBFZGdlIE1vZGVscy4uLicpO1xuICAgICAgICBhd2FpdCBQcm9taXNlLmFsbChbXG4gICAgICAgICAgZmFjZWFwaS5uZXRzLnRpbnlGYWNlRGV0ZWN0b3IubG9hZEZyb21VcmkoJy9tb2RlbHMnKSxcbiAgICAgICAgICBmYWNlYXBpLm5ldHMuZmFjZUV4cHJlc3Npb25OZXQubG9hZEZyb21VcmkoJy9tb2RlbHMnKVxuICAgICAgICBdKTtcbiAgICAgICAgXG4gICAgICAgIHNldExvYWRpbmdUZXh0KCdJbml0aWFsaXppbmcgQ2FtZXJhLi4uJyk7XG4gICAgICAgIHN0YXJ0VmlkZW8oKTtcbiAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICBjb25zb2xlLmVycm9yKCdFcnJvciBsb2FkaW5nIG1vZGVsczonLCBlcnIpO1xuICAgICAgICBzZXRMb2FkaW5nVGV4dChgRXJyb3IgbG9hZGluZyBBSSBtb2RlbHM6ICR7ZXJyLm1lc3NhZ2V9YCk7XG4gICAgICB9XG4gICAgfTtcblxuICAgIGxvYWRNb2RlbHNBbmRTdGFydCgpO1xuXG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIGlmICh2aWRlb1JlZi5jdXJyZW50ICYmIHZpZGVvUmVmLmN1cnJlbnQuc3JjT2JqZWN0KSB7XG4gICAgICAgIHZpZGVvUmVmLmN1cnJlbnQuc3JjT2JqZWN0LmdldFRyYWNrcygpLmZvckVhY2godHJhY2sgPT4gdHJhY2suc3RvcCgpKTtcbiAgICAgIH1cbiAgICB9O1xuICB9LCBbXSk7XG5cbiAgY29uc3Qgc3RhcnRWaWRlbyA9ICgpID0+IHtcbiAgICBuYXZpZ2F0b3IubWVkaWFEZXZpY2VzLmdldFVzZXJNZWRpYSh7IHZpZGVvOiB0cnVlIH0pXG4gICAgICAudGhlbigoc3RyZWFtKSA9PiB7XG4gICAgICAgIGlmICh2aWRlb1JlZi5jdXJyZW50KSB7XG4gICAgICAgICAgdmlkZW9SZWYuY3VycmVudC5zcmNPYmplY3QgPSBzdHJlYW07XG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgICAuY2F0Y2goKGVycikgPT4ge1xuICAgICAgICBjb25zb2xlLmVycm9yKFwiQ2FtZXJhIGVycm9yOlwiLCBlcnIpO1xuICAgICAgICBzZXRMb2FkaW5nVGV4dCgnQ2FtZXJhIGFjY2VzcyBkZW5pZWQgb3IgdW5hdmFpbGFibGUuJyk7XG4gICAgICB9KTtcbiAgfTtcblxuICBjb25zdCBoYW5kbGVWaWRlb1BsYXkgPSAoKSA9PiB7XG4gICAgc2V0SW5pdGlhbGl6aW5nKGZhbHNlKTtcbiAgICBcbiAgICAvLyBDaGVjayBldmVyeSA1MDBtc1xuICAgIGNvbnN0IGludGVydmFsID0gc2V0SW50ZXJ2YWwoYXN5bmMgKCkgPT4ge1xuICAgICAgaWYgKCF2aWRlb1JlZi5jdXJyZW50KSByZXR1cm47XG4gICAgICBcbiAgICAgIGNvbnN0IGRldGVjdGlvbnMgPSBhd2FpdCBmYWNlYXBpLmRldGVjdFNpbmdsZUZhY2UoXG4gICAgICAgIHZpZGVvUmVmLmN1cnJlbnQsIFxuICAgICAgICBuZXcgZmFjZWFwaS5UaW55RmFjZURldGVjdG9yT3B0aW9ucygpXG4gICAgICApLndpdGhGYWNlRXhwcmVzc2lvbnMoKTtcblxuICAgICAgaWYgKGRldGVjdGlvbnMpIHtcbiAgICAgICAgY29uc3QgZXhwcmVzc2lvbnMgPSBkZXRlY3Rpb25zLmV4cHJlc3Npb25zO1xuICAgICAgICAvLyBGaW5kIHRoZSBlbW90aW9uIHdpdGggdGhlIGhpZ2hlc3QgcHJvYmFiaWxpdHlcbiAgICAgICAgY29uc3QgbWF4RW1vdGlvbiA9IE9iamVjdC5rZXlzKGV4cHJlc3Npb25zKS5yZWR1Y2UoKGEsIGIpID0+IFxuICAgICAgICAgIGV4cHJlc3Npb25zW2FdID4gZXhwcmVzc2lvbnNbYl0gPyBhIDogYlxuICAgICAgICApO1xuICAgICAgICBcbiAgICAgICAgaWYgKGV4cHJlc3Npb25zW21heEVtb3Rpb25dID4gMC42KSB7XG4gICAgICAgICAgLy8gTWFwIHRvIG91ciBzeXN0ZW0ncyBjb3JlIGVtb3Rpb25zXG4gICAgICAgICAgY29uc3QgZW1vdGlvbk1hcCA9IHtcbiAgICAgICAgICAgIG5ldXRyYWw6ICdDYWxtJyxcbiAgICAgICAgICAgIGhhcHB5OiAnSGFwcHknLFxuICAgICAgICAgICAgc2FkOiAnU2FkJyxcbiAgICAgICAgICAgIGFuZ3J5OiAnQW5nZXInLFxuICAgICAgICAgICAgZmVhcmZ1bDogJ0FueGlldHknLFxuICAgICAgICAgICAgZGlzZ3VzdGVkOiAnRnJ1c3RyYXRpb24nLFxuICAgICAgICAgICAgc3VycHJpc2VkOiAnU3VycHJpc2UnXG4gICAgICAgICAgfTtcbiAgICAgICAgICBzZXREZXRlY3RlZEVtb3Rpb24oZW1vdGlvbk1hcFttYXhFbW90aW9uXSB8fCAnQ2FsbScpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSwgNTAwKTtcblxuICAgIHJldHVybiAoKSA9PiBjbGVhckludGVydmFsKGludGVydmFsKTtcbiAgfTtcblxuICByZXR1cm4gKFxuICAgIDxkaXYgY2xhc3NOYW1lPVwiZml4ZWQgaW5zZXQtMCB6LTUwIGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIGJnLVsjMDUwMzA4XS85MCBiYWNrZHJvcC1ibHVyLW1kXCI+XG4gICAgICA8ZGl2IGNsYXNzTmFtZT1cInctWzkwJV0gbWF4LXctc20gYmctWyMwQTA3MTBdLzgwIGJvcmRlciBib3JkZXItWyMyRUU2RDZdLzUwIHJvdW5kZWQtMnhsIG92ZXJmbG93LWhpZGRlbiBzaGFkb3ctWzBfMF8zMHB4X3JnYmEoNDYsMjMwLDIxNCwwLjE1KV0gcmVsYXRpdmVcIj5cbiAgICAgICAgXG4gICAgICAgIDxidXR0b24gb25DbGljaz17b25DbG9zZX0gY2xhc3NOYW1lPVwiYWJzb2x1dGUgdG9wLTQgcmlnaHQtNCB6LTEwIHAtMiBiZy1bIzBBMDcxMF0vNTAgcm91bmRlZC1mdWxsIHRleHQtWyNGMEVCRkZdIGhvdmVyOmJnLVsjRTk0QkQ0XS8yMCB0cmFuc2l0aW9uLWNvbG9yc1wiPlxuICAgICAgICAgIDxYIGNsYXNzTmFtZT1cInctNSBoLTVcIiAvPlxuICAgICAgICA8L2J1dHRvbj5cblxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInAtNCB0ZXh0LWNlbnRlciBib3JkZXItYiBib3JkZXItWyMyNTFEMzhdXCI+XG4gICAgICAgICAgPGgzIGNsYXNzTmFtZT1cImZvbnQtY2luemVsIHRleHQtY3lhbiB0cmFja2luZy1bMnB4XSB0ZXh0LXNtIGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIGdhcC0yXCI+XG4gICAgICAgICAgICA8Q2FtZXJhIGNsYXNzTmFtZT1cInctNCBoLTRcIiAvPiBCSU9NRVRSSUMgU0NBTk5FUlxuICAgICAgICAgIDwvaDM+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwicmVsYXRpdmUgdy1mdWxsIGFzcGVjdC1zcXVhcmUgYmctWyMwNTAzMDhdIG92ZXJmbG93LWhpZGRlbiBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlclwiPlxuICAgICAgICAgIHtpbml0aWFsaXppbmcgJiYgKFxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJhYnNvbHV0ZSBpbnNldC0wIHotMTAgZmxleCBmbGV4LWNvbCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgYmctWyMwQTA3MTBdXCI+XG4gICAgICAgICAgICAgIDxMb2FkZXIyIGNsYXNzTmFtZT1cInctOCBoLTggdGV4dC1jeWFuIGFuaW1hdGUtc3BpbiBtYi00XCIgLz5cbiAgICAgICAgICAgICAgPHAgY2xhc3NOYW1lPVwiZm9udC1zcGFjZSB0ZXh0LXhzIHRleHQtWyM2QjVGQjBdIHVwcGVyY2FzZSB0cmFja2luZy13aWRlc3RcIj57bG9hZGluZ1RleHR9PC9wPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgKX1cbiAgICAgICAgICBcbiAgICAgICAgICA8dmlkZW8gXG4gICAgICAgICAgICByZWY9e3ZpZGVvUmVmfVxuICAgICAgICAgICAgYXV0b1BsYXkgXG4gICAgICAgICAgICBtdXRlZCBcbiAgICAgICAgICAgIG9uUGxheT17aGFuZGxlVmlkZW9QbGF5fVxuICAgICAgICAgICAgY2xhc3NOYW1lPXtgdy1mdWxsIGgtZnVsbCBvYmplY3QtY292ZXIgJHtpbml0aWFsaXppbmcgPyAnb3BhY2l0eS0wJyA6ICdvcGFjaXR5LTEwMCd9IHRyYW5zaXRpb24tb3BhY2l0eSBkdXJhdGlvbi0xMDAwYH1cbiAgICAgICAgICAvPlxuXG4gICAgICAgICAgey8qIFNjaS1maSBPdmVybGF5ICovfVxuICAgICAgICAgIHshaW5pdGlhbGl6aW5nICYmIChcbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiYWJzb2x1dGUgaW5zZXQtMCBwb2ludGVyLWV2ZW50cy1ub25lIGJvcmRlci1bMXB4XSBib3JkZXItWyMyRUU2RDZdLzMwIG0tOCByZWxhdGl2ZVwiPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImFic29sdXRlIHRvcC0wIGxlZnQtMCB3LTQgaC00IGJvcmRlci10LTIgYm9yZGVyLWwtMiBib3JkZXItWyMyRUU2RDZdXCI+PC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiYWJzb2x1dGUgdG9wLTAgcmlnaHQtMCB3LTQgaC00IGJvcmRlci10LTIgYm9yZGVyLXItMiBib3JkZXItWyMyRUU2RDZdXCI+PC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiYWJzb2x1dGUgYm90dG9tLTAgbGVmdC0wIHctNCBoLTQgYm9yZGVyLWItMiBib3JkZXItbC0yIGJvcmRlci1bIzJFRTZENl1cIj48L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJhYnNvbHV0ZSBib3R0b20tMCByaWdodC0wIHctNCBoLTQgYm9yZGVyLWItMiBib3JkZXItci0yIGJvcmRlci1bIzJFRTZENl1cIj48L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICl9XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwicC02IHRleHQtY2VudGVyXCI+XG4gICAgICAgICAgPHAgY2xhc3NOYW1lPVwiZm9udC1zcGFjZSB0ZXh0LVsxMHB4XSB0ZXh0LVsjNkI1RkIwXSB1cHBlcmNhc2UgdHJhY2tpbmctd2lkZXN0IG1iLTJcIj5EZXRlY3RlZCBTdGF0ZTwvcD5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImgtMTAgZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXJcIj5cbiAgICAgICAgICAgIHtkZXRlY3RlZEVtb3Rpb24gPyAoXG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImZvbnQtY29ybW9yYW50IHRleHQtMnhsIHRleHQtWyNFOTRCRDRdIGl0YWxpYyB0cmFja2luZy13aWRlXCI+e2RldGVjdGVkRW1vdGlvbn08L3NwYW4+XG4gICAgICAgICAgICApIDogKFxuICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJmb250LXNwYWNlIHRleHQteHMgdGV4dC1bIzZCNUZCMF0gYW5pbWF0ZS1wdWxzZVwiPlNjYW5uaW5nIGZhY2lhbCBsYW5kbWFya3MuLi48L3NwYW4+XG4gICAgICAgICAgICApfVxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGJ1dHRvbiBcbiAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IGRldGVjdGVkRW1vdGlvbiAmJiBvbkVtb3Rpb25EZXRlY3RlZChkZXRlY3RlZEVtb3Rpb24pfVxuICAgICAgICAgICAgZGlzYWJsZWQ9eyFkZXRlY3RlZEVtb3Rpb259XG4gICAgICAgICAgICBjbGFzc05hbWU9e2B3LWZ1bGwgbXQtNiBweS0zIHJvdW5kZWQteGwgZm9udC1jaW56ZWwgdGV4dC1zbSB0cmFja2luZy1bMnB4XSB0cmFuc2l0aW9uLWFsbCBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBnYXAtMlxuICAgICAgICAgICAgICAke2RldGVjdGVkRW1vdGlvbiBcbiAgICAgICAgICAgICAgICA/ICdiZy1jeWFuLzEwIGJvcmRlciBib3JkZXItY3lhbiB0ZXh0LWN5YW4gaG92ZXI6YmctY3lhbi8yMCBzaGFkb3ctWzBfMF8xNXB4X3JnYmEoNDYsMjMwLDIxNCwwLjIpXScgXG4gICAgICAgICAgICAgICAgOiAnYmctdHJhbnNwYXJlbnQgYm9yZGVyIGJvcmRlci1bIzI1MUQzOF0gdGV4dC1bIzZCNUZCMF0gb3BhY2l0eS01MCBjdXJzb3Itbm90LWFsbG93ZWQnXG4gICAgICAgICAgICAgIH1gfVxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxDaGVjayBjbGFzc05hbWU9XCJ3LTQgaC00XCIgLz4gU1lOQyBFTU9USU9OXG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgKTtcbn1cbiJdfQ==