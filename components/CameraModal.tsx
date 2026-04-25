import React, { useRef, useState, useEffect } from "react";
import { X, Camera, SwitchCamera } from "lucide-react";

interface CameraModalProps {
  onCapture: (file: File) => void;
  onClose: () => void;
}

export const CameraModal: React.FC<CameraModalProps> = ({
  onCapture,
  onClose,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [facingMode, setFacingMode] = useState<"user" | "environment">(
    "environment",
  );
  const [error, setError] = useState<string>("");

  const startCamera = async () => {
    try {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
      const newStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facingMode },
      });
      setStream(newStream);
      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
      }
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to access camera. Please check permissions.");
      // TODO: Show a more helpful fallback UI for users on unsupported browsers or without camera permission.
    }
  };

  useEffect(() => {
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [facingMode]);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const context = canvas.getContext("2d");
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);

        canvas.toBlob(
          (blob) => {
            if (blob) {
              const file = new File([blob], "camera_capture.jpg", {
                type: "image/jpeg",
              });
              onCapture(file);
              onClose();
            }
          },
          "image/jpeg",
          0.85,
        );
      }
    }
  };

  const toggleCamera = () => {
    setFacingMode((prev) => (prev === "user" ? "environment" : "user"));
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
      <div className="bg-slate-900 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border border-slate-700">
        <div className="flex justify-between items-center p-4 border-b border-slate-800">
          <h3 className="text-lg font-semibold text-white">Take Photo</h3>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="relative aspect-[3/4] bg-black">
          {error ? (
            <div className="absolute inset-0 flex items-center justify-center p-6 text-center text-red-400">
              {error}
            </div>
          ) : (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
          )}
          <canvas ref={canvasRef} className="hidden" />
        </div>

        <div className="p-6 bg-slate-900 flex justify-center items-center gap-8">
          <button
            onClick={toggleCamera}
            className="p-3 rounded-full bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
          >
            <SwitchCamera className="w-6 h-6" />
          </button>
          <button
            onClick={handleCapture}
            className="p-1 rounded-full border-4 border-slate-700 hover:border-purple-500 transition-colors"
          >
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center hover:scale-95 transition-transform">
              <Camera className="w-8 h-8 text-slate-900" />
            </div>
          </button>
          <div className="w-12" /> {/* Spacer for symmetry */}
        </div>
      </div>
    </div>
  );
};
