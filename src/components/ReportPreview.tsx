import React from 'react';
import { Category } from '../hooks/useCategories';
import { Photo } from '../hooks/usePhotos';
import { formatDate } from '../utils/dateHelpers';
interface ReportPreviewProps {
  categories: Category[];
  photos: Photo[];
}
export function ReportPreview({
  categories,
  photos
}: ReportPreviewProps) {
  const photosByCategory = categories.reduce<Record<string, Photo[]>>((acc, category) => {
    const categoryPhotos = photos.filter(p => p.categoryId === category.id);
    if (categoryPhotos.length > 0) {
      acc[category.id] = categoryPhotos;
    }
    return acc;
  }, {});
  if (Object.keys(photosByCategory).length === 0) {
    return <div className="text-center py-12 bg-card rounded-lg border border-border">
        <p className="text-muted-foreground">
          No photos found for this report.
        </p>
      </div>;
  }
  return <div className="bg-card p-8 rounded-lg shadow-lg border border-border max-w-4xl mx-auto">
      <div className="text-center mb-8 border-b border-border pb-6">
        <h1 className="text-3xl font-bold text-foreground">
          Nazafat Khidmat Report
        </h1>
        <p className="text-muted-foreground mt-2">
          Generated on {formatDate(new Date().toISOString())}
        </p>
      </div>

      {categories.map(category => {
      const categoryPhotos = photosByCategory[category.id];
      if (!categoryPhotos) return null;
      return <div key={category.id} className="mb-8 break-inside-avoid">
            <h2 className="text-xl font-bold text-foreground mb-4 border-l-4 border-primary pl-3">
              {category.name}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {categoryPhotos.map(photo => <div key={photo.id} className="space-y-1">
                  <div className="aspect-square rounded-lg overflow-hidden border border-border">
                    <img src={photo.url} alt={photo.filename} className="w-full h-full object-cover" />
                  </div>
                  <p className="text-xs text-muted-foreground text-center">
                    {formatDate(photo.date)}
                  </p>
                </div>)}
            </div>
          </div>;
    })}
    </div>;
}