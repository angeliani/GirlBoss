import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { toast } from 'sonner';
import { User } from '../../App';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (role: 'jobseeker' | 'employer' | 'admin') => {
    if (!email || !password) {
      toast.error('Mohon lengkapi semua field');
      return;
    }

    // Mock login - in real app, this would validate against backend
    const mockUser: User = {
      id: '1',
      name: role === 'jobseeker' ? 'Sarah Wijaya' : role === 'employer' ? 'PT Tech Indonesia' : 'Admin GirlBoss',
      email: email,
      role: role,
    };

    onLogin(mockUser);
    toast.success('Login berhasil!');
    navigate('/');
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-md mx-auto">
        <Card className="border-pink-100 shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-fuchsia-600">
              Masuk ke GirlBoss
            </CardTitle>
            <CardDescription>
              Pilih role Anda untuk melanjutkan
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="jobseeker" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="jobseeker">Jobseeker</TabsTrigger>
                <TabsTrigger value="employer">Employer</TabsTrigger>
                <TabsTrigger value="admin">Admin</TabsTrigger>
              </TabsList>

              <TabsContent value="jobseeker">
                <form onSubmit={(e) => { e.preventDefault(); handleLogin('jobseeker'); }} className="space-y-4">
                  <div>
                    <Label htmlFor="email-jobseeker">Email</Label>
                    <Input
                      id="email-jobseeker"
                      type="email"
                      placeholder="sarah@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="border-pink-200 focus:border-pink-400"
                    />
                  </div>
                  <div>
                    <Label htmlFor="password-jobseeker">Password</Label>
                    <Input
                      id="password-jobseeker"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="border-pink-200 focus:border-pink-400"
                    />
                  </div>
                  <div className="text-right">
                    <Link to="#" className="text-sm text-pink-600 hover:underline">
                      Lupa Password?
                    </Link>
                  </div>
                  <Button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
                  >
                    Masuk sebagai Jobseeker
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="employer">
                <form onSubmit={(e) => { e.preventDefault(); handleLogin('employer'); }} className="space-y-4">
                  <div>
                    <Label htmlFor="email-employer">Email</Label>
                    <Input
                      id="email-employer"
                      type="email"
                      placeholder="company@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="border-pink-200 focus:border-pink-400"
                    />
                  </div>
                  <div>
                    <Label htmlFor="password-employer">Password</Label>
                    <Input
                      id="password-employer"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="border-pink-200 focus:border-pink-400"
                    />
                  </div>
                  <div className="text-right">
                    <Link to="#" className="text-sm text-pink-600 hover:underline">
                      Lupa Password?
                    </Link>
                  </div>
                  <Button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
                  >
                    Masuk sebagai Employer
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="admin">
                <form onSubmit={(e) => { e.preventDefault(); handleLogin('admin'); }} className="space-y-4">
                  <div>
                    <Label htmlFor="email-admin">Email</Label>
                    <Input
                      id="email-admin"
                      type="email"
                      placeholder="admin@girlboss.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="border-pink-200 focus:border-pink-400"
                    />
                  </div>
                  <div>
                    <Label htmlFor="password-admin">Password</Label>
                    <Input
                      id="password-admin"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="border-pink-200 focus:border-pink-400"
                    />
                  </div>
                  <Button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
                  >
                    Masuk sebagai Admin
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            <div className="mt-6 text-center text-sm text-gray-600">
              Belum punya akun?{' '}
              <Link to="/register" className="text-pink-600 hover:underline">
                Daftar di sini
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
