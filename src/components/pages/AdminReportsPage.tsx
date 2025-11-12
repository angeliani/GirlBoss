import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Input } from '../ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Search, Eye, AlertTriangle, CheckCircle, XCircle, Ban } from 'lucide-react';
import { toast } from 'sonner';

const mockReports = [
  {
    id: 'R001',
    reporterId: 'Sarah Wijaya',
    reporterEmail: 'sarah@example.com',
    reportedEmployer: 'PT Tech Scam',
    category: 'Penipuan atau Scam',
    status: 'New',
    statusColor: 'bg-yellow-100 text-yellow-700',
    dateReported: '20 Oktober 2025',
    description: 'Perusahaan meminta biaya administrasi sebelum wawancara dan tidak memberikan kontrak yang jelas.',
  },
  {
    id: 'R002',
    reporterId: 'Dewi Kartika',
    reporterEmail: 'dewi@example.com',
    reportedEmployer: 'Creative Unprofessional',
    category: 'Perilaku Tidak Profesional',
    status: 'Reviewed',
    statusColor: 'bg-blue-100 text-blue-700',
    dateReported: '18 Oktober 2025',
    description: 'HRD melakukan wawancara dengan pertanyaan yang tidak relevan dan diskriminatif terhadap gender.',
  },
  {
    id: 'R003',
    reporterId: 'Rani Putri',
    reporterEmail: 'rani@example.com',
    reportedEmployer: 'Marketing Mislead',
    category: 'Informasi Lowongan Menyesatkan',
    status: 'Proven',
    statusColor: 'bg-green-100 text-green-700',
    dateReported: '15 Oktober 2025',
    description: 'Lowongan menjanjikan gaji tinggi tetapi kenyataannya adalah sistem komisi tanpa gaji tetap.',
  },
  {
    id: 'R004',
    reporterId: 'Maya Sari',
    reporterEmail: 'maya@example.com',
    reportedEmployer: 'Data Corp',
    category: 'Pelecehan atau Diskriminasi',
    status: 'Unproven',
    statusColor: 'bg-red-100 text-red-700',
    dateReported: '12 Oktober 2025',
    description: 'Laporan tidak dapat diverifikasi karena kurangnya bukti pendukung.',
  },
];

export function AdminReportsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedReport, setSelectedReport] = useState<typeof mockReports[0] | null>(null);

  const filteredReports = mockReports.filter(report => {
    const matchesSearch = report.reportedEmployer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.reporterId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || report.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const handleStatusUpdate = (reportId: string, newStatus: string) => {
    toast.success(`Status laporan ${reportId} diupdate menjadi ${newStatus}`);
  };

  const handleDeactivateEmployer = (employer: string) => {
    toast.success(`Akun ${employer} berhasil dinonaktifkan`);
  };

  const stats = {
    total: mockReports.length,
    new: mockReports.filter(r => r.status === 'New').length,
    reviewed: mockReports.filter(r => r.status === 'Reviewed').length,
    proven: mockReports.filter(r => r.status === 'Proven').length,
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-pink-900 mb-6">Kelola Laporan</h1>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <Card className="border-pink-100">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Total Laporan</p>
            <p className="text-pink-600">{stats.total}</p>
          </CardContent>
        </Card>
        <Card className="border-yellow-100">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Laporan Baru</p>
            <p className="text-yellow-600">{stats.new}</p>
          </CardContent>
        </Card>
        <Card className="border-blue-100">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Sedang Ditinjau</p>
            <p className="text-blue-600">{stats.reviewed}</p>
          </CardContent>
        </Card>
        <Card className="border-green-100">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Terbukti</p>
            <p className="text-green-600">{stats.proven}</p>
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
                placeholder="Cari pelapor atau employer yang dilaporkan..."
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
                <SelectItem value="New">Baru</SelectItem>
                <SelectItem value="Reviewed">Ditinjau</SelectItem>
                <SelectItem value="Proven">Terbukti</SelectItem>
                <SelectItem value="Unproven">Tidak Terbukti</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Reports Table */}
      <Card className="border-pink-100">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID Laporan</TableHead>
                <TableHead>Pelapor</TableHead>
                <TableHead>Employer Dilaporkan</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReports.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                    Tidak ada laporan ditemukan
                  </TableCell>
                </TableRow>
              ) : (
                filteredReports.map((report) => (
                  <TableRow key={report.id}>
                    <TableCell className="text-pink-600">{report.id}</TableCell>
                    <TableCell>
                      <div>
                        <p className="text-gray-900">{report.reporterId}</p>
                        <p className="text-sm text-gray-500">{report.reporterEmail}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-900">{report.reportedEmployer}</TableCell>
                    <TableCell className="text-sm text-gray-600">{report.category}</TableCell>
                    <TableCell className="text-gray-600">{report.dateReported}</TableCell>
                    <TableCell>
                      <Badge className={report.statusColor}>
                        {report.status === 'New' ? 'Baru' :
                         report.status === 'Reviewed' ? 'Ditinjau' :
                         report.status === 'Proven' ? 'Terbukti' : 'Tidak Terbukti'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="border-pink-300 text-pink-600 hover:bg-pink-50"
                              onClick={() => setSelectedReport(report)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle className="text-pink-900">Detail Laporan {selectedReport?.id}</DialogTitle>
                              <DialogDescription>
                                Ditinjau pada {selectedReport?.dateReported}
                              </DialogDescription>
                            </DialogHeader>
                            {selectedReport && (
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <p className="text-sm text-gray-500 mb-1">Pelapor</p>
                                    <p className="text-gray-900">{selectedReport.reporterId}</p>
                                    <p className="text-sm text-gray-500">{selectedReport.reporterEmail}</p>
                                  </div>
                                  <div>
                                    <p className="text-sm text-gray-500 mb-1">Employer Dilaporkan</p>
                                    <p className="text-gray-900">{selectedReport.reportedEmployer}</p>
                                  </div>
                                  <div>
                                    <p className="text-sm text-gray-500 mb-1">Kategori</p>
                                    <p className="text-gray-900">{selectedReport.category}</p>
                                  </div>
                                  <div>
                                    <p className="text-sm text-gray-500 mb-1">Status</p>
                                    <Badge className={selectedReport.statusColor}>
                                      {selectedReport.status}
                                    </Badge>
                                  </div>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-500 mb-2">Deskripsi Laporan</p>
                                  <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">
                                    {selectedReport.description}
                                  </p>
                                </div>
                                <div className="flex gap-2 pt-4">
                                  <Select 
                                    defaultValue={selectedReport.status}
                                    onValueChange={(value) => handleStatusUpdate(selectedReport.id, value)}
                                  >
                                    <SelectTrigger className="flex-1 border-pink-200">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="New">Baru</SelectItem>
                                      <SelectItem value="Reviewed">Ditinjau</SelectItem>
                                      <SelectItem value="Proven">Terbukti</SelectItem>
                                      <SelectItem value="Unproven">Tidak Terbukti</SelectItem>
                                    </SelectContent>
                                  </Select>
                                  <Button 
                                    variant="destructive"
                                    onClick={() => handleDeactivateEmployer(selectedReport.reportedEmployer)}
                                  >
                                    <Ban className="w-4 h-4 mr-2" />
                                    Nonaktifkan Employer
                                  </Button>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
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
