import React, { useCallback } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  onImageLoad: (image: HTMLImageElement) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageLoad }) => {
  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          onImageLoad(img);
        };
        img.src = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  }, [onImageLoad]);

  return (
    <div className="flex flex-col items-center justify-center h-full p-6 text-center border-2 border-dashed border-slate-700 rounded-xl bg-slate-900/50 hover:bg-slate-900/80 transition-colors group cursor-pointer relative overflow-hidden">
      <input 
        type="file" 
        accept="image/*" 
        onChange={handleFileChange} 
        className="absolute inset-0 opacity-0 cursor-pointer z-10"
      />
      <div className="z-0 flex flex-col items-center gap-4">
        <div className="p-4 rounded-full bg-slate-800 text-brand-500 group-hover:scale-110 transition-transform duration-300">
          <Upload size={48} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-200">上传图片</h3>
          <p className="text-slate-400 mt-2">拖拽文件到此处或点击浏览</p>
          <p className="text-xs text-slate-500 mt-4 uppercase tracking-wider">支持 JPG, PNG, WEBP 格式</p>
        </div>
      </div>
    </div>
  );
};

export default ImageUploader;