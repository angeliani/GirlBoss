import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Search, MapPin, Briefcase, Calendar, Building2 } from 'lucide-react';

const mockJobs = [
  {
    id: '1',
    title: 'Frontend Developer',
    company: 'PT Digital Indonesia',
    location: 'Jakarta',
    type: 'Full-time',
    salary: 'Rp 8.000.000 - 12.000.000',
    postedDate: '2 hari yang lalu',
    description: 'Mencari Frontend Developer berpengalaman dengan React dan TypeScript',
    image: 'https://images.unsplash.com/photo-1585554414787-09b821c321c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHdvcmtpbmd8ZW58MXx8fHwxNzYwOTUyMzA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '2',
    title: 'UI/UX Designer',
    company: 'Creative Studio',
    location: 'Bandung',
    type: 'Full-time',
    salary: 'Rp 7.000.000 - 10.000.000',
    postedDate: '3 hari yang lalu',
    description: 'Bergabunglah dengan tim kreatif kami untuk membuat pengalaman digital yang amazing',
    image: 'https://images.unsplash.com/photo-1615914143778-1a1a6e50c5dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBvZmZpY2V8ZW58MXx8fHwxNzYwOTYzNDEwfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '3',
    title: 'Marketing Manager',
    company: 'E-Commerce Giant',
    location: 'Surabaya',
    type: 'Full-time',
    salary: 'Rp 10.000.000 - 15.000.000',
    postedDate: '5 hari yang lalu',
    description: 'Pemimpin tim marketing untuk mengembangkan strategi digital marketing',
    image: 'https://images.unsplash.com/photo-1693478501743-799eefbc0ecd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNhcmVlciUyMHN1Y2Nlc3N8ZW58MXx8fHwxNzYxMDUyNTE0fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '4',
    title: 'Data Analyst',
    company: 'FinTech Startup',
    location: 'Jakarta',
    type: 'Full-time',
    salary: 'Rp 9.000.000 - 13.000.000',
    postedDate: '1 minggu yang lalu',
    description: 'Menganalisis data untuk mendukung keputusan bisnis strategis',
    image: 'https://images.unsplash.com/photo-1585554414787-09b821c321c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHdvcmtpbmd8ZW58MXx8fHwxNzYwOTUyMzA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '5',
    title: 'Content Writer',
    company: 'Media Digital',
    location: 'Remote',
    type: 'Part-time',
    salary: 'Rp 5.000.000 - 7.000.000',
    postedDate: '3 hari yang lalu',
    description: 'Menulis konten berkualitas untuk berbagai platform digital',
    image: 'https://images.unsplash.com/photo-1615914143778-1a1a6e50c5dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBvZmZpY2V8ZW58MXx8fHwxNzYwOTYzNDEwfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '6',
    title: 'HR Manager',
    company: 'Konsultan Bisnis',
    location: 'Jakarta',
    type: 'Full-time',
    salary: 'Rp 11.000.000 - 16.000.000',
    postedDate: '4 hari yang lalu',
    description: 'Mengelola strategi SDM dan pengembangan talenta perusahaan',
    image: 'https://images.unsplash.com/photo-1693478501743-799eefbc0ecd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNhcmVlciUyMHN1Y2Nlc3N8ZW58MXx8fHwxNzYxMDUyNTE0fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function JobSearchPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [jobType, setJobType] = useState('all');
  const [industry, setIndustry] = useState('all');

  const filteredJobs = mockJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = !location || job.location.toLowerCase().includes(location.toLowerCase());
    const matchesJobType = jobType === 'all' || job.type === jobType;
    
    return matchesSearch && matchesLocation && matchesJobType;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Search Header */}
      <div className="bg-gradient-to-r from-pink-500 to-fuchsia-600 rounded-2xl p-8 mb-8 text-white">
        <h1 className="mb-6">Temukan Peluang Karir Impianmu</h1>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Cari posisi atau perusahaan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white text-gray-900 border-0"
              />
            </div>
          </div>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Lokasi..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="pl-10 bg-white text-gray-900 border-0"
            />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <aside className="lg:col-span-1">
          <Card className="border-pink-100 sticky top-24">
            <CardContent className="p-6">
              <h3 className="text-pink-900 mb-4">Filter</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="text-sm text-gray-700 mb-2 block">Tipe Pekerjaan</label>
                  <Select value={jobType} onValueChange={setJobType}>
                    <SelectTrigger className="border-pink-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Semua</SelectItem>
                      <SelectItem value="Full-time">Full-time</SelectItem>
                      <SelectItem value="Part-time">Part-time</SelectItem>
                      <SelectItem value="Contract">Contract</SelectItem>
                      <SelectItem value="Freelance">Freelance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm text-gray-700 mb-2 block">Industri</label>
                  <Select value={industry} onValueChange={setIndustry}>
                    <SelectTrigger className="border-pink-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Semua</SelectItem>
                      <SelectItem value="tech">Teknologi</SelectItem>
                      <SelectItem value="finance">Keuangan</SelectItem>
                      <SelectItem value="marketing">Marketing</SelectItem>
                      <SelectItem value="healthcare">Kesehatan</SelectItem>
                      <SelectItem value="education">Pendidikan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm text-gray-700 mb-2 block">Level Pengalaman</label>
                  <Select>
                    <SelectTrigger className="border-pink-200">
                      <SelectValue placeholder="Pilih level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="entry">Entry Level</SelectItem>
                      <SelectItem value="mid">Mid Level</SelectItem>
                      <SelectItem value="senior">Senior Level</SelectItem>
                      <SelectItem value="manager">Manager</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  variant="outline" 
                  className="w-full border-pink-300 text-pink-600 hover:bg-pink-50"
                  onClick={() => {
                    setSearchTerm('');
                    setLocation('');
                    setJobType('all');
                    setIndustry('all');
                  }}
                >
                  Reset Filter
                </Button>
              </div>
            </CardContent>
          </Card>
        </aside>

        {/* Job Listings */}
        <div className="lg:col-span-3">
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600">
              Ditemukan <span className="text-pink-600">{filteredJobs.length}</span> lowongan
            </p>
            <Select defaultValue="newest">
              <SelectTrigger className="w-[180px] border-pink-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Terbaru</SelectItem>
                <SelectItem value="salary-high">Gaji Tertinggi</SelectItem>
                <SelectItem value="salary-low">Gaji Terendah</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <Card 
                key={job.id} 
                className="border-pink-100 hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => navigate(`/jobs/${job.id}`)}
              >
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-pink-100 to-fuchsia-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-8 h-8 text-pink-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-pink-900 mb-1">{job.title}</h3>
                          <p className="text-gray-600 text-sm">{job.company}</p>
                        </div>
                        <Badge className="bg-pink-100 text-pink-700 hover:bg-pink-200">
                          {job.type}
                        </Badge>
                      </div>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{job.description}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4" />
                          {job.salary}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {job.postedDate}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
