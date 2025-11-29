import React from 'react';
import { PixelSettings } from '../types';
import { Settings, Sliders, Palette, Zap, Download, RefreshCw, X } from 'lucide-react';

interface ControlPanelProps {
  settings: PixelSettings;
  updateSettings: (newSettings: Partial<PixelSettings>) => void;
  onDownload: () => void;
  onReset: () => void;
  hasImage: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ 
  settings, 
  updateSettings, 
  onDownload, 
  onReset,
  hasImage 
}) => {
  if (!hasImage) return null;

  return (
    <div className="w-full md:w-80 bg-slate-900 border-l border-slate-800 flex flex-col h-full overflow-y-auto">
      <div className="p-5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2 text-brand-500">
          <Settings size={20} />
          <h2 className="font-bold text-slate-100">参数设置</h2>
        </div>
        <button 
          onClick={onReset}
          className="text-slate-400 hover:text-red-400 transition-colors p-1"
          title="关闭 / 重置"
        >
          <X size={20} />
        </button>
      </div>

      <div className="p-6 space-y-8 flex-1">
        
        {/* Pixel Size */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Zap size={16} className="text-yellow-500" />
              像素颗粒大小
            </label>
            <span className="text-xs font-mono bg-slate-800 px-2 py-1 rounded text-slate-300">
              {settings.pixelSize}px
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="64"
            step="1"
            value={settings.pixelSize}
            onChange={(e) => updateSettings({ pixelSize: Number(e.target.value) })}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-500"
          />
          <p className="text-xs text-slate-500">数值越大，马赛克效果越明显。</p>
        </div>

        {/* Color Palette */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Palette size={16} className="text-purple-500" />
              色彩层级
            </label>
            <span className="text-xs font-mono bg-slate-800 px-2 py-1 rounded text-slate-300">
              {settings.colorPaletteSize}
            </span>
          </div>
          <input
            type="range"
            min="2"
            max="32"
            step="1"
            value={settings.colorPaletteSize}
            onChange={(e) => updateSettings({ colorPaletteSize: Number(e.target.value) })}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-500"
          />
          <p className="text-xs text-slate-500">降低画面中的色彩丰富度。</p>
        </div>

        {/* Contrast & Saturation */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
            <Sliders size={16} className="text-green-500" />
            图像增强
          </label>
          
          <div className="space-y-4 pt-2">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-xs text-slate-400">对比度</span>
                <span className="text-xs text-slate-500">{settings.contrast}</span>
              </div>
              <input
                type="range"
                min="-100"
                max="100"
                value={settings.contrast}
                onChange={(e) => updateSettings({ contrast: Number(e.target.value) })}
                className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-slate-500 hover:accent-slate-400"
              />
            </div>
            
            <div>
               <div className="flex justify-between mb-1">
                <span className="text-xs text-slate-400">饱和度</span>
                <span className="text-xs text-slate-500">{settings.saturation}</span>
              </div>
              <input
                type="range"
                min="-100"
                max="100"
                value={settings.saturation}
                disabled={settings.isGrayscale}
                onChange={(e) => updateSettings({ saturation: Number(e.target.value) })}
                className={`w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-slate-500 hover:accent-slate-400 ${settings.isGrayscale ? 'opacity-50 cursor-not-allowed' : ''}`}
              />
            </div>
          </div>
        </div>

        {/* Toggles */}
        <div className="space-y-3 pt-2">
          <label className="flex items-center gap-3 p-3 rounded-lg border border-slate-800 bg-slate-900 hover:bg-slate-800/50 cursor-pointer transition-colors">
            <input 
              type="checkbox" 
              checked={settings.isGrayscale}
              onChange={(e) => updateSettings({ isGrayscale: e.target.checked })}
              className="w-4 h-4 rounded border-gray-600 text-brand-500 focus:ring-brand-500 bg-slate-700"
            />
            <span className="text-sm font-medium text-slate-300">黑白模式</span>
          </label>
        </div>
      </div>

      <div className="p-5 border-t border-slate-800 bg-slate-900/50 space-y-3">
        <button 
          onClick={onDownload}
          className="w-full py-3 px-4 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-brand-900/20"
        >
          <Download size={20} />
          下载像素画
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;