import React, { useState } from 'react';
import { AnalysisState, AgroAnalysis } from './types';
import { analyzePlantImage } from './services/geminiService';
import ImageInput from './components/ImageInput';
import AnalysisResult from './components/AnalysisResult';
import { RefreshIcon } from './components/Icons';

const App: React.FC = () => {
  const [state, setState] = useState<AnalysisState>({
    isLoading: false,
    error: null,
    result: null,
    imagePreview: null,
  });

  const handleImageSelect = async (file: File) => {
    // Create local preview
    const previewUrl = URL.createObjectURL(file);
    
    setState({
      isLoading: true,
      error: null,
      result: null,
      imagePreview: previewUrl,
    });

    try {
      const result = await analyzePlantImage(file);
      setState(prev => ({
        ...prev,
        isLoading: false,
        result: result,
      }));
    } catch (error: any) {
      console.error(error);
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error.message || "Failed to analyze image. Please try again.",
      }));
    }
  };

  const handleReset = () => {
    if (state.imagePreview) {
      URL.revokeObjectURL(state.imagePreview);
    }
    setState({
      isLoading: false,
      error: null,
      result: null,
      imagePreview: null,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F6F1]">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={handleReset}>
             <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white">
                    <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 0 0-1.032 0 11.209 11.209 0 0 1-7.877 3.08.75.75 0 0 0-.722.515A12.74 12.74 0 0 0 2.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 0 0 .374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 0 0-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08Zm3.094 8.016a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                </svg>
             </div>
             <h1 className="text-xl font-bold text-slate-800 tracking-tight">AgroSnap</h1>
          </div>
          {state.result && (
              <button onClick={handleReset} className="text-slate-500 hover:text-emerald-600 transition-colors">
                  <RefreshIcon />
              </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-8">
        <div className="max-w-5xl mx-auto">
          
          {/* Error State */}
          {state.error && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6 flex items-center justify-between">
              <p>{state.error}</p>
              <button onClick={handleReset} className="text-sm underline font-semibold hover:text-red-800">Try Again</button>
            </div>
          )}

          {/* Loading State Overlay */}
          {state.isLoading && (
            <div className="fixed inset-0 bg-white/90 backdrop-blur-sm z-40 flex flex-col items-center justify-center p-4">
              <div className="relative w-24 h-24 mb-6">
                <div className="absolute inset-0 border-4 border-slate-200 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-emerald-500 rounded-full border-t-transparent animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 text-emerald-600 animate-pulse">
                        <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 0 0-1.032 0 11.209 11.209 0 0 1-7.877 3.08.75.75 0 0 0-.722.515A12.74 12.74 0 0 0 2.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 0 0 .374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 0 0-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08Zm3.094 8.016a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                    </svg>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Analyzing Plant Health...</h3>
              <p className="text-slate-500 text-center max-w-sm">We are processing the image to identify any diseases and generate a treatment plan.</p>
            </div>
          )}

          {/* Initial State: Image Input */}
          {!state.result && !state.isLoading && (
            <div className="py-8 md:py-16">
              <ImageInput onImageSelect={handleImageSelect} isLoading={state.isLoading} />
            </div>
          )}

          {/* Result State */}
          {state.result && (
            <div className="grid md:grid-cols-12 gap-8">
              {/* Sidebar with Image */}
              <div className="md:col-span-4 space-y-4">
                 <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-200">
                    <img 
                      src={state.imagePreview!} 
                      alt="Analyzed Plant" 
                      className="w-full h-auto rounded-xl object-cover aspect-square"
                    />
                 </div>
                 <div className="hidden md:block bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                    <h4 className="font-semibold text-emerald-900 mb-1">AI Diagnosis</h4>
                    <p className="text-sm text-emerald-700">This report was generated by AI based on visual symptoms. Always consult with a local agricultural expert for verification.</p>
                 </div>
              </div>

              {/* Main Report */}
              <div className="md:col-span-8">
                <AnalysisResult analysis={state.result} onReset={handleReset} />
              </div>
            </div>
          )}

        </div>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-8 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} AgroSnap. AI-Powered Agriculture Assistant.</p>
      </footer>
    </div>
  );
};

export default App;
