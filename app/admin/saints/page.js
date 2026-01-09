'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Trash2, Users, Edit } from 'lucide-react';

const saintsList = [
  { id: 'saint1', nameEn: 'Hazrat Syed Sakhi Shah Deewano', order: 1 },
  { id: 'saint2', nameEn: 'Hazrat Syed Sakhi Ismail Shah', order: 2 },
  { id: 'saint3', nameEn: 'Faqir Abdul Qayoom Memon Aaziz', order: 3 },
  { id: 'saint4', nameEn: 'Faqir Dilshad Ali Mastano Dilber', order: 4 },
  { id: 'saint5', nameEn: 'Sahib Zada Faqir Ali Raza Momin Ali', order: 5 },
  { id: 'saint6', nameEn: 'Sindh Rani', order: 6 },
];

export default function SaintsManagement() {
  const [saints, setSaints] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    id: '',
    nameEn: '',
    nameUr: '',
    nameSd: '',
    titleEn: '',
    titleUr: '',
    titleSd: '',
    contentEn: '',
    contentUr: '',
    contentSd: '',
    pdfUrlEn: '',
    pdfUrlUr: '',
    pdfUrlSd: '',
    order: 1,
  });

  useEffect(() => {
    fetchSaints();
  }, []);

  const fetchSaints = async () => {
    try {
      const response = await fetch('/api/saints?language=en');
      const data = await response.json();
      setSaints(data.saints || []);
    } catch (error) {
      console.error('Failed to fetch saints:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const languages = ['en', 'ur', 'sd'];
      for (const lang of languages) {
        const langKey = lang.charAt(0).toUpperCase() + lang.slice(1);
        const saintData = {
          id: formData.id,
          name: formData[`name${langKey}`],
          title: formData[`title${langKey}`],
          content: formData[`content${langKey}`],
          pdfUrl: formData[`pdfUrl${langKey}`],
          order: formData.order,
          language: lang,
        };

        await fetch('/api/saints', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(saintData),
        });
      }

      alert('Saint profile added successfully in all languages!');
      setShowForm(false);
      resetForm();
      fetchSaints();
    } catch (error) {
      alert('Failed to add saint profile');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      id: '',
      nameEn: '',
      nameUr: '',
      nameSd: '',
      titleEn: '',
      titleUr: '',
      titleSd: '',
      contentEn: '',
      contentUr: '',
      contentSd: '',
      pdfUrlEn: '',
      pdfUrlUr: '',
      pdfUrlSd: '',
      order: saints.length + 1,
    });
    setEditingId(null);
  };

  const handleDelete = async (saintId) => {
    if (!confirm('Are you sure you want to delete this saint profile?')) return;
    try {
      await fetch(`/api/saints?id=${saintId}`, { method: 'DELETE' });
      alert('Saint profile deleted successfully');
      fetchSaints();
    } catch (error) {
      alert('Failed to delete saint profile');
    }
  };

  const loadPredefinedSaint = (saint) => {
    setFormData({
      ...formData,
      id: saint.id,
      nameEn: saint.nameEn,
      order: saint.order,
    });
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Saints Management</h1>
          <p className="text-gray-600 mt-2">Manage saint profiles in all languages</p>
        </div>
        <Button onClick={() => { setShowForm(!showForm); resetForm(); }} className="bg-emerald-600 hover:bg-emerald-700">
          <Plus className="mr-2 h-4 w-4" />
          Add Saint Profile
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Add/Edit Saint Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-3">Quick Select Predefined Saints</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {saintsList.map((saint) => (
                    <Button
                      key={saint.id}
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => loadPredefinedSaint(saint)}
                      className="text-xs"
                    >
                      {saint.nameEn}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Saint ID</Label>
                  <Input value={formData.id} onChange={(e) => setFormData({ ...formData, id: e.target.value })} placeholder="e.g., saint1" required />
                </div>
                <div>
                  <Label>Display Order</Label>
                  <Input type="number" value={formData.order} onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })} min="1" required />
                </div>
              </div>

              <Tabs defaultValue="en" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="en">English</TabsTrigger>
                  <TabsTrigger value="ur">Urdu</TabsTrigger>
                  <TabsTrigger value="sd">Sindhi</TabsTrigger>
                </TabsList>

                <TabsContent value="en" className="space-y-4">
                  <div>
                    <Label>Name (English)</Label>
                    <Input value={formData.nameEn} onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })} required />
                  </div>
                  <div>
                    <Label>Title (English)</Label>
                    <Input value={formData.titleEn} onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })} placeholder="e.g., The Spiritual Guide" />
                  </div>
                  <div>
                    <Label>Biography (English)</Label>
                    <Textarea value={formData.contentEn} onChange={(e) => setFormData({ ...formData, contentEn: e.target.value })} rows={6} />
                  </div>
                  <div>
                    <Label>PDF URL (English)</Label>
                    <Input value={formData.pdfUrlEn} onChange={(e) => setFormData({ ...formData, pdfUrlEn: e.target.value })} type="url" placeholder="https://example.com/saint-bio-en.pdf" />
                  </div>
                </TabsContent>

                <TabsContent value="ur" className="space-y-4">
                  <div>
                    <Label>Name (Urdu)</Label>
                    <Input value={formData.nameUr} onChange={(e) => setFormData({ ...formData, nameUr: e.target.value })} dir="rtl" required />
                  </div>
                  <div>
                    <Label>Title (Urdu)</Label>
                    <Input value={formData.titleUr} onChange={(e) => setFormData({ ...formData, titleUr: e.target.value })} dir="rtl" />
                  </div>
                  <div>
                    <Label>Biography (Urdu)</Label>
                    <Textarea value={formData.contentUr} onChange={(e) => setFormData({ ...formData, contentUr: e.target.value })} dir="rtl" rows={6} />
                  </div>
                  <div>
                    <Label>PDF URL (Urdu)</Label>
                    <Input value={formData.pdfUrlUr} onChange={(e) => setFormData({ ...formData, pdfUrlUr: e.target.value })} type="url" />
                  </div>
                </TabsContent>

                <TabsContent value="sd" className="space-y-4">
                  <div>
                    <Label>Name (Sindhi)</Label>
                    <Input value={formData.nameSd} onChange={(e) => setFormData({ ...formData, nameSd: e.target.value })} dir="rtl" required />
                  </div>
                  <div>
                    <Label>Title (Sindhi)</Label>
                    <Input value={formData.titleSd} onChange={(e) => setFormData({ ...formData, titleSd: e.target.value })} dir="rtl" />
                  </div>
                  <div>
                    <Label>Biography (Sindhi)</Label>
                    <Textarea value={formData.contentSd} onChange={(e) => setFormData({ ...formData, contentSd: e.target.value })} dir="rtl" rows={6} />
                  </div>
                  <div>
                    <Label>PDF URL (Sindhi)</Label>
                    <Input value={formData.pdfUrlSd} onChange={(e) => setFormData({ ...formData, pdfUrlSd: e.target.value })} type="url" />
                  </div>
                </TabsContent>
              </Tabs>

              <div className="flex space-x-3">
                <Button type="submit" disabled={loading} className="bg-emerald-600 hover:bg-emerald-700">
                  {loading ? 'Saving...' : 'Save Saint Profile'}
                </Button>
                <Button type="button" variant="outline" onClick={() => { setShowForm(false); resetForm(); }}>Cancel</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>All Saints ({saints.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {saints.length === 0 ? (
            <div className="text-center py-12">
              <Users className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-4 text-lg font-semibold text-gray-900">No saint profiles yet</h3>
              <p className="mt-2 text-gray-600">Get started by adding saint profiles</p>
            </div>
          ) : (
            <div className="space-y-4">
              {saints.map((saint) => (
                <div key={saint.id} className="flex items-start justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="bg-emerald-100 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-emerald-800 font-bold">{saint.order}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 text-lg">{saint.name}</h3>
                      {saint.title && <p className="text-sm text-emerald-600">{saint.title}</p>}
                      <p className="text-sm text-gray-600 mt-1 line-clamp-2">{saint.content}</p>
                      {saint.pdfUrl && (
                        <a href={saint.pdfUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 mt-2 inline-block">
                          View PDF →
                        </a>
                      )}
                    </div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => handleDelete(saint.id)} className="text-red-600 hover:text-red-700">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
