import React from 'react';
import { 
  MapPin, 
  Leaf, 
  Lightbulb, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle, 
  HelpCircle, 
  RefreshCw,
  Search,
  Quote
} from 'lucide-react';
import { AnimalData } from '../types';

interface ResultsProps {
  data: AnimalData;
  avatarUrl: string | null;
  uploadedImageUrl: string | null;
  onReset: () => void;
  isGeneratingAvatar: boolean;
}

const DangerBadge: React.FC<{ level: string }> = ({ level }) => {
  const colors = {
    Safe: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    Caution: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    Dangerous: 'bg-red-500/10 text-red-400 border-red-500/20',
    Unknown: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  };

  const icons = {
    Safe: CheckCircle,
    Caution: AlertTriangle,
    Dangerous: AlertTriangle,
    Unknown: HelpCircle,
  };

  const style = colors[level as keyof typeof colors] || colors.Unknown;
  const Icon = icons[level as keyof typeof icons] || icons.Unknown;

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${style}`}>
      <Icon className="w-3 h-3 mr-1" />
      {level}
    </span>
  );
};

export const Results: React.FC<ResultsProps> = ({ data, avatarUrl, uploadedImageUrl, onReset, isGeneratingAvatar }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-32">
      
      {/* Top Bar actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 bg-slate-900/50 backdrop-blur-md p-4 rounded-xl border border-white/5">
        <h2 className="text-2xl font-bold text-white flex items-center">
          <Sparkles className="w-6 h-6 text-purple-400 mr-2" />
          Identification Results
        </h2>
        <button 
          onClick={onReset}
          className="flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-purple-900/50"
        >
          <Search className="w-4 h-4 mr-2" />
          Identify Another
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column - Main ID & Avatar (LG: 4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Main ID Card */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 overflow-hidden relative backdrop-blur-sm shadow-xl">
            <div className="absolute top-0 right-0 p-4">
              <DangerBadge level={data.dangerLevel} />
            </div>
            
            <div className="mb-6">
              <div className="inline-block px-3 py-1 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold uppercase tracking-wider rounded-full mb-3 shadow-md">
                Most Likely Species
              </div>
              <h1 className="text-3xl font-bold text-white mb-1 leading-tight">{data.species}</h1>
              <p className="text-slate-400 italic text-sm font-serif">{data.scientificName}</p>
            </div>

            <div className="relative aspect-square rounded-xl overflow-hidden bg-slate-950 border border-slate-800 mb-4 group shadow-inner">
              <img 
                src={uploadedImageUrl || ''} 
                alt="Uploaded" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-white text-xs font-medium">Original Upload</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {data.commonNames.slice(0, 3).map((name, idx) => (
                <span key={idx} className="px-2 py-1 bg-slate-800 text-slate-300 text-xs rounded-md border border-slate-700">
                  {name}
                </span>
              ))}
            </div>
          </div>

          {/* Cute Avatar Card */}
          <div className="bg-gradient-to-br from-indigo-900/80 to-purple-900/80 border border-purple-500/30 rounded-2xl p-6 text-center relative overflow-hidden shadow-2xl backdrop-blur-md">
             {/* Decorative blob */}
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-purple-500/30 rounded-full blur-2xl animate-pulse"></div>
            
            <h3 className="text-sm font-bold text-purple-200 mb-4 relative z-10 uppercase tracking-widest flex items-center justify-center">
              <Sparkles className="w-3 h-3 mr-1" />
              Fun Avatar
              <Sparkles className="w-3 h-3 ml-1" />
            </h3>
            
            <div className="relative w-56 h-56 mx-auto rounded-full bg-slate-950/50 border-[6px] border-white/10 flex items-center justify-center overflow-hidden mb-4 shadow-[0_0_40px_rgba(168,85,247,0.4)]">
              {isGeneratingAvatar ? (
                <div className="flex flex-col items-center justify-center text-purple-300/80">
                  <RefreshCw className="w-8 h-8 animate-spin mb-2" />
                  <span className="text-xs font-medium">Creating cuteness...</span>
                </div>
              ) : avatarUrl ? (
                <img src={avatarUrl} alt="Cute Avatar" className="w-full h-full object-cover animate-in zoom-in duration-500 hover:scale-110 transition-transform cursor-pointer" />
              ) : (
                <span className="text-xs text-slate-500">Avatar Unavailable</span>
              )}
            </div>
            
            <p className="text-xs text-indigo-200/70 relative z-10 font-medium">
              Collect this unique AI-generated sticker!
            </p>
          </div>
        </div>

        {/* Right Column - Details (LG: 8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Description & Fun Fact Block */}
          <div className="grid gap-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
               <div className="flex items-center mb-4">
                  <Quote className="w-6 h-6 text-purple-500 mr-2 opacity-50" />
                  <h3 className="font-semibold text-white text-lg">About this Species</h3>
               </div>
              <p className="text-slate-300 leading-relaxed mb-6 text-lg">
                {data.description}
              </p>
            </div>

            {/* Enhanced Did You Know Section */}
            <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-2xl p-6 relative overflow-hidden group hover:border-amber-500/40 transition-colors">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl -mr-8 -mt-8"></div>
              
              <div className="flex items-start gap-4 relative z-10">
                <div className="flex-shrink-0 p-3 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl shadow-lg shadow-orange-500/20 transform group-hover:-rotate-6 transition-transform duration-300">
                  <Lightbulb className="w-6 h-6 text-white fill-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-amber-200 mb-2 font-serif tracking-wide">Did You Know?</h3>
                  <p className="text-amber-100/90 text-lg leading-relaxed italic">
                    "{data.funFact}"
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Habitat & Location Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500/30 transition-colors">
              <div className="flex items-center mb-4 text-emerald-400">
                <div className="p-2 bg-emerald-500/10 rounded-lg mr-3">
                   <Leaf className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-white">Natural Habitat</h3>
              </div>
              <p className="text-slate-300 leading-relaxed">
                {data.habitat}
              </p>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 hover:border-indigo-500/30 transition-colors">
              <div className="flex items-center mb-4 text-indigo-400">
                <div className="p-2 bg-indigo-500/10 rounded-lg mr-3">
                   <MapPin className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-white">Geographic Location</h3>
              </div>
              <p className="text-slate-300 leading-relaxed">
                {data.location}
              </p>
            </div>
          </div>

          {/* Distinguishing Features */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6">
            <h3 className="font-semibold text-white mb-4 flex items-center">
              <Search className="w-4 h-4 mr-2 text-purple-400" />
              Distinguishing Features
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {data.features.map((feature, idx) => (
                <div key={idx} className="flex items-center p-3 bg-slate-950/50 rounded-lg border border-slate-800/50">
                  <div className="flex-shrink-0 w-2 h-2 rounded-full bg-purple-500 mr-3 shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
                  <span className="text-slate-300 text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};