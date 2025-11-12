import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Search, Plus, Edit, Trash2, Eye, Users, Briefcase, ToggleLeft, ToggleRight, Calendar } from 'lucide-react';
import { toast } from 'sonner';

const mockJobs = [
  {
    id: '1',
    title: 'Frontend Developer',
    status: 'Active',
    datePosted: '18 Oktober 2025',
    applicants: 23,
    location: 'Jakarta Selatan',
    type: 'Full-time',
    salary: 'Rp 8.000.000 - 12.000.000',
  },
  {
    id: '2',
    title: 'UI/UX Designer',
    status: 'Active',
    datePosted: '15 Oktober 2025',
    applicants: 45,
    location: 'Jakarta Pusat',
    type: 'Full-time',
    salary: 'Rp 7.000.000 - 10.000.000',
  },
  {
    id: '3',
    title: 'Backend Developer',
    status: 'Draft',
    datePosted: '12 Oktober 2025',
    applicants: 0,
    location: 'Remote',
    type: 'Full-time',
    salary: 'Rp 9.000.000 - 14.000.000',
  },
  {
    id: '4',
    title: 'Product Manager',
    status: 'Closed',
    datePosted: '5 Oktober 2025',
    applicants: 67,
    location: 'Jakarta Selatan',
    type: 'Full-time',
    salary: 'Rp 15.000.000 - 20.000.000',
  },
  {
    id: '5',
    title: 'Marketing Specialist',
    status: 'Active',
    datePosted: '20 Oktober 2025',
    applicants: 12,
    location: 'Hybrid',
    type: 'Full-time',
    salary: 'Rp 6.000.000 - 9.000.000',
  },
];

export function ManageJobsPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedJob, setSelectedJob] = useState<typeof mockJobs[0] | null>(null);
  const [isStatusDialogOpen, setIsStatusDialogOpen] = useState(false);

  const filteredJobs = mockJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || job.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const handleDelete = (jobId: string, title: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus lowongan "${title}"? Tindakan ini tidak dapat dibatalkan.`)) {
      toast.success('Lowongan berhasil dihapus');
    }
  };

  const handleChangeStatus = (newStatus: string) => {
    toast.success(`Status lowongan berhasil diubah menjadi ${newStatus}`);
    setIsStatusDialogOpen(false);
    setSelectedJob(null);
  };

  const stats = {
    total: mockJobs.length,
    active: mockJobs.filter(j => j.status === 'Active').length,
    draft: mockJobs.filter(j => j.status === 'Draft').length,
    closed: mockJobs.filter(j => j.status === 'Closed').length,
    totalApplicants: mockJobs.reduce((sum, j) => sum + j.applicants, 0),
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-pink-900 mb-2">Kelola Lowongan Kerja</h1>
          <p className="text-gray-600">Manage dan monitor semua lowongan pekerjaan Anda</p>
        </div>
        <Button 
          onClick={() => navigate('/post-job')}
          className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Tambah Lowongan Baru
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-5 gap-4 mb-8">
        <Card className="border-pink-100">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-pink-600" />
              </div>
              <div>
                <p className="text-xs text-gray-600">Total Lowongan</p>
                <p className="text-pink-600">{stats.total}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-green-100">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <ToggleRight className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-gray-600">Active</p>
                <p className="text-green-600">{stats.active}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-gray-100">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <ToggleLeft className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-xs text-gray-600">Draft</p>
                <p className="text-gray-600">{stats.draft}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-red-100">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <ToggleLeft className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-xs text-gray-600">Closed</p>
                <p className="text-red-600">{stats.closed}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-blue-100">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-gray-600">Total Pelamar</p>
                <p className="text-blue-600">{stats.totalApplicants}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border-pink-100 mb-6">
        <CardContent className="p-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Cari lowongan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 border-pink-200"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="border-pink-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Status</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Draft">Draft</SelectItem>
                <SelectItem value="Closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Jobs Table */}
      <Card className="border-pink-100">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Judul Lowongan</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Tanggal Posting</TableHead>
                <TableHead>Pelamar</TableHead>
                <TableHead>Lokasi</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredJobs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                    Tidak ada lowongan ditemukan
                  </TableCell>
                </TableRow>
              ) : (
                filteredJobs.map((job) => (
                  <TableRow key={job.id}>
                    <TableCell>
                      <div>
                        <div className="flex items-center gap-2">
                          <Briefcase className="w-4 h-4 text-pink-600" />
                          <span className="text-gray-900">{job.title}</span>
                        </div>
                        <div className="flex gap-2 mt-1">
                          <Badge variant="outline" className="text-xs border-pink-200 text-pink-600">
                            {job.type}
                          </Badge>
                          <span className="text-xs text-gray-500">{job.salary}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        className={
                          job.status === 'Active' 
                            ? 'bg-green-100 text-green-700' 
                            : job.status === 'Draft'
                            ? 'bg-gray-100 text-gray-700'
                            : 'bg-red-100 text-red-700'
                        }
                      >
                        {job.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4 text-pink-600" />
                        <span className="text-sm">{job.datePosted}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4 text-pink-600" />
                        <span className="text-gray-900">{job.applicants}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-600">{job.location}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => navigate(`/jobs/${job.id}`)}
                          className="border-pink-300 text-pink-600 hover:bg-pink-50"
                          title="Lihat Detail"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => navigate(`/post-job?edit=${job.id}`)}
                          className="border-blue-300 text-blue-600 hover:bg-blue-50"
                          title="Edit Lowongan"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Dialog 
                          open={isStatusDialogOpen && selectedJob?.id === job.id} 
                          onOpenChange={(open) => {
                            setIsStatusDialogOpen(open);
                            if (open) setSelectedJob(job);
                            else setSelectedJob(null);
                          }}
                        >
                          <DialogTrigger asChild>
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="border-purple-300 text-purple-600 hover:bg-purple-50"
                              title="Ubah Status"
                            >
                              <ToggleRight className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle className="text-pink-900">Ubah Status Lowongan</DialogTitle>
                              <DialogDescription>
                                Ubah status untuk: {job.title}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                              <p className="text-sm text-gray-600">Pilih status baru untuk lowongan ini:</p>
                              <div className="grid gap-3">
                                <Button
                                  onClick={() => handleChangeStatus('Active')}
                                  className="w-full justify-start bg-green-50 hover:bg-green-100 text-green-700 border border-green-200"
                                  disabled={job.status === 'Active'}
                                >
                                  <ToggleRight className="w-4 h-4 mr-2" />
                                  Active - Lowongan terbuka dan menerima lamaran
                                </Button>
                                <Button
                                  onClick={() => handleChangeStatus('Draft')}
                                  className="w-full justify-start bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200"
                                  disabled={job.status === 'Draft'}
                                >
                                  <ToggleLeft className="w-4 h-4 mr-2" />
                                  Draft - Lowongan disimpan tapi belum dipublikasi
                                </Button>
                                <Button
                                  onClick={() => handleChangeStatus('Closed')}
                                  className="w-full justify-start bg-red-50 hover:bg-red-100 text-red-700 border border-red-200"
                                  disabled={job.status === 'Closed'}
                                >
                                  <ToggleLeft className="w-4 h-4 mr-2" />
                                  Closed - Lowongan ditutup, tidak menerima lamaran
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => navigate(`/manage-applications?job=${job.id}`)}
                          className="border-teal-300 text-teal-600 hover:bg-teal-50"
                          title="Lihat Pelamar"
                        >
                          <Users className="w-4 h-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleDelete(job.id, job.title)}
                          className="border-red-300 text-red-600 hover:bg-red-50"
                          title="Hapus Lowongan"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Quick Tips */}
      <Card className="border-pink-100 mt-6">
        <CardContent className="p-6">
          <h3 className="text-pink-900 mb-3">💡 Tips Mengelola Lowongan</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• <strong>Active:</strong> Lowongan terlihat oleh jobseeker dan menerima lamaran</li>
            <li>• <strong>Draft:</strong> Lowongan tersimpan tapi belum terlihat publik - cocok untuk review internal</li>
            <li>• <strong>Closed:</strong> Lowongan tidak menerima lamaran baru tapi data tetap tersimpan</li>
            <li>• Pastikan informasi lowongan selalu up-to-date untuk menarik kandidat terbaik</li>
            <li>• Review lamaran secara berkala untuk memberikan pengalaman positif kepada kandidat</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
