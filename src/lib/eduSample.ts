/**
 * Data contoh Wisata Edukasi. Dipakai bila database belum terjangkau,
 * dan menjadi sumber supabase/seed-edu-tourism.sql (lihat scripts/gen-edu-seed.ts).
 */
import type { EduProgramFull } from './edu';

const T = (id: string, en: string, ar: string) => ({ id, en, ar });

export const eduSampleProviders = {
  'al-ula': {
    slug: 'al-ula', type: 'edu_tourism' as const, country: 'SA' as const, city: 'AlUla',
    name: T('Wisata Edukasi AlUla', 'AlUla Heritage Tour', 'العُلا'),
  },
  'wisata-edukasi-yogyakarta': {
    slug: 'wisata-edukasi-yogyakarta', type: 'edu_tourism' as const, country: 'ID' as const, city: 'Yogyakarta',
    name: T('Wisata Edukasi Yogyakarta', 'Yogyakarta Learning Journeys', 'رحلات يوغياكارتا التعليمية'),
  },
  'kopi-gayo-aceh': {
    slug: 'kopi-gayo-aceh', type: 'umkm' as const, country: 'ID' as const, city: 'Takengon',
    name: T('Kopi Gayo Takengon', 'Gayo Coffee Takengon', 'قهوة جايو تاكينجون'),
  },
};

/** Listing penyelenggara baru yang belum ada di seed.sql. */
export const eduSampleNewListing = {
  slug: 'wisata-edukasi-yogyakarta', type: 'edu_tourism', country: 'ID', region: 'DI Yogyakarta', city: 'Yogyakarta',
  lat: -7.7956, lng: 110.3695,
  name: eduSampleProviders['wisata-edukasi-yogyakarta'].name,
  summary: T(
    'Program belajar budaya Jawa untuk pelajar dan kampus dari Arab Saudi.',
    'Javanese culture learning programmes for Saudi students and universities.',
    'برامج لتعلّم الثقافة الجاوية للطلاب والجامعات من السعودية.',
  ),
  description: T(
    'Penyelenggara wisata edukasi di Yogyakarta yang merancang kunjungan ke keraton, candi, kampung batik, dan kampus untuk rombongan pelajar dari Timur Tengah, dengan pemandu berbahasa Arab dan Inggris.',
    'An educational tour operator in Yogyakarta designing visits to the palace, temples, batik villages and campuses for student groups from the Middle East, with Arabic- and English-speaking guides.',
    'منظّم رحلات تعليمية في يوغياكارتا يصمم زيارات إلى القصر والمعابد وقرى الباتيك والجامعات لمجموعات الطلاب من الشرق الأوسط، مع مرشدين يتحدثون العربية والإنجليزية.',
  ),
};

