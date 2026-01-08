import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { useCategories, Category } from '../hooks/useCategories';
export function CategoriesPage() {
  const {
    categories,
    addCategory,
    updateCategory,
    deleteCategory
  } = useCategories();
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCategoryName.trim()) {
      addCategory(newCategoryName.trim());
      setNewCategoryName('');
    }
  };
  const startEdit = (category: Category) => {
    setEditingId(category.id);
    setEditName(category.name);
  };
  const saveEdit = () => {
    if (editingId && editName.trim()) {
      updateCategory(editingId, editName.trim());
      setEditingId(null);
    }
  };
  const cancelEdit = () => {
    setEditingId(null);
    setEditName('');
  };
  return <Layout>
      <div className="max-w-2xl mx-auto space-y-8">
        <h1 className="text-2xl font-bold text-foreground">
          Manage Categories
        </h1>
        <Card className="p-6">
          <form onSubmit={handleAdd} className="flex gap-4">
            <Input placeholder="New category name" value={newCategoryName} onChange={e => setNewCategoryName(e.target.value)} className="flex-1" />
            <Button type="submit" disabled={!newCategoryName.trim()}>
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </form>
        </Card>
        <div className="space-y-4">
          {categories.map(category => <Card key={category.id} className="p-4 flex items-center justify-between">
              {editingId === category.id ? <>
                  <div className="flex-1 flex items-center gap-4">
                    <Input value={editName} onChange={e => setEditName(e.target.value)} className="flex-1" autoFocus />
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={saveEdit} className="p-2 text-green-600 hover:bg-green-50 rounded-full">
                      <Save className="w-4 h-4" />
                    </button>
                    <button onClick={cancelEdit} className="p-2 text-muted-foreground hover:bg-muted/10 rounded-full">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </> : <>
                  <span className="font-medium text-foreground">
                    {category.name}
                  </span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => startEdit(category)} className="p-2 text-primary hover:bg-primary/10 rounded-full">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => {
                if (confirm('Are you sure you want to delete this category?')) {
                  deleteCategory(category.id);
                }
              }} className="p-2 text-destructive hover:bg-destructive/10 rounded-full">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </>}
            </Card>)}
        </div>
      </div>
    </Layout>;
}