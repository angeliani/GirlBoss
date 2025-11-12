import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Building2, Calendar, Eye, Trash2 } from 'lucide-react';

const mockApplications = [
  {
    id: '1',
    jobId: '1',
    jobTitle: 'Frontend Developer',
    company: 'PT Digital Indonesia',
    appliedDate: '15 Oktober 2025',
    status: 'Ditinjau',
    statusColor: 'bg-blue-100 text-blue-700',
  },
  {
    id: '2',
    jobId: '2',
    jobTitle: 'UI/UX Designer',
    company: 'Creative Studio',
    appliedDate: '12 Oktober 2025',
    status: 'Wawancara',
    statusColor: 'bg-purple-100 text-purple-700',
  },
  {
    id: '3',
    jobId: '3',
    jobTitle: 'Marketing Manager',
    company: 'E-Commerce Giant',
    appliedDate: '10 Oktober 2025',
    status: 'Diterima',
    statusColor: 'bg-green-100 text-green-700',
  },
  {
    id: '4',
    jobId: '4',
    jobTitle: 'Data Analyst',
    company: 'FinTech Startup',
    appliedDate: '8 Oktober 2025',
    status: 'Ditolak',
    statusColor: 'bg-red-100 text-red-700',
  },
  {
    id: '5',
    jobId: '5',
    jobTitle: 'Content Writer',
    company: 'Media Digital',
    appliedDate: '5 Oktober 2025',
    status: 'Terkirim',
    statusColor: 'bg-gray-100 text-gray-700',
  },
];

export function MyApplicationsPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');

  const filteredApplications = mockApplications.filter(app => {
    if (filter === 'all') return true;
    if (filter === 'active') return ['Terkirim', 'Ditinjau', 'Wawancara'].includes(app.status);
    if (filter === 'accepted') return app.status === 'Diterima';
    if (filter === 'rejected') return app.status === 'Ditolak';
    return true;
  });

  const stats = {
    total: mockApplications.length,
    active: mockApplications.filter(a => ['Terkirim', 'Ditinjau', 'Wawancara'].includes(a.status)).length,
    accepted: mockApplications.filter(a => a.status === 'Diterima').length,
    rejected: mockApplications.filter(a => a.status === 'Ditolak').length,
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-pink-900 mb-6">Lamaran Saya</h1>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="border-pink-100">
            <CardContent className="p-4">
              <p className="text-sm text-gray-600 mb-1">Total Lamaran</p>
              <p className="text-pink-600">{stats.total}</p>
            </CardContent>
          </Card>
          <Card className="border-blue-100">
            <CardContent className="p-4">
              <p className="text-sm text-gray-600 mb-1">Sedang Diproses</p>
              <p className="text-blue-600">{stats.active}</p>
            </CardContent>
          </Card>
          <Card className="border-green-100">
            <CardContent className="p-4">
              <p className="text-sm text-gray-600 mb-1">Diterima</p>
              <p className="text-green-600">{stats.accepted}</p>
            </CardContent>
          </Card>
          <Card className="border-red-100">
            <CardContent className="p-4">
              <p className="text-sm text-gray-600 mb-1">Ditolak</p>
              <p className="text-red-600">{stats.rejected}</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs Filter */}
        <Tabs value={filter} onValueChange={setFilter} className="mb-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">Semua</TabsTrigger>
            <TabsTrigger value="active">Aktif</TabsTrigger>
            <TabsTrigger value="accepted">Diterima</TabsTrigger>
            <TabsTrigger value="rejected">Ditolak</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Applications List */}
        <div className="space-y-4">
          {filteredApplications.length === 0 ? (
            <Card className="border-pink-100">
              <CardContent className="p-12 text-center">
                <p className="text-gray-500 mb-4">Belum ada lamaran di kategori ini</p>
                <Button 
                  onClick={() => navigate('/jobs')}
                  className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
                >
                  Cari Lowongan
                </Button>
              </CardContent>
            </Card>
          ) : (
            filteredApplications.map((application) => (
              <Card key={application.id} className="border-pink-100 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4 flex-1">
                      <div className="w-12 h-12 bg-gradient-to-br from-pink-100 to-fuchsia-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Building2 className="w-6 h-6 text-pink-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-pink-900 mb-1">{application.jobTitle}</h3>
                            <p className="text-gray-600 text-sm">{application.company}</p>
                          </div>
                          <Badge className={application.statusColor}>
                            {application.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                          <Calendar className="w-4 h-4" />
                          <span>Melamar pada {application.appliedDate}</span>
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => navigate(`/jobs/${application.jobId}`)}
                            className="border-pink-300 text-pink-600 hover:bg-pink-50"
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            Lihat Detail
                          </Button>
                          {['Terkirim', 'Ditinjau'].includes(application.status) && (
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="border-red-300 text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Batalkan
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
