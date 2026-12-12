/**
 * Artikel contoh Warisan Budaya. Dipakai bila database belum terjangkau, dan menjadi sumber
 * supabase/seed_heritage.sql (dibuat ulang dengan: node scripts/gen-heritage-seed.mjs).
 */
import type { HeritageArticleFull } from './heritage';

export const heritageSample: HeritageArticleFull[] = [
  {
    id: 'h1',
    slug: 'borobudur-dan-hegra',
    category: 'situs',
    countries: ['ID', 'SA'],
    featured: true,
    published_at: '2026-12-12T08:00:00Z',
    cover_url: null,
    cover_credit: null,
    gallery: [],
    listing_slugs: ['candi-borobudur', 'al-ula'],
    sources: ['https://whc.unesco.org/en/list/592', 'https://whc.unesco.org/en/list/1293'],
    title: {
      id: 'Borobudur dan Hegra: dua mahakarya batu di dua ujung jalur rempah',
      ar: 'بوروبودور والحِجر: تحفتان حجريتان على طرفي طريق التوابل',
      en: 'Borobudur and Hegra: two stone masterpieces at either end of the spice route',
    },
    summary: {
      id: 'Satu dibangun dari jutaan blok andesit di Jawa, satu lagi dipahat langsung di tebing batu pasir Arab. Keduanya kini Warisan Dunia UNESCO.',
      ar: 'أحدهما شُيّد من ملايين كتل الأنديسايت في جاوة، والآخر نُحت مباشرة في صخور الحجر الرملي في جزيرة العرب. وكلاهما اليوم من مواقع التراث العالمي لليونسكو.',
      en: 'One was built from millions of andesite blocks in Java, the other carved straight into Arabian sandstone. Both are now UNESCO World Heritage Sites.',
    },
    body: {
      id: `Borobudur di Jawa Tengah dibangun pada abad ke-8 dan ke-9 pada masa Wangsa Syailendra. Candi ini tersusun dari sembilan teras bertingkat yang dihiasi ribuan panel relief, dan diakui sebagai Warisan Dunia UNESCO pada 1991.

Ribuan kilometer di barat laut, di dekat AlUla, terdapat Hegra (al-Hijr atau Mada'in Salih). Kota kaum Nabath ini berkembang sekitar abad ke-1 SM hingga abad ke-1 M dan meninggalkan lebih dari seratus makam monumental yang dipahat di bukit batu pasir. Pada 2008 Hegra menjadi situs Warisan Dunia pertama di Arab Saudi.

## Dua cara memahat sejarah

Borobudur dirakit dari batu yang disusun tanpa perekat, sedangkan makam Hegra dipahat dari atas ke bawah langsung pada tebing. Keduanya lahir di simpul perdagangan: Jawa di jalur laut rempah, Hegra di jalur kafilah dupa dan wewangian.

> Dua situs ini mengingatkan bahwa Nusantara dan Jazirah Arab sudah lama menjadi bagian dari jaringan dagang yang sama.

Hari ini keduanya terbuka bagi wisata edukasi. Lihat entri terkait di bawah untuk lokasi dan informasi kunjungan.`,
      ar: `شُيّد بوروبودور في جاوة الوسطى خلال القرنين الثامن والتاسع الميلاديين في عهد سلالة شايليندرا. يتألف المعبد من تسع شرفات متدرجة تزينها آلاف لوحات النقش البارز، وأُدرج في قائمة التراث العالمي لليونسكو عام 1991.

وعلى بعد آلاف الكيلومترات إلى الشمال الغربي، قرب العُلا، تقع الحِجر (مدائن صالح). ازدهرت هذه المدينة النبطية بين القرن الأول قبل الميلاد والقرن الأول الميلادي، وتركت أكثر من مئة مقبرة ضخمة منحوتة في التلال الرملية. وفي عام 2008 أصبحت الحِجر أول موقع سعودي على قائمة التراث العالمي.

## طريقتان لنحت التاريخ

جُمع بوروبودور من حجارة مرصوصة دون مادة لاصقة، أما مقابر الحِجر فنُحتت من الأعلى إلى الأسفل مباشرة في الصخر. وكلاهما وُلد عند ملتقى تجاري: جاوة على طريق التوابل البحري، والحِجر على طريق قوافل البخور والطيب.

> يذكّرنا الموقعان بأن الأرخبيل الإندونيسي وجزيرة العرب كانا منذ زمن بعيد جزءًا من شبكة تجارية واحدة.

واليوم يستقبل الموقعان زوار السياحة التعليمية. اطّلع على الإدخالات المرتبطة أدناه لمعرفة الموقع ومعلومات الزيارة.`,
      en: `Borobudur in Central Java was built in the 8th and 9th centuries under the Shailendra dynasty. The temple rises in nine stacked terraces decorated with thousands of relief panels, and it was inscribed as a UNESCO World Heritage Site in 1991.

Thousands of kilometres to the north-west, near AlUla, lies Hegra (al-Hijr or Mada'in Salih). This Nabataean city flourished from around the 1st century BC to the 1st century AD and left more than a hundred monumental tombs carved into sandstone outcrops. In 2008 Hegra became Saudi Arabia's first World Heritage Site.

## Two ways of carving history

Borobudur was assembled from stones fitted together without mortar, while Hegra's tombs were cut from the top down directly into the rock face. Both grew up at trading crossroads: Java on the maritime spice route, Hegra on the caravan route for incense and perfume.

> The two sites remind us that the Indonesian archipelago and the Arabian Peninsula have long belonged to the same trading network.

Today both are open for educational visits. See the linked entries below for location and visitor information.`,
    },
  },
  {
    id: 'h2',
    slug: 'syekh-nawawi-al-bantani',
    category: 'tokoh',
    countries: ['ID', 'SA'],
    featured: false,
    published_at: '2026-12-11T08:00:00Z',
    cover_url: null,
    cover_credit: null,
    gallery: [],
    listing_slugs: ['diaspora-jeddah'],
    sources: ['https://id.wikipedia.org/wiki/Nawawi_al-Bantani', 'https://id.wikipedia.org/wiki/Ahmad_Khatib_al-Minangkabawi'],
    title: {
      id: 'Syekh Nawawi al-Bantani dan jaringan ulama Jawi di Mekah',
      ar: 'الشيخ نووي البنتني وشبكة علماء الجاوة في مكة',
      en: 'Shaykh Nawawi al-Bantani and the Jawi scholars of Mecca',
    },
    summary: {
      id: 'Dari Tanara, Banten, ke halaqah Masjidil Haram: kisah ulama Nusantara yang dijuluki Sayyid Ulama al-Hijaz.',
      ar: 'من تَنارا في بنتن إلى حلقات المسجد الحرام: قصة عالم من الأرخبيل لُقّب بسيد علماء الحجاز.',
      en: 'From Tanara in Banten to the study circles of the Grand Mosque: the story of an archipelago scholar called the Master of the Scholars of the Hijaz.',
    },
    body: {
      id: `Muhammad Nawawi lahir di Tanara, Banten, pada 1813. Setelah menunaikan haji di usia muda, ia menetap di Mekah dan menghabiskan sebagian besar hidupnya mengajar dan menulis di sana hingga wafat pada 1897. Ia dimakamkan di pemakaman Ma'la.

Karyanya mencakup tafsir, fikih, tasawuf, dan akhlak, ditulis dalam bahasa Arab. Tafsir Marah Labid adalah salah satu yang paling dikenal. Banyak kitabnya masih dipelajari di pesantren hingga kini, sehingga para ulama Hijaz menjulukinya Sayyid Ulama al-Hijaz.

## Komunitas Jawi

Pada abad ke-19, orang Asia Tenggara di Mekah disebut "Jawi". Mereka membentuk jaringan pelajar dan guru yang menghubungkan Haramain dengan pesantren di Nusantara. Tokoh lain dari jaringan ini adalah Syekh Ahmad Khatib al-Minangkabawi, imam dan khatib mazhab Syafi'i di Masjidil Haram, yang murid-muridnya kelak mendirikan organisasi Islam besar di Indonesia.

> Jaringan Jawi membuat Mekah bukan hanya tujuan ibadah, tetapi juga pusat belajar bagi Nusantara.

Warisan jaringan ini masih terasa dalam komunitas Indonesia di Arab Saudi hari ini.`,
      ar: `وُلد محمد نووي في تَنارا ببنتن عام 1813. وبعد أن أدى فريضة الحج في سن مبكرة استقر في مكة، وقضى معظم حياته فيها مدرّسًا ومؤلفًا حتى وفاته عام 1897، ودُفن في مقبرة المعلاة.

تشمل مؤلفاته التفسير والفقه والتصوف والأخلاق، وكلها باللغة العربية، ومن أشهرها تفسير "مراح لبيد". ولا تزال كثير من كتبه تُدرَّس في المعاهد الدينية (البيسانترين) حتى اليوم، ولذلك لقّبه علماء الحجاز بسيد علماء الحجاز.

## مجتمع الجاوة

في القرن التاسع عشر كان أهل جنوب شرق آسيا في مكة يُسمَّون "الجاوة". وقد كوّنوا شبكة من الطلاب والمعلمين ربطت الحرمين بالمعاهد الدينية في الأرخبيل. ومن أعلام هذه الشبكة أيضًا الشيخ أحمد خطيب المنكاباوي، إمام الشافعية وخطيبهم في المسجد الحرام، الذي أسس تلاميذه لاحقًا منظمات إسلامية كبرى في إندونيسيا.

> جعلت شبكة الجاوة من مكة مقصدًا للعبادة ومركزًا للعلم لأهل الأرخبيل في آن واحد.

ولا يزال أثر هذه الشبكة حاضرًا في الجالية الإندونيسية في المملكة اليوم.`,
      en: `Muhammad Nawawi was born in Tanara, Banten, in 1813. After performing the hajj as a young man he settled in Mecca, where he spent most of his life teaching and writing until his death in 1897. He is buried in the Ma'la cemetery.

His works cover Qur'anic exegesis, jurisprudence, Sufism and ethics, all written in Arabic. The tafsir Marah Labid is among the best known. Many of his books are still studied in Indonesian pesantren today, which is why the scholars of the Hijaz called him Sayyid Ulama al-Hijaz.

## The Jawi community

In the 19th century, Southeast Asians in Mecca were known as "Jawi". They formed a network of students and teachers linking the two holy cities with the pesantren of the archipelago. Another figure from this network was Shaykh Ahmad Khatib al-Minangkabawi, Shafi'i imam and preacher at the Grand Mosque, whose students went on to found major Islamic organisations in Indonesia.

> The Jawi network made Mecca not only a place of worship but also a centre of learning for the archipelago.

The legacy of this network can still be felt in the Indonesian community in Saudi Arabia today.`,
    },
  },
  {
    id: 'h3',
    slug: 'aksara-jawi-dan-pegon',
    category: 'bahasa',
    countries: ['ID'],
    featured: false,
    published_at: '2026-12-10T08:00:00Z',
    cover_url: null,
    cover_credit: null,
    gallery: [],
    listing_slugs: [],
    sources: ['https://id.wikipedia.org/wiki/Abjad_Pegon', 'https://id.wikipedia.org/wiki/Abjad_Jawi'],
    title: {
      id: 'Aksara Jawi dan Pegon: huruf Arab yang berbahasa Nusantara',
      ar: 'خطّا الجاوي والبيغون: حروف عربية بلغات الأرخبيل',
      en: 'Jawi and Pegon: Arabic letters that speak the languages of the archipelago',
    },
    summary: {
      id: 'Selama berabad-abad, bahasa Melayu, Jawa, dan Sunda ditulis dengan huruf Arab yang diberi titik tambahan.',
      ar: 'على مدى قرون كُتبت لغات الملايو والجاوية والسوندية بحروف عربية أُضيفت إليها نقاط جديدة.',
      en: 'For centuries Malay, Javanese and Sundanese were written in Arabic letters with a few extra dots.',
    },
    body: {
      id: `Seiring masuknya Islam ke Nusantara, huruf Arab ikut dipakai untuk menulis bahasa setempat. Untuk bahasa Melayu, sistem ini disebut Jawi. Untuk bahasa Jawa dan Sunda, terutama di lingkungan pesantren, disebut Pegon.

## Huruf baru untuk bunyi baru

Bahasa Nusantara punya bunyi yang tidak ada dalam bahasa Arab, seperti "nga", "nya", "ca", "ga", dan "pa". Para penulis lalu menambahkan titik pada huruf Arab yang sudah ada, sehingga lahir huruf seperti ڠ (nga), ڽ (nya), چ (ca), ݢ (ga), dan ڤ (pa).

Jawi dipakai dalam surat-menyurat kerajaan, hikayat, dan naskah hukum. Pegon dipakai untuk menerjemahkan dan memberi makna kitab berbahasa Arab kata demi kata, tradisi yang masih hidup di banyak pesantren.

> Bagi pembaca Arab, tulisan Jawi tampak akrab, tetapi bunyinya adalah bahasa Melayu.

Kini Jawi dan Pegon dipelajari kembali sebagai bagian dari warisan naskah Nusantara, dan menjadi jembatan unik antara aksara Arab dan bahasa-bahasa Indonesia.`,
      ar: `مع انتشار الإسلام في الأرخبيل استُخدمت الحروف العربية لكتابة اللغات المحلية. ويُسمى هذا النظام في لغة الملايو "الجاوي"، أما في اللغتين الجاوية والسوندية، ولا سيما في أوساط المعاهد الدينية، فيُسمى "البيغون".

## حروف جديدة لأصوات جديدة

في لغات الأرخبيل أصوات لا وجود لها في العربية، مثل "نغ" و"ني" و"تش" و"گ" و"پ". فأضاف الكتّاب نقاطًا إلى الحروف العربية القائمة، فوُلدت حروف مثل ڠ (نغ) وڽ (ني) وچ (تش) وݢ (گ) وڤ (پ).

استُخدم الجاوي في مراسلات الممالك والحكايات والنصوص القانونية، واستُخدم البيغون في ترجمة الكتب العربية وشرح معانيها كلمةً كلمة، وهو تقليد لا يزال حيًا في كثير من المعاهد.

> يبدو خط الجاوي مألوفًا للقارئ العربي، لكن ما يُقرأ به هو لغة الملايو.

ويُعاد اليوم تعلّم الجاوي والبيغون بوصفهما جزءًا من تراث المخطوطات في الأرخبيل، وجسرًا فريدًا بين الحرف العربي واللغات الإندونيسية.`,
      en: `As Islam spread through the archipelago, Arabic letters came to be used for writing local languages. For Malay the system is called Jawi; for Javanese and Sundanese, especially in pesantren, it is called Pegon.

## New letters for new sounds

The languages of the archipelago have sounds that Arabic lacks, such as "nga", "nya", "ca", "ga" and "pa". Writers added dots to existing Arabic letters, creating letters such as ڠ (nga), ڽ (nya), چ (ca), ݢ (ga) and ڤ (pa).

Jawi was used in royal correspondence, hikayat tales and legal texts. Pegon was used to translate and gloss Arabic religious texts word by word, a tradition still alive in many pesantren.

> To an Arabic reader Jawi looks familiar, but what it says is Malay.

Today Jawi and Pegon are being studied again as part of the archipelago's manuscript heritage, a unique bridge between the Arabic script and the languages of Indonesia.`,
    },
  },
  {
    id: 'h4',
    slug: 'nasi-kebuli-dan-kabsah',
    category: 'kuliner',
    countries: ['ID', 'SA'],
    featured: false,
    published_at: '2026-12-09T08:00:00Z',
    cover_url: null,
    cover_credit: null,
    gallery: [],
    listing_slugs: ['riyadh-food-importer'],
    sources: ['https://id.wikipedia.org/wiki/Nasi_kebuli', 'https://en.wikipedia.org/wiki/Kabsa'],
    title: {
      id: 'Nasi kebuli dan kabsah: sepiring nasi rempah dari dua negeri',
      ar: 'نَسي كَبولي والكبسة: طبق أرز بالبهارات من بلدين',
      en: 'Nasi kebuli and kabsa: one plate of spiced rice, two homelands',
    },
    summary: {
      id: 'Nasi berempah dengan daging kambing hadir di meja Betawi maupun Riyadh. Kisahnya adalah kisah rempah yang berlayar.',
      ar: 'أرز متبّل مع لحم الضأن حاضر على موائد بتاوي والرياض معًا. وقصته هي قصة توابل أبحرت عبر البحار.',
      en: 'Spiced rice with goat or lamb is at home on tables in Jakarta and Riyadh alike. Its story is the story of spices that sailed.',
    },
    body: {
      id: `Kabsah adalah hidangan nasi khas Arab Saudi yang dimasak bersama daging, tomat, dan campuran rempah seperti kapulaga, cengkih, kayu manis, dan lada hitam. Di Indonesia, terutama di kalangan Betawi dan keturunan Arab, ada nasi kebuli: nasi gurih berempah dengan daging kambing, sering disajikan saat maulid, akikah, atau hari raya.

## Rempah yang pulang pergi

Banyak rempah dalam kabsah, seperti cengkih dan pala, sejak lama didatangkan dari Nusantara. Sebaliknya, cara memasak nasi berempah dengan daging dibawa ke Indonesia oleh para pedagang dan perantau dari Jazirah Arab. Hasilnya, dua hidangan yang mirip tetapi punya rasa lokal masing-masing.

Nasi kebuli Indonesia biasanya lebih gurih karena memakai minyak samin dan kaldu kambing, sering ditaburi kismis dan bawang goreng. Kabsah cenderung lebih kaya tomat dan disajikan dengan saus pedas.

> Sepiring nasi berempah menyimpan sejarah dagang berabad-abad.

Kedekatan selera ini juga membuka peluang dagang: rempah Indonesia tetap dicari di pasar Saudi.`,
      ar: `الكبسة طبق أرز سعودي يُطهى مع اللحم والطماطم وخليط من البهارات مثل الهيل والقرنفل والقرفة والفلفل الأسود. وفي إندونيسيا، ولا سيما لدى أهل بتاوي وذوي الأصول العربية، يوجد "نَسي كَبولي": أرز متبّل غني بلحم الضأن، يُقدَّم غالبًا في المولد والعقيقة والأعياد.

## توابل ذهبت وعادت

كثير من بهارات الكبسة، كالقرنفل وجوزة الطيب، كانت تُجلب منذ زمن بعيد من الأرخبيل الإندونيسي. وفي المقابل حمل التجار والمهاجرون من جزيرة العرب طريقة طهي الأرز المتبّل مع اللحم إلى إندونيسيا. والنتيجة طبقان متشابهان لكل منهما نكهته المحلية.

يكون "نَسي كَبولي" الإندونيسي عادةً أغنى بالدسم لاستخدام السمن ومرق الضأن، ويُزيَّن غالبًا بالزبيب والبصل المقلي، بينما تميل الكبسة إلى الطماطم وتُقدَّم مع صلصة حارة.

> طبق واحد من الأرز المتبّل يحفظ تاريخًا تجاريًا عمره قرون.

ويفتح هذا التقارب في الذوق أبوابًا للتجارة أيضًا، فالتوابل الإندونيسية لا تزال مطلوبة في السوق السعودية.`,
      en: `Kabsa is a Saudi rice dish cooked with meat, tomatoes and a blend of spices such as cardamom, clove, cinnamon and black pepper. In Indonesia, especially among Betawi and Arab-Indonesian families, there is nasi kebuli: rich spiced rice with goat, often served at the Prophet's birthday, aqiqah ceremonies and Eid.

## Spices that travelled both ways

Many of kabsa's spices, such as clove and nutmeg, have long been brought from the Indonesian archipelago. In the other direction, traders and settlers from the Arabian Peninsula brought the technique of cooking spiced rice with meat to Indonesia. The result is two similar dishes, each with its own local character.

Indonesian nasi kebuli is usually richer, made with ghee and goat stock and often topped with raisins and fried shallots. Kabsa tends to be more tomato-forward and is served with a spicy sauce.

> One plate of spiced rice holds centuries of trade history.

This shared taste also opens trade opportunities: Indonesian spices remain in demand in the Saudi market.`,
    },
  },
  {
    id: 'h5',
    slug: 'gambus-dan-oud',
    category: 'seni',
    countries: ['ID', 'SA'],
    featured: false,
    published_at: '2026-12-08T08:00:00Z',
    cover_url: null,
    cover_credit: null,
    gallery: [],
    listing_slugs: [],
    sources: ['https://id.wikipedia.org/wiki/Gambus', 'https://en.wikipedia.org/wiki/Oud'],
    title: {
      id: 'Gambus dan oud: dawai yang menyeberangi Samudra Hindia',
      ar: 'القَنبوس والعود: أوتار عبرت المحيط الهندي',
      en: 'Gambus and oud: strings that crossed the Indian Ocean',
    },
    summary: {
      id: 'Alat musik petik dari Jazirah Arab melahirkan musik gambus dan tari zapin yang kini menjadi bagian budaya Melayu.',
      ar: 'آلة وترية من جزيرة العرب أنجبت موسيقى القنبوس ورقصة الزفين اللتين صارتا جزءًا من الثقافة الملايوية.',
      en: 'A plucked lute from the Arabian Peninsula gave rise to gambus music and zapin dance, now part of Malay culture.',
    },
    body: {
      id: `Oud adalah alat musik petik berleher pendek yang menjadi jantung musik Arab, termasuk di Arab Saudi. Kerabatnya yang lebih kecil, qanbus, dibawa ke Nusantara oleh para pedagang dan perantau dari Jazirah Arab. Di Indonesia dan Malaysia, alat ini dikenal sebagai gambus.

## Dari alat musik menjadi genre

Lama-kelamaan, kata "gambus" tidak hanya berarti alat musik, tetapi juga sebuah genre: orkes gambus yang memadukan gambus atau oud dengan biola, marawis, dan suling, membawakan lagu berbahasa Arab maupun Melayu. Musik ini biasa mengiringi pernikahan dan perayaan keagamaan.

Gambus juga mengiringi zapin, tari berpasangan yang berkembang di Riau, Kepulauan Riau, Jambi, dan pesisir Kalimantan. Gerak kakinya yang lincah diyakini berakar dari tarian masyarakat Arab.

> Petikan gambus di pesisir Sumatra adalah gema dari dawai oud di Jazirah Arab.

Hingga kini, orkes gambus dan sanggar zapin terus dirawat oleh komunitas di Indonesia.`,
      ar: `العود آلة وترية قصيرة العنق، وهو قلب الموسيقى العربية بما فيها الموسيقى السعودية. أما قريبه الأصغر، القَنبوس، فقد حمله التجار والمهاجرون من جزيرة العرب إلى الأرخبيل، ويُعرف في إندونيسيا وماليزيا باسم "غامبوس".

## من آلة إلى لون موسيقي

مع الوقت لم تعد كلمة "غامبوس" تعني الآلة وحدها، بل صارت اسمًا للون موسيقي: فرقة الغامبوس التي تمزج العود أو القنبوس بالكمان والمرواس والناي، وتؤدي أغاني بالعربية والملايوية. وترافق هذه الموسيقى عادةً الأعراس والمناسبات الدينية.

ويرافق الغامبوس أيضًا رقصة "الزفين"، وهي رقصة ثنائية ازدهرت في رياو وجزر رياو وجامبي وسواحل كاليمانتان، ويُعتقد أن خطواتها الرشيقة تعود إلى رقصات عربية.

> نغمات الغامبوس على سواحل سومطرة صدى لأوتار العود في جزيرة العرب.

ولا تزال فرق الغامبوس ومدارس الزفين تحظى برعاية المجتمعات في إندونيسيا حتى اليوم.`,
      en: `The oud is a short-necked plucked lute at the heart of Arabic music, including in Saudi Arabia. Its smaller relative, the qanbus, was carried to the archipelago by traders and settlers from the Arabian Peninsula. In Indonesia and Malaysia it is known as the gambus.

## From instrument to genre

Over time "gambus" came to mean not only the instrument but also a genre: the orkes gambus, which blends gambus or oud with violin, marawis drums and flute, performing songs in Arabic and Malay. The music typically accompanies weddings and religious celebrations.

Gambus also accompanies zapin, a dance that flourished in Riau, the Riau Islands, Jambi and coastal Borneo. Its nimble footwork is believed to have roots in Arab dances.

> The plucked gambus on the Sumatran coast echoes the oud strings of Arabia.

Gambus ensembles and zapin studios are still cherished by communities across Indonesia today.`,
    },
  },
  {
    id: 'h6',
    slug: 'haji-jalur-laut',
    category: 'sejarah',
    countries: ['ID', 'SA'],
    featured: false,
    published_at: '2026-12-07T08:00:00Z',
    cover_url: null,
    cover_credit: null,
    gallery: [],
    listing_slugs: ['diaspora-jeddah'],
    sources: ['https://id.wikipedia.org/wiki/Haji_di_Indonesia'],
    title: {
      id: 'Berbulan-bulan di laut: perjalanan haji Nusantara sebelum era pesawat',
      ar: 'أشهر في البحر: رحلة الحج من الأرخبيل قبل عصر الطائرات',
      en: 'Months at sea: the archipelago\'s hajj journey before the age of flight',
    },
    summary: {
      id: 'Sebelum pesawat, jemaah haji Indonesia berlayar berbulan-bulan menuju Jeddah. Perjalanan itu membentuk ikatan yang bertahan hingga kini.',
      ar: 'قبل الطائرات كان الحجاج الإندونيسيون يبحرون أشهرًا نحو جدة، وقد صنعت تلك الرحلة روابط باقية حتى اليوم.',
      en: 'Before aeroplanes, Indonesian pilgrims sailed for months to reach Jeddah. Those voyages forged bonds that last to this day.',
    },
    body: {
      id: `Selama berabad-abad, satu-satunya jalan menuju Tanah Suci bagi orang Nusantara adalah laut. Dengan kapal layar dan kemudian kapal uap, jemaah berangkat dari pelabuhan seperti Batavia, Surabaya, Makassar, dan Aceh, singgah di berbagai pelabuhan Samudra Hindia, lalu berlabuh di Jeddah.

## Perjalanan yang mengubah hidup

Perjalanan pulang-pergi bisa memakan waktu berbulan-bulan. Banyak jemaah tinggal lebih lama di Mekah untuk belajar, sebagian menetap dan menjadi bagian dari komunitas Jawi. Para syekh haji di Mekah melayani jemaah dari Nusantara, membantu tempat tinggal, bimbingan manasik, dan urusan sehari-hari.

Sepulang dari Tanah Suci, para haji membawa pulang ilmu, kitab, dan gagasan baru. Gelar "Haji" dan "Hajjah" menjadi tanda kehormatan di kampung halaman, tradisi yang masih kuat di Indonesia.

> Laut yang luas justru mendekatkan Nusantara dengan Haramain.

Kini perjalanan itu hanya beberapa jam dengan pesawat, dan Indonesia mengirim salah satu rombongan haji terbesar di dunia setiap tahun.`,
      ar: `على مدى قرون كان البحر الطريق الوحيد إلى الأراضي المقدسة لأهل الأرخبيل. فعلى متن السفن الشراعية ثم البخارية، انطلق الحجاج من موانئ مثل باتافيا وسورابايا وماكاسار وآتشيه، وتوقفوا في موانئ عدة على المحيط الهندي، ثم رسوا في جدة.

## رحلة تغيّر الحياة

كانت رحلة الذهاب والإياب تستغرق أشهرًا. وبقي كثير من الحجاج في مكة مدة أطول لطلب العلم، واستقر بعضهم وصاروا جزءًا من مجتمع الجاوة. وكان مشايخ الحج (المطوّفون) في مكة يخدمون حجاج الأرخبيل، فيساعدونهم في السكن وتعليم المناسك وشؤون الحياة اليومية.

وعند عودتهم حمل الحجاج معهم العلم والكتب والأفكار الجديدة، وصار لقب "الحاج" و"الحاجة" علامة تقدير في مواطنهم، وهو تقليد لا يزال قويًا في إندونيسيا.

> البحر الواسع هو الذي قرّب الأرخبيل من الحرمين.

واليوم لا تستغرق الرحلة سوى ساعات بالطائرة، وترسل إندونيسيا كل عام واحدة من أكبر بعثات الحج في العالم.`,
      en: `For centuries the sea was the only road to the Holy Land for people of the archipelago. On sailing ships and later steamships, pilgrims set out from ports such as Batavia, Surabaya, Makassar and Aceh, called at harbours across the Indian Ocean, and finally landed at Jeddah.

## A life-changing journey

The round trip could take months. Many pilgrims stayed on in Mecca to study, and some settled and became part of the Jawi community. Pilgrim guides (shaykhs) in Mecca served pilgrims from the archipelago, helping with lodging, instruction in the rites and daily needs.

Returning home, pilgrims brought back knowledge, books and new ideas. The titles "Haji" and "Hajjah" became marks of respect in their villages, a tradition that remains strong in Indonesia.

> The vast sea is what brought the archipelago close to the two holy cities.

Today the journey takes only hours by air, and Indonesia sends one of the largest hajj contingents in the world every year.`,
    },
  },
];
