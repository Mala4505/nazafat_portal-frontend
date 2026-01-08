import { useState, useEffect } from 'react';
import { getStorageItem, setStorageItem } from '../utils/storage';
export interface Photo {
  id: string;
  url: string;
  date: string;
  categoryId: string;
  filename: string;
}
const PHOTOS_KEY = 'nazafat_photos';
export function usePhotos() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const stored = getStorageItem<Photo[]>(PHOTOS_KEY, []);
    setPhotos(stored);
    setIsLoading(false);
  }, []);
  const savePhotos = (newPhotos: Photo[]) => {
    setPhotos(newPhotos);
    setStorageItem(PHOTOS_KEY, newPhotos);
  };
  const addPhotos = (newPhotos: Photo[]) => {
    savePhotos([...photos, ...newPhotos]);
  };
  const deletePhoto = (id: string) => {
    const updated = photos.filter(p => p.id !== id);
    savePhotos(updated);
  };
  const updatePhotoCategory = (id: string, categoryId: string) => {
    const updated = photos.map(p => p.id === id ? {
      ...p,
      categoryId
    } : p);
    savePhotos(updated);
  };
  return {
    photos,
    isLoading,
    addPhotos,
    deletePhoto,
    updatePhotoCategory
  };
}