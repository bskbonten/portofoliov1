// ======================================================================
// SEMUA KONTEN DIKELOLA DI SINI. Teks bertanda [ ... ] adalah placeholder
// yang perlu Anda ganti. Kosongkan URL/nomor yang belum ada; tombolnya
// otomatis tampil nonaktif sampai Anda mengisinya.
// ======================================================================

export const personal = {
  name: 'Muhammad Fachri Maulana',
  shortName: 'Fachri.M',
  role: 'Programmer & Bisnis',
  headline: 'Membangun solusi teknologi dan bisnis.',
  intro: 'Saya Fachri, 18 tahun, bersekolah di SMK Nusa Boarding School. Saya seorang programmer sekaligus pebisnis dari Wonosobo.',
  location: 'Wonosobo, Indonesia',
  email: 'fm2323191@gmail.com',
  whatsapp: '6283871195995', // format wa.me: kode negara 62, tanpa 0 di depan
  photo: '/Profil.jpg',      // file ada di folder public/
  cv: '/cv/CV_Fahri.pdf',
  about: [
    'Saya merupakan siswa SMK yang memiliki ketertarikan pada dunia teknologi, terutama dalam pengembangan software dan teknologi digital. Saya senang mencoba hal-hal baru, mempelajari cara kerja suatu teknologi, dan mengembangkan ide menjadi proyek nyata. Bagi saya, setiap proses belajar adalah kesempatan untuk terus berkembang dan mendapatkan pengalaman baru.',
    'Di luar dunia teknologi, saya juga tertarik dengan bisnis dan entrepreneurship. Saya mulai mengenal dunia bisnis melalui COFANA, sebuah usaha yang saya bangun dan kembangkan. Dari pengalaman tersebut, saya belajar banyak hal, mulai dari mengelola usaha, memahami kebutuhan pelanggan, hingga menghadapi berbagai tantangan. Saya ingin terus mengembangkan kemampuan di kedua bidang ini dan mendapatkan lebih banyak pengalaman untuk masa depan.',
  ],
  goals: 'Terus mengembangkan kemampuan di bidang teknologi dan bisnis, mendapatkan pengalaman profesional, serta menciptakan karya dan peluang yang dapat memberikan manfaat di masa depan.',
}

export const social = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/bskbonten' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/fahri-m/' },
  { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/falix_ctrl/' },
]

export const skills = [
  { category: 'Programming & Development', items: ['Web Development', 'Problem Solving'] },
  { category: 'Frontend Development', items: ['HTML & CSS', 'JavaScript'] },
  { category: 'Backend Development', items: ['LocalStorage', 'Basic CRUD'] },
  { category: 'Tools & Technologies', items: ['Git & GitHub', 'VS Code'] },
  { category: 'Business & Entrepreneurship', items: ['Business Planning', 'Digital Marketing'] },
]

// Tech stack: "icon" harus ada di src/data/techIcons.js. "note" opsional (tampil kecil di bawah nama).
export const techStack = [
  { category: 'Framework & State', items: [
    { name: 'Vue.js', icon: 'vue' },
    { name: 'React.js', note: 'dasar', icon: 'react' },
    { name: 'Pinia', icon: 'pinia' },
  ] },
  { category: 'Styling & Tooling', items: [
    { name: 'Tailwind CSS', icon: 'tailwind' },
    { name: 'Vite', icon: 'vite' },
  ] },
]

export const experience = [
  {
    slug: 'pengalaman-1', type: 'Pekerjaan', title: '[Posisi / Peran]', org: '[Nama perusahaan]', period: '[Tahun mulai - selesai]',
    summary: '[Ringkasan singkat pengalaman ini.]',
    responsibilities: ['[Tanggung jawab 1]', '[Tanggung jawab 2]'],
    contributions: ['[Kontribusi atau hasil yang dicapai]'],
    docs: [],
  },
  {
    slug: 'pengalaman-2', type: 'Organisasi', title: '[Jabatan]', org: '[Nama organisasi]', period: '[Tahun mulai - selesai]',
    summary: '[Ringkasan singkat pengalaman organisasi.]',
    responsibilities: ['[Tanggung jawab 1]'],
    contributions: ['[Kontribusi 1]'],
    docs: [],
  },
]

export const education = [
  { school: 'Nusa Boarding School', major: 'Programmer & Bisnis', period: '2025 - 2027', note: 'Magang 2x, kerja 2x, bangun bisnis 2x' },
]

export const projects = [
  {
    slug: 'proyek-1', title: '[Nama Proyek 1]', category: 'Web', thumbnail: '', summary: '[Deskripsi singkat proyek.]',
    description: '[Deskripsi lengkap proyek: masalah yang diselesaikan, peran Anda, hasilnya.]',
    tech: ['[Teknologi]'], features: ['[Fitur 1]', '[Fitur 2]'], screenshots: [], demo: '', github: '',
  },
  {
    slug: 'proyek-2', title: '[Nama Proyek 2]', category: 'Mobile', thumbnail: '', summary: '[Deskripsi singkat proyek.]',
    description: '[Deskripsi lengkap proyek.]', tech: ['[Teknologi]'], features: ['[Fitur 1]'], screenshots: [], demo: '', github: '',
  },
  {
    slug: 'proyek-3', title: '[Nama Proyek 3]', category: 'Bisnis', thumbnail: '', summary: '[Deskripsi singkat proyek.]',
    description: '[Deskripsi lengkap proyek.]', tech: ['[Teknologi]'], features: ['[Fitur 1]'], screenshots: [], demo: '', github: '',
  },
]

export const business = {
  name: 'COFANA',
  tagline: '[Satu kalimat yang menggambarkan COFANA.]',
  overview: '[Gambaran umum bisnis COFANA.]',
  about: '[Cerita dan latar belakang berdirinya COFANA.]',
  concept: '[Konsep bisnis COFANA.]',
  offerings: ['[Produk atau layanan 1]', '[Produk atau layanan 2]'],
  journey: [
    { year: '[Tahun]', title: '[Tonggak 1]', text: '[Apa yang terjadi.]' },
    { year: '[Tahun]', title: '[Tonggak 2]', text: '[Apa yang terjadi.]' },
  ],
  challenges: ['[Tantangan yang pernah dihadapi]'],
  achievements: ['[Pencapaian yang sudah diraih]'],
  strategy: '[Strategi pengembangan bisnis ke depan.]',
  docs: [], // daftar path gambar di public/images, misal '/images/cofana-1.jpg'
  website: '',
}

export const certificates = [
  { title: '[Nama sertifikat / penghargaan]', issuer: '[Penerbit]', year: '[Tahun]', image: '' },
  { title: '[Nama sertifikat / penghargaan]', issuer: '[Penerbit]', year: '[Tahun]', image: '' },
]
