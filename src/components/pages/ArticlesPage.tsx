import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Search, Calendar, User, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const mockArticles = [
  {
    id: '1',
    title: '10 Tips Sukses Interview Kerja untuk Perempuan',
    excerpt: 'Pelajari strategi efektif untuk menghadapi interview kerja dengan percaya diri dan profesional.',
    author: 'Dr. Sarah Amanda',
    category: 'Interview Tips',
    date: '18 Oktober 2025',
    readTime: '5 min',
    image: 'https://images.unsplash.com/photo-1698047681469-8e0c19e80a66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGludGVydmlldyUyMHN1Y2Nlc3N8ZW58MXx8fHwxNzYxMDUyNzA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '2',
    title: 'Cara Negosiasi Gaji yang Efektif',
    excerpt: 'Rahasia mendapatkan kompensasi yang sesuai dengan value dan kontribusi Anda di perusahaan.',
    author: 'Linda Kartini',
    category: 'Salary Negotiation',
    date: '15 Oktober 2025',
    readTime: '7 min',
    image: 'https://images.unsplash.com/photo-1523289217630-0dd16184af8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJlZXIlMjBhZHZpY2UlMjB3b21lbnxlbnwxfHx8fDE3NjEwNTI3MDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '3',
    title: 'Work-Life Balance: Kunci Kesuksesan Karir Jangka Panjang',
    excerpt: 'Temukan keseimbangan antara karir dan kehidupan pribadi untuk produktivitas maksimal.',
    author: 'Maya Dewi',
    category: 'Work-Life Balance',
    date: '12 Oktober 2025',
    readTime: '6 min',
    image: 'https://images.unsplash.com/photo-1587740896339-96a76170508d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3JrJTIwbGlmZSUyMGJhbGFuY2V8ZW58MXx8fHwxNzYxMDUyNzA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '4',
    title: 'Membangun Personal Branding di LinkedIn',
    excerpt: 'Strategi membangun presence profesional di media sosial untuk meningkatkan peluang karir.',
    author: 'Rani Wijaya',
    category: 'Career Development',
    date: '10 Oktober 2025',
    readTime: '8 min',
    image: 'https://images.unsplash.com/photo-1585554414787-09b821c321c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHdvcmtpbmd8ZW58MXx8fHwxNzYwOTUyMzA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '5',
    title: 'Mengatasi Imposter Syndrome di Tempat Kerja',
    excerpt: 'Cara mengatasi perasaan tidak layak dan membangun kepercayaan diri di lingkungan profesional.',
    author: 'Dr. Ayu Pramesti',
    category: 'Mental Health',
    date: '8 Oktober 2025',
    readTime: '5 min',
    image: 'https://images.unsplash.com/photo-1615914143778-1a1a6e50c5dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBvZmZpY2V8ZW58MXx8fHwxNzYwOTYzNDEwfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '6',
    title: 'Career Switch: Panduan Lengkap Mengubah Jalur Karir',
    excerpt: 'Langkah-langkah praktis untuk transisi karir yang sukses tanpa takut memulai dari nol.',
    author: 'Siti Nurhaliza',
    category: 'Career Development',
    date: '5 Oktober 2025',
    readTime: '10 min',
    image: 'https://images.unsplash.com/photo-1693478501743-799eefbc0ecd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNhcmVlciUyMHN1Y2Nlc3N8ZW58MXx8fHwxNzYxMDUyNTE0fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function ArticlesPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const filteredArticles = mockArticles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || article.category === filterCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-pink-900 mb-4">Artikel & Sumber Daya Karir</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Temukan tips, panduan, dan inspirasi untuk mengembangkan karir Anda dari para expert dan profesional berpengalaman.
        </p>
      </div>

      {/* Search & Filter */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Cari artikel..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 border-pink-200"
            />
          </div>
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="border-pink-200">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Kategori</SelectItem>
              <SelectItem value="Interview Tips">Interview Tips</SelectItem>
              <SelectItem value="Salary Negotiation">Salary Negotiation</SelectItem>
              <SelectItem value="Work-Life Balance">Work-Life Balance</SelectItem>
              <SelectItem value="Career Development">Career Development</SelectItem>
              <SelectItem value="Mental Health">Mental Health</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="max-w-6xl mx-auto">
        {filteredArticles.length === 0 ? (
          <Card className="border-pink-100">
            <CardContent className="p-12 text-center">
              <p className="text-gray-500">Tidak ada artikel ditemukan</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <Card 
                key={article.id} 
                className="border-pink-100 hover:shadow-lg transition-shadow cursor-pointer group overflow-hidden"
                onClick={() => navigate(`/articles/${article.id}`)}
              >
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-pink-500 text-white hover:bg-pink-600">
                      {article.category}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-pink-900 mb-2 group-hover:text-pink-600 transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>{article.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center text-pink-600 group-hover:text-pink-700">
                    <span className="text-sm">Baca Selengkapnya</span>
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