export const eduSamplePrograms: EduProgramFull[] = [
  {
    id: 'e1', slug: 'jejak-peradaban-alula-hegra', kind: 'heritage_tour',
    origin_country: 'ID', destination_country: 'SA', audiences: ['university', 'general'],
    duration_days: 5, price_indicative: 32000000, currency: 'IDR', languages: ['id', 'ar'],
    min_participants: 10, max_participants: 25, cover_url: null, featured: true,
    title: T('Jejak Peradaban AlUla & Hegra', 'Civilisations of AlUla & Hegra', 'آثار حضارات العُلا والحِجر'),
    summary: T(
      'Lima hari menelusuri kota tua Jeddah, AlUla, dan makam Nabath di Hegra bersama pemandu sejarah.',
      'Five days through historic Jeddah, AlUla and the Nabataean tombs of Hegra with a history guide.',
      'خمسة أيام بين جدة التاريخية والعُلا والمقابر النبطية في الحِجر برفقة مرشد تاريخي.',
    ),
    description: T(
      'Program ini mengajak peserta memahami jalur dagang kuno Jazirah Arab, dari pelabuhan bersejarah Jeddah sampai oasis AlUla. Peserta belajar langsung di situs Warisan Dunia UNESCO, membaca prasasti kuno, dan berdiskusi dengan pemandu lokal tentang pelestarian situs.\n\nCocok untuk mahasiswa sejarah, arkeologi, studi Islam, dan masyarakat umum yang ingin mengenal warisan Arab Saudi lebih dalam.',
      'This programme helps participants understand the ancient trade routes of the Arabian Peninsula, from the historic port of Jeddah to the AlUla oasis. Participants learn on site at UNESCO World Heritage Sites, read ancient inscriptions and discuss conservation with local guides.\n\nIdeal for students of history, archaeology and Islamic studies, and anyone keen to know Saudi heritage more deeply.',
      'يأخذ هذا البرنامج المشاركين لفهم طرق التجارة القديمة في الجزيرة العربية، من ميناء جدة التاريخي إلى واحة العُلا. يتعلم المشاركون في مواقع التراث العالمي لليونسكو، ويقرؤون النقوش القديمة، ويناقشون صون المواقع مع المرشدين المحليين.\n\nمناسب لطلاب التاريخ والآثار والدراسات الإسلامية، ولكل من يرغب في معرفة تراث المملكة عن قرب.',
    ),
    highlights: [
      T('Masuk ke makam Nabath di Hegra, situs UNESCO pertama Arab Saudi', 'Enter the Nabataean tombs of Hegra, Saudi Arabia’s first UNESCO site', 'دخول المقابر النبطية في الحِجر، أول موقع سعودي في قائمة اليونسكو'),
      T('Membaca prasasti kuno di Jabal Ikmah', 'Read ancient inscriptions at Jabal Ikmah', 'قراءة النقوش القديمة في جبل عكمة'),
      T('Jalan kaki di kota tua Al-Balad, Jeddah', 'Walk through the old town of Al-Balad, Jeddah', 'جولة سيرًا في البلد، جدة التاريخية'),
    ],
    learning_outcomes: [
      T('Memahami jalur dagang kemenyan dan peran AlUla di dalamnya', 'Understand the incense trade route and AlUla’s role in it', 'فهم طريق البخور ودور العُلا فيه'),
      T('Mengenal aksara Dadan, Lihyan, dan Nabath', 'Recognise the Dadanitic, Lihyanite and Nabataean scripts', 'التعرّف على الخطوط الدادانية واللحيانية والنبطية'),
      T('Belajar praktik pelestarian situs warisan', 'Learn heritage site conservation practice', 'تعلّم ممارسات صون مواقع التراث'),
    ],
    includes: [
      T('Hotel 4 malam, kamar berbagi', '4 nights hotel, shared rooms', 'فندق 4 ليالٍ، غرف مشتركة'),
      T('Penerbangan domestik Jeddah – AlUla', 'Domestic flight Jeddah – AlUla', 'رحلة داخلية جدة – العُلا'),
      T('Tiket masuk situs dan pemandu berlisensi', 'Site tickets and licensed guide', 'تذاكر المواقع ومرشد مرخّص'),
      T('Sertifikat keikutsertaan', 'Certificate of participation', 'شهادة مشاركة'),
    ],
    provider: eduSampleProviders['al-ula'],
    stops: [
      { day: 1, title: T('Kota tua Al-Balad', 'Historic Al-Balad', 'البلد التاريخية'), description: T('Rumah-rumah karang laut dan pasar lama Jeddah.', 'Coral-stone houses and the old souqs of Jeddah.', 'بيوت الحجر المنقبي والأسواق القديمة في جدة.'), city: 'Jeddah', country: 'SA', lat: 21.4858, lng: 39.1863 },
      { day: 2, title: T('AlUla Old Town', 'AlUla Old Town', 'البلدة القديمة بالعُلا'), description: T('Terbang ke AlUla, menyusuri ratusan rumah lumpur bata.', 'Fly to AlUla and explore hundreds of mud-brick houses.', 'الطيران إلى العُلا واستكشاف مئات البيوت الطينية.'), city: 'AlUla', country: 'SA', lat: 26.6168, lng: 37.9156 },
      { day: 3, title: T('Hegra (Mada’in Salih)', 'Hegra (Mada’in Salih)', 'الحِجر (مدائن صالح)'), description: T('Sehari penuh di kompleks makam Nabath.', 'A full day at the Nabataean tomb complex.', 'يوم كامل في مجمع المقابر النبطية.'), city: 'AlUla', country: 'SA', lat: 26.7922, lng: 37.9532, listing_slug: 'al-ula' },
      { day: 4, title: T('Dadan & Jabal Ikmah', 'Dadan & Jabal Ikmah', 'دادان وجبل عكمة'), description: T('Situs kerajaan Dadan dan "perpustakaan terbuka" prasasti.', 'The Dadan kingdom site and the open-air library of inscriptions.', 'موقع مملكة دادان و"المكتبة المفتوحة" للنقوش.'), city: 'AlUla', country: 'SA', lat: 26.6450, lng: 37.9330 },
      { day: 5, title: T('Elephant Rock & penutupan', 'Elephant Rock & wrap-up', 'جبل الفيل والختام'), description: T('Refleksi bersama dan pemberian sertifikat.', 'Group reflection and certificates.', 'جلسة تأمل جماعية وتسليم الشهادات.'), city: 'AlUla', country: 'SA', lat: 26.6555, lng: 38.0213 },
    ],
    departures: [
      { starts_on: '2027-02-15', ends_on: '2027-02-19', price: 32000000, currency: 'IDR', seats_total: 25, status: 'open' },
      { starts_on: '2027-04-12', ends_on: '2027-04-16', price: 33500000, currency: 'IDR', seats_total: 25, status: 'few_left' },
    ],
  },
  {
    id: 'e2', slug: 'jelajah-warisan-jawa-yogyakarta', kind: 'study_tour',
    origin_country: 'SA', destination_country: 'ID', audiences: ['school', 'university'],
    duration_days: 6, price_indicative: 6500, currency: 'SAR', languages: ['ar', 'en'],
    min_participants: 8, max_participants: 30, cover_url: null, featured: true,
    title: T('Jelajah Warisan Jawa di Yogyakarta', 'Javanese Heritage in Yogyakarta', 'تراث جاوة في يوغياكارتا'),
    summary: T(
      'Enam hari belajar budaya Jawa: keraton, Borobudur, Prambanan, membatik, dan kunjungan kampus.',
      'Six days of Javanese culture: the palace, Borobudur, Prambanan, batik making and a campus visit.',
      'ستة أيام لتعلّم الثقافة الجاوية: القصر وبوروبودور وبرامبانان وصناعة الباتيك وزيارة جامعية.',
    ),
    description: T(
      'Dirancang untuk pelajar dan mahasiswa dari Arab Saudi yang ingin mengenal Indonesia lewat pengalaman langsung. Peserta belajar sejarah kerajaan Jawa, arsitektur candi, dan seni batik yang diakui UNESCO, lalu bertukar pikiran dengan mahasiswa Indonesia.\n\nSeluruh kegiatan didampingi pemandu berbahasa Arab, dengan makanan halal dan waktu salat yang terjadwal.',
      'Designed for Saudi school and university students who want to know Indonesia first-hand. Participants learn the history of the Javanese kingdoms, temple architecture and UNESCO-recognised batik, then exchange ideas with Indonesian students.\n\nAll activities are accompanied by an Arabic-speaking guide, with halal meals and scheduled prayer times.',
      'صُمم للطلاب السعوديين في المدارس والجامعات الراغبين في التعرف على إندونيسيا عن قرب. يتعلم المشاركون تاريخ ممالك جاوة وعمارة المعابد وفن الباتيك المعترف به من اليونسكو، ثم يتبادلون الأفكار مع طلاب إندونيسيين.\n\nترافق جميع الأنشطة مرشدٌ يتحدث العربية، مع وجبات حلال وأوقات صلاة مجدولة.',
    ),
    highlights: [
      T('Matahari terbit di Candi Borobudur', 'Sunrise at Borobudur Temple', 'شروق الشمس في معبد بوروبودور'),
      T('Kelas membatik bersama perajin Giriloyo', 'Batik class with Giriloyo artisans', 'درس باتيك مع حرفيي جيريلويو'),
      T('Diskusi lintas budaya dengan mahasiswa UGM', 'Cross-cultural discussion with UGM students', 'حوار ثقافي مع طلاب جامعة غادجاه مادا'),
    ],
    learning_outcomes: [
      T('Memahami sejarah Mataram dan peran keraton hari ini', 'Understand Mataram history and the palace’s role today', 'فهم تاريخ ماتارام ودور القصر اليوم'),
      T('Mengenal teknik dan makna motif batik', 'Know batik techniques and motif meanings', 'معرفة تقنيات الباتيك ومعاني زخارفه'),
      T('Membangun jejaring dengan pelajar Indonesia', 'Build networks with Indonesian students', 'بناء شبكة علاقات مع الطلاب الإندونيسيين'),
    ],
    includes: [
      T('Hotel 5 malam dan makan halal 3 kali sehari', '5 nights hotel and three halal meals a day', 'فندق 5 ليالٍ وثلاث وجبات حلال يوميًا'),
      T('Transportasi bus selama program', 'Coach transport throughout', 'نقل بالحافلة طوال البرنامج'),
      T('Pemandu berbahasa Arab', 'Arabic-speaking guide', 'مرشد يتحدث العربية'),
      T('Bahan kelas membatik', 'Batik class materials', 'مواد درس الباتيك'),
    ],
    provider: eduSampleProviders['wisata-edukasi-yogyakarta'],
    stops: [
      { day: 1, title: T('Keraton Yogyakarta', 'Yogyakarta Kraton', 'قصر يوغياكارتا'), description: T('Pengenalan sejarah kesultanan dan tata kota.', 'Introduction to the sultanate and city layout.', 'مقدمة عن السلطنة وتخطيط المدينة.'), city: 'Yogyakarta', country: 'ID', lat: -7.8053, lng: 110.3642 },
      { day: 2, title: T('Candi Borobudur', 'Borobudur Temple', 'معبد بوروبودور'), description: T('Matahari terbit dan membaca relief.', 'Sunrise and reading the reliefs.', 'شروق الشمس وقراءة النقوش.'), city: 'Magelang', country: 'ID', lat: -7.6079, lng: 110.2038, listing_slug: 'candi-borobudur' },
      { day: 3, title: T('Candi Prambanan', 'Prambanan Temple', 'معبد برامبانان'), description: T('Arsitektur candi dan kisah Ramayana.', 'Temple architecture and the Ramayana story.', 'عمارة المعابد وقصة رامايانا.'), city: 'Sleman', country: 'ID', lat: -7.7520, lng: 110.4915 },
      { day: 4, title: T('Kampung Batik Giriloyo', 'Giriloyo Batik Village', 'قرية باتيك جيريلويو'), description: T('Kelas membatik tulis sehari penuh.', 'A full-day hand-drawn batik class.', 'درس باتيك يدوي ليوم كامل.'), city: 'Bantul', country: 'ID', lat: -7.9280, lng: 110.4050 },
      { day: 5, title: T('Universitas Gadjah Mada', 'Universitas Gadjah Mada', 'جامعة غادجاه مادا'), description: T('Kunjungan kampus dan diskusi mahasiswa.', 'Campus visit and student discussion.', 'زيارة جامعية وحوار طلابي.'), city: 'Yogyakarta', country: 'ID', lat: -7.7713, lng: 110.3775 },
      { day: 6, title: T('Malioboro & perpisahan', 'Malioboro & farewell', 'ماليوبورو والوداع'), description: T('Belanja kerajinan lokal dan penutupan.', 'Local crafts shopping and closing.', 'تسوّق الحرف المحلية والختام.'), city: 'Yogyakarta', country: 'ID', lat: -7.7926, lng: 110.3658 },
    ],
    departures: [
      { starts_on: '2027-03-08', ends_on: '2027-03-13', price: 6500, currency: 'SAR', seats_total: 30, status: 'open' },
      { starts_on: '2027-07-05', ends_on: '2027-07-10', price: 6900, currency: 'SAR', seats_total: 30, status: 'open' },
    ],
  },
  {
    id: 'e3', slug: 'kunjungan-industri-halal-kopi-gayo', kind: 'industry_visit',
    origin_country: 'SA', destination_country: 'ID', audiences: ['professional'],
    duration_days: 4, price_indicative: 1450, currency: 'USD', languages: ['en', 'ar'],
    min_participants: 6, max_participants: 15, cover_url: null, featured: false,
    title: T('Kunjungan Industri Kopi Gayo & Rantai Halal', 'Gayo Coffee & Halal Supply Chain Visit', 'زيارة صناعية: قهوة جايو وسلسلة الإمداد الحلال'),
    summary: T(
      'Untuk importir dan pelaku usaha Saudi: dari kebun kopi Gayo sampai standar ekspor halal.',
      'For Saudi importers and businesses: from Gayo coffee farms to halal export standards.',
      'للمستوردين ورجال الأعمال السعوديين: من مزارع قهوة جايو إلى معايير التصدير الحلال.',
    ),
    description: T(
      'Program singkat bagi pembeli dan importir dari Arab Saudi yang ingin melihat langsung asal kopi arabika Gayo: kebun, koperasi petani, proses pascapanen, hingga sertifikasi halal dan dokumen ekspor.\n\nPeserta bertemu langsung dengan koperasi dan dapat menjajaki kerja sama dagang.',
      'A short programme for Saudi buyers and importers who want to see where Gayo arabica comes from: farms, farmer cooperatives, post-harvest processing, halal certification and export paperwork.\n\nParticipants meet the cooperative directly and can explore trade partnerships.',
      'برنامج قصير للمشترين والمستوردين السعوديين الراغبين في رؤية منشأ قهوة أرابيكا جايو: المزارع وتعاونيات المزارعين ومعالجة ما بعد الحصاد وصولًا إلى شهادة الحلال ووثائق التصدير.\n\nيلتقي المشاركون بالتعاونية مباشرة ويمكنهم بحث فرص الشراكة التجارية.',
    ),
    highlights: [
      T('Memetik dan mencicipi kopi langsung di kebun', 'Pick and cup coffee right at the farm', 'قطف القهوة وتذوقها في المزرعة'),
      T('Sesi standar halal dan dokumen ekspor', 'Session on halal standards and export documents', 'جلسة عن معايير الحلال ووثائق التصدير'),
      T('Pertemuan bisnis dengan koperasi', 'Business meeting with the cooperative', 'لقاء عمل مع التعاونية'),
    ],
    learning_outcomes: [
      T('Memahami rantai pasok kopi dari kebun sampai kontainer', 'Understand the coffee supply chain from farm to container', 'فهم سلسلة إمداد القهوة من المزرعة إلى الحاوية'),
      T('Mengenal proses sertifikasi halal Indonesia', 'Know Indonesia’s halal certification process', 'معرفة إجراءات شهادة الحلال في إندونيسيا'),
      T('Menilai mutu kopi lewat cupping', 'Assess coffee quality through cupping', 'تقييم جودة القهوة عبر التذوق'),
    ],
    includes: [
      T('Hotel 3 malam', '3 nights hotel', 'فندق 3 ليالٍ'),
      T('Transportasi Banda Aceh – Takengon', 'Transport Banda Aceh – Takengon', 'النقل بين باندا آتشيه وتاكينجون'),
      T('Penerjemah Arab – Indonesia', 'Arabic – Indonesian interpreter', 'مترجم عربي – إندونيسي'),
      T('Sampel kopi untuk dibawa pulang', 'Coffee samples to take home', 'عينات قهوة للعودة بها'),
    ],
    provider: eduSampleProviders['kopi-gayo-aceh'],
    stops: [
      { day: 1, title: T('Masjid Raya Baiturrahman', 'Baiturrahman Grand Mosque', 'المسجد الكبير بيت الرحمن'), description: T('Tiba di Banda Aceh dan pengenalan sejarah Aceh.', 'Arrive in Banda Aceh and an introduction to Aceh’s history.', 'الوصول إلى باندا آتشيه ومقدمة عن تاريخ آتشيه.'), city: 'Banda Aceh', country: 'ID', lat: 5.5536, lng: 95.3170 },
      { day: 2, title: T('Kebun & koperasi kopi Gayo', 'Gayo coffee farm & cooperative', 'مزرعة وتعاونية قهوة جايو'), description: T('Perjalanan ke dataran tinggi Gayo, panen dan pascapanen.', 'Travel to the Gayo highlands; harvest and post-harvest.', 'الانتقال إلى مرتفعات جايو؛ الحصاد وما بعده.'), city: 'Takengon', country: 'ID', lat: 4.6247, lng: 96.8486, listing_slug: 'kopi-gayo-aceh' },
      { day: 3, title: T('Danau Laut Tawar & cupping', 'Lake Laut Tawar & cupping', 'بحيرة لوت تاوار وتذوق القهوة'), description: T('Uji cita rasa dan sesi standar halal.', 'Cupping and a halal standards session.', 'تذوق القهوة وجلسة معايير الحلال.'), city: 'Takengon', country: 'ID', lat: 4.6000, lng: 96.9200 },
      { day: 4, title: T('Pertemuan bisnis & kepulangan', 'Business meeting & departure', 'لقاء عمل والمغادرة'), description: T('Diskusi kerja sama lalu kembali ke Banda Aceh.', 'Partnership talks, then back to Banda Aceh.', 'محادثات الشراكة ثم العودة إلى باندا آتشيه.'), city: 'Banda Aceh', country: 'ID', lat: 5.5477, lng: 95.3153 },
    ],
    departures: [
      { starts_on: '2027-05-17', ends_on: '2027-05-20', price: 1450, currency: 'USD', seats_total: 15, status: 'open' },
    ],
  },
];
