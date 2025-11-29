import React, { useState, useCallback } from 'react';
import ImageUploader from './components/ImageUploader';
import PixelEditor from './components/PixelEditor';
import ControlPanel from './components/ControlPanel';
import { PixelSettings, DEFAULT_SETTINGS } from './types';
import { Wand2 } from 'lucide-react';

const App: React.FC = () => {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [settings, setSettings] = useState<PixelSettings>(DEFAULT_SETTINGS);
  const [canvasRef, setCanvasRef] = useState<HTMLCanvasElement | null>(null);

  const handleImageLoad = (img: HTMLImageElement) => {
    setImage(img);
    setSettings(DEFAULT_SETTINGS); // Reset settings on new image
  };

  const handleSettingsUpdate = (newSettings: Partial<PixelSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const handleDownload = useCallback(() => {
    if (canvasRef) {
      const link = document.createElement('a');
      link.download = `pixel-art-${Date.now()}.png`;
      link.href = canvasRef.toDataURL('image/png');
      link.click();
    }
  }, [canvasRef]);

  const handleReset = () => {
    setImage(null);
    setCanvasRef(null);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-950 text-slate-200">
      {/* Header */}
      <header className="h-16 border-b border-slate-800 bg-slate-950 flex items-center justify-between px-6 z-10">
        <div className="flex items-center gap-3">
          <div className="bg-brand-600 p-2 rounded-lg">
            <Wand2 size={24} className="text-white" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            PixelGen 像素生成器 <span className="text-xs font-normal text-slate-500 border border-slate-700 px-2 py-0.5 rounded ml-2">测试版</span>
          </h1>
        </div>
        <div className="text-sm text-slate-500 hidden sm:block">
           客户端本地处理 • 保护隐私 • 无需上传
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {image ? (
          <>
            <PixelEditor 
              image={image} 
              settings={settings}
              onCanvasReady={setCanvasRef}
            />
            <ControlPanel 
              settings={settings}
              updateSettings={handleSettingsUpdate}
              onDownload={handleDownload}
              onReset={handleReset}
              hasImage={!!image}
            />
          </>
        ) : (
          <div className="flex-1 p-8 flex items-center justify-center">
            <div className="max-w-2xl w-full h-96">
              <ImageUploader onImageLoad={handleImageLoad} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;