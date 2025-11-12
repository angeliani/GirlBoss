import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Checkbox } from '../ui/checkbox';
import { toast } from 'sonner';

export function RegisterPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState<'jobseeker' | 'employer'>('jobseeker');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreedToTerms: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      toast.error('Mohon lengkapi semua field');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error('Password tidak cocok');
      return;
    }

    if (!formData.agreedToTerms) {
      toast.error('Mohon setujui syarat dan ketentuan');
      return;
    }

    toast.success('Registrasi berhasil! Silakan login.');
    navigate('/login');
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-md mx-auto">
        <Card className="border-pink-100 shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-fuchsia-600">
              Daftar di GirlBoss
            </CardTitle>
            <CardDescription>
              Mulai perjalanan karirmu bersama kami
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Role Selection */}
              <div>
                <Label className="mb-3 block">Daftar sebagai:</Label>
                <RadioGroup value={role} onValueChange={(value) => setRole(value as 'jobseeker' | 'employer')}>
                  <div className="flex items-center space-x-2 p-3 border border-pink-200 rounded-lg hover:bg-pink-50">
                    <RadioGroupItem value="jobseeker" id="jobseeker" />
                    <Label htmlFor="jobseeker" className="cursor-pointer flex-1">
                      <div>Pencari Kerja</div>
                      <p className="text-xs text-gray-500">Saya mencari peluang karir</p>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border border-pink-200 rounded-lg hover:bg-pink-50">
                    <RadioGroupItem value="employer" id="employer" />
                    <Label htmlFor="employer" className="cursor-pointer flex-1">
                      <div>Perusahaan</div>
                      <p className="text-xs text-gray-500">Saya ingin merekrut talenta</p>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Name */}
              <div>
                <Label htmlFor="name">
                  {role === 'jobseeker' ? 'Nama Lengkap' : 'Nama Perusahaan'}
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder={role === 'jobseeker' ? 'Sarah Wijaya' : 'PT Tech Indonesia'}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="border-pink-200 focus:border-pink-400"
                />
              </div>

              {/* Email */}
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="border-pink-200 focus:border-pink-400"
                />
              </div>

              {/* Password */}
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Minimal 8 karakter"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="border-pink-200 focus:border-pink-400"
                />
              </div>

              {/* Confirm Password */}
              <div>
                <Label htmlFor="confirmPassword">Konfirmasi Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Ketik ulang password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="border-pink-200 focus:border-pink-400"
                />
              </div>

              {/* Terms */}
              <div className="flex items-start space-x-2">
                <Checkbox
                  id="terms"
                  checked={formData.agreedToTerms}
                  onCheckedChange={(checked) => 
                    setFormData({ ...formData, agreedToTerms: checked as boolean })
                  }
                />
                <Label htmlFor="terms" className="text-sm cursor-pointer">
                  Saya setuju dengan{' '}
                  <Link to="#" className="text-pink-600 hover:underline">
                    Syarat & Ketentuan
                  </Link>{' '}
                  dan{' '}
                  <Link to="#" className="text-pink-600 hover:underline">
                    Kebijakan Privasi
                  </Link>
                </Label>
              </div>

              {/* Submit */}
              <Button 
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
              >
                Daftar Sekarang
              </Button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-600">
              Sudah punya akun?{' '}
              <Link to="/login" className="text-pink-600 hover:underline">
                Masuk di sini
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
