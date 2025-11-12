import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Calendar as CalendarIcon, MapPin, Clock, Users, Video, Building2, ChevronLeft, ChevronRight } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const mockEvents = [
  {
    id: '1',
    title: 'Resume Writing Workshop for Women',
    type: 'Workshop',
    organizer: 'GirlBoss Team',
    organizerType: 'platform',
    date: '25 Oktober 2025',
    time: '14:00 - 16:00 WIB',
    location: 'Online - Zoom',
    isOnline: true,
    attendees: 45,
    maxAttendees: 100,
    description: 'Pelajari cara membuat resume yang menarik perhatian recruiter dan menonjolkan keahlian Anda.',
    image: 'https://images.unsplash.com/photo-1517130038641-a774d04afb3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrc2hvcCUyMHRyYWluaW5nfGVufDF8fHx8MTc2MTE0MDM3NHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Workshop',
  },
  {
    id: '2',
    title: 'Tech Career Fair 2025',
    type: 'Career Fair',
    organizer: 'PT Digital Indonesia',
    organizerType: 'employer',
    date: '28 Oktober 2025',
    time: '09:00 - 17:00 WIB',
    location: 'Jakarta Convention Center',
    isOnline: false,
    attendees: 234,
    maxAttendees: 500,
    description: 'Bertemu langsung dengan perusahaan tech terkemuka dan explore peluang karir di industri teknologi.',
    image: 'https://images.unsplash.com/photo-1728933102332-a4f1a281a621?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGV2ZW50JTIwc2VtaW5hcnxlbnwxfHx8fDE3NjExNDAzNzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Career Fair',
  },
  {
    id: '3',
    title: 'Women in Leadership Webinar',
    type: 'Webinar',
    organizer: 'GirlBoss Team',
    organizerType: 'platform',
    date: '30 Oktober 2025',
    time: '19:00 - 21:00 WIB',
    location: 'Online - Google Meet',
    isOnline: true,
    attendees: 156,
    maxAttendees: 200,
    description: 'Inspirasi dan strategi dari para women leaders tentang bagaimana mencapai posisi kepemimpinan.',
    image: 'https://images.unsplash.com/photo-1760346547318-7e309662467d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJpbmFyJTIwb25saW5lJTIwbWVldGluZ3xlbnwxfHx8fDE3NjEwNDYwMzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Webinar',
  },
  {
    id: '4',
    title: 'Salary Negotiation Masterclass',
    type: 'Workshop',
    organizer: 'Creative Studio',
    organizerType: 'employer',
    date: '2 November 2025',
    time: '10:00 - 12:00 WIB',
    location: 'Online - Zoom',
    isOnline: true,
    attendees: 67,
    maxAttendees: 150,
    description: 'Kuasai seni negosiasi gaji dan dapatkan kompensasi yang sesuai dengan value Anda.',
    image: 'https://images.unsplash.com/photo-1517130038641-a774d04afb3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrc2hvcCUyMHRyYWluaW5nfGVufDF8fHx8MTc2MTE0MDM3NHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Workshop',
  },
  {
    id: '5',
    title: 'Networking Night for Women Professionals',
    type: 'Networking',
    organizer: 'GirlBoss Team',
    organizerType: 'platform',
    date: '5 November 2025',
    time: '18:00 - 21:00 WIB',
    location: 'Senayan City, Jakarta',
    isOnline: false,
    attendees: 89,
    maxAttendees: 120,
    description: 'Perluas network profesional Anda dan connect dengan sesama women professionals dari berbagai industri.',
    image: 'https://images.unsplash.com/photo-1728933102332-a4f1a281a621?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGV2ZW50JTIwc2VtaW5hcnxlbnwxfHx8fDE3NjExNDAzNzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Networking',
  },
  {
    id: '6',
    title: 'Personal Branding Workshop',
    type: 'Workshop',
    organizer: 'E-Commerce Giant',
    organizerType: 'employer',
    date: '8 November 2025',
    time: '13:00 - 15:00 WIB',
    location: 'Online - Zoom',
    isOnline: true,
    attendees: 112,
    maxAttendees: 200,
    description: 'Bangun personal brand yang kuat di media sosial dan tingkatkan visibility profesional Anda.',
    image: 'https://images.unsplash.com/photo-1760346547318-7e309662467d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJpbmFyJTIwb25saW5lJTIwbWVldGluZ3xlbnwxfHx8fDE3NjEwNDYwMzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Workshop',
  },
];

