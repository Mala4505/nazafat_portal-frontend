import React, { useState } from 'react';
import { Download, Share2, Folder } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { ReportPreview } from '../components/ReportPreview';
import { useCategories } from '../hooks/useCategories';
import { usePhotos } from '../hooks/usePhotos';
import { getTodayDateString } from '../utils/dateHelpers';
export function ReportsPage() {
  const [selectedDate, setSelectedDate] = useState(getTodayDateString());
  const {
    categories
  } = useCategories();
  const {
    photos
  } = usePhotos();
  const filteredPhotos = photos.filter(p => p.date === selectedDate);
  const handleExport = () => {
    alert('This would generate and download a PDF in a real application.');
  };
  const handleShare = () => {
    alert('This would generate a shareable link in a real application.');
  };
  return <Layout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-foreground">Daily Reports</h1>
          <div className="flex flex-col sm:flex-row gap-4">
            <Input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} className="w-full sm:w-48" />
            <Button onClick={handleExport} variant="secondary">
              <Download className="w-4 h-4 mr-2" />
              Export PDF
            </Button>
            <Button onClick={handleShare} variant="outline">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        <ReportPreview categories={categories} photos={filteredPhotos} />

        <div className="mt-12 border-t border-border pt-8">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Past Reports Archive
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[1, 2, 3].map(i => <a key={i} href="#" className="flex items-center p-4 bg-card border border-border rounded-lg hover:border-primary hover:shadow-sm transition-all group" onClick={e => {
            e.preventDefault();
          }}>
                <div className="p-3 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
                  <Folder className="w-6 h-6 text-primary" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-foreground">
                    January 2025
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Google Drive Folder
                  </p>
                </div>
              </a>)}
          </div>
        </div>
      </div>
    </Layout>;
}