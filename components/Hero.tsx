import React, { useRef, useState } from "react";
import { UploadCloud, Image as ImageIcon, Camera, Loader2 } from "lucide-react";

interface HeroProps {
  onImageSelected: (file: File) => void;
  onCameraClick: () => void;
  isAnalyzing: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  onImageSelected,
  onCameraClick,
  isAnalyzing,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onImageSelected(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      // TODO: Validate file size/type here before passing the file to the app.
      onImageSelected(e.target.files[0]);
    }
  };

  return (
    <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-28 overflow-hidden min-h-[calc(100vh-4rem)] flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Text Content */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs font-medium mb-6 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-purple-400 mr-2 animate-pulse"></span>
              Powered by Gemini 2.5
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1] drop-shadow-lg">
              Discover the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-200 to-emerald-400">
                Wild World
              </span>
            </h1>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-lg drop-shadow-md">
              Capture or upload a photo to instantly identify species, learn fun
              facts, and explore the animal kingdom with AI.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onCameraClick}
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-purple-600 hover:bg-purple-700 transition-all shadow-[0_0_20px_rgba(147,51,234,0.3)] hover:shadow-[0_0_30px_rgba(147,51,234,0.5)]"
              >
                <Camera className="mr-2 h-5 w-5" />
                Take Photo
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center justify-center px-6 py-3 border border-slate-600/50 bg-slate-900/50 backdrop-blur-sm text-base font-medium rounded-lg text-slate-300 hover:bg-slate-800/80 transition-all"
              >
                Upload File
              </button>
            </div>
          </div>

          {/* Upload Card */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div
              className={`relative bg-slate-950/80 backdrop-blur-xl rounded-2xl border-2 border-dashed transition-all duration-300 p-8 sm:p-12 text-center
                ${isDragging ? "border-purple-500 bg-slate-900/90" : "border-slate-700 hover:border-slate-600"}
              `}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleFileChange}
              />

              <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 ring-1 ring-white/10">
                {isAnalyzing ? (
                  <Loader2 className="w-10 h-10 text-purple-400 animate-spin" />
                ) : (
                  <UploadCloud className="w-10 h-10 text-purple-400" />
                )}
              </div>

              <h3 className="text-xl font-semibold text-white mb-2">
                {isAnalyzing ? "Analyzing Image..." : "Drop Image Here"}
              </h3>
              <p className="text-slate-400 text-sm mb-6 max-w-xs mx-auto">
                Drag and drop your wildlife photo, or use the buttons to select.
              </p>

              {!isAnalyzing && (
                <div className="flex justify-center gap-4">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors flex items-center"
                  >
                    <ImageIcon className="w-4 h-4 mr-2" />
                    Browse Files
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 opacity-30 pointer-events-none">
        <div className="w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl"></div>
      </div>
      <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 opacity-20 pointer-events-none">
        <div className="w-64 h-64 bg-purple-600/20 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
};
