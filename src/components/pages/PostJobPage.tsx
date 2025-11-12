import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { toast } from 'sonner';

export function PostJobPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    requirements: '',
    responsibilities: '',
    benefits: '',
    location: '',
    type: '',
    salaryMin: '',
    salaryMax: '',
    deadline: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description || !formData.location || !formData.type) {
      toast.error('Mohon lengkapi field yang diperlukan');
      return;
    }

    toast.success('Lowongan berhasil diposting!');
    navigate('/manage-applications');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-pink-900 mb-6">Posting Lowongan Kerja</h1>

        <Card className="border-pink-100">
          <CardHeader>
            <CardTitle className="text-pink-900">Informasi Lowongan</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Job Title */}
              <div>
                <Label htmlFor="title">Judul Posisi *</Label>
                <Input
                  id="title"
                  placeholder="e.g., Frontend Developer"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="border-pink-200"
                  required
                />
              </div>

              {/* Job Type & Location */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="type">Tipe Pekerjaan *</Label>
                  <Select 
                    value={formData.type} 
                    onValueChange={(value) => setFormData({ ...formData, type: value })}
                  >
                    <SelectTrigger className="border-pink-200">
                      <SelectValue placeholder="Pilih tipe" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Full-time">Full-time</SelectItem>
                      <SelectItem value="Part-time">Part-time</SelectItem>
                      <SelectItem value="Contract">Contract</SelectItem>
                      <SelectItem value="Freelance">Freelance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="location">Lokasi *</Label>
                  <Input
                    id="location"
                    placeholder="e.g., Jakarta"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="border-pink-200"
                    required
                  />
                </div>
              </div>

              {/* Salary Range */}
              <div>
                <Label>Range Gaji (Rp)</Label>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    placeholder="Min"
                    type="number"
                    value={formData.salaryMin}
                    onChange={(e) => setFormData({ ...formData, salaryMin: e.target.value })}
                    className="border-pink-200"
                  />
                  <Input
                    placeholder="Max"
                    type="number"
                    value={formData.salaryMax}
                    onChange={(e) => setFormData({ ...formData, salaryMax: e.target.value })}
                    className="border-pink-200"
                  />
                </div>
              </div>

              {/* Deadline */}
              <div>
                <Label htmlFor="deadline">Batas Waktu Melamar</Label>
                <Input
                  id="deadline"
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  className="border-pink-200"
                />
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description">Deskripsi Pekerjaan *</Label>
                <Textarea
                  id="description"
                  placeholder="Jelaskan tentang posisi ini..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="border-pink-200"
                  rows={4}
                  required
                />
              </div>

              {/* Requirements */}
              <div>
                <Label htmlFor="requirements">Persyaratan</Label>
                <Textarea
                  id="requirements"
                  placeholder="Tuliskan persyaratan, satu per baris..."
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  className="border-pink-200"
                  rows={4}
                />
                <p className="text-xs text-gray-500 mt-1">Pisahkan setiap persyaratan dengan enter/baris baru</p>
              </div>

              {/* Responsibilities */}
              <div>
                <Label htmlFor="responsibilities">Tanggung Jawab</Label>
                <Textarea
                  id="responsibilities"
                  placeholder="Tuliskan tanggung jawab, satu per baris..."
                  value={formData.responsibilities}
                  onChange={(e) => setFormData({ ...formData, responsibilities: e.target.value })}
                  className="border-pink-200"
                  rows={4}
                />
              </div>

              {/* Benefits */}
              <div>
                <Label htmlFor="benefits">Benefit & Fasilitas</Label>
                <Textarea
                  id="benefits"
                  placeholder="Tuliskan benefit, satu per baris..."
                  value={formData.benefits}
                  onChange={(e) => setFormData({ ...formData, benefits: e.target.value })}
                  className="border-pink-200"
                  rows={4}
                />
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
                  Posting Lowongan
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
