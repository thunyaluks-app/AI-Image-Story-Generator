
import React from 'react';
import { GeneratedImage } from '../types';

interface SidebarProps {
  history: GeneratedImage[];
  onDelete: (id: string) => void;
  onSelect: (url: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ history, onDelete, onSelect }) => {
  return (
    <aside className="w-full lg:w-80 bg-slate-900/50 border-b lg:border-r border-slate-800 p-6 overflow-y-auto max-h-[40vh] lg:max-h-screen">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <i className="fa-solid fa-images text-blue-400"></i>
          Your Studio
        </h2>
        <span className="text-xs bg-slate-800 text-slate-400 px-2 py-1 rounded-full">
          {history.length} items
        </span>
      </div>

      <div className="space-y-4">
        {history.length === 0 ? (
          <div className="text-center py-12 px-4">
            <div className="w-12 h-12 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-cloud-upload text-slate-600"></i>
            </div>
            <p className="text-slate-500 text-sm">No generations yet. Start by typing a prompt!</p>
          </div>
        ) : (
          history.map(img => (
            <div key={img.id} className="group relative bg-slate-800/40 rounded-lg p-2 transition-all hover:bg-slate-800">
              <div className="flex gap-3">
                <img 
                  src={img.url} 
                  alt="" 
                  className="w-16 h-16 rounded object-cover cursor-pointer flex-shrink-0"
                  onClick={() => onSelect(img.url)}
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {img.prompt || "Generated Image"}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">
                      {new Date(img.timestamp).toLocaleDateString()}
                    </span>
                    <button 
                      onClick={() => onDelete(img.id)}
                      className="text-slate-600 hover:text-red-400 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <i className="fa-solid fa-trash-can text-[10px]"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-8 pt-8 border-t border-slate-800">
        <div className="bg-gradient-to-br from-indigo-500/10 to-blue-500/10 rounded-xl p-4 border border-blue-500/20">
          <h3 className="text-sm font-medium text-blue-300 mb-2">Pro Tip</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Toggle "High Quality" for Gemini 3 Pro power. Perfect for detailed 4K assets and complex spatial reasoning.
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
