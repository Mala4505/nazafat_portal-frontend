import React, { useCallback } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';
interface UploadZoneProps {
  onFileSelect: (files: FileList | null) => void;
}
export function UploadZone({
  onFileSelect
}: UploadZoneProps) {
  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);
  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onFileSelect(e.dataTransfer.files);
  }, [onFileSelect]);
  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onFileSelect(e.target.files);
  }, [onFileSelect]);
  return <div onDragOver={handleDragOver} onDrop={handleDrop} className="relative border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer group bg-card">
      <input type="file" multiple accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleFileInput} aria-label="Upload images" />
      <div className="space-y-4">
        <div className="flex justify-center">
          <div className="p-4 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
            <Upload className="w-8 h-8 text-primary" />
          </div>
        </div>
        <p className="text-lg font-medium text-foreground">
          Click to upload or drag and drop
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          SVG, PNG, JPG or GIF (max., 10 MB)
        </p>
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground/70">
          <ImageIcon className="w-4 h-4" />
          <span>Supports bulk upload</span>
        </div>
      </div>
    </div>;
}