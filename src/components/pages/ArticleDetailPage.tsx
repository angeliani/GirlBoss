import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent } from '../ui/card';
import { Separator } from '../ui/separator';
import { ArrowLeft, Calendar, Clock, User, Share2, Bookmark, ThumbsUp, MessageCircle } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function ArticleDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock article data - in real app, fetch by ID
  const article = {
    id: id,
    title: '10 Tips Sukses Interview Kerja untuk Perempuan',
    category: 'Interview Tips',
    author: 'Dr. Sarah Amanda',
    authorBio: 'Career Coach & HR Expert dengan 15 tahun pengalaman',
    date: '18 Oktober 2025',
    readTime: '5 min',
    image: 'https://images.unsplash.com/photo-1698047681469-8e0c19e80a66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGludGVydmlldyUyMHN1Y2Nlc3N8ZW58MXx8fHwxNzYxMDUyNzA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    content: `
      <p>Interview kerja adalah salah satu tahapan paling krusial dalam proses pencarian kerja. Bagi para perempuan profesional, mempersiapkan diri dengan baik akan meningkatkan kepercayaan diri dan peluang sukses. Berikut adalah 10 tips yang dapat membantu Anda:</p>

      <h2>1. Riset Mendalam tentang Perusahaan</h2>
      <p>Sebelum interview, luangkan waktu untuk mempelajari profil perusahaan, nilai-nilai, budaya kerja, dan produk/layanan mereka. Tunjukkan bahwa Anda benar-benar tertarik dengan perusahaan tersebut.</p>

      <h2>2. Persiapkan Jawaban untuk Pertanyaan Umum</h2>
      <p>Latih jawaban untuk pertanyaan seperti "Ceritakan tentang diri Anda", "Apa kekuatan dan kelemahan Anda", dan "Mengapa Anda tertarik dengan posisi ini". Pastikan jawaban Anda ringkas, relevan, dan menunjukkan value yang bisa Anda bawa.</p>

      <h2>3. Kenakan Pakaian yang Profesional dan Nyaman</h2>
      <p>Pilih pakaian yang sesuai dengan budaya perusahaan namun tetap profesional. Pastikan Anda merasa nyaman sehingga bisa fokus pada interview tanpa khawatir tentang penampilan.</p>

      <h2>4. Datang Tepat Waktu</h2>
      <p>Tiba 10-15 menit lebih awal menunjukkan profesionalisme dan menghargai waktu interviewer. Gunakan waktu ekstra ini untuk menenangkan diri dan review catatan Anda.</p>

      <h2>5. Tunjukkan Kepercayaan Diri melalui Body Language</h2>
      <p>Jabat tangan yang kuat, kontak mata, postur tubuh yang tegak, dan senyum yang ramah akan memberikan kesan positif. Body language Anda berbicara sama kerasnya dengan kata-kata Anda.</p>

      <h2>6. Siapkan Pertanyaan untuk Interviewer</h2>
      <p>Interview adalah dialog dua arah. Siapkan pertanyaan cerdas tentang tim, budaya kerja, ekspektasi peran, atau peluang pengembangan karir. Ini menunjukkan ketertarikan dan pemikiran kritis Anda.</p>

      <h2>7. Gunakan Metode STAR untuk Menjawab</h2>
      <p>Untuk pertanyaan behavioral, gunakan metode STAR (Situation, Task, Action, Result) untuk menyusun jawaban yang terstruktur dan meyakinkan dengan contoh konkret dari pengalaman Anda.</p>

      <h2>8. Jangan Takut Bicara tentang Pencapaian</h2>
      <p>Banyak perempuan cenderung merendah. Jangan ragu untuk menyoroti pencapaian dan kontribusi Anda dengan data dan fakta yang konkret. Ini bukan sombong, tapi menunjukkan value Anda.</p>

      <h2>9. Kelola Nervous dengan Teknik Relaksasi</h2>
      <p>Wajar merasa gugup. Gunakan teknik pernapasan dalam, visualisasi positif, atau power pose sebelum interview untuk menenangkan diri dan meningkatkan kepercayaan diri.</p>

      <h2>10. Follow Up setelah Interview</h2>
      <p>Kirim email terima kasih dalam 24 jam setelah interview. Nyatakan apresiasi atas waktu mereka dan tegaskan kembali ketertarikan Anda pada posisi tersebut. Detail kecil ini bisa membuat perbedaan.</p>

      <h2>Kesimpulan</h2>
      <p>Persiapan yang matang, kepercayaan diri, dan authenticity adalah kunci sukses dalam interview kerja. Ingat, interview bukan hanya tentang perusahaan menilai Anda, tapi juga kesempatan bagi Anda untuk menilai apakah perusahaan tersebut cocok dengan nilai dan tujuan karir Anda.</p>

      <p>Selamat mencoba dan semoga sukses! 💪</p>
    `,
    likes: 247,
    comments: 32,
  };

  const relatedArticles = [
    { id: '2', title: 'Cara Negosiasi Gaji yang Efektif', category: 'Salary Negotiation' },
    { id: '4', title: 'Membangun Personal Branding di LinkedIn', category: 'Career Development' },
    { id: '5', title: 'Mengatasi Imposter Syndrome di Tempat Kerja', category: 'Mental Health' },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <Button 
        variant="ghost" 
        onClick={() => navigate('/articles')}
        className="mb-6 hover:bg-pink-50"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Kembali ke Artikel
      </Button>

      <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <article>
            {/* Hero Image */}
            <div className="relative h-[400px] rounded-2xl overflow-hidden mb-6">
              <ImageWithFallback
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Category Badge */}
            <Badge className="bg-pink-500 text-white hover:bg-pink-600 mb-4">
              {article.category}
            </Badge>

            {/* Title */}
            <h1 className="text-pink-900 mb-4">{article.title}</h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 mb-6">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-pink-600" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-pink-600" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-pink-600" />
                <span>{article.readTime} read</span>
              </div>
            </div>

            <Separator className="mb-6" />

            {/* Action Buttons */}
            <div className="flex gap-3 mb-8">
              <Button variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50">
                <ThumbsUp className="w-4 h-4 mr-2" />
                {article.likes} Likes
              </Button>
              <Button variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50">
                <MessageCircle className="w-4 h-4 mr-2" />
                {article.comments} Komentar
              </Button>
              <Button variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50">
                <Bookmark className="w-4 h-4 mr-2" />
                Simpan
              </Button>
              <Button variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50">
                <Share2 className="w-4 h-4 mr-2" />
                Bagikan
              </Button>
            </div>

            {/* Content */}
            <div 
              className="prose prose-pink max-w-none article-content"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            <Separator className="my-8" />

            {/* Author Bio */}
            <Card className="border-pink-100 bg-pink-50">
              <CardContent className="p-6">
                <div className="flex gap-4 items-start">
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-fuchsia-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-pink-900 mb-1">Tentang Penulis</h3>
                    <p className="text-gray-900 mb-1">{article.author}</p>
                    <p className="text-sm text-gray-600">{article.authorBio}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </article>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-6">
            {/* Related Articles */}
            <Card className="border-pink-100">
              <CardContent className="p-6">
                <h3 className="text-pink-900 mb-4">Artikel Terkait</h3>
                <div className="space-y-4">
                  {relatedArticles.map((related) => (
                    <div 
                      key={related.id}
                      onClick={() => navigate(`/articles/${related.id}`)}
                      className="cursor-pointer group"
                    >
                      <Badge className="bg-pink-100 text-pink-700 hover:bg-pink-200 text-xs mb-2">
                        {related.category}
                      </Badge>
                      <p className="text-sm text-gray-900 group-hover:text-pink-600 transition-colors line-clamp-2">
                        {related.title}
                      </p>
                      <Separator className="mt-4" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* CTA */}
            <Card className="border-pink-100 bg-gradient-to-br from-pink-500 to-fuchsia-600 text-white">
              <CardContent className="p-6">
                <h3 className="mb-2">Siap Mulai Karir Impianmu?</h3>
                <p className="text-sm text-pink-100 mb-4">
                  Temukan ribuan lowongan kerja yang sesuai dengan passionmu.
                </p>
                <Button 
                  onClick={() => navigate('/jobs')}
                  className="w-full bg-white text-pink-600 hover:bg-gray-100"
                >
                  Cari Lowongan
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <style>{`
        .article-content h2 {
          color: #831843;
          margin-top: 2rem;
          margin-bottom: 1rem;
        }
        .article-content p {
          color: #4b5563;
          margin-bottom: 1rem;
          line-height: 1.7;
        }
      `}</style>
    </div>
  );
}
