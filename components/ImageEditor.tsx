
import React, { useRef } from 'react';
import { AspectRatio, ImageSize } from '../types';

interface ImageEditorProps {
  prompt: string;
  setPrompt: (v: string) => void;
  aspectRatio: AspectRatio;
  setAspectRatio: (v: AspectRatio) => void;
  imageSize: ImageSize;
  setImageSize: (v: ImageSize) => void;
  highQuality: boolean;
  setHighQuality: (v: boolean) => void;
  sourceImage?: string;
  onClearSource: () => void;
  onGenerate: () => void;
  isLoading: boolean;
  error: string | null;
}

const ImageEditor: React.FC<ImageEditorProps> = ({
  prompt, setPrompt,
  aspectRatio, setAspectRatio,
  imageSize, setImageSize,
  highQuality, setHighQuality,
  sourceImage, onClearSource,
  onGenerate, isLoading, error
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        // setSourceImage logic is passed via App
        // In this implementation, we handle the UI locally and assume it sets the app state
      };
      reader.readAsDataURL(file);
    }
  };

  const aspectRatios: AspectRatio[] = ["1:1", "3:4", "4:3", "9:16", "16:9"];
  const imageSizes: ImageSize[] = ["1K", "2K", "4K"];

  return (
    <div className="bg-slate-900/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-800 shadow-2xl space-y-6">
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-slate-400 flex items-center justify-between">
          Prompt
          <span className="text-xs text-slate-600">Be descriptive for best results</span>
        </label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="A futuristic city with neon lights, raining, cinematic lighting, 8k resolution..."
          className="w-full h-32 bg-slate-950 border border-slate-800 rounded-xl p-4 text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Source Image / Edit Mode */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-slate-400">Edit Source (Optional)</label>
          <div 
            className={`relative rounded-xl border-2 border-dashed transition-all h-40 flex flex-col items-center justify-center cursor-pointer overflow-hidden ${sourceImage ? 'border-blue-500/50 bg-blue-500/5' : 'border-slate-800 hover:border-slate-700 bg-slate-950'}`}
            onClick={() => !sourceImage && fileInputRef.current?.click()}
          >
            {sourceImage ? (
              <>
                <img src={sourceImage} alt="Source" className="w-full h-full object-cover" />
                <button 
                  onClick={(e) => { e.stopPropagation(); onClearSource(); }}
                  className="absolute top-2 right-2 bg-red-500/80 hover:bg-red-500 text-white p-1.5 rounded-full backdrop-blur-sm transition-colors"
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </>
            ) : (
              <div className="text-center p-4">
                <i className="fa-solid fa-cloud-arrow-up text-2xl text-slate-600 mb-2"></i>
                <p className="text-xs text-slate-500">Click to upload image to modify</p>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = () => {
                    const img = new Image();
                    img.src = reader.result as string;
                    img.onload = () => {
                      // Using a hidden canvas to resize/compress if needed
                      const canvas = document.createElement('canvas');
                      const ctx = canvas.getContext('2d');
                      const maxDim = 1024;
                      let w = img.width;
                      let h = img.height;
                      if (w > h) {
                        if (w > maxDim) { h = Math.floor(h * (maxDim / w)); w = maxDim; }
                      } else {
                        if (h > maxDim) { w = Math.floor(w * (maxDim / h)); h = maxDim; }
                      }
                      canvas.width = w;
                      canvas.height = h;
                      ctx?.drawImage(img, 0, 0, w, h);
                      // Trigger the state update in App component
                      const event = new CustomEvent('setSourceImage', { detail: canvas.toDataURL('image/png') });
                      window.dispatchEvent(event);
                    };
                  };
                  reader.readAsDataURL(file);
                }
              }}
              className="hidden" 
              accept="image/*" 
            />
          </div>
        </div>

        {/* Options */}
        <div className="space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-medium text-slate-400">Aspect Ratio</label>
            <div className="flex flex-wrap gap-2">
              {aspectRatios.map(ratio => (
                <button
                  key={ratio}
                  onClick={() => setAspectRatio(ratio)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${aspectRatio === ratio ? 'bg-blue-600 border-blue-500 text-white' : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'}`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${highQuality ? 'bg-amber-500/20 text-amber-500' : 'bg-slate-800 text-slate-600'}`}>
                <i className="fa-solid fa-crown"></i>
              </div>
              <div>
                <p className="text-sm font-medium">High Quality</p>
                <p className="text-[10px] text-slate-500">Gemini 3 Pro + 4K support</p>
              </div>
            </div>
            <button
              onClick={() => setHighQuality(!highQuality)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${highQuality ? 'bg-blue-600' : 'bg-slate-700'}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${highQuality ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>

          {highQuality && (
            <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
              <label className="text-sm font-medium text-slate-400">Output Resolution</label>
              <div className="flex gap-2">
                {imageSizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setImageSize(size)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-medium border transition-all ${imageSize === size ? 'bg-blue-600 border-blue-500 text-white' : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-sm flex items-start gap-3">
          <i className="fa-solid fa-triangle-exclamation mt-0.5"></i>
          <span>{error}</span>
        </div>
      )}

      <button
        onClick={onGenerate}
        disabled={isLoading || (!prompt.trim() && !sourceImage)}
        className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all ${isLoading || (!prompt.trim() && !sourceImage) ? 'bg-slate-800 text-slate-600 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-xl shadow-blue-500/20 active:scale-[0.98]'}`}
      >
        {isLoading ? (
          <>
            <i className="fa-solid fa-spinner fa-spin"></i>
            Creating Magic...
          </>
        ) : (
          <>
            <i className="fa-solid fa-sparkles"></i>
            {sourceImage ? 'Modify Image' : 'Generate Masterpiece'}
          </>
        )}
      </button>

      {isLoading && (
        <div className="text-center space-y-2 animate-pulse">
          <p className="text-xs text-blue-400 font-medium">Lumina is processing your request</p>
          <p className="text-[10px] text-slate-500">Gemini models are crafting your high-fidelity pixels. This may take a moment...</p>
        </div>
      )}
    </div>
  );
};

// Hook into App state from custom event inside ImageEditor
// This is a pattern to handle the sourceImage update from the file input within the editor back to App
const ImageEditorBridge: React.FC<ImageEditorProps> = (props) => {
  React.useEffect(() => {
    const handleSetSource = (e: any) => {
      // We'll need to pass the actual setSourceImage function from App
      // This is a simplification for the demo structure
      const appSetSource = (window as any).__LUMINA_SET_SOURCE;
      if (appSetSource) appSetSource(e.detail);
    };
    window.addEventListener('setSourceImage', handleSetSource);
    return () => window.removeEventListener('setSourceImage', handleSetSource);
  }, []);

  return <ImageEditor {...props} />;
};

export default ImageEditorBridge;
