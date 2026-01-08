import React, { lazy } from 'react';
import { Trash2 } from 'lucide-react';
import { Select } from './ui/Select';
import { Category } from '../hooks/useCategories';
import { Photo } from '../hooks/usePhotos';
interface ImageCardProps {
  photo: Photo;
  categories: Category[];
  onDelete: (id: string) => void;
  onCategoryChange: (id: string, categoryId: string) => void;
}
export function ImageCard({
  photo,
  categories,
  onDelete,
  onCategoryChange
}: ImageCardProps) {
  return <div className="group bg-card rounded-lg shadow-sm border border-border overflow-hidden">
      <div className="aspect-square w-full overflow-hidden bg-muted relative">
        <img src={photo.url} alt={photo.filename} className="w-full h-full object-cover transition-transform group-hover:scale-105" loading="lazy" />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
      </div>
      <div className="p-3 space-y-2">
        <div className="flex justify-between items-start">
          <p className="text-xs text-muted-foreground truncate flex-1" title={photo.filename}>
            {photo.filename}
          </p>
          <button onClick={() => onDelete(photo.id)} className="text-muted-foreground hover:text-destructive transition-colors" aria-label="Delete photo">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
        <Select value={photo.categoryId} onChange={e => onCategoryChange(photo.id, e.target.value)} options={categories.map(c => ({
        value: c.id,
        label: c.name
      }))} className="text-sm py-1 h-8" />
      </div>
    </div>;
}