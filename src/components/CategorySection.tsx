import React from 'react';
import { Category } from '../hooks/useCategories';
import { Photo } from '../hooks/usePhotos';
import { ImageCard } from './ImageCard';
interface CategorySectionProps {
  category: Category;
  photos: Photo[];
  allCategories: Category[];
  onDeletePhoto: (id: string) => void;
  onUpdatePhotoCategory: (id: string, categoryId: string) => void;
}
export function CategorySection({
  category,
  photos,
  allCategories,
  onDeletePhoto,
  onUpdatePhotoCategory
}: CategorySectionProps) {
  if (photos.length === 0) return null;
  return <section className="mb-8">
      <div className="flex items-center justify-between mb-4 border-b border-border pb-2">
        <h2 className="text-xl font-bold text-foreground">{category.name}</h2>
        <span className="text-sm text-muted-foreground">
          {photos.length}
          {photos.length === 1 ? 'photo' : 'photos'}
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {photos.map(photo => <ImageCard key={photo.id} photo={photo} categories={allCategories} onDelete={onDeletePhoto} onCategoryChange={onUpdatePhotoCategory} />)}
      </div>
    </section>;
}