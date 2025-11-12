import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Checkbox } from '../ui/checkbox';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { MapPin, Briefcase, Calendar, Building2, Clock, DollarSign, Users, ArrowLeft, Heart, Share2, Upload, FileText, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { User } from '../../App';

interface JobDetailPageProps {
  user: User | null;
}

export function JobDetailPage({ user }: JobDetailPageProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isApplyDialogOpen, setIsApplyDialogOpen] = useState(false);
  const [isSuccessDialogOpen, setIsSuccessDialogOpen] = useState(false);
  const [selectedResume, setSelectedResume] = useState('current');
  const [coverLetter, setCoverLetter] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Mock job data - in real app, fetch by ID
  const job = {
    id: id,
    title: 'Frontend Developer',
    company: 'PT Digital Indonesia',
    location: 'Jakarta Selatan',
    type: 'Full-time',
    salary: 'Rp 8.000.000 - 12.000.000',
    postedDate: '2 hari yang lalu',
    deadline: '30 November 2025',
    description: 'Kami mencari Frontend Developer berpengalaman untuk bergabung dengan tim kami dalam mengembangkan aplikasi web modern.',
    requirements: [
      'Minimal 2 tahun pengalaman sebagai Frontend Developer',
      'Menguasai React, TypeScript, dan Tailwind CSS',
      'Pengalaman dengan state management (Redux/Zustand)',
      'Memahami RESTful API dan integrasi backend',
      'Kemampuan komunikasi yang baik',
      'Portfolio yang dapat ditunjukkan',
    ],
    responsibilities: [
      'Mengembangkan dan maintain aplikasi web menggunakan React',
      'Berkolaborasi dengan tim design untuk implementasi UI/UX',
      'Optimisasi performa aplikasi',
      'Code review dan mentoring junior developers',
      'Mengikuti best practices dan coding standards',
    ],
    benefits: [
      'Gaji kompetitif sesuai pengalaman',
      'Asuransi kesehatan',
      'Tunjangan transportasi',
      'Work from home flexibility',
      'Kesempatan pengembangan karir',
      'Lingkungan kerja yang mendukung',
    ],
    companyDescription: 'PT Digital Indonesia adalah perusahaan teknologi terkemuka yang fokus pada pengembangan solusi digital untuk berbagai industri. Kami berkomitmen untuk menciptakan lingkungan kerja yang inklusif dan mendukung pertumbuhan karir semua karyawan.',
  };

  const handleOpenApplyDialog = () => {
    if (!user) {
      toast.error('Silakan login terlebih dahulu');
      navigate('/login');
      return;
    }

    if (user.role !== 'jobseeker') {
      toast.error('Hanya jobseeker yang dapat melamar');
      return;
    }

    setIsApplyDialogOpen(true);
  };

  const handleSubmitApplication = () => {
    if (!agreedToTerms) {
      toast.error('Mohon setujui syarat dan ketentuan');
      return;
    }

    // Close application dialog and show success dialog
    setIsApplyDialogOpen(false);
    setIsSuccessDialogOpen(true);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Button 
        variant="ghost" 
        onClick={() => navigate('/jobs')}
        className="mb-6 hover:bg-pink-50"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Kembali ke Pencarian
      </Button>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <Card className="border-pink-100 mb-6">
            <CardContent className="p-8">
              {/* Header */}
              <div className="flex gap-4 mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-pink-100 to-fuchsia-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-10 h-10 text-pink-600" />
                </div>
                <div className="flex-1">
                  <h1 className="text-pink-900 mb-2">{job.title}</h1>
                  <p className="text-gray-600 mb-2">{job.company}</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-pink-100 text-pink-700 hover:bg-pink-200">
                      {job.type}
                    </Badge>
                    <Badge variant="outline" className="border-pink-300 text-pink-700">
                      <MapPin className="w-3 h-3 mr-1" />
                      {job.location}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Quick Info */}
              <div className="grid md:grid-cols-3 gap-4 mb-6 p-4 bg-pink-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-pink-600" />
                  <div>
                    <p className="text-xs text-gray-500">Gaji</p>
                    <p className="text-sm text-gray-900">{job.salary}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-pink-600" />
                  <div>
                    <p className="text-xs text-gray-500">Deadline</p>
                    <p className="text-sm text-gray-900">{job.deadline}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-pink-600" />
                  <div>
                    <p className="text-xs text-gray-500">Diposting</p>
                    <p className="text-sm text-gray-900">{job.postedDate}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h2 className="text-pink-900 mb-3">Deskripsi Pekerjaan</h2>
                <p className="text-gray-600">{job.description}</p>
              </div>

              {/* Requirements */}
              <div className="mb-6">
                <h2 className="text-pink-900 mb-3">Persyaratan</h2>
                <ul className="space-y-2">
                  {job.requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-600">
                      <span className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2 flex-shrink-0"></span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Responsibilities */}
              <div className="mb-6">
                <h2 className="text-pink-900 mb-3">Tanggung Jawab</h2>
                <ul className="space-y-2">
                  {job.responsibilities.map((resp, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-600">
                      <span className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2 flex-shrink-0"></span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              <div className="mb-6">
                <h2 className="text-pink-900 mb-3">Benefit & Fasilitas</h2>
                <ul className="space-y-2">
                  {job.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-600">
                      <span className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2 flex-shrink-0"></span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Company */}
              <div>
                <h2 className="text-pink-900 mb-3">Tentang Perusahaan</h2>
                <p className="text-gray-600">{job.companyDescription}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Card className="border-pink-100 sticky top-24">
            <CardContent className="p-6">
              <Button 
                onClick={handleOpenApplyDialog}
                className="w-full bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white mb-3"
              >
                Lamar Sekarang
              </Button>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50">
                  <Heart className="w-4 h-4 mr-2" />
                  Simpan
                </Button>
                <Button variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50">
                  <Share2 className="w-4 h-4 mr-2" />
                  Bagikan
                </Button>
              </div>

              <div className="mt-6 pt-6 border-t border-pink-100">
                <h3 className="text-pink-900 mb-4">Informasi Perusahaan</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-gray-500 mb-1">Nama Perusahaan</p>
                    <p className="text-gray-900">{job.company}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-1">Industri</p>
                    <p className="text-gray-900">Teknologi & IT</p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-1">Ukuran Perusahaan</p>
                    <p className="text-gray-900">100-500 karyawan</p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-1">Website</p>
                    <a href="#" className="text-pink-600 hover:underline">www.digitalindonesia.com</a>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-pink-100">
                <p className="text-sm text-gray-600">
                  <Users className="w-4 h-4 inline mr-1" />
                  <span className="text-pink-600">23 orang</span> telah melamar
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Application Dialog */}
      <Dialog open={isApplyDialogOpen} onOpenChange={setIsApplyDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-pink-900">Lamar untuk {job.title}</DialogTitle>
            <DialogDescription>
              di {job.company}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Resume Selection */}
            <div>
              <Label className="mb-3 block">Pilih Resume/CV *</Label>
              <RadioGroup value={selectedResume} onValueChange={setSelectedResume}>
                <div className="flex items-center space-x-2 p-4 border border-pink-200 rounded-lg hover:bg-pink-50">
                  <RadioGroupItem value="current" id="current" />
                  <Label htmlFor="current" className="cursor-pointer flex-1">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-pink-600" />
                      <div>
                        <div>Resume_SarahWijaya_2025.pdf</div>
                        <p className="text-xs text-gray-500">Last updated: 10 Oktober 2025</p>
                      </div>
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-4 border border-pink-200 rounded-lg hover:bg-pink-50">
                  <RadioGroupItem value="upload" id="upload" />
                  <Label htmlFor="upload" className="cursor-pointer flex-1">
                    <div className="flex items-center gap-3">
                      <Upload className="w-5 h-5 text-pink-600" />
                      <div>Upload Resume Baru</div>
                    </div>
                  </Label>
                </div>
              </RadioGroup>

              {selectedResume === 'upload' && (
                <div className="mt-3">
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="w-full border border-pink-200 rounded-lg p-2 text-sm"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Format: PDF, DOC, DOCX (Max 5MB)
                  </p>
                </div>
              )}
            </div>

            {/* Cover Letter */}
            <div>
              <Label htmlFor="cover-letter">Cover Letter (Optional)</Label>
              <Textarea
                id="cover-letter"
                placeholder="Tuliskan cover letter Anda di sini... Jelaskan mengapa Anda tertarik dengan posisi ini dan apa yang membuat Anda kandidat yang tepat."
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                className="border-pink-200 mt-2"
                rows={6}
              />
              <p className="text-xs text-gray-500 mt-1">
                Cover letter yang baik dapat meningkatkan peluang Anda
              </p>
            </div>

            {/* Terms Agreement */}
            <div className="flex items-start space-x-2 p-4 bg-pink-50 rounded-lg">
              <Checkbox
                id="terms"
                checked={agreedToTerms}
                onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
              />
              <Label htmlFor="terms" className="text-sm cursor-pointer leading-relaxed">
                Saya menyatakan bahwa informasi yang saya berikan adalah benar dan akurat. 
                Saya memahami bahwa informasi palsu dapat mengakibatkan pembatalan lamaran. 
                Saya juga menyetujui{' '}
                <a href="#" className="text-pink-600 hover:underline">
                  Syarat & Ketentuan
                </a>{' '}
                serta{' '}
                <a href="#" className="text-pink-600 hover:underline">
                  Kebijakan Privasi
                </a>{' '}
                GirlBoss.
              </Label>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button 
                type="button"
                variant="outline" 
                onClick={() => setIsApplyDialogOpen(false)}
                className="flex-1"
              >
                Batal
              </Button>
              <Button 
                onClick={handleSubmitApplication}
                className="flex-1 bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
              >
                Kirim Lamaran
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={isSuccessDialogOpen} onOpenChange={setIsSuccessDialogOpen}>
        <DialogContent className="max-w-md">
          <div className="text-center py-6">
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-pink-900 mb-2">Lamaran Berhasil Dikirim!</h2>
            <p className="text-gray-600 mb-6">
              Lamaran Anda untuk posisi <span className="font-semibold">{job.title}</span> di{' '}
              <span className="font-semibold">{job.company}</span> telah berhasil dikirim.
            </p>
            <div className="bg-pink-50 border border-pink-200 rounded-lg p-4 mb-6 text-left">
              <h3 className="text-pink-900 mb-2 text-sm">Apa Selanjutnya?</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>✓ Perusahaan akan meninjau lamaran Anda</li>
                <li>✓ Anda akan menerima notifikasi jika ada update</li>
                <li>✓ Lacak status lamaran di dashboard Anda</li>
              </ul>
            </div>
            <div className="flex gap-3">
              <Button 
                variant="outline"
                onClick={() => {
                  setIsSuccessDialogOpen(false);
                  navigate('/my-applications');
                }}
                className="flex-1 border-pink-300 text-pink-600 hover:bg-pink-50"
              >
                Lihat Lamaran Saya
              </Button>
              <Button 
                onClick={() => {
                  setIsSuccessDialogOpen(false);
                  navigate('/jobs');
                }}
                className="flex-1 bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
              >
                Cari Lowongan Lain
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
