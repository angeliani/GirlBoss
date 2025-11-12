import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { ArrowLeft, Calendar, Clock, MapPin, Video, Users, Building2, Share2, Bookmark, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { toast } from 'sonner';

export function EventDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock event data
  const event = {
    id: id,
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
    description: 'Workshop interaktif yang akan mengajarkan Anda cara membuat resume yang menarik perhatian recruiter dan menonjolkan keahlian serta pengalaman Anda dengan efektif.',
    image: 'https://images.unsplash.com/photo-1517130038641-a774d04afb3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrc2hvcCUyMHRyYWluaW5nfGVufDF8fHx8MTc2MTE0MDM3NHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Workshop',
    agenda: [
      'Pembukaan dan Introduction (10 menit)',
      'Struktur Resume yang Efektif (30 menit)',
      'Tips Menulis Achievement-Oriented Bullets (30 menit)',
      'Design & Formatting Best Practices (20 menit)',
      'Review & Q&A Session (30 menit)',
    ],
    speakers: [
      { name: 'Dr. Sarah Amanda', title: 'Career Coach & HR Expert' },
      { name: 'Linda Kartini', title: 'Senior Recruiter' },
    ],
    requirements: [
      'Laptop/PC dengan koneksi internet stabil',
      'Aplikasi Zoom (akan dibagikan link via email)',
      'Draft resume Anda (optional, untuk review session)',
    ],
    benefits: [
      'Materi lengkap dalam bentuk PDF',
      'Template resume profesional',
      'E-Certificate kehadiran',
      'Akses recording workshop selama 7 hari',
      'Networking dengan peserta lain',
    ],
  };

  const handleRegister = () => {
    toast.success('Pendaftaran berhasil! Link event akan dikirim ke email Anda.');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Button 
        variant="ghost" 
        onClick={() => navigate('/events')}
        className="mb-6 hover:bg-pink-50"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Kembali ke Events
      </Button>

      <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Hero Image */}
          <div className="relative h-[400px] rounded-2xl overflow-hidden mb-6">
            <ImageWithFallback
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover"
            />
            {event.organizerType === 'platform' && (
              <div className="absolute top-4 left-4">
                <Badge className="bg-fuchsia-600 text-white text-sm px-3 py-1">
                  GirlBoss Event
                </Badge>
              </div>
            )}
            <Badge className="absolute top-4 right-4 bg-pink-500 text-white text-sm px-3 py-1">
              {event.category}
            </Badge>
          </div>

          <Card className="border-pink-100">
            <CardContent className="p-8">
              {/* Title */}
              <h1 className="text-pink-900 mb-4">{event.title}</h1>

              {/* Event Info */}
              <div className="grid md:grid-cols-2 gap-4 mb-6 p-4 bg-pink-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-pink-600" />
                  <div>
                    <p className="text-xs text-gray-500">Tanggal</p>
                    <p className="text-sm text-gray-900">{event.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-pink-600" />
                  <div>
                    <p className="text-xs text-gray-500">Waktu</p>
                    <p className="text-sm text-gray-900">{event.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {event.isOnline ? (
                    <Video className="w-5 h-5 text-pink-600" />
                  ) : (
                    <MapPin className="w-5 h-5 text-pink-600" />
                  )}
                  <div>
                    <p className="text-xs text-gray-500">Lokasi</p>
                    <p className="text-sm text-gray-900">{event.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Building2 className="w-5 h-5 text-pink-600" />
                  <div>
                    <p className="text-xs text-gray-500">Organizer</p>
                    <p className="text-sm text-gray-900">{event.organizer}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h2 className="text-pink-900 mb-3">Tentang Event</h2>
                <p className="text-gray-600">{event.description}</p>
              </div>

              <Separator className="my-6" />

              {/* Agenda */}
              <div className="mb-6">
                <h2 className="text-pink-900 mb-3">Agenda</h2>
                <ul className="space-y-2">
                  {event.agenda.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-600">
                      <CheckCircle className="w-5 h-5 text-pink-500 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Separator className="my-6" />

              {/* Speakers */}
              <div className="mb-6">
                <h2 className="text-pink-900 mb-3">Pembicara</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {event.speakers.map((speaker, index) => (
                    <div key={index} className="flex gap-3 p-4 bg-pink-50 rounded-lg">
                      <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-fuchsia-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Users className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-gray-900">{speaker.name}</p>
                        <p className="text-sm text-gray-600">{speaker.title}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Separator className="my-6" />

              {/* Requirements */}
              <div className="mb-6">
                <h2 className="text-pink-900 mb-3">Yang Perlu Disiapkan</h2>
                <ul className="space-y-2">
                  {event.requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-600">
                      <span className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2 flex-shrink-0"></span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Separator className="my-6" />

              {/* Benefits */}
              <div>
                <h2 className="text-pink-900 mb-3">Apa yang Akan Anda Dapatkan</h2>
                <ul className="space-y-2">
                  {event.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-600">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Card className="border-pink-100 sticky top-24">
            <CardContent className="p-6">
              {/* Registration Status */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Pendaftar</span>
                  <span className="text-sm text-pink-600">
                    {event.attendees}/{event.maxAttendees}
                  </span>
                </div>
                <div className="w-full bg-pink-100 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-pink-500 to-fuchsia-600 h-2 rounded-full"
                    style={{ width: `${(event.attendees / event.maxAttendees) * 100}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {event.maxAttendees - event.attendees} slot tersisa
                </p>
              </div>

              {/* Register Button */}
              <Button 
                onClick={handleRegister}
                className="w-full bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white mb-3"
              >
                Daftar Sekarang - Gratis
              </Button>

              <div className="grid grid-cols-2 gap-2 mb-6">
                <Button variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50">
                  <Bookmark className="w-4 h-4 mr-2" />
                  Simpan
                </Button>
                <Button variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50">
                  <Share2 className="w-4 h-4 mr-2" />
                  Bagikan
                </Button>
              </div>

              <Separator className="my-6" />

              {/* Info */}
              <div className="bg-pink-50 rounded-lg p-4">
                <h3 className="text-pink-900 mb-3">Informasi Penting</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Link meeting akan dikirim H-1 via email</li>
                  <li>• Pastikan email Anda aktif</li>
                  <li>• Recording tersedia untuk peserta terdaftar</li>
                  <li>• Sertifikat digital akan dikirim setelah event</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
