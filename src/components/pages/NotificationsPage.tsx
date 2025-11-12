import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Briefcase, Bell, AlertCircle, CheckCircle, Calendar, Trash2 } from 'lucide-react';
import { User } from '../../App';

interface NotificationsPageProps {
  user: User;
}

const mockNotifications = {
  jobseeker: [
    {
      id: '1',
      type: 'application',
      title: 'Status Lamaran Diupdate',
      message: 'Lamaran Anda untuk posisi Frontend Developer di PT Digital Indonesia telah ditinjau.',
      timestamp: '2 jam yang lalu',
      read: false,
      icon: Briefcase,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      id: '2',
      type: 'recommendation',
      title: 'Lowongan Baru Untukmu',
      message: '5 lowongan baru sesuai dengan profilmu: UI/UX Designer, Product Manager, dan lainnya.',
      timestamp: '5 jam yang lalu',
      read: false,
      icon: Bell,
      color: 'text-pink-600',
      bgColor: 'bg-pink-100',
    },
    {
      id: '3',
      type: 'application',
      title: 'Undangan Wawancara',
      message: 'Selamat! Anda diundang untuk wawancara posisi UI/UX Designer di Creative Studio.',
      timestamp: '1 hari yang lalu',
      read: true,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      id: '4',
      type: 'report',
      title: 'Update Laporan',
      message: 'Laporan Anda terhadap PT Tech Scam telah ditinjau dan sedang dalam proses investigasi.',
      timestamp: '2 hari yang lalu',
      read: true,
      icon: AlertCircle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      id: '5',
      type: 'deadline',
      title: 'Deadline Melamar',
      message: 'Lowongan Marketing Manager di E-Commerce Giant akan ditutup dalam 2 hari.',
      timestamp: '3 hari yang lalu',
      read: true,
      icon: Calendar,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
  ],
  employer: [
    {
      id: '1',
      type: 'application',
      title: 'Lamaran Baru Masuk',
      message: 'Sarah Wijaya telah melamar untuk posisi Frontend Developer.',
      timestamp: '1 jam yang lalu',
      read: false,
      icon: Briefcase,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      id: '2',
      type: 'application',
      title: '5 Lamaran Baru',
      message: 'Anda menerima 5 lamaran baru untuk berbagai posisi yang Anda posting.',
      timestamp: '3 jam yang lalu',
      read: false,
      icon: Bell,
      color: 'text-pink-600',
      bgColor: 'bg-pink-100',
    },
    {
      id: '3',
      type: 'deadline',
      title: 'Lowongan Akan Berakhir',
      message: 'Lowongan UI/UX Designer akan ditutup dalam 3 hari.',
      timestamp: '1 hari yang lalu',
      read: true,
      icon: Calendar,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
  ],
  admin: [
    {
      id: '1',
      type: 'report',
      title: 'Laporan Baru',
      message: 'Laporan baru masuk terhadap PT Tech Scam dengan kategori Penipuan.',
      timestamp: '30 menit yang lalu',
      read: false,
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    },
    {
      id: '2',
      type: 'system',
      title: '3 Laporan Membutuhkan Review',
      message: 'Terdapat 3 laporan yang perlu segera ditinjau.',
      timestamp: '2 jam yang lalu',
      read: false,
      icon: Bell,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      id: '3',
      type: 'report',
      title: 'Laporan Diselesaikan',
      message: 'Laporan R003 terhadap Marketing Mislead telah ditandai sebagai Terbukti.',
      timestamp: '1 hari yang lalu',
      read: true,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
  ],
};

export function NotificationsPage({ user }: NotificationsPageProps) {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  
  const notifications = user.role === 'jobseeker' 
    ? mockNotifications.jobseeker 
    : user.role === 'employer' 
    ? mockNotifications.employer 
    : mockNotifications.admin;

  const filteredNotifications = notifications.filter(notif => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notif.read;
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-pink-900 mb-1">Notifikasi</h1>
            <p className="text-gray-600">
              Anda memiliki <span className="text-pink-600">{unreadCount}</span> notifikasi yang belum dibaca
            </p>
          </div>
          <Button 
            variant="outline"
            className="border-pink-300 text-pink-600 hover:bg-pink-50"
          >
            Tandai Semua Dibaca
          </Button>
        </div>

        {/* Filter Tabs */}
        <Tabs value={filter} onValueChange={setFilter} className="mb-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="all">
              Semua ({notifications.length})
            </TabsTrigger>
            <TabsTrigger value="unread">
              Belum Dibaca ({unreadCount})
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Notifications List */}
        <div className="space-y-3">
          {filteredNotifications.length === 0 ? (
            <Card className="border-pink-100">
              <CardContent className="p-12 text-center">
                <Bell className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 mb-4">Tidak ada notifikasi</p>
                <Button 
                  onClick={() => navigate('/')}
                  className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
                >
                  Kembali ke Beranda
                </Button>
              </CardContent>
            </Card>
          ) : (
            filteredNotifications.map((notification) => {
              const Icon = notification.icon;
              return (
                <Card 
                  key={notification.id}
                  className={`border-pink-100 hover:shadow-md transition-shadow cursor-pointer ${
                    !notification.read ? 'bg-pink-50/50' : ''
                  }`}
                >
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <div className={`w-12 h-12 ${notification.bgColor} rounded-full flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`w-6 h-6 ${notification.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <h3 className={`text-gray-900 ${!notification.read ? 'font-semibold' : ''}`}>
                            {notification.title}
                          </h3>
                          {!notification.read && (
                            <Badge className="bg-pink-500 text-white text-xs ml-2">
                              Baru
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          {notification.message}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">
                            {notification.timestamp}
                          </span>
                          <Button 
                            size="sm" 
                            variant="ghost"
                            className="text-gray-400 hover:text-red-500 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
