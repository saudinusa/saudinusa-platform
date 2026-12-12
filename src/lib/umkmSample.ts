/**
 * Data contoh modul Promosi UMKM.
 * Dipakai saat database tidak terjangkau, dan sama dengan blok produk di supabase/seed.sql.
 * Nama usaha & harga hanyalah ilustrasi (harga indikatif), tanpa kontak sungguhan.
 */
import type { CatalogProduct, Seller } from './products';

export const sampleSellers: Seller[] = [
  { id: 's1', slug: 'kopi-gayo-aceh', name: { id: 'Kopi Gayo Takengon', ar: 'قهوة جايو تاكينجون', en: 'Gayo Coffee Takengon' },
    country: 'ID', region: 'Aceh', city: 'Takengon', verified: true },
  { id: 'u1', slug: 'batik-tulis-pekalongan', name: { id: 'Batik Tulis Pekalongan', ar: 'باتيك بيكالونغان المرسوم يدويًا', en: 'Pekalongan Hand-drawn Batik' },
    country: 'ID', region: 'Jawa Tengah', city: 'Pekalongan', verified: false },
  { id: 'u2', slug: 'rempah-banda-maluku', name: { id: 'Rempah Banda Maluku', ar: 'توابل باندا مالوكو', en: 'Banda Maluku Spices' },
    country: 'ID', region: 'Maluku', city: 'Banda Neira', verified: false },
  { id: 'u3', slug: 'kerajinan-rotan-cirebon', name: { id: 'Kerajinan Rotan Cirebon', ar: 'مشغولات الروطان من شيريبون', en: 'Cirebon Rattan Crafts' },
    country: 'ID', region: 'Jawa Barat', city: 'Cirebon', verified: false },
  { id: 'u4', slug: 'rendang-kemasan-padang', name: { id: 'Rendang Kemasan Padang', ar: 'رندانغ بادانغ المعلّب', en: 'Padang Packaged Rendang' },
    country: 'ID', region: 'Sumatera Barat', city: 'Padang', verified: false },
];

type Raw = Omit<CatalogProduct, 'seller' | 'currency' | 'image_url' | 'created_at'> & { seller: string };

