import React, { useEffect, useRef, useState } from 'react';
import { PixelSettings } from '../types';
import { processImage } from '../utils/pixelUtils';
import { ZoomIn, ZoomOut, Maximize, Loader2 } from 'lucide-react';

interface PixelEditorProps {
  image: HTMLImageElement;
  settings: PixelSettings;
  onCanvasReady: (canvas: HTMLCanvasElement) => void;
}

const PixelEditor: React.FC<PixelEditorProps> = ({ image, settings, onCanvasReady }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [dimensions, setDimensions] = useState({ w: 0, h: 0 });
  const [isProcessing, setIsProcessing] = useState(false);

  // Initial setup for canvas dimensions
  useEffect(() => {
    if (canvasRef.current && image) {
      const canvas = canvasRef.current;
      
      const MAX_WIDTH = 2048;
      let w = image.width;
      let h = image.height;

      if (w > MAX_WIDTH) {
        const ratio = MAX_WIDTH / w;
        w = MAX_WIDTH;
        h = h * ratio;
      }

      // Update internal resolution
      canvas.width = w;
      canvas.height = h;
      setDimensions({ w, h });
      
      onCanvasReady(canvas);
      
      // Note: We don't call processImage here anymore to avoid duplication.
      // The second useEffect will pick up the change in dimensions/image and trigger processing.
    }
  }, [image, onCanvasReady]);

  // Handle image processing with debouncing and loading state
  useEffect(() => {
    const canvas = canvasRef.current;
    
    // Only process if we have valid dimensions and resources
    if (canvas && image && dimensions.w > 0 && dimensions.h > 0) {
      setIsProcessing(true);

      // Debounce the processing to keep UI responsive and show loader
      const timer = setTimeout(() => {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          processImage(ctx, image, settings, dimensions.w, dimensions.h);
        }
        setIsProcessing(false);
      }, 100); // 100ms delay acts as debounce for slider movements

      return () => clearTimeout(timer);
    }
  }, [settings, image, dimensions]);

  const handleZoom = (delta: number) => {
    setZoom(prev => Math.max(0.1, Math.min(5, prev + delta)));
  };

  const fitToScreen = () => {
    if (containerRef.current && dimensions.w > 0) {
      const container = containerRef.current;
      // Account for padding
      const availableWidth = container.clientWidth - 80;
      const availableHeight = container.clientHeight - 80;
      
      const scaleX = availableWidth / dimensions.w;
      const scaleY = availableHeight / dimensions.h;
      
      setZoom(Math.min(scaleX, scaleY, 1)); 
    }
  };

  // Auto fit when dimensions change (new image loaded)
  useEffect(() => {
     if (dimensions.w > 0) {
       fitToScreen();
     }
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dimensions]);

  return (
    <div className="flex-1 relative bg-slate-950 overflow-hidden flex flex-col">
      {/* Loading Overlay */}
      {isProcessing && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm transition-all duration-200">
          <div className="flex flex-col items-center gap-3 p-6 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl animate-in fade-in zoom-in duration-200">
            <Loader2 className="animate-spin text-brand-500" size={32} />
            <span className="text-sm font-medium text-slate-200 tracking-wide">正在处理...</span>
          </div>
        </div>
      )}

      {/* Toolbar */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-slate-800/90 backdrop-blur rounded-full px-4 py-2 flex items-center gap-4 z-40 shadow-xl border border-slate-700">
        <button onClick={() => handleZoom(-0.1)} className="p-1 hover:text-brand-400 transition-colors">
          <ZoomOut size={20} />
        </button>
        <span className="text-xs font-mono w-12 text-center select-none text-slate-300">{Math.round(zoom * 100)}%</span>
        <button onClick={() => handleZoom(0.1)} className="p-1 hover:text-brand-400 transition-colors">
          <ZoomIn size={20} />
        </button>
        <div className="w-px h-4 bg-slate-600 mx-1"></div>
        <button onClick={fitToScreen} className="p-1 hover:text-brand-400 transition-colors" title="适应屏幕">
          <Maximize size={18} />
        </button>
      </div>

      {/* Canvas Area */}
      <div 
        ref={containerRef}
        className="flex-1 flex items-center justify-center overflow-auto p-10 cursor-move active:cursor-grabbing bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-900 to-slate-950"
      >
        <div 
          style={{ 
            transform: `scale(${zoom})`, 
            transformOrigin: 'center',
            transition: 'transform 0.15s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
          className="shadow-2xl shadow-black relative"
        >
           {/* Checkerboard background for transparency */}
           <div className="absolute inset-0 bg-[url('https://media.discordapp.net/attachments/1113944673627095160/1148671383790407772/transparent-bg.png?width=500&height=500')] bg-repeat opacity-20 -z-10 rounded-sm"></div>
           <canvas 
             ref={canvasRef} 
             className="rounded-sm" 
             style={{ imageRendering: 'pixelated' }}
           />
        </div>
      </div>
    </div>
  );
};

export default PixelEditor;