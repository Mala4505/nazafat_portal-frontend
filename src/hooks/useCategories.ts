import { useState, useEffect } from 'react';
import { getStorageItem, setStorageItem } from '../utils/storage';
export interface Category {
  id: string;
  name: string;
}
const CATEGORIES_KEY = 'nazafat_categories';
const DEFAULT_CATEGORIES: Category[] = [{
  id: '1',
  name: 'General Cleaning'
}, {
  id: '2',
  name: 'Maintenance'
}, {
  id: '3',
  name: 'Waste Disposal'
}, {
  id: '4',
  name: 'Landscaping'
}];
export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  useEffect(() => {
    const stored = getStorageItem<Category[]>(CATEGORIES_KEY, DEFAULT_CATEGORIES);
    setCategories(stored);
  }, []);
  const saveCategories = (newCategories: Category[]) => {
    setCategories(newCategories);
    setStorageItem(CATEGORIES_KEY, newCategories);
  };
  const addCategory = (name: string) => {
    const newCategory: Category = {
      id: Date.now().toString(),
      name
    };
    saveCategories([...categories, newCategory]);
  };
  const updateCategory = (id: string, name: string) => {
    const updated = categories.map(cat => cat.id === id ? {
      ...cat,
      name
    } : cat);
    saveCategories(updated);
  };
  const deleteCategory = (id: string) => {
    const updated = categories.filter(cat => cat.id !== id);
    saveCategories(updated);
  };
  return {
    categories,
    addCategory,
    updateCategory,
    deleteCategory
  };
}