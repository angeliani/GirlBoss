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
import { Plus, Edit, Trash2, Eye, Users, Calendar } from 'lucide-react';
import { toast } from 'sonner';

const mockEvents = [
  {
    id: '1',
    title: 'Tech Career Fair 2025',
    date: '28 Oktober 2025',
    time: '09:00 - 17:00 WIB',
    location: 'Jakarta Convention Center',
    type: 'offline',
    attendees: 234,
    maxAttendees: 500,
    status: 'Published',
  },
  {
    id: '2',
    title: 'Salary Negotiation Masterclass',
    date: '2 November 2025',
    time: '10:00 - 12:00 WIB',
    location: 'Zoom Meeting',
    type: 'online',
    attendees: 67,
    maxAttendees: 150,
    status: 'Published',
  },
  {
    id: '3',
    title: 'Personal Branding Workshop',
    date: '8 November 2025',
    time: '13:00 - 15:00 WIB',
    location: 'Zoom Meeting',
    type: 'online',
    attendees: 112,
    maxAttendees: 200,
    status: 'Draft',
  },
];

export function ManageEventsPage() {
  const [isCreating, setIsCreating] = useState(false);
  const [editingEvent, setEditingEvent] = useState<typeof mockEvents[0] | null>(null);

  const handleDelete = (eventId: string, title: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus event "${title}"?`)) {
      toast.success('Event berhasil dihapus');
    }
  };

  const stats = {
    total: mockEvents.length,
    published: mockEvents.filter(e => e.status === 'Published').length,
    draft: mockEvents.filter(e => e.status === 'Draft').length,
    totalAttendees: mockEvents.reduce((sum, e) => sum + e.attendees, 0),
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-pink-900">Event Saya</h1>
        <Dialog open={isCreating} onOpenChange={setIsCreating}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Event Baru
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-pink-900">Buat Event Baru</DialogTitle>
              <DialogDescription>
                Buat event untuk menarik talenta dan membangun brand awareness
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
        <Card className="border-gray-100">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Draft</p>
            <p className="text-gray-600">{stats.draft}</p>
          </CardContent>
        </Card>
        <Card className="border-blue-100">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Total Peserta</p>
            <p className="text-blue-600">{stats.totalAttendees}</p>
          </CardContent>
        </Card>
      </div>

      {/* Events Table */}
      <Card className="border-pink-100">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Event</TableHead>
                <TableHead>Tanggal & Waktu</TableHead>
                <TableHead>Lokasi</TableHead>
                <TableHead>Peserta</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockEvents.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                    Belum ada event dibuat
                  </TableCell>
                </TableRow>
              ) : (
                mockEvents.map((event) => (
                  <TableRow key={event.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-pink-600" />
                        <span className="text-gray-900">{event.title}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm text-gray-900">{event.date}</p>
                        <p className="text-xs text-gray-500">{event.time}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={event.type === 'online' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}>
                        {event.type === 'online' ? 'Online' : 'Offline'}
                      </Badge>
                      <p className="text-xs text-gray-600 mt-1">{event.location}</p>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm">
                        <Users className="w-4 h-4 text-pink-600" />
                        <span className="text-gray-900">{event.attendees}/{event.maxAttendees}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={event.status === 'Published' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}>
                        {event.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="border-pink-300 text-pink-600 hover:bg-pink-50"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => setEditingEvent(event)}
                              className="border-blue-300 text-blue-600 hover:bg-blue-50"
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle className="text-pink-900">Edit Event</DialogTitle>
                            </DialogHeader>
                            <EventForm event={editingEvent} onClose={() => setEditingEvent(null)} />
                          </DialogContent>
                        </Dialog>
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

function EventForm({ event, onClose }: { event?: any; onClose: () => void }) {
  const handleSave = () => {
    toast.success(event ? 'Event berhasil diupdate' : 'Event berhasil dibuat');
    onClose();
  };

  return (
    <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
      <div>
        <Label htmlFor="title">Judul Event *</Label>
        <Input
          id="title"
          placeholder="e.g., Tech Career Fair 2025"
          defaultValue={event?.title}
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
            defaultValue={event?.date}
            className="border-pink-200"
            required
          />
        </div>
        <div>
          <Label htmlFor="time">Waktu *</Label>
          <Input
            id="time"
            placeholder="e.g., 09:00 - 17:00 WIB"
            defaultValue={event?.time}
            className="border-pink-200"
            required
          />
        </div>
      </div>

      <div>
        <Label htmlFor="type">Tipe Event *</Label>
        <Select defaultValue={event?.type || 'online'}>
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
          placeholder="e.g., Zoom Meeting atau Jakarta Convention Center"
          defaultValue={event?.location}
          className="border-pink-200"
          required
        />
      </div>

      <div>
        <Label htmlFor="maxAttendees">Maksimal Peserta *</Label>
        <Input
          id="maxAttendees"
          type="number"
          placeholder="e.g., 100"
          defaultValue={event?.maxAttendees}
          className="border-pink-200"
          required
        />
      </div>

      <div>
        <Label htmlFor="description">Deskripsi Event *</Label>
        <Textarea
          id="description"
          placeholder="Jelaskan tentang event Anda..."
          className="border-pink-200"
          rows={4}
          required
        />
      </div>

      <div>
        <Label htmlFor="status">Status *</Label>
        <Select defaultValue={event?.status || 'Draft'}>
          <SelectTrigger className="border-pink-200">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Draft">Draft</SelectItem>
            <SelectItem value="Published">Published</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onClose} className="flex-1">
          Batal
        </Button>
        <Button 
          type="submit"
          className="flex-1 bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
        >
          {event ? 'Update Event' : 'Buat Event'}
        </Button>
      </div>
    </form>
  );
}