const raw: Raw[] = [
  { id: 'p1', slug: 'kopi-arabika-gayo-green-bean', seller: 'kopi-gayo-aceh', category: 'coffee_spices', featured: true, sort: 1,
    name: { id: 'Green Bean Arabika Gayo Grade 1', ar: 'حبوب أرابيكا جايو خضراء – الدرجة الأولى', en: 'Gayo Arabica Green Bean, Grade 1' },
    description: { id: 'Biji kopi mentah arabika Gayo proses semi-washed, kadar air 11–12%, dikemas karung goni berlapis GrainPro. Cocok untuk roastery dan kedai kopi specialty.', ar: 'حبوب قهوة أرابيكا جايو غير محمصة بمعالجة شبه مغسولة، رطوبة 11–12%، معبأة في أكياس خيش مبطنة. مناسبة للمحامص ومقاهي القهوة المختصة.', en: 'Semi-washed Gayo arabica green beans, 11–12% moisture, packed in GrainPro-lined jute sacks. Suited to roasteries and specialty cafés.' },
    price_min: 95000, price_max: 120000, moq: '500 kg', unit: 'kg', halal_certified: true, export_ready: true },
  { id: 'p2', slug: 'kopi-arabika-gayo-roasted-250g', seller: 'kopi-gayo-aceh', category: 'coffee_spices', featured: false, sort: 2,
    name: { id: 'Kopi Arabika Gayo Sangrai 250 g', ar: 'قهوة أرابيكا جايو محمصة 250 غ', en: 'Roasted Gayo Arabica 250 g' },
    description: { id: 'Biji kopi sangrai medium dengan catatan rasa cokelat, rempah, dan buah. Kemasan valve bag, bisa label pribadi (private label).', ar: 'حبوب محمصة تحميصًا متوسطًا بنكهات الشوكولاتة والتوابل والفاكهة. عبوة بصمام، ويمكن وضع علامة تجارية خاصة.', en: 'Medium-roast beans with notes of chocolate, spice and fruit. Valve-bag packaging, private label available.' },
    price_min: 85000, price_max: 95000, moq: '100 pcs', unit: 'pcs', halal_certified: true, export_ready: true },
  { id: 'p3', slug: 'kain-batik-tulis-jlamprang', seller: 'batik-tulis-pekalongan', category: 'fashion_textile', featured: true, sort: 1,
    name: { id: 'Kain Batik Tulis Motif Jlamprang', ar: 'قماش باتيك مرسوم يدويًا بنقش جلامبرانغ', en: 'Jlamprang Hand-drawn Batik Cloth' },
    description: { id: 'Kain katun primisima 2,4 × 1,15 m, dibatik tulis dengan motif geometris Jlamprang khas Pekalongan. Pewarna sintetis tahan luntur.', ar: 'قماش قطني 2.4 × 1.15 م مرسوم يدويًا بنقش جلامبرانغ الهندسي المميز لبيكالونغان، بألوان ثابتة.', en: 'Primisima cotton, 2.4 × 1.15 m, hand-drawn with Pekalongan’s geometric Jlamprang motif in colourfast dyes.' },
    price_min: 750000, price_max: 1500000, moq: '20 lembar', unit: 'lembar', halal_certified: false, export_ready: true },
  { id: 'p4', slug: 'gamis-batik-cap', seller: 'batik-tulis-pekalongan', category: 'fashion_textile', featured: false, sort: 2,
    name: { id: 'Gamis Batik Cap', ar: 'عباءة باتيك مطبوعة بالختم', en: 'Stamped Batik Gamis Dress' },
    description: { id: 'Gamis longgar berbahan katun dengan batik cap, ukuran S–XXL. Tersedia untuk pesanan grosir dan butik.', ar: 'عباءة واسعة من القطن بباتيك مختوم، مقاسات S–XXL، متاحة للجملة والمتاجر.', en: 'Loose cotton gamis with stamped batik, sizes S–XXL, for wholesale and boutique orders.' },
    price_min: 250000, price_max: 350000, moq: '50 pcs', unit: 'pcs', halal_certified: false, export_ready: true },
  { id: 'p5', slug: 'biji-pala-banda', seller: 'rempah-banda-maluku', category: 'coffee_spices', featured: true, sort: 1,
    name: { id: 'Biji Pala Banda Kering', ar: 'جوزة الطيب المجففة من باندا', en: 'Dried Banda Nutmeg' },
    description: { id: 'Pala utuh tanpa cangkang dari Kepulauan Banda, dijemur alami dan disortir manual. Ukuran ABCD sesuai permintaan.', ar: 'جوزة طيب كاملة مقشورة من جزر باندا، مجففة طبيعيًا ومفرزة يدويًا، بأحجام حسب الطلب.', en: 'Whole shelled nutmeg from the Banda Islands, sun-dried and hand-sorted, graded to order.' },
    price_min: 140000, price_max: 180000, moq: '200 kg', unit: 'kg', halal_certified: true, export_ready: true },
  { id: 'p6', slug: 'cengkih-kering', seller: 'rempah-banda-maluku', category: 'coffee_spices', featured: false, sort: 2,
    name: { id: 'Cengkih Kering', ar: 'قرنفل مجفف', en: 'Dried Cloves' },
    description: { id: 'Cengkih kering kadar air di bawah 13%, bersih dari tangkai. Dikemas karung 50 kg.', ar: 'قرنفل مجفف برطوبة أقل من 13%، خالٍ من السيقان، في أكياس 50 كغ.', en: 'Dried cloves under 13% moisture, stem-free, packed in 50 kg sacks.' },
    price_min: 110000, price_max: 130000, moq: '200 kg', unit: 'kg', halal_certified: true, export_ready: true },
  { id: 'p7', slug: 'fuli-pala', seller: 'rempah-banda-maluku', category: 'coffee_spices', featured: false, sort: 3,
    name: { id: 'Fuli (Bunga Pala)', ar: 'البسباسة (قشرة جوزة الطيب)', en: 'Mace (Nutmeg Aril)' },
    description: { id: 'Fuli kering berwarna jingga kemerahan, aroma kuat, untuk industri bumbu dan kuliner.', ar: 'بسباسة مجففة بلون برتقالي محمر ورائحة قوية، لصناعة البهارات والطهي.', en: 'Dried reddish-orange mace with a strong aroma, for spice blending and cooking.' },
    price_min: 250000, price_max: 320000, moq: '50 kg', unit: 'kg', halal_certified: true, export_ready: false },
  { id: 'p8', slug: 'keranjang-rotan-anyam', seller: 'kerajinan-rotan-cirebon', category: 'craft_decor', featured: true, sort: 1,
    name: { id: 'Keranjang Rotan Anyam (Set 3)', ar: 'سلال روطان منسوجة (طقم 3)', en: 'Woven Rattan Baskets (Set of 3)' },
    description: { id: 'Set tiga keranjang rotan alami dengan pegangan, finishing natural atau cokelat tua. Bisa dikemas nesting untuk hemat kontainer.', ar: 'طقم من ثلاث سلال روطان طبيعية بمقابض، بلون طبيعي أو بني غامق، قابلة للتداخل لتوفير مساحة الشحن.', en: 'Set of three natural rattan baskets with handles, natural or dark finish, nest-packed to save container space.' },
    price_min: 180000, price_max: 240000, moq: '100 set', unit: 'set', halal_certified: false, export_ready: true },
  { id: 'p9', slug: 'kursi-rotan-teras', seller: 'kerajinan-rotan-cirebon', category: 'craft_decor', featured: false, sort: 2,
    name: { id: 'Kursi Rotan Teras', ar: 'كرسي روطان للشرفة', en: 'Rattan Patio Chair' },
    description: { id: 'Kursi rotan rangka besi anti karat, cocok untuk teras, hotel, dan kafe. Warna dan bantalan bisa disesuaikan.', ar: 'كرسي روطان بهيكل حديدي مقاوم للصدأ، مناسب للشرفات والفنادق والمقاهي، بألوان ووسائد حسب الطلب.', en: 'Rattan chair on a rust-proof steel frame for patios, hotels and cafés; colours and cushions to order.' },
    price_min: 900000, price_max: 1300000, moq: '20 pcs', unit: 'pcs', halal_certified: false, export_ready: true },
  { id: 'p10', slug: 'rendang-sapi-kemasan-200g', seller: 'rendang-kemasan-padang', category: 'food_beverage', featured: true, sort: 1,
    name: { id: 'Rendang Daging Sapi Kemasan 200 g', ar: 'رندانغ لحم بقري معلّب 200 غ', en: 'Beef Rendang Pouch 200 g' },
    description: { id: 'Rendang sapi dalam kemasan retort, tahan 12 bulan tanpa pengawet dan tanpa pendingin. Cocok untuk jamaah haji/umrah dan ritel.', ar: 'رندانغ لحم بقري في عبوة معقمة، صالح 12 شهرًا دون مواد حافظة أو تبريد. مناسب للحجاج والمعتمرين ومتاجر التجزئة.', en: 'Beef rendang in a retort pouch, 12-month shelf life without preservatives or refrigeration. Ideal for Hajj/Umrah pilgrims and retail.' },
    price_min: 55000, price_max: 65000, moq: '500 pcs', unit: 'pcs', halal_certified: true, export_ready: true },
  { id: 'p11', slug: 'keripik-singkong-balado', seller: 'rendang-kemasan-padang', category: 'food_beverage', featured: false, sort: 2,
    name: { id: 'Keripik Singkong Balado 250 g', ar: 'رقائق الكسافا بالفلفل الحار 250 غ', en: 'Balado Cassava Chips 250 g' },
    description: { id: 'Keripik singkong pedas manis khas Minang dalam kemasan standing pouch.', ar: 'رقائق كسافا حلوة وحارة على طريقة مينانغ في عبوة قائمة.', en: 'Sweet-and-spicy Minang-style cassava chips in a stand-up pouch.' },
    price_min: 25000, price_max: 30000, moq: '1000 pcs', unit: 'pcs', halal_certified: true, export_ready: false },
];

export const sampleProducts: CatalogProduct[] = raw.map(({ seller, ...p }, i) => ({
  ...p,
  currency: 'IDR',
  image_url: null,
  created_at: new Date(Date.UTC(2026, 11, 12, 0, 0, 0) - i * 1000).toISOString(),
  seller: sampleSellers.find((s) => s.slug === seller)!,
}));
