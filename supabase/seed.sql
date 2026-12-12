-- Data contoh untuk pengembangan
insert into public.listings (slug, type, status, name, summary, country, city, location, verified) values
 ('kopi-gayo-aceh', 'umkm', 'published', '{"id":"Kopi Gayo Takengon","ar":"قهوة جايو تاكينجون","en":"Gayo Coffee Takengon"}', '{"id":"Eksportir kopi arabika Gayo bersertifikat halal.","en":"Halal-certified Gayo arabica exporter."}', 'ID', 'Takengon', 'SRID=4326;POINT(96.8486 4.6247)', true),
 ('candi-borobudur', 'heritage_site', 'published', '{"id":"Candi Borobudur","ar":"معبد بوروبودور","en":"Borobudur Temple"}', '{"id":"Situs Warisan Dunia UNESCO di Jawa Tengah.","en":"UNESCO World Heritage Site in Central Java."}', 'ID', 'Magelang', 'SRID=4326;POINT(110.2038 -7.6079)', true),
 ('diaspora-jeddah', 'community', 'published', '{"id":"Komunitas Indonesia Jeddah","ar":"الجالية الإندونيسية في جدة","en":"Indonesian Community Jeddah"}', '{"id":"Paguyuban warga Indonesia di Jeddah.","en":"Association of Indonesians in Jeddah."}', 'SA', 'Jeddah', 'SRID=4326;POINT(39.1728 21.5433)', true),
 ('al-ula', 'edu_tourism', 'published', '{"id":"Wisata Edukasi AlUla","ar":"العُلا","en":"AlUla Heritage Tour"}', '{"id":"Kunjungan situs arkeologi Hegra.","en":"Visit to the Hegra archaeological site."}', 'SA', 'AlUla', 'SRID=4326;POINT(37.9232 26.6084)', true),
 ('riyadh-food-importer', 'trade_partner', 'published', '{"id":"Importir Makanan Riyadh","ar":"مستورد أغذية الرياض","en":"Riyadh Food Importer"}', '{"id":"Mencari pemasok rempah dan makanan olahan halal.","en":"Seeking halal spice and processed food suppliers."}', 'SA', 'Riyadh', 'SRID=4326;POINT(46.6753 24.7136)', true);

-- Deskripsi & kontak contoh untuk halaman detail direktori
update public.listings set
  description = '{"id":"Koperasi petani kopi di dataran tinggi Gayo, Aceh Tengah. Memproduksi kopi arabika specialty dengan sertifikat halal dan organik, siap ekspor dalam bentuk green bean maupun roasted bean.","en":"A cooperative of coffee farmers in the Gayo highlands of Central Aceh producing halal- and organic-certified specialty arabica, export-ready as green or roasted beans.","ar":"تعاونية لمزارعي القهوة في مرتفعات جايو بآتشيه الوسطى، تنتج قهوة أرابيكا مختصة حاصلة على شهادتي الحلال والعضوية، وجاهزة للتصدير خضراء أو محمصة."}',
  region = 'Aceh', address = 'Jl. Lebe Kader, Takengon, Aceh Tengah'
where slug = 'kopi-gayo-aceh';
update public.listings set
  description = '{"id":"Candi Buddha terbesar di dunia yang dibangun pada abad ke-9 oleh Wangsa Syailendra. Terdiri dari sembilan teras dengan 2.672 panel relief dan 504 arca Buddha.","en":"The world’s largest Buddhist temple, built in the 9th century under the Shailendra dynasty, with nine terraces, 2,672 relief panels and 504 Buddha statues.","ar":"أكبر معبد بوذي في العالم، شُيّد في القرن التاسع في عهد سلالة شايليندرا، ويضم تسع شرفات و2672 لوحة نقش بارز و504 تماثيل."}',
  region = 'Jawa Tengah', address = 'Jl. Badrawati, Borobudur, Magelang, Jawa Tengah', contact = '{"website":"https://borobudurpark.com"}'
where slug = 'candi-borobudur';
update public.listings set
  description = '{"id":"Wadah silaturahmi warga Indonesia di Jeddah: pengajian, kegiatan budaya, dan pendampingan bagi pekerja migran serta pelajar.","en":"A gathering place for Indonesians in Jeddah: study circles, cultural events and support for migrant workers and students.","ar":"ملتقى للإندونيسيين في جدة: حلقات علم وفعاليات ثقافية ودعم للعمال المهاجرين والطلاب."}'
where slug = 'diaspora-jeddah';
update public.listings set
  description = '{"id":"Program kunjungan edukatif ke Hegra (Mada’in Salih), situs Warisan Dunia UNESCO pertama di Arab Saudi, dengan makam-makam Nabath yang dipahat di tebing batu pasir.","en":"An educational visit to Hegra (Mada’in Salih), Saudi Arabia’s first UNESCO World Heritage Site, with Nabataean tombs carved into sandstone outcrops.","ar":"زيارة تعليمية إلى الحِجر (مدائن صالح)، أول موقع سعودي على قائمة التراث العالمي لليونسكو، بمقابرها النبطية المنحوتة في الصخور الرملية."}',
  address = 'AlUla, Al Madinah Province', contact = '{"website":"https://www.experiencealula.com"}'
where slug = 'al-ula';
update public.listings set
  description = '{"id":"Distributor makanan di Riyadh yang mencari pemasok rempah (lada, cengkih, pala) dan makanan olahan halal dari Indonesia untuk pasar ritel Saudi.","en":"A Riyadh food distributor seeking Indonesian suppliers of spices (pepper, clove, nutmeg) and halal processed foods for the Saudi retail market.","ar":"موزع أغذية في الرياض يبحث عن موردين إندونيسيين للتوابل (الفلفل والقرنفل وجوزة الطيب) والأغذية المصنعة الحلال لسوق التجزئة السعودي."}'
where slug = 'riyadh-food-importer';
update public.listings set summary = summary || jsonb_build_object('ar', v.ar)
from (values
  ('kopi-gayo-aceh', 'مُصدّر قهوة أرابيكا جايو حاصل على شهادة الحلال.'),
  ('candi-borobudur', 'موقع تراث عالمي لليونسكو في جاوة الوسطى.'),
  ('diaspora-jeddah', 'رابطة الإندونيسيين في جدة.'),
  ('al-ula', 'زيارة إلى موقع الحِجر الأثري.'),
  ('riyadh-food-importer', 'يبحث عن موردي توابل وأغذية مصنعة حلال.')
) as v(slug, ar)
where listings.slug = v.slug;
