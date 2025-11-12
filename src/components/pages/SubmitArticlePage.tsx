import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { FileText, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export function SubmitArticlePage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    excerpt: '',
    content: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.category || !formData.excerpt || !formData.content) {
      toast.error('Mohon lengkapi semua field');
      return;
    }

    toast.success('Artikel berhasil disubmit untuk review Admin');
    navigate('/manage-applications');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <Card className="border-pink-100">
          <CardHeader>
            <CardTitle className="text-pink-900 flex items-center gap-2">
              <FileText className="w-6 h-6 text-pink-600" />
              Submit Artikel untuk Review
            </CardTitle>
            <CardDescription>
              Bagikan knowledge dan expertise perusahaan Anda dengan komunitas GirlBoss. 
              Artikel akan ditinjau oleh Admin sebelum dipublikasikan.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="title">Judul Artikel *</Label>
                <Input
                  id="title"
                  placeholder="e.g., Tips Membangun Karir di Industri Tech"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="border-pink-200"
                  required
                />
              </div>

              <div>
                <Label htmlFor="category">Kategori *</Label>
                <Select 
                  value={formData.category} 
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger className="border-pink-200">
                    <SelectValue placeholder="Pilih kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Interview Tips">Interview Tips</SelectItem>
                    <SelectItem value="Salary Negotiation">Salary Negotiation</SelectItem>
                    <SelectItem value="Work-Life Balance">Work-Life Balance</SelectItem>
                    <SelectItem value="Career Development">Career Development</SelectItem>
                    <SelectItem value="Industry Insights">Industry Insights</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="excerpt">Ringkasan Artikel *</Label>
                <Textarea
                  id="excerpt"
                  placeholder="Ringkasan singkat artikel Anda (max 200 karakter)"
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  className="border-pink-200"
                  rows={3}
                  maxLength={200}
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formData.excerpt.length}/200 karakter
                </p>
              </div>

              <div>
                <Label htmlFor="content">Konten Artikel *</Label>
                <Textarea
                  id="content"
                  placeholder="Tulis konten artikel Anda di sini... Gunakan paragraf yang jelas dan struktur yang mudah dibaca."
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="border-pink-200"
                  rows={15}
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Minimal 300 kata. Pastikan konten original dan berkualitas tinggi.
                </p>
              </div>

              {/* Guidelines */}
              <div className="bg-pink-50 border border-pink-200 rounded-lg p-4">
                <h4 className="text-pink-900 mb-2 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  Panduan Penulisan Artikel
                </h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Konten harus original dan bukan hasil copy-paste</li>
                  <li>• Fokus pada memberikan value dan insights yang bermanfaat</li>
                  <li>• Gunakan bahasa yang profesional namun mudah dipahami</li>
                  <li>• Sertakan contoh konkret jika memungkinkan</li>
                  <li>• Artikel akan ditinjau dalam 2-3 hari kerja</li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button 
                  type="button"
                  variant="outline" 
                  onClick={() => navigate('/manage-applications')}
                  className="flex-1"
                >
                  Batal
                </Button>
                <Button 
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
                >
                  Submit untuk Review
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
