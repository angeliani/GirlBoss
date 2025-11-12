import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Search, Eye, CheckCircle, XCircle, FileText, Building2, Calendar } from 'lucide-react';
import { toast } from 'sonner';

const mockPendingEmployers = [
  {
    id: '1',
    companyName: 'PT Teknologi Maju',
    email: 'hr@teknologimaju.com',
    industry: 'Teknologi & IT',
    companySize: '100-500 karyawan',
    registrationDate: '18 Oktober 2025',
    status: 'Pending',
    documents: [
      { name: 'SIUP - Surat Izin Usaha Perdagangan', url: '#' },
      { name: 'NPWP Perusahaan', url: '#' },
      { name: 'Akta Pendirian Perusahaan', url: '#' },
    ],
    verificationNotes: '',
  },
  {
    id: '2',
    companyName: 'Creative Digital Studio',
    email: 'contact@creativestudio.com',
    industry: 'Marketing & Advertising',
    companySize: '50-100 karyawan',
    registrationDate: '16 Oktober 2025',
    status: 'Pending',
    documents: [
      { name: 'SIUP - Surat Izin Usaha Perdagangan', url: '#' },
      { name: 'NPWP Perusahaan', url: '#' },
    ],
    verificationNotes: '',
  },
  {
    id: '3',
    companyName: 'E-Commerce Indonesia',
    email: 'hr@ecommerce-id.com',
    industry: 'E-Commerce & Retail',
    companySize: '500+ karyawan',
    registrationDate: '15 Oktober 2025',
    status: 'Verified',
    documents: [
      { name: 'SIUP - Surat Izin Usaha Perdagangan', url: '#' },
      { name: 'NPWP Perusahaan', url: '#' },
      { name: 'Akta Pendirian Perusahaan', url: '#' },
      { name: 'TDP - Tanda Daftar Perusahaan', url: '#' },
    ],
    verificationNotes: 'Dokumen lengkap dan valid. Perusahaan terdaftar di Kementerian.',
  },
  {
    id: '4',
    companyName: 'StartUp Scam Inc',
    email: 'fake@scam.com',
    industry: 'Unknown',
    companySize: '1-10 karyawan',
    registrationDate: '12 Oktober 2025',
    status: 'Rejected',
    documents: [
      { name: 'Dokumen tidak valid', url: '#' },
    ],
    verificationNotes: 'Dokumen palsu terdeteksi. Perusahaan tidak terdaftar resmi.',
  },
];

