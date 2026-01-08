import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { UploadZone } from '../components/UploadZone';
import { ImagePreview } from '../components/ImagePreview';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useCategories } from '../hooks/useCategories';
import { usePhotos, Photo } from '../hooks/usePhotos';
import { getTodayDateString } from '../utils/dateHelpers';
interface PreviewImage {
  file: File;
  previewUrl: string;
  categoryId: string;
}
export function UploadPage() {
  const [selectedDate, setSelectedDate] = useState(getTodayDateString());
  const [images, setImages] = useState<PreviewImage[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const {
    categories
  } = useCategories();
  const {
    addPhotos
  } = usePhotos();
  const navigate = useNavigate();
  const handleFileSelect = (files: FileList | null) => {
    if (!files) return;
    const newImages: PreviewImage[] = Array.from(files).map(file => ({
      file,
      previewUrl: URL.createObjectURL(file),
      categoryId: '' // Default to empty, user must select
    }));
    setImages(prev => [...prev, ...newImages]);
  };
  const handleRemoveImage = (index: number) => {
    setImages(prev => {
      const newImages = [...prev];
      URL.revokeObjectURL(newImages[index].previewUrl);
      newImages.splice(index, 1);
      return newImages;
    });
  };
  const handleCategoryChange = (index: number, categoryId: string) => {
    setImages(prev => {
      const newImages = [...prev];
      newImages[index].categoryId = categoryId;
      return newImages;
    });
  };
  const handleUpload = async () => {
    if (images.length === 0) return;
    // Validate categories
    const unassigned = images.some(img => !img.categoryId);
    if (unassigned) {
      alert('Please select a category for all images');
      return;
    }
    setIsUploading(true);
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    // Convert to Photo objects (in real app, this would be backend response)
    const newPhotos: Photo[] = images.map(img => ({
      id: Math.random().toString(36).substr(2, 9),
      url: img.previewUrl,
      date: selectedDate,
      categoryId: img.categoryId,
      filename: img.file.name
    }));
    addPhotos(newPhotos);
    setIsUploading(false);
    navigate('/gallery');
  };
  return <Layout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-foreground">Upload Photos</h1>
          <div className="w-full sm:w-auto">
            <Input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} className="w-full sm:w-48" />
          </div>
        </div>
      </div>

      <UploadZone onFileSelect={handleFileSelect} />

      {images.length > 0 && <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">
              Selected Images ({images.length})
            </h2>
            <Button onClick={handleUpload} isLoading={isUploading} disabled={isUploading}>
              Upload All
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {images.map((image, index) => <ImagePreview key={index} index={index} image={image} categories={categories} onRemove={handleRemoveImage} onCategoryChange={handleCategoryChange} />)}
          </div>
        </div>}
    </Layout>;
}