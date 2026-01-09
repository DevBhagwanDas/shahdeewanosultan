'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Trash2, Download, Upload } from 'lucide-react';

export default function BooksManagement() {
  const [books, setBooks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    titleEn: '',
    titleUr: '',
    titleSd: '',
    descriptionEn: '',
    descriptionUr: '',
    descriptionSd: '',
    pdfUrlEn: '',
    pdfUrlUr: '',
    pdfUrlSd: '',
    category: 'spiritual',
  });

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await fetch('/api/books?language=en');
      const data = await response.json();
      setBooks(data.books || []);
    } catch (error) {
      console.error('Failed to fetch books:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Create book entries for each language
      const languages = ['en', 'ur', 'sd'];
      
      for (const lang of languages) {
        const bookData = {
          title: formData[`title${lang.charAt(0).toUpperCase() + lang.slice(1)}`],
          description: formData[`description${lang.charAt(0).toUpperCase() + lang.slice(1)}`],
          pdfUrl: formData[`pdfUrl${lang.charAt(0).toUpperCase() + lang.slice(1)}`],
          category: formData.category,
          language: lang,
        };

        await fetch('/api/books', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(bookData),
        });
      }

      alert('Book added successfully in all languages!');
      setShowForm(false);
      setFormData({
        titleEn: '',
        titleUr: '',
        titleSd: '',
        descriptionEn: '',
        descriptionUr: '',
        descriptionSd: '',
        pdfUrlEn: '',
        pdfUrlUr: '',
        pdfUrlSd: '',
        category: 'spiritual',
      });
      fetchBooks();
    } catch (error) {
      alert('Failed to add book');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (bookId) => {
    if (!confirm('Are you sure you want to delete this book?')) return;

    try {
      await fetch(`/api/books?id=${bookId}`, {
        method: 'DELETE',
      });
      alert('Book deleted successfully');
      fetchBooks();
    } catch (error) {
      alert('Failed to delete book');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Books Management</h1>
          <p className="text-gray-600 mt-2">Manage books and PDF documents</p>
        </div>
        <Button
          onClick={() => setShowForm(!showForm)}
          className="bg-emerald-600 hover:bg-emerald-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add New Book
        </Button>
      </div>

      {/* Add Book Form */}
      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Book</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <Tabs defaultValue="en" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="en">English</TabsTrigger>
                  <TabsTrigger value="ur">Urdu</TabsTrigger>
                  <TabsTrigger value="sd">Sindhi</TabsTrigger>
                </TabsList>

                <TabsContent value="en" className="space-y-4">
                  <div>
                    <Label>Title (English)</Label>
                    <Input
                      value={formData.titleEn}
                      onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                      placeholder="Enter book title in English"
                      required
                    />
                  </div>
                  <div>
                    <Label>Description (English)</Label>
                    <Textarea
                      value={formData.descriptionEn}
                      onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })}
                      placeholder="Enter book description in English"
                      rows={4}
                    />
                  </div>
                  <div>
                    <Label>PDF URL (English)</Label>
                    <Input
                      value={formData.pdfUrlEn}
                      onChange={(e) => setFormData({ ...formData, pdfUrlEn: e.target.value })}
                      placeholder="https://example.com/book-en.pdf"
                      type="url"
                    />
                    <p className="text-xs text-gray-500 mt-1">Upload PDF to a file hosting service and paste the URL here</p>
                  </div>
                </TabsContent>

                <TabsContent value="ur" className="space-y-4">
                  <div>
                    <Label>Title (Urdu)</Label>
                    <Input
                      value={formData.titleUr}
                      onChange={(e) => setFormData({ ...formData, titleUr: e.target.value })}
                      placeholder="عنوان درج کریں"
                      dir="rtl"
                      required
                    />
                  </div>
                  <div>
                    <Label>Description (Urdu)</Label>
                    <Textarea
                      value={formData.descriptionUr}
                      onChange={(e) => setFormData({ ...formData, descriptionUr: e.target.value })}
                      placeholder="تفصیل درج کریں"
                      dir="rtl"
                      rows={4}
                    />
                  </div>
                  <div>
                    <Label>PDF URL (Urdu)</Label>
                    <Input
                      value={formData.pdfUrlUr}
                      onChange={(e) => setFormData({ ...formData, pdfUrlUr: e.target.value })}
                      placeholder="https://example.com/book-ur.pdf"
                      type="url"
                    />
                  </div>
                </TabsContent>

                <TabsContent value="sd" className="space-y-4">
                  <div>
                    <Label>Title (Sindhi)</Label>
                    <Input
                      value={formData.titleSd}
                      onChange={(e) => setFormData({ ...formData, titleSd: e.target.value })}
                      placeholder="عنوان لکو"
                      dir="rtl"
                      required
                    />
                  </div>
                  <div>
                    <Label>Description (Sindhi)</Label>
                    <Textarea
                      value={formData.descriptionSd}
                      onChange={(e) => setFormData({ ...formData, descriptionSd: e.target.value })}
                      placeholder="تفصیل لکو"
                      dir="rtl"
                      rows={4}
                    />
                  </div>
                  <div>
                    <Label>PDF URL (Sindhi)</Label>
                    <Input
                      value={formData.pdfUrlSd}
                      onChange={(e) => setFormData({ ...formData, pdfUrlSd: e.target.value })}
                      placeholder="https://example.com/book-sd.pdf"
                      type="url"
                    />
                  </div>
                </TabsContent>
              </Tabs>

              <div>
                <Label>Category</Label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  <option value="spiritual">Spiritual</option>
                  <option value="biography">Biography</option>
                  <option value="poetry">Poetry</option>
                  <option value="history">History</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="flex space-x-3">
                <Button type="submit" disabled={loading} className="bg-emerald-600 hover:bg-emerald-700">
                  {loading ? 'Adding...' : 'Add Book'}
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Books List */}
      <Card>
        <CardHeader>
          <CardTitle>All Books ({books.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {books.length === 0 ? (
            <div className="text-center py-12">
              <Upload className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-4 text-lg font-semibold text-gray-900">No books yet</h3>
              <p className="mt-2 text-gray-600">Get started by adding your first book</p>
            </div>
          ) : (
            <div className="space-y-4">
              {books.map((book) => (
                <div
                  key={book.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{book.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{book.description}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-1 rounded">
                        {book.category}
                      </span>
                      <span className="text-xs text-gray-500">
                        {new Date(book.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {book.pdfUrl && (
                      <a href={book.pdfUrl} target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </a>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(book.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
