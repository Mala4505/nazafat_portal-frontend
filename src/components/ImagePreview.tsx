import React from 'react';
import { X } from 'lucide-react';
import { Select } from './ui/Select';
import { Category } from '../hooks/useCategories';
interface PreviewImage {
  file: File;
  previewUrl: string;
  categoryId: string;
}
interface ImagePreviewProps {
  image: PreviewImage;
  index: number;
  categories: Category[];
  onRemove: (index: number) => void;
  onCategoryChange: (index: number, categoryId: string) => void;
}
export function ImagePreview({
  image,
  index,
  categories,
  onRemove,
  onCategoryChange
}: ImagePreviewProps) {
  return <div className="relative group bg-card rounded-lg shadow-sm border border-border overflow-hidden">
      <button type="button" onClick={() => onRemove(index)} className="absolute top-2 right-2 z-10 p-1 bg-card/90 rounded-full shadow-sm hover:bg-destructive/10 hover:text-destructive transition-colors" aria-label="Remove image">
        <X className="w-4 h-4" />
      </button>

      <div className="aspect-square w-full overflow-hidden bg-muted">
        <img src={image.previewUrl} alt={`Preview ${index + 1}`} className="w-full h-full object-cover" />
      </div>

      <div className="p-3">
        <p className="text-xs text-muted-foreground truncate mb-2" title={image.file.name}>
          {image.file.name}
        </p>
        <Select value={image.categoryId} onChange={e => onCategoryChange(index, e.target.value)} options={[{
        value: '',
        label: 'Select Category'
      }, ...categories.map(c => ({
        value: c.id,
        label: c.name
      }))]} className="text-sm py-1 h-8" />
      </div>
    </div>;
}