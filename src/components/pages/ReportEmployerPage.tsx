import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Input } from '../ui/input';
import { AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export function ReportEmployerPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    employer: '',
    category: '',
    description: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.employer || !formData.category || !formData.description) {
      toast.error('Mohon lengkapi semua field');
      return;
    }

    toast.success('Laporan berhasil dikirim. Tim kami akan meninjau laporan Anda.');
    navigate('/');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <Card className="border-pink-100">
          <CardHeader>
            <CardTitle className="text-pink-900 flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-pink-600" />
              Laporkan Employer
            </CardTitle>
            <CardDescription>
              Laporkan jika Anda menemukan perilaku yang tidak pantas, penipuan, atau pelanggaran lainnya. 
              Semua laporan akan ditinjau secara rahasia oleh tim kami.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Select Employer */}
              <div>
                <Label htmlFor="employer">Pilih Employer yang Dilaporkan *</Label>
                <Input
                  id="employer"
                  placeholder="Masukkan nama perusahaan..."
                  value={formData.employer}
                  onChange={(e) => setFormData({ ...formData, employer: e.target.value })}
                  className="border-pink-200"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Ketik nama perusahaan atau employer yang ingin Anda laporkan
                </p>
              </div>

              {/* Category */}
              <div>
                <Label htmlFor="category">Kategori Laporan *</Label>
                <Select 
                  value={formData.category} 
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger className="border-pink-200">
                    <SelectValue placeholder="Pilih kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="harassment">Pelecehan atau Diskriminasi</SelectItem>
                    <SelectItem value="misleading">Informasi Lowongan Menyesatkan</SelectItem>
                    <SelectItem value="scam">Penipuan atau Scam</SelectItem>
                    <SelectItem value="unprofessional">Perilaku Tidak Profesional</SelectItem>
                    <SelectItem value="payment">Masalah Pembayaran/Gaji</SelectItem>
                    <SelectItem value="other">Lainnya</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Detailed Description */}
              <div>
                <Label htmlFor="description">Deskripsi Detail Laporan *</Label>
                <Textarea
                  id="description"
                  placeholder="Jelaskan secara detail masalah yang Anda alami, termasuk kronologi kejadian, bukti yang ada (jika ada), dan dampaknya terhadap Anda..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="border-pink-200"
                  rows={8}
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Semakin detail informasi yang Anda berikan, semakin mudah bagi kami untuk menindaklanjuti laporan Anda.
                </p>
              </div>

              {/* Privacy Notice */}
              <div className="bg-pink-50 border border-pink-200 rounded-lg p-4">
                <h4 className="text-pink-900 mb-2 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  Privasi & Keamanan
                </h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Identitas Anda akan dijaga kerahasiaannya</li>
                  <li>• Laporan akan ditinjau dalam 1-3 hari kerja</li>
                  <li>• Anda akan menerima update status laporan via notifikasi</li>
                  <li>• Laporan palsu dapat mengakibatkan penangguhan akun</li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button 
                  type="button"
                  variant="outline" 
                  onClick={() => navigate('/')}
                  className="flex-1"
                >
                  Batal
                </Button>
                <Button 
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
                >
                  Kirim Laporan
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