export function EventsPage() {
  const navigate = useNavigate();
  const [view, setView] = useState<'list' | 'calendar'>('list');
  const [filterCategory, setFilterCategory] = useState('all');

  const filteredEvents = mockEvents.filter(event => {
    if (filterCategory === 'all') return true;
    return event.category === filterCategory;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-pink-900 mb-4">Event & Workshop</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Ikuti berbagai event, workshop, dan webinar untuk mengembangkan karir dan memperluas network profesional Anda.
        </p>
      </div>

      {/* View Toggle */}
      <Tabs value={view} onValueChange={(v) => setView(v as 'list' | 'calendar')} className="mb-6">
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
          <TabsTrigger value="list">List View</TabsTrigger>
          <TabsTrigger value="calendar">Calendar View</TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="mt-8">
          {/* Category Filter */}
          <div className="flex gap-2 mb-6 flex-wrap justify-center">
            <Button
              variant={filterCategory === 'all' ? 'default' : 'outline'}
              onClick={() => setFilterCategory('all')}
              className={filterCategory === 'all' 
                ? 'bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white' 
                : 'border-pink-300 text-pink-600 hover:bg-pink-50'}
            >
              Semua Event
            </Button>
            {['Workshop', 'Webinar', 'Career Fair', 'Networking'].map(cat => (
              <Button
                key={cat}
                variant={filterCategory === cat ? 'default' : 'outline'}
                onClick={() => setFilterCategory(cat)}
                className={filterCategory === cat 
                  ? 'bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white' 
                  : 'border-pink-300 text-pink-600 hover:bg-pink-50'}
              >
                {cat}
              </Button>
            ))}
          </div>

          {/* Events List */}
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <Card 
                key={event.id} 
                className="border-pink-100 hover:shadow-lg transition-shadow cursor-pointer group overflow-hidden"
                onClick={() => navigate(`/events/${event.id}`)}
              >
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-pink-500 text-white hover:bg-pink-600">
                      {event.category}
                    </Badge>
                  </div>
                  {event.organizerType === 'platform' && (
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-fuchsia-600 text-white">
                        GirlBoss Event
                      </Badge>
                    </div>
                  )}
                </div>
                <CardContent className="p-6">
                  <h3 className="text-pink-900 mb-2 group-hover:text-pink-600 transition-colors line-clamp-2">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {event.description}
                  </p>
                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-2">
                      <CalendarIcon className="w-4 h-4 text-pink-600" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-pink-600" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {event.isOnline ? (
                        <Video className="w-4 h-4 text-pink-600" />
                      ) : (
                        <MapPin className="w-4 h-4 text-pink-600" />
                      )}
                      <span className="line-clamp-1">{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {event.organizerType === 'platform' ? (
                        <>
                          <Building2 className="w-4 h-4 text-pink-600" />
                          <span>{event.organizer}</span>
                        </>
                      ) : (
                        <>
                          <Building2 className="w-4 h-4 text-pink-600" />
                          <span>by {event.organizer}</span>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-pink-100">
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Users className="w-4 h-4 text-pink-600" />
                      <span>{event.attendees}/{event.maxAttendees}</span>
                    </div>
                    <Button 
                      size="sm"
                      className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
                    >
                      Daftar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="calendar" className="mt-8">
          <CalendarView events={mockEvents} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function CalendarView({ events }: { events: typeof mockEvents }) {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 9, 1)); // October 2025

  const monthNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const getEventsForDate = (day: number) => {
    const dateStr = `${day} ${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
    return events.filter(event => event.date === dateStr);
  };

  return (
    <Card className="border-pink-100 max-w-6xl mx-auto">
      <CardContent className="p-6">
        {/* Calendar Header */}
        <div className="flex items-center justify-between mb-6">
          <Button variant="outline" onClick={prevMonth} className="border-pink-300 text-pink-600 hover:bg-pink-50">
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <h2 className="text-pink-900">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h2>
          <Button variant="outline" onClick={nextMonth} className="border-pink-300 text-pink-600 hover:bg-pink-50">
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {/* Day headers */}
          {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map(day => (
            <div key={day} className="text-center text-sm text-gray-600 p-2">
              {day}
            </div>
          ))}

          {/* Empty cells for days before month starts */}
          {Array.from({ length: firstDayOfMonth }).map((_, i) => (
            <div key={`empty-${i}`} className="p-2 h-24"></div>
          ))}

          {/* Calendar days */}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const dayEvents = getEventsForDate(day);
            
            return (
              <div 
                key={day} 
                className={`p-2 h-24 border border-pink-100 rounded-lg hover:bg-pink-50 transition-colors ${
                  dayEvents.length > 0 ? 'bg-pink-50/50' : ''
                }`}
              >
                <div className="text-sm text-gray-900 mb-1">{day}</div>
                {dayEvents.slice(0, 2).map((event, idx) => (
                  <div 
                    key={idx}
                    className="text-xs bg-pink-500 text-white px-1 py-0.5 rounded mb-1 truncate cursor-pointer hover:bg-pink-600"
                    title={event.title}
                  >
                    {event.title}
                  </div>
                ))}
                {dayEvents.length > 2 && (
                  <div className="text-xs text-pink-600">+{dayEvents.length - 2} lainnya</div>
                )}
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-6 pt-6 border-t border-pink-100">
          <div className="flex gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-pink-500 rounded"></div>
              <span className="text-sm text-gray-600">Event Tersedia</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-fuchsia-600 rounded"></div>
              <span className="text-sm text-gray-600">GirlBoss Event</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
