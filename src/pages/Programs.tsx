import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import TopBar from '@/components/TopBar';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import { Users, GraduationCap, Baby, UserCheck, User, Building2, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

// Hook to scroll to hash on page load
const useScrollToHash = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, [location]);
};

const programs = [
  {
    id: 'parent',
    icon: Users,
    title: 'Parent Development Program',
    image: 'https://hrsdevelopment.com/wp-content/uploads/2025/02/IMG_1129-768x886.jpeg',
    definition: 'Program pengembangan orang tua dirancang untuk membekali orang tua dengan pengetahuan, keterampilan, dan sumber daya untuk secara efektif mendukung pertumbuhan dan perkembangan anak-anak mereka. Program ini dapat mencakup berbagai topik, dari gaya pengasuhan dan teknik disiplin hingga tonggak perkembangan anak dan kesehatan mental.',
    topics: [
      'Pola Asuh',
      'Perkembangan Anak',
      'Disiplin',
      'Komunikasi',
      'Pemecahan Masalah',
      'Kesehatan Mental',
      'Hubungan Keluarga',
    ],
    scope: [
      'Pendidikan Keorangtuaan',
      'Program Pendampingan Orang tua muda',
      'Parents Gathering',
      'Foundation Class',
      'Community Class',
      'Parents Fasel Interview (PFI)',
      'Design of learning activities at home',
    ],
    indicators: null,
    color: 'bg-blue-500',
  },
  {
    id: 'teacher',
    icon: GraduationCap,
    title: 'Teacher Development Program',
    image: 'https://hrsdevelopment.com/wp-content/uploads/2025/02/IMG_1135-768x811-1.jpeg',
    definition: 'Program pengembangan guru dirancang untuk meningkatkan keterampilan profesional, pengetahuan, dan prilaku guru. Program ini bertujuan untuk memberdayakan pendidik agar secara efektif memenuhi kebutuhan dan karakter siswa yang diferensiasi dan multikultural serta berkontribusi pada hasil positif siswa.',
    topics: [
      'Pelatihan Dalam Jabatan',
      'Komunitas Profesional',
      'Program Mentorship',
      'Kursus Online dan Webinar',
      'Program Gelar',
    ],
    scope: [
      'Seminar, Workshop dan Pelatihan',
      'Capacity Building',
      'Komunitas Profesional',
      'Program Mentorship',
      'Kursus Online dan Webbinar',
      'Program Gelar',
    ],
    indicators: [
      'Kepemimpinan',
      'Adaptasi pada Perubahan',
      'Komunikasi Efektif',
      'Berpikir Kritis',
      'Manajemen Emosi',
      'Etika',
      'Manajemen Waktu',
      'Team Work',
    ],
    color: 'bg-green-500',
  },
  {
    id: 'kids',
    icon: Baby,
    title: 'Kids Development Program',
    image: 'https://hrsdevelopment.com/wp-content/uploads/2025/02/IMG_1131.jpeg',
    definition: 'Program pengembangan anak dirancang untuk mendukung pertumbuhan dan pembelajaran anak-anak dalam berbagai bidang, termasuk kognitif, sosial-emosional, fisik, dan keterampilan bahasa. Program ini menawarkan berbagai aktifitas dan pengalaman untuk membantu anak-anak dalam mengembangkan potensi mereka.',
    topics: [
      'Perkembangan Kognitif',
      'Perkembangan Sosial Emosional',
      'Perkembangan Fisik',
      'Perkembangan Bahasa',
    ],
    scope: [
      'Pendidikan Anak Usia Dini',
      'Program Setelah Sekolah',
      'Perkemahan Musim Panas',
      'Program Olahraga',
      'Program Seni dan Musik',
      'Program Bimbingan Belajar',
    ],
    indicators: [
      'Nilai Agama dan Budi Pekerti',
      'Nilai Pancasila',
      'Fisik Motorik (Halus dan Kasar)',
      'Kognitif',
      'Bahasa',
      'Sosial Emosional',
    ],
    color: 'bg-pink-500',
  },
  {
    id: 'teen',
    icon: UserCheck,
    title: 'Teen Development Program',
    image: 'https://hrsdevelopment.com/wp-content/uploads/2025/02/IMG_1133-768x883-1.jpeg',
    definition: 'Program pengembangan remaja dirancang untuk mendukung kebutuhan dan tantangan unik remaja saat mereka bertransisi menuju dewasa. Program ini seringkali berfokus pada membangun keterampilan hidup yang penting, mempromosikan hubungan positif, dan mengeksplorasi identitas pribadi',
    topics: [
      'Keterampilan Hidup',
      'Kepemimpinan',
      'Eksplorasi Karir',
      'Kesehatan Mental dan Kesejahteraan',
      'Hubungan Sehat',
      'Keterlibatan Komunitas',
      'Penguatan Karakter',
      'Kewirausahaan',
    ],
    scope: [
      'Program Setelah Sekolah',
      'Perkemahan Remaja',
      'Kelompok Kerja Remaja',
      'Program Mentorship',
      'Program Kepemimpinan',
      'Program Kesiapan Karir',
    ],
    indicators: [
      'Pendidikan Keterampilan',
      'Kesehatan Mental',
      'Keterlibatan Sosial',
      'Pengembangan Karakter',
      'Ekspresi Diri',
      'Bimbingan dan Konseling',
      'Practical Life',
    ],
    color: 'bg-purple-500',
  },
  {
    id: 'self',
    icon: User,
    title: 'Self Development Program',
    image: 'https://hrsdevelopment.com/wp-content/uploads/2025/02/IMG_1138-768x528-1.jpeg',
    definition: 'Program pengembangan diri dirancang untuk membantu individu meningkatkan keterampilan, pengetahuan, dan kualitas pribadi mereka. Program ini berfokus pada berbagai aspek pertumbuhan pribadi, termasuk kecerdasan emosional, pengembangan karier, kepemimpinan, dan kesejahteraan secara keseluruhan.',
    topics: [
      'Kecerdasan Emosional',
      'Penetapan Tujuan',
      'Manajemen Waktu',
      'Keterampilan Komunikasi',
      'Manajemen Stres',
      'Kepemimpinan',
      'Kesadaran Diri',
    ],
    scope: [
      'Workshop dan Seminar',
      'Coaching dan Mentoring',
      'Kursus Online',
      'Retreat Pengembangan Diri',
      'Program Kesadaran',
    ],
    indicators: [
      'Kesadaran Diri',
      'Regulasi Emosi',
      'Penetapan Tujuan',
      'Ketahanan',
      'Pertumbuhan Pribadi',
    ],
    color: 'bg-orange-500',
  },
  {
    id: 'capacity',
    icon: Building2,
    title: 'Capacity Development Program',
    image: 'https://hrsdevelopment.com/wp-content/uploads/2025/02/IMG_1141-768x877-1.jpeg',
    definition: 'Capacity Building dirancang untuk meningkatkan kemampuan individu, organisasi atau komunitas dalam mengelola sumber daya, mengembangkan keterampilan, dan memperkuat struktur serta yang ada. Program ini dikemas dengan efektif, efisien, dan berkesinambungan.',
    topics: [
      'Pengembangan Organisasi',
      'Pembangunan Keterampilan',
      'Manajemen Pengetahuan',
      'Pengembangan Sumber Daya',
      'Jaringan dan Kemitraan',
    ],
    scope: [
      'Program Pelatihan',
      'Konsultasi Organisasi',
      'Pembangunan Kemitraan',
      'Mobilisasi Sumber Daya',
      'Manajemen Pengetahuan',
    ],
    indicators: [
      'Efektivitas Organisasi',
      'Kompetensi Keterampilan',
      'Kekuatan Jaringan',
      'Ketersediaan Sumber Daya',
    ],
    color: 'bg-teal-500',
  },
  {
    id: 'community',
    icon: Heart,
    title: 'Community Development Program',
    image: 'https://hrsdevelopment.com/wp-content/uploads/2025/02/IMG_1137-768x882-1.jpeg',
    definition: 'Program pengembangan komunitas adalah inisiatif yang bertujuan untuk meningkatkan kualitas hidup individu dan kelompok dalam komunitas tertentu. Program ini berfokus pada mengatasi tantangan sosial, ekonomi, lingkungan untuk menciptakan komunitas yang lebih bersemangat dan adil.',
    topics: [
      'Pengembangan Ekonomi',
      'Pembangunan Sosial',
      'Keberlanjutan Lingkungan',
      'Pendidikan dan Kesehatan',
      'Infrastruktur Komunitas',
    ],
    scope: [
      'Program Pemberdayaan Ekonomi',
      'Layanan Sosial Komunitas',
      'Inisiatif Lingkungan',
      'Program Pendidikan Komunitas',
      'Layanan Kesehatan Komunitas',
    ],
    indicators: [
      'Kesejahteraan Ekonomi',
      'Kohesi Sosial',
      'Kesehatan Lingkungan',
      'Akses Pendidikan',
      'Akses Layanan Kesehatan',
    ],
    color: 'bg-red-500',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

const Programs = () => {
  useScrollToHash();

  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <Navbar />

      {/* Hero Section */}
      <section className="pt-40 pb-20 bg-gradient-to-br from-primary via-primary/90 to-primary/80 relative overflow-hidden">
        <motion.div 
          className="absolute inset-0 bg-[url('https://hrsdevelopment.com/wp-content/uploads/2025/01/logo-HRS-Strok-Putih-300x290.png')] bg-center bg-no-repeat opacity-10" 
          style={{ backgroundSize: '300px' }}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.1 }}
          transition={{ duration: 1.2 }}
        />
        <div className="container-wide relative z-10">
          <motion.div 
            className="max-w-4xl mx-auto text-center text-primary-foreground space-y-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Development Program
            </motion.h1>
            <motion.p 
              className="text-lg md:text-xl opacity-90 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Development program adalah program pengembangan dan penguatan sumber daya manusia yang dirancang secara terencana mulai usia dini sampai usia dewasa melalui kegiatan Sport Development, Management Outbound Training (MOT) workshop, pelatihan, konsultasi dan wawancara, menggunakan metode Experiential Learning (EL) dan Contextual Learning (CL).
            </motion.p>
            <motion.p 
              className="text-base md:text-lg opacity-80 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Program ini memiliki peran penting untuk membantu klien mengembangkan sumber daya yang dimiliki, yang bertujuan untuk memaksimalkan potensi lembaga, satuan, komunitas, perusahaan dan individu.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Programs List */}
      <section className="section-padding">
        <div className="container-wide space-y-24">
          {programs.map((program, index) => (
            <motion.div
              key={program.id}
              id={program.id}
              className={`grid lg:grid-cols-2 gap-12 items-start`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={containerVariants}
            >
              {/* Image */}
              <motion.div 
                className={index % 2 === 1 ? 'lg:order-2' : ''}
                variants={imageVariants}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative rounded-2xl overflow-hidden shadow-hover group">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <motion.div 
                    className={`absolute top-4 left-4 ${program.color} text-white px-4 py-2 rounded-full flex items-center gap-2`}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <program.icon className="w-5 h-5" />
                    <span className="font-semibold text-sm">{program.title.split(' ')[0]}</span>
                  </motion.div>
                </div>
              </motion.div>

              {/* Content */}
              <motion.div 
                className={`space-y-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}
                variants={itemVariants}
              >
                <motion.div 
                  className="flex items-center gap-4"
                  variants={itemVariants}
                >
                  <motion.div 
                    className={`w-14 h-14 rounded-xl ${program.color} flex items-center justify-center`}
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <program.icon className="w-7 h-7 text-white" />
                  </motion.div>
                  <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
                    {program.title}
                  </h2>
                </motion.div>

                {/* Definition */}
                <motion.div 
                  className="bg-muted/50 rounded-xl p-6 border border-border"
                  variants={itemVariants}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="font-heading font-semibold text-foreground mb-3 flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${program.color}`} />
                    Definisi
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {program.definition}
                  </p>
                </motion.div>

                {/* Topics & Scope Grid */}
                <motion.div 
                  className="grid md:grid-cols-2 gap-4"
                  variants={itemVariants}
                >
                  {/* Topics */}
                  <motion.div 
                    className="bg-card rounded-xl p-5 border border-border shadow-card"
                    whileHover={{ y: -4, boxShadow: '0 12px 40px -4px hsl(222 47% 15% / 0.18)' }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${program.color}`} />
                      Topik
                    </h3>
                    <ul className="space-y-2">
                      {program.topics.map((topic, i) => (
                        <motion.li 
                          key={i} 
                          className="flex items-start gap-2 text-muted-foreground text-sm"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                          viewport={{ once: true }}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${program.color} mt-1.5 flex-shrink-0`} />
                          {topic}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>

                  {/* Scope */}
                  <motion.div 
                    className="bg-card rounded-xl p-5 border border-border shadow-card"
                    whileHover={{ y: -4, boxShadow: '0 12px 40px -4px hsl(222 47% 15% / 0.18)' }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${program.color}`} />
                      Ruang Lingkup
                    </h3>
                    <ul className="space-y-2">
                      {program.scope.map((item, i) => (
                        <motion.li 
                          key={i} 
                          className="flex items-start gap-2 text-muted-foreground text-sm"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                          viewport={{ once: true }}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${program.color} mt-1.5 flex-shrink-0`} />
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </motion.div>

                {/* Indicators (if available) */}
                {program.indicators && (
                  <motion.div 
                    className="bg-accent/5 rounded-xl p-5 border border-accent/20"
                    variants={itemVariants}
                  >
                    <h3 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${program.color}`} />
                      Indikator
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {program.indicators.map((indicator, i) => (
                        <motion.span
                          key={i}
                          className={`px-3 py-1.5 rounded-full text-sm font-medium ${program.color}/10 text-foreground border border-border`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.05 }}
                          viewport={{ once: true }}
                          whileHover={{ scale: 1.05 }}
                        >
                          {indicator}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Programs;
