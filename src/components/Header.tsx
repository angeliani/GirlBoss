import { Link, useNavigate } from 'react-router-dom';
import { Bell, User, LogOut, Briefcase, Users, FileText, Flag, Menu, Settings, LayoutDashboard, Building2, UserCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from './ui/sheet';
import { User as UserType } from '../App';

interface HeaderProps {
  user: UserType | null;
  onLogout: () => void;
}

export function Header({ user, onLogout }: HeaderProps) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const JobseekerLinks = () => (
    <>
      <Link to="/jobs" className="hover:text-pink-600 transition-colors">
        Cari Lowongan
      </Link>
      <Link to="/my-applications" className="hover:text-pink-600 transition-colors">
        Lamaran Saya
      </Link>
      <Link to="/events" className="hover:text-pink-600 transition-colors">
        Events
      </Link>
      <Link to="/articles" className="hover:text-pink-600 transition-colors">
        Artikel
      </Link>
      <Link to="/report-employer" className="hover:text-pink-600 transition-colors">
        Laporkan
      </Link>
    </>
  );

  const EmployerLinks = () => (
    <>
      <Link to="/manage-jobs" className="hover:text-pink-600 transition-colors">
        Lowongan Saya
      </Link>
      <Link to="/post-job" className="hover:text-pink-600 transition-colors">
        Posting Lowongan
      </Link>
      <Link to="/manage-applications" className="hover:text-pink-600 transition-colors">
        Kelola Lamaran
      </Link>
      <Link to="/manage-events" className="hover:text-pink-600 transition-colors">
        Event Saya
      </Link>
      <Link to="/submit-article" className="hover:text-pink-600 transition-colors">
        Submit Artikel
      </Link>
    </>
  );

  const AdminLinks = () => (
    <>
      <Link to="/admin/verification" className="hover:text-pink-600 transition-colors">
        Verifikasi Employer
      </Link>
      <Link to="/admin/reports" className="hover:text-pink-600 transition-colors">
        Kelola Laporan
      </Link>
      <Link to="/admin/articles" className="hover:text-pink-600 transition-colors">
        Kelola Artikel
      </Link>
      <Link to="/admin/events" className="hover:text-pink-600 transition-colors">
        Kelola Event
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-pink-100 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-fuchsia-600 rounded-lg flex items-center justify-center shadow-lg">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-fuchsia-600">
              GirlBoss
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {user?.role === 'jobseeker' && <JobseekerLinks />}
            {user?.role === 'employer' && <EmployerLinks />}
            {user?.role === 'admin' && <AdminLinks />}
            {!user && (
              <>
                <Link to="/jobs" className="hover:text-pink-600 transition-colors">
                  Cari Lowongan
                </Link>
                <Link to="/events" className="hover:text-pink-600 transition-colors">
                  Events
                </Link>
                <Link to="/articles" className="hover:text-pink-600 transition-colors">
                  Artikel
                </Link>
              </>
            )}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {user ? (
              <>
                {/* Notifications */}
                <Link to="/notifications">
                  <Button variant="ghost" size="icon" className="relative hover:bg-pink-50">
                    <Bell className="w-5 h-5 text-gray-600" />
                    <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-fuchsia-500 text-white text-xs">
                      3
                    </Badge>
                  </Button>
                </Link>

                {/* User Menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button 
                      className="w-8 h-8 bg-gradient-to-br from-pink-400 to-fuchsia-500 rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                      title="Menu Profil"
                    >
                      <User className="w-4 h-4 text-white" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-64 border-pink-100 z-[100]">
                    {/* User Info Header */}
                    <div className="px-3 py-3 bg-gradient-to-r from-pink-50 to-fuchsia-50 border-b border-pink-100">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-fuchsia-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <User className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-900 truncate">{user.name}</p>
                          <p className="text-xs text-gray-500 truncate">{user.email}</p>
                        </div>
                      </div>
                      <Badge className="mt-2 bg-pink-100 text-pink-700 hover:bg-pink-200 border-0">
                        {user.role === 'jobseeker' ? '👩‍💼 Pencari Kerja' : user.role === 'employer' ? '🏢 Perusahaan' : '⚙️ Admin'}
                      </Badge>
                    </div>
                    
                    <DropdownMenuSeparator />
                    
                    {/* Profile Menu Item */}
                    <DropdownMenuItem 
                      onClick={() => navigate('/profile')}
                      className="cursor-pointer hover:bg-pink-50 focus:bg-pink-50"
                    >
                      {user.role === 'employer' ? (
                        <Building2 className="w-4 h-4 mr-3 text-pink-600" />
                      ) : (
                        <UserCircle className="w-4 h-4 mr-3 text-pink-600" />
                      )}
                      <div>
                        <div className="text-sm">{user.role === 'employer' ? 'Profil Perusahaan' : 'Profil Saya'}</div>
                        <div className="text-xs text-gray-500">Kelola informasi profil</div>
                      </div>
                    </DropdownMenuItem>

                    {/* Dashboard Menu Item - Role Specific */}
                    {user.role === 'jobseeker' && (
                      <DropdownMenuItem 
                        onClick={() => navigate('/my-applications')}
                        className="cursor-pointer hover:bg-pink-50 focus:bg-pink-50"
                      >
                        <LayoutDashboard className="w-4 h-4 mr-3 text-pink-600" />
                        <div>
                          <div className="text-sm">Dashboard</div>
                          <div className="text-xs text-gray-500">Lamaran & aktivitas</div>
                        </div>
                      </DropdownMenuItem>
                    )}

                    {user.role === 'employer' && (
                      <DropdownMenuItem 
                        onClick={() => navigate('/manage-jobs')}
                        className="cursor-pointer hover:bg-pink-50 focus:bg-pink-50"
                      >
                        <LayoutDashboard className="w-4 h-4 mr-3 text-pink-600" />
                        <div>
                          <div className="text-sm">Dashboard</div>
                          <div className="text-xs text-gray-500">Lowongan & lamaran</div>
                        </div>
                      </DropdownMenuItem>
                    )}

                    {user.role === 'admin' && (
                      <DropdownMenuItem 
                        onClick={() => navigate('/admin/reports')}
                        className="cursor-pointer hover:bg-pink-50 focus:bg-pink-50"
                      >
                        <LayoutDashboard className="w-4 h-4 mr-3 text-pink-600" />
                        <div>
                          <div className="text-sm">Admin Dashboard</div>
                          <div className="text-xs text-gray-500">Kelola platform</div>
                        </div>
                      </DropdownMenuItem>
                    )}

                    {/* Notifications */}
                    <DropdownMenuItem 
                      onClick={() => navigate('/notifications')}
                      className="cursor-pointer hover:bg-pink-50 focus:bg-pink-50"
                    >
                      <Bell className="w-4 h-4 mr-3 text-pink-600" />
                      <div className="flex items-center justify-between flex-1">
                        <div>
                          <div className="text-sm">Notifikasi</div>
                          <div className="text-xs text-gray-500">Lihat semua notifikasi</div>
                        </div>
                        <Badge className="ml-2 bg-fuchsia-500 text-white text-xs px-2">3</Badge>
                      </div>
                    </DropdownMenuItem>

                    <DropdownMenuSeparator />

                    {/* Settings - Links to Settings tab in Profile */}
                    <DropdownMenuItem 
                      onClick={() => {
                        navigate('/profile');
                        // Note: In a real app, you might want to pass state to open the settings tab
                      }}
                      className="cursor-pointer hover:bg-pink-50 focus:bg-pink-50"
                    >
                      <Settings className="w-4 h-4 mr-3 text-gray-600" />
                      <div>
                        <div className="text-sm">Pengaturan</div>
                        <div className="text-xs text-gray-500">Privasi & keamanan</div>
                      </div>
                    </DropdownMenuItem>

                    <DropdownMenuSeparator />

                    {/* Logout */}
                    <DropdownMenuItem 
                      onClick={handleLogout}
                      className="cursor-pointer hover:bg-red-50 focus:bg-red-50 text-red-600"
                    >
                      <LogOut className="w-4 h-4 mr-3" />
                      <div>
                        <div className="text-sm">Keluar</div>
                        <div className="text-xs text-red-400">Logout dari akun</div>
                      </div>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Button variant="ghost" onClick={() => navigate('/login')} className="hidden md:inline-flex">
                  Masuk
                </Button>
                <Button 
                  onClick={() => navigate('/register')}
                  className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
                >
                  Daftar
                </Button>
              </>
            )}

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetTitle>Menu Navigasi</SheetTitle>
                <SheetDescription className="sr-only">
                  Menu navigasi untuk {user ? user.name : 'pengguna'}
                </SheetDescription>
                <nav className="flex flex-col gap-4 mt-8">
                  {user?.role === 'jobseeker' && <JobseekerLinks />}
                  {user?.role === 'employer' && <EmployerLinks />}
                  {user?.role === 'admin' && <AdminLinks />}
                  {!user && (
                    <>
                      <Link to="/jobs" className="hover:text-pink-600 transition-colors">
                        Cari Lowongan
                      </Link>
                      <Link to="/events" className="hover:text-pink-600 transition-colors">
                        Events
                      </Link>
                      <Link to="/articles" className="hover:text-pink-600 transition-colors">
                        Artikel
                      </Link>
                      <Link to="/login" className="hover:text-pink-600 transition-colors">
                        Masuk
                      </Link>
                    </>
                  )}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