export function AdminVerificationPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('Pending');
  const [selectedEmployer, setSelectedEmployer] = useState<typeof mockPendingEmployers[0] | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  const filteredEmployers = mockPendingEmployers.filter(employer => {
    const matchesSearch = employer.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employer.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = employer.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const handleApprove = (employerId: string, companyName: string) => {
    toast.success(`${companyName} berhasil diverifikasi`);
    setSelectedEmployer(null);
  };

  const handleReject = (employerId: string, companyName: string) => {
    if (!rejectReason) {
      toast.error('Mohon berikan alasan penolakan');
      return;
    }
    toast.success(`${companyName} ditolak. Notifikasi telah dikirim.`);
    setSelectedEmployer(null);
    setRejectReason('');
  };

  const stats = {
    total: mockPendingEmployers.length,
    pending: mockPendingEmployers.filter(e => e.status === 'Pending').length,
    verified: mockPendingEmployers.filter(e => e.status === 'Verified').length,
    rejected: mockPendingEmployers.filter(e => e.status === 'Rejected').length,
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-pink-900 mb-6">Verifikasi Employer</h1>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <Card className="border-pink-100">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Total Employer</p>
            <p className="text-pink-600">{stats.total}</p>
          </CardContent>
        </Card>
        <Card className="border-yellow-100">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Pending Verification</p>
            <p className="text-yellow-600">{stats.pending}</p>
          </CardContent>
        </Card>
        <Card className="border-green-100">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Verified</p>
            <p className="text-green-600">{stats.verified}</p>
          </CardContent>
        </Card>
        <Card className="border-red-100">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Rejected</p>
            <p className="text-red-600">{stats.rejected}</p>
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
                placeholder="Cari nama perusahaan atau email..."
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
                <SelectItem value="Pending">Pending Verification</SelectItem>
                <SelectItem value="Verified">Verified</SelectItem>
                <SelectItem value="Rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Employers Table */}
      <Card className="border-pink-100">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama Perusahaan</TableHead>
                <TableHead>Industri</TableHead>
                <TableHead>Ukuran</TableHead>
                <TableHead>Tanggal Registrasi</TableHead>
                <TableHead>Dokumen</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEmployers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                    Tidak ada employer ditemukan
                  </TableCell>
                </TableRow>
              ) : (
                filteredEmployers.map((employer) => (
                  <TableRow key={employer.id}>
                    <TableCell>
                      <div>
                        <div className="flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-pink-600" />
                          <p className="text-gray-900">{employer.companyName}</p>
                        </div>
                        <p className="text-sm text-gray-500 mt-1">{employer.email}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-600">{employer.industry}</TableCell>
                    <TableCell className="text-gray-600">{employer.companySize}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4 text-pink-600" />
                        <span className="text-sm">{employer.registrationDate}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm text-pink-600">
                        <FileText className="w-4 h-4" />
                        <span>{employer.documents.length} file</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        className={
                          employer.status === 'Verified' 
                            ? 'bg-green-100 text-green-700' 
                            : employer.status === 'Pending'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                        }
                      >
                        {employer.status === 'Pending' ? 'Pending' : 
                         employer.status === 'Verified' ? 'Verified' : 'Rejected'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => setSelectedEmployer(employer)}
                            className="border-pink-300 text-pink-600 hover:bg-pink-50"
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            Review
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="text-pink-900">Review Employer: {selectedEmployer?.companyName}</DialogTitle>
                            <DialogDescription>
                              Tinjau dokumen dan informasi perusahaan sebelum verifikasi
                            </DialogDescription>
                          </DialogHeader>
                          {selectedEmployer && (
                            <div className="space-y-6">
                              {/* Company Info */}
                              <div className="grid md:grid-cols-2 gap-4 p-4 bg-pink-50 rounded-lg">
                                <div>
                                  <p className="text-sm text-gray-500 mb-1">Nama Perusahaan</p>
                                  <p className="text-gray-900">{selectedEmployer.companyName}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-500 mb-1">Email</p>
                                  <p className="text-gray-900">{selectedEmployer.email}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-500 mb-1">Industri</p>
                                  <p className="text-gray-900">{selectedEmployer.industry}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-500 mb-1">Ukuran Perusahaan</p>
                                  <p className="text-gray-900">{selectedEmployer.companySize}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-500 mb-1">Tanggal Registrasi</p>
                                  <p className="text-gray-900">{selectedEmployer.registrationDate}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-500 mb-1">Status Saat Ini</p>
                                  <Badge className={
                                    selectedEmployer.status === 'Verified' ? 'bg-green-100 text-green-700' :
                                    selectedEmployer.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                    'bg-red-100 text-red-700'
                                  }>
                                    {selectedEmployer.status}
                                  </Badge>
                                </div>
                              </div>

                              {/* Documents */}
                              <div>
                                <h3 className="text-pink-900 mb-3">Dokumen Verifikasi</h3>
                                <div className="space-y-2">
                                  {selectedEmployer.documents.map((doc, index) => (
                                    <Card key={index} className="border-pink-100">
                                      <CardContent className="p-4 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                          <FileText className="w-5 h-5 text-pink-600" />
                                          <span className="text-gray-900">{doc.name}</span>
                                        </div>
                                        <Button 
                                          size="sm" 
                                          variant="outline"
                                          className="border-pink-300 text-pink-600 hover:bg-pink-50"
                                        >
                                          <Eye className="w-4 h-4 mr-2" />
                                          Lihat
                                        </Button>
                                      </CardContent>
                                    </Card>
                                  ))}
                                </div>
                              </div>

                              {/* Verification Notes */}
                              {selectedEmployer.verificationNotes && (
                                <div>
                                  <h3 className="text-pink-900 mb-3">Catatan Verifikasi</h3>
                                  <div className="p-4 bg-gray-50 rounded-lg">
                                    <p className="text-gray-700">{selectedEmployer.verificationNotes}</p>
                                  </div>
                                </div>
                              )}

                              {/* Actions for Pending */}
                              {selectedEmployer.status === 'Pending' && (
                                <div className="space-y-4">
                                  <div>
                                    <label className="text-sm text-gray-700 mb-2 block">
                                      Alasan Penolakan (jika ditolak)
                                    </label>
                                    <Textarea
                                      placeholder="Jelaskan alasan penolakan jika dokumen tidak valid..."
                                      value={rejectReason}
                                      onChange={(e) => setRejectReason(e.target.value)}
                                      className="border-pink-200"
                                      rows={3}
                                    />
                                  </div>
                                  
                                  <div className="flex gap-3">
                                    <Button 
                                      onClick={() => handleReject(selectedEmployer.id, selectedEmployer.companyName)}
                                      variant="outline"
                                      className="flex-1 border-red-300 text-red-600 hover:bg-red-50"
                                    >
                                      <XCircle className="w-4 h-4 mr-2" />
                                      Tolak Verifikasi
                                    </Button>
                                    <Button 
                                      onClick={() => handleApprove(selectedEmployer.id, selectedEmployer.companyName)}
                                      className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
                                    >
                                      <CheckCircle className="w-4 h-4 mr-2" />
                                      Approve & Verifikasi
                                    </Button>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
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
