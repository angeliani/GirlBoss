import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Search, Plus, Edit, Trash2, Eye, Users, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';

const mockAllEvents = [
  {
    id: '1',
    title: 'Resume Writing Workshop for Women',
    organizer: 'GirlBoss Team',
    organizerType: 'platform',
    date: '25 Oktober 2025',
    attendees: 45,
    maxAttendees: 100,
    status: 'Published',
  },
  {
    id: '2',
    title: 'Tech Career Fair 2025',
    organizer: 'PT Digital Indonesia',
    organizerType: 'employer',
    date: '28 Oktober 2025',
    attendees: 234,
    maxAttendees: 500,
    status: 'Published',
  },
  {
    id: '3',
    title: 'Women in Leadership Webinar',
    organizer: 'GirlBoss Team',
    organizerType: 'platform',
    date: '30 Oktober 2025',
    attendees: 156,
    maxAttendees: 200,
    status: 'Published',
  },
  {
    id: '4',
    title: 'Salary Negotiation Masterclass',
    organizer: 'Creative Studio',
    organizerType: 'employer',
    date: '2 November 2025',
    attendees: 67,
    maxAttendees: 150,
    status: 'Pending Approval',
  },
  {
    id: '5',
    title: 'Personal Branding Workshop',
    organizer: 'E-Commerce Giant',
    organizerType: 'employer',
    date: '8 November 2025',
    attendees: 0,
    maxAttendees: 200,
    status: 'Pending Approval',
  },
];

export function AdminEventsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isCreating, setIsCreating] = useState(false);

  const filteredEvents = mockAllEvents.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.organizer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || event.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const handleApprove = (eventId: string, title: string) => {
    toast.success(`Event "${title}" berhasil diapprove`);
  };

  const handleReject = (eventId: string, title: string) => {
    if (confirm(`Apakah Anda yakin ingin menolak event "${title}"?`)) {
      toast.success(`Event "${title}" ditolak`);
    }
  };

  const handleDelete = (eventId: string, title: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus event "${title}"?`)) {
      toast.success('Event berhasil dihapus');
    }
  };

  const stats = {
    total: mockAllEvents.length,
    published: mockAllEvents.filter(e => e.status === 'Published').length,
    pending: mockAllEvents.filter(e => e.status === 'Pending Approval').length,
    totalAttendees: mockAllEvents.reduce((sum, e) => sum + e.attendees, 0),
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-pink-900">Kelola Event Platform</h1>
        <Dialog open={isCreating} onOpenChange={setIsCreating}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Platform Event Baru
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-pink-900">Buat Platform Event</DialogTitle>
              <DialogDescription>
                Buat event resmi GirlBoss untuk komunitas
              </DialogDescription>
            </DialogHeader>
            <EventForm onClose={() => setIsCreating(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <Card className="border-pink-100">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Total Event</p>
            <p className="text-pink-600">{stats.total}</p>
          </CardContent>
        </Card>
        <Card className="border-green-100">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Published</p>
            <p className="text-green-600">{stats.published}</p>
          </CardContent>
        </Card>
        <Card className="border-yellow-100">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Pending Approval</p>
            <p className="text-yellow-600">{stats.pending}</p>
          </CardContent>
        </Card>
        <Card className="border-blue-100">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Total Peserta</p>
            <p className="text-blue-600">{stats.totalAttendees}</p>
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
                placeholder="Cari event atau organizer..."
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
                <SelectItem value="Published">Published</SelectItem>
                <SelectItem value="Pending Approval">Pending Approval</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Events Table */}
      <Card className="border-pink-100">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Event</TableHead>
                <TableHead>Organizer</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead>Peserta</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEvents.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                    Tidak ada event ditemukan
                  </TableCell>
                </TableRow>
              ) : (
                filteredEvents.map((event) => (
                  <TableRow key={event.id}>
                    <TableCell>
                      <div>
                        <p className="text-gray-900">{event.title}</p>
                        {event.organizerType === 'platform' && (
                          <Badge className="mt-1 bg-fuchsia-100 text-fuchsia-700 text-xs">
                            Platform Event
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-600">{event.organizer}</TableCell>
                    <TableCell className="text-gray-600">{event.date}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm">
                        <Users className="w-4 h-4 text-pink-600" />
                        <span className="text-gray-900">{event.attendees}/{event.maxAttendees}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        className={
                          event.status === 'Published' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-yellow-100 text-yellow-700'
                        }
                      >
                        {event.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {event.status === 'Pending Approval' && (
                          <>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleApprove(event.id, event.title)}
                              className="border-green-300 text-green-600 hover:bg-green-50"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleReject(event.id, event.title)}
                              className="border-red-300 text-red-600 hover:bg-red-50"
                            >
                              <XCircle className="w-4 h-4" />
                            </Button>
                          </>
                        )}
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="border-pink-300 text-pink-600 hover:bg-pink-50"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="border-blue-300 text-blue-600 hover:bg-blue-50"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleDelete(event.id, event.title)}
                          className="border-red-300 text-red-600 hover:bg-red-50"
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
    </div>
  );
}

function EventForm({ onClose }: { onClose: () => void }) {
  const handleSave = () => {
    toast.success('Platform event berhasil dibuat');
    onClose();
  };

  return (
    <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
      <div>
        <Label htmlFor="title">Judul Event *</Label>
        <Input
          id="title"
          placeholder="e.g., Women in Leadership Webinar"
          className="border-pink-200"
          required
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="date">Tanggal *</Label>
          <Input
            id="date"
            type="date"
            className="border-pink-200"
            required
          />
        </div>
        <div>
          <Label htmlFor="time">Waktu *</Label>
          <Input
            id="time"
            placeholder="e.g., 19:00 - 21:00 WIB"
            className="border-pink-200"
            required
          />
        </div>
      </div>

      <div>
        <Label htmlFor="type">Tipe Event *</Label>
        <Select defaultValue="online">
          <SelectTrigger className="border-pink-200">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="online">Online</SelectItem>
            <SelectItem value="offline">Offline</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="location">Lokasi/Link *</Label>
        <Input
          id="location"
          placeholder="e.g., Google Meet atau Jakarta Convention Center"
          className="border-pink-200"
          required
        />
      </div>

      <div>
        <Label htmlFor="category">Kategori *</Label>
        <Select>
          <SelectTrigger className="border-pink-200">
            <SelectValue placeholder="Pilih kategori" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Workshop">Workshop</SelectItem>
            <SelectItem value="Webinar">Webinar</SelectItem>
            <SelectItem value="Career Fair">Career Fair</SelectItem>
            <SelectItem value="Networking">Networking</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="maxAttendees">Maksimal Peserta *</Label>
        <Input
          id="maxAttendees"
          type="number"
          placeholder="e.g., 200"
          className="border-pink-200"
          required
        />
      </div>

      <div>
        <Label htmlFor="description">Deskripsi Event *</Label>
        <Textarea
          id="description"
          placeholder="Jelaskan tentang event ini..."
          className="border-pink-200"
          rows={4}
          required
        />
      </div>

      <div className="flex gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onClose} className="flex-1">
          Batal
        </Button>
        <Button 
          type="submit"
          className="flex-1 bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
        >
          Buat Platform Event
        </Button>
      </div>
    </form>
  );
}
