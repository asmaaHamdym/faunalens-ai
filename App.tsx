import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Results } from "./components/Results";
import { Loading } from "./components/Loading";
import { AuthModal } from "./components/AuthModal";
import { HistoryModal } from "./components/HistoryModal";
import { CameraModal } from "./components/CameraModal";
import { identifyAnimal, generateCuteAvatar } from "./services/geminiService";
import { saveToHistory } from "./services/storageService";
import { logoutUser, subscribeToAuthChanges } from "./services/authService";
import { AnalysisResult, AppState, User, HistoryItem } from "./types";
import { AlertCircle } from "lucide-react";

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [result, setResult] = useState<AnalysisResult>({
    data: null,
    avatarUrl: null,
    uploadedImageUrl: null,
  });
  const [error, setError] = useState<string | null>(null);

  // Auth & Modal States
  const [user, setUser] = useState<User | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showCameraModal, setShowCameraModal] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges((currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleProcessImage = async (base64Image: string) => {
    try {
      setAppState(AppState.ANALYZING);
      setError(null);

      // Update state with uploaded image immediately
      setResult((prev) => ({ ...prev, uploadedImageUrl: base64Image }));

      try {
        // 1. Identify Animal
        const animalData = await identifyAnimal(base64Image);

        setResult((prev) => ({ ...prev, data: animalData }));

        // Save to history if logged in
        if (user) {
          saveToHistory(user.email, animalData, base64Image);
        }

        setAppState(AppState.GENERATING_AVATAR);

        // 2. Generate Avatar (Non-blocking for UI, but state reflects loading)
        try {
          const avatarBase64 = await generateCuteAvatar(animalData.species);
          setResult((prev) => ({ ...prev, avatarUrl: avatarBase64 }));
        } catch (avatarErr) {
          console.error("Failed to generate avatar:", avatarErr);
        }

        setAppState(AppState.COMPLETE);
      } catch (err) {
        console.error(err);
        // TODO: Surface actual API error details for easier debugging instead of a generic message.
        setError(
          "Failed to identify the animal. Please ensure the image is clear and try again.",
        );
        setAppState(AppState.ERROR);
      }
    } catch (e) {
      setError("An unexpected error occurred processing the file.");
      setAppState(AppState.ERROR);
    }
  };

  const handleImageSelected = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Please upload a valid image file.");
      return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = () => {
      const base64Image = reader.result as string;
      handleProcessImage(base64Image);
    };
  };

  const handleReset = () => {
    setAppState(AppState.IDLE);
    setResult({ data: null, avatarUrl: null, uploadedImageUrl: null });
    setError(null);
  };

  const handleHistorySelect = (item: HistoryItem) => {
    setResult({
      data: item.data,
      uploadedImageUrl: item.thumbnail,
      avatarUrl: null, // We don't store avatars in history for this lightweight demo, or could add to HistoryItem
    });
    setAppState(AppState.COMPLETE);
    setShowHistoryModal(false);
    // Optionally trigger avatar generation again if not stored
    generateCuteAvatar(item.species).then((url) =>
      setResult((prev) => ({ ...prev, avatarUrl: url })),
    );
  };

  return (
    <div className="min-h-screen flex flex-col relative text-slate-200 font-sans">
      {/* Nature Background Layer */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=2874&auto=format&fit=crop")',
          filter: "grayscale(60%) contrast(120%)",
        }}
      />
      <div className="fixed inset-0 z-0 bg-slate-950/80" /> {/* Dark overlay */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header
          user={user}
          onAuthClick={() => setShowAuthModal(true)}
          onLogoutClick={async () => {
            await logoutUser();
            setUser(null);
          }}
          onHistoryClick={() => setShowHistoryModal(true)}
        />

        <main className="flex-grow">
          {error && (
            <div className="max-w-md mx-auto mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center text-red-400 backdrop-blur-md">
              <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          {appState === AppState.IDLE || appState === AppState.ERROR ? (
            <Hero
              onImageSelected={handleImageSelected}
              onCameraClick={() => setShowCameraModal(true)}
              isAnalyzing={false}
            />
          ) : appState === AppState.ANALYZING ? (
            <Loading />
          ) : (
            result.data && (
              <Results
                data={result.data}
                avatarUrl={result.avatarUrl}
                uploadedImageUrl={result.uploadedImageUrl}
                onReset={handleReset}
                isGeneratingAvatar={appState === AppState.GENERATING_AVATAR}
              />
            )
          )}
        </main>

        <footer className="border-t border-white/5 py-8 mt-auto backdrop-blur-sm bg-slate-950/50">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} FaunaLens AI. Powered by Google
              Gemini.
            </p>
          </div>
        </footer>
      </div>
      {/* Modals */}
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onLogin={(u) => {
            setUser(u);
          }}
        />
      )}
      {showHistoryModal && user && (
        <HistoryModal
          user={user}
          onClose={() => setShowHistoryModal(false)}
          onSelect={handleHistorySelect}
        />
      )}
      {showCameraModal && (
        <CameraModal
          onCapture={handleImageSelected}
          onClose={() => setShowCameraModal(false)}
        />
      )}
    </div>
  );
};

export default App;
