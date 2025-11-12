import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Search, Plus, Edit, Trash2, Eye, FileText } from 'lucide-react';
import { toast } from 'sonner';

const mockArticles = [
  {
    id: '1',
    title: '10 Tips Sukses Interview Kerja untuk Perempuan',
    author: 'Dr. Sarah Amanda',
    category: 'Interview Tips',
    status: 'Published',
    datePublished: '18 Oktober 2025',
    views: 1247,
  },
  {
    id: '2',
    title: 'Cara Negosiasi Gaji yang Efektif',
    author: 'Linda Kartini',
    category: 'Salary Negotiation',
    status: 'Published',
    datePublished: '15 Oktober 2025',
    views: 892,
  },
  {
    id: '3',
    title: 'Work-Life Balance: Kunci Kesuksesan Karir',
    author: 'Maya Dewi',
    category: 'Work-Life Balance',
    status: 'Published',
    datePublished: '12 Oktober 2025',
    views: 756,
  },
  {
    id: '4',
    title: 'Membangun Karir di Industri Tech',
    author: 'PT Tech Indonesia (Employer)',
    category: 'Career Development',
    status: 'Draft',
    datePublished: '-',
    views: 0,
  },
  {
    id: '5',
    title: 'Pentingnya Networking untuk Karir',
    author: 'Rani Wijaya',
    category: 'Career Development',
    status: 'Pending Review',
    datePublished: '-',
    views: 0,
  },
];

export function AdminArticlesPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isCreating, setIsCreating] = useState(false);
  const [editingArticle, setEditingArticle] = useState<typeof mockArticles[0] | null>(null);

  const filteredArticles = mockArticles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || article.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const handleDelete = (articleId: string, title: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus artikel "${title}"?`)) {
      toast.success('Artikel berhasil dihapus');
    }
  };

  const handlePublish = (articleId: string) => {
    toast.success('Artikel berhasil dipublikasikan');
  };

  const stats = {
    total: mockArticles.length,
    published: mockArticles.filter(a => a.status === 'Published').length,
    draft: mockArticles.filter(a => a.status === 'Draft').length,
    pending: mockArticles.filter(a => a.status === 'Pending Review').length,
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-pink-900">Kelola Artikel</h1>
        <Dialog open={isCreating} onOpenChange={setIsCreating}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Artikel Baru
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-pink-900">Buat Artikel Baru</DialogTitle>
              <DialogDescription>
                Buat artikel baru untuk dibagikan kepada komunitas GirlBoss
              </DialogDescription>
            </DialogHeader>
            <ArticleForm onClose={() => setIsCreating(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <Card className="border-pink-100">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Total Artikel</p>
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
        <Card className="border-yellow-100">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Pending Review</p>
            <p className="text-yellow-600">{stats.pending}</p>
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
                placeholder="Cari artikel..."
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
                <SelectItem value="Draft">Draft</SelectItem>
                <SelectItem value="Pending Review">Pending Review</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Articles Table */}
      <Card className="border-pink-100">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Judul Artikel</TableHead>
                <TableHead>Penulis</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Tanggal Publish</TableHead>
                <TableHead>Views</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredArticles.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                    Tidak ada artikel ditemukan
                  </TableCell>
                </TableRow>
              ) : (
                filteredArticles.map((article) => (
                  <TableRow key={article.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-pink-600" />
                        <span className="text-gray-900">{article.title}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-600">{article.author}</TableCell>
                    <TableCell>
                      <Badge className="bg-pink-100 text-pink-700">
                        {article.category}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        className={
                          article.status === 'Published' 
                            ? 'bg-green-100 text-green-700' 
                            : article.status === 'Draft'
                            ? 'bg-gray-100 text-gray-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }
                      >
                        {article.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-gray-600">{article.datePublished}</TableCell>
                    <TableCell className="text-gray-600">{article.views}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => navigate(`/articles/${article.id}`)}
                          className="border-pink-300 text-pink-600 hover:bg-pink-50"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => setEditingArticle(article)}
                              className="border-blue-300 text-blue-600 hover:bg-blue-50"
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle className="text-pink-900">Edit Artikel</DialogTitle>
                            </DialogHeader>
                            <ArticleForm article={editingArticle} onClose={() => setEditingArticle(null)} />
                          </DialogContent>
                        </Dialog>
                        {article.status === 'Pending Review' && (
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handlePublish(article.id)}
                            className="border-green-300 text-green-600 hover:bg-green-50"
                          >
                            Publish
                          </Button>
                        )}
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleDelete(article.id, article.title)}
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

function ArticleForm({ article, onClose }: { article?: any; onClose: () => void }) {
  const handleSave = () => {
    toast.success(article ? 'Artikel berhasil diupdate' : 'Artikel berhasil dibuat');
    onClose();
  };

  return (
    <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
      <div>
        <Label htmlFor="title">Judul Artikel *</Label>
        <Input
          id="title"
          placeholder="Masukkan judul artikel..."
          defaultValue={article?.title}
          className="border-pink-200"
          required
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="author">Penulis *</Label>
          <Input
            id="author"
            placeholder="Nama penulis"
            defaultValue={article?.author}
            className="border-pink-200"
            required
          />
        </div>
        <div>
          <Label htmlFor="category">Kategori *</Label>
          <Select defaultValue={article?.category}>
            <SelectTrigger className="border-pink-200">
              <SelectValue placeholder="Pilih kategori" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Interview Tips">Interview Tips</SelectItem>
              <SelectItem value="Salary Negotiation">Salary Negotiation</SelectItem>
              <SelectItem value="Work-Life Balance">Work-Life Balance</SelectItem>
              <SelectItem value="Career Development">Career Development</SelectItem>
              <SelectItem value="Mental Health">Mental Health</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="excerpt">Ringkasan *</Label>
        <Textarea
          id="excerpt"
          placeholder="Ringkasan singkat artikel (akan ditampilkan di list)"
          className="border-pink-200"
          rows={3}
          required
        />
      </div>

      <div>
        <Label htmlFor="image">URL Gambar Header</Label>
        <Input
          id="image"
          placeholder="https://example.com/image.jpg"
          className="border-pink-200"
        />
        <p className="text-xs text-gray-500 mt-1">Upload gambar header untuk artikel</p>
      </div>

      <div>
        <Label htmlFor="content">Konten Artikel *</Label>
        <Textarea
          id="content"
          placeholder="Tulis konten artikel di sini... (Mendukung HTML)"
          className="border-pink-200"
          rows={12}
          required
        />
        <p className="text-xs text-gray-500 mt-1">
          Gunakan HTML tags untuk formatting: &lt;h2&gt;, &lt;p&gt;, &lt;strong&gt;, &lt;em&gt;, dll.
        </p>
      </div>

      <div>
        <Label htmlFor="status">Status Publikasi *</Label>
        <Select defaultValue={article?.status || 'Draft'}>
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
          {article ? 'Update Artikel' : 'Buat Artikel'}
        </Button>
      </div>
    </form>
  );
}
