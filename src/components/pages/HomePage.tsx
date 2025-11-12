import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Briefcase, Users, Shield, TrendingUp, Star, Heart } from 'lucide-react';
import { User } from '../../App';

interface HomePageProps {
  user: User | null;
}

export function HomePage({ user }: HomePageProps) {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="text-center max-w-4xl mx-auto mb-16">
        <div className="inline-block mb-4">
          <span className="bg-gradient-to-r from-pink-100 to-fuchsia-100 text-pink-700 px-4 py-2 rounded-full">
            Berdayakan Karirmu
          </span>
        </div>
        <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-fuchsia-600 mb-6">
          Selamat Datang di GirlBoss
        </h1>
        <p className="text-gray-600 mb-8 text-lg">
          Platform pencarian kerja yang didedikasikan khusus untuk memberdayakan perempuan Indonesia. 
          Temukan peluang karir yang tepat, bergabung dengan komunitas yang mendukung, dan wujudkan impianmu.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button 
            onClick={() => navigate('/jobs')}
            className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white px-8 py-6"
          >
            Cari Lowongan Kerja
          </Button>
          {!user && (
            <Button 
              onClick={() => navigate('/register')}
              variant="outline"
              className="border-pink-300 text-pink-600 hover:bg-pink-50 px-8 py-6"
            >
              Daftar Sekarang
            </Button>
          )}
        </div>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <Card className="border-pink-100 hover:shadow-lg transition-shadow">
          <CardContent className="pt-6">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-fuchsia-500 rounded-lg flex items-center justify-center mb-4">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-pink-900 mb-2">Lowongan Khusus Perempuan</h3>
            <p className="text-gray-600 text-sm">
              Akses ribuan lowongan dari perusahaan yang mendukung kesetaraan gender dan pemberdayaan perempuan.
            </p>
          </CardContent>
        </Card>

        <Card className="border-pink-100 hover:shadow-lg transition-shadow">
          <CardContent className="pt-6">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-fuchsia-500 rounded-lg flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-pink-900 mb-2">Lingkungan Aman</h3>
            <p className="text-gray-600 text-sm">
              Sistem pelaporan yang transparan dan responsive untuk memastikan pengalaman yang aman bagi semua pengguna.
            </p>
          </CardContent>
        </Card>

        <Card className="border-pink-100 hover:shadow-lg transition-shadow">
          <CardContent className="pt-6">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-fuchsia-500 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-pink-900 mb-2">Komunitas Supportif</h3>
            <p className="text-gray-600 text-sm">
              Bergabung dengan komunitas perempuan profesional, akses artikel karir, dan dapatkan dukungan yang kamu butuhkan.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-pink-500 to-fuchsia-600 rounded-2xl p-8 md:p-12 mb-16 text-white">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="w-8 h-8" />
            </div>
            <div className="mb-1">5,000+</div>
            <p className="text-pink-100 text-sm">Lowongan Aktif</p>
          </div>
          <div>
            <div className="flex items-center justify-center mb-2">
              <Users className="w-8 h-8" />
            </div>
            <div className="mb-1">10,000+</div>
            <p className="text-pink-100 text-sm">Perempuan Terdaftar</p>
          </div>
          <div>
            <div className="flex items-center justify-center mb-2">
              <Star className="w-8 h-8" />
            </div>
            <div className="mb-1">500+</div>
            <p className="text-pink-100 text-sm">Perusahaan Partner</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center max-w-2xl mx-auto">
        <Heart className="w-12 h-12 text-pink-500 mx-auto mb-4" />
        <h2 className="text-pink-900 mb-4">Mulai Perjalanan Karirmu Hari Ini</h2>
        <p className="text-gray-600 mb-6">
          Bergabunglah dengan ribuan perempuan Indonesia yang telah menemukan karir impian mereka melalui GirlBoss.
        </p>
        {!user && (
          <Button 
            onClick={() => navigate('/register')}
            className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white px-8"
          >
            Daftar Gratis Sekarang
          </Button>
        )}
      </div>
    </div>
  );
}
