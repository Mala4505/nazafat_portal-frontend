import React, { useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { CategorySection } from '../components/CategorySection';
import { SearchBar } from '../components/SearchBar';
import { FilterPanel } from '../components/FilterPanel';
import { useCategories } from '../hooks/useCategories';
import { usePhotos } from '../hooks/usePhotos';
import { Skeleton } from '../components/ui/Skeleton';
export function GalleryPage() {
  const {
    categories
  } = useCategories();
  const {
    photos,
    isLoading,
    deletePhoto,
    updatePhotoCategory
  } = usePhotos();
  // Search and filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  if (isLoading) {
    return <Layout>
        <div className="space-y-8">
          <Skeleton className="h-8 w-48" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => <Skeleton key={i} className="aspect-square rounded-lg" />)}
          </div>
        </div>
      </Layout>;
  }
  // Filter photos based on search and filters
  const filteredPhotos = photos.filter(photo => {
    const matchesSearch = photo.filename.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? photo.categoryId === selectedCategory : true;
    const matchesStartDate = startDate ? photo.date >= startDate : true;
    const matchesEndDate = endDate ? photo.date <= endDate : true;
    return matchesSearch && matchesCategory && matchesStartDate && matchesEndDate;
  });
  const photosByCategory = categories.map(category => ({
    category,
    photos: filteredPhotos.filter(p => p.categoryId === category.id)
  }));
  const unassignedPhotos = filteredPhotos.filter(p => !categories.find(c => c.id === p.categoryId));
  const hasActiveFilters = searchQuery || selectedCategory || startDate || endDate;
  const totalFilteredPhotos = filteredPhotos.length;
  return <Layout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-foreground">Photo Gallery</h1>

        {/* Search and Filter Section */}
        <div className="space-y-4">
          <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Search by filename..." />
          <FilterPanel categories={categories} selectedCategory={selectedCategory} startDate={startDate} endDate={endDate} onCategoryChange={setSelectedCategory} onStartDateChange={setStartDate} onEndDateChange={setEndDate} />
        </div>

        {/* Results count when filters are active */}
        {hasActiveFilters && <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {totalFilteredPhotos}{' '}
              {totalFilteredPhotos === 1 ? 'photo' : 'photos'}
            </p>
            <button onClick={() => {
          setSearchQuery('');
          setSelectedCategory('');
          setStartDate('');
          setEndDate('');
        }} className="text-sm text-primary hover:text-primary/80 font-medium">
              Clear filters
            </button>
          </div>}

        {photos.length === 0 ? <div className="text-center py-12 bg-card rounded-lg border border-border">
            <p className="text-muted-foreground">No photos uploaded yet.</p>
          </div> : filteredPhotos.length === 0 ? <div className="text-center py-12 bg-card rounded-lg border border-border">
            <p className="text-muted-foreground">
              No photos found matching your criteria.
            </p>
          </div> : <div className="space-y-8">
            {photosByCategory.map(({
          category,
          photos
        }) => <CategorySection key={category.id} category={category} photos={photos} allCategories={categories} onDeletePhoto={deletePhoto} onUpdatePhotoCategory={updatePhotoCategory} />)}
            {unassignedPhotos.length > 0 && <CategorySection category={{
          id: 'unassigned',
          name: 'Unassigned'
        }} photos={unassignedPhotos} allCategories={categories} onDeletePhoto={deletePhoto} onUpdatePhotoCategory={updatePhotoCategory} />}
          </div>}
      </div>
    </Layout>;
}