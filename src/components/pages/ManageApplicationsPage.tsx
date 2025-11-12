import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Input } from '../ui/input';
import { Eye, Mail, Search, Plus } from 'lucide-react';
import { toast } from 'sonner';

const mockApplications = [
  {
    id: '1',
    applicantName: 'Sarah Wijaya',
    applicantEmail: 'sarah@example.com',
    jobTitle: 'Frontend Developer',
    appliedDate: '15 Oktober 2025',
    status: 'Ditinjau',
    statusColor: 'bg-blue-100 text-blue-700',
  },
  {
    id: '2',
    applicantName: 'Dewi Kartika',
    applicantEmail: 'dewi@example.com',
    jobTitle: 'UI/UX Designer',
    appliedDate: '14 Oktober 2025',
    status: 'Terkirim',
    statusColor: 'bg-gray-100 text-gray-700',
  },
  {
    id: '3',
    applicantName: 'Rani Putri',
    applicantEmail: 'rani@example.com',
    jobTitle: 'Frontend Developer',
    appliedDate: '13 Oktober 2025',
    status: 'Wawancara',
    statusColor: 'bg-purple-100 text-purple-700',
  },
  {
    id: '4',
    applicantName: 'Maya Sari',
    applicantEmail: 'maya@example.com',
    jobTitle: 'Marketing Manager',
    appliedDate: '12 Oktober 2025',
    status: 'Diterima',
    statusColor: 'bg-green-100 text-green-700',
  },
  {
    id: '5',
    applicantName: 'Linda Anggraini',
    applicantEmail: 'linda@example.com',
    jobTitle: 'Data Analyst',
    appliedDate: '11 Oktober 2025',
    status: 'Ditolak',
    statusColor: 'bg-red-100 text-red-700',
  },
];

export function ManageApplicationsPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterJob, setFilterJob] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredApplications = mockApplications.filter(app => {
    const matchesSearch = app.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.applicantEmail.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesJob = filterJob === 'all' || app.jobTitle === filterJob;
    const matchesStatus = filterStatus === 'all' || app.status === filterStatus;
    
    return matchesSearch && matchesJob && matchesStatus;
  });

  const handleStatusUpdate = (applicationId: string, newStatus: string) => {
    toast.success(`Status lamaran diupdate menjadi ${newStatus}`);
  };

  const stats = {
    total: mockApplications.length,
    new: mockApplications.filter(a => a.status === 'Terkirim').length,
    reviewed: mockApplications.filter(a => a.status === 'Ditinjau').length,
    interview: mockApplications.filter(a => a.status === 'Wawancara').length,
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-pink-900">Kelola Lamaran</h1>
        <Button 
          onClick={() => navigate('/post-job')}
          className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Posting Lowongan Baru
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <Card className="border-pink-100">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Total Lamaran</p>
            <p className="text-pink-600">{stats.total}</p>
          </CardContent>
        </Card>
        <Card className="border-gray-100">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Baru Masuk</p>
            <p className="text-gray-600">{stats.new}</p>
          </CardContent>
        </Card>
        <Card className="border-blue-100">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Sedang Ditinjau</p>
            <p className="text-blue-600">{stats.reviewed}</p>
          </CardContent>
        </Card>
        <Card className="border-purple-100">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Proses Wawancara</p>
            <p className="text-purple-600">{stats.interview}</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border-pink-100 mb-6">
        <CardContent className="p-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Cari nama atau email pelamar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 border-pink-200"
              />
            </div>
            <Select value={filterJob} onValueChange={setFilterJob}>
              <SelectTrigger className="border-pink-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Posisi</SelectItem>
                <SelectItem value="Frontend Developer">Frontend Developer</SelectItem>
                <SelectItem value="UI/UX Designer">UI/UX Designer</SelectItem>
                <SelectItem value="Marketing Manager">Marketing Manager</SelectItem>
                <SelectItem value="Data Analyst">Data Analyst</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="border-pink-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Status</SelectItem>
                <SelectItem value="Terkirim">Terkirim</SelectItem>
                <SelectItem value="Ditinjau">Ditinjau</SelectItem>
                <SelectItem value="Wawancara">Wawancara</SelectItem>
                <SelectItem value="Diterima">Diterima</SelectItem>
                <SelectItem value="Ditolak">Ditolak</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Applications Table */}
      <Card className="border-pink-100">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama Pelamar</TableHead>
                <TableHead>Posisi</TableHead>
                <TableHead>Tanggal Melamar</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredApplications.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                    Tidak ada lamaran ditemukan
                  </TableCell>
                </TableRow>
              ) : (
                filteredApplications.map((application) => (
                  <TableRow key={application.id}>
                    <TableCell>
                      <div>
                        <p className="text-gray-900">{application.applicantName}</p>
                        <p className="text-sm text-gray-500">{application.applicantEmail}</p>
                      </div>
                    </TableCell>
                    <TableCell>{application.jobTitle}</TableCell>
                    <TableCell className="text-gray-600">{application.appliedDate}</TableCell>
                    <TableCell>
                      <Badge className={application.statusColor}>
                        {application.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Select 
                          defaultValue={application.status}
                          onValueChange={(value) => handleStatusUpdate(application.id, value)}
                        >
                          <SelectTrigger className="h-8 w-[130px] border-pink-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Terkirim">Terkirim</SelectItem>
                            <SelectItem value="Ditinjau">Ditinjau</SelectItem>
                            <SelectItem value="Wawancara">Wawancara</SelectItem>
                            <SelectItem value="Diterima">Diterima</SelectItem>
                            <SelectItem value="Ditolak">Ditolak</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
