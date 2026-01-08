import React from 'react';
import { Select } from './ui/Select';
import { Input } from './ui/Input';
import { Category } from '../hooks/useCategories';
interface FilterPanelProps {
  categories: Category[];
  selectedCategory: string;
  startDate: string;
  endDate: string;
  onCategoryChange: (value: string) => void;
  onStartDateChange: (value: string) => void;
  onEndDateChange: (value: string) => void;
}
export function FilterPanel({
  categories,
  selectedCategory,
  startDate,
  endDate,
  onCategoryChange,
  onStartDateChange,
  onEndDateChange
}: FilterPanelProps) {
  return <div className="bg-card p-4 rounded-lg shadow-sm border border-border space-y-4 md:space-y-0 md:flex md:items-end md:gap-4">
      <div className="flex-1">
        <Select label="Category" value={selectedCategory} onChange={e => onCategoryChange(e.target.value)} options={[{
        value: '',
        label: 'All Categories'
      }, ...categories.map(c => ({
        value: c.id,
        label: c.name
      }))]} />
      </div>
      <div className="flex-1">
        <Input type="date" label="From" value={startDate} onChange={e => onStartDateChange(e.target.value)} />
      </div>
      <div className="flex-1">
        <Input type="date" label="To" value={endDate} onChange={e => onEndDateChange(e.target.value)} />
      </div>
    </div>;
}