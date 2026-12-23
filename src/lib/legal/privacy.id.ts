import type { LegalTranslationCopy } from "./types";
import { CONTACT_EMAIL, ENTITY, PRIVACY_EMAIL } from "./terms";

/**
 * The privacy policy in Bahasa Indonesia. A faithful translation of the
 * English text in privacy.ts: keep the two in step.
 */
export const privacyId: LegalTranslationCopy = {
  metaTitle: "Kebijakan Privasi",
  metaDescription:
    "Cara ROUTEL mengumpulkan, menggunakan, menyimpan, dan melindungi data pribadi, berdasarkan peraturan pelindungan data pribadi di Qatar, Arab Saudi, Malaysia, Indonesia, dan India.",
  eyebrow: "Hukum",
  title: "Kebijakan Privasi",
  lead: "Kebijakan ini menjelaskan data pribadi apa yang dikumpulkan ROUTEL, alasannya, di mana data tersebut disimpan, dan apa saja hak Anda. Kebijakan ini disusun untuk memenuhi peraturan pelindungan data pribadi di negara-negara tempat ROUTEL ditawarkan: Qatar, Arab Saudi, Malaysia, Indonesia, dan India.",
  updated: "Terakhir diperbarui",
  entity: `Pengendali Data Pribadi untuk situs web dan data akun adalah ${ENTITY} (“ROUTEL”, “kami”). Untuk data bisnis yang dimasukkan pelanggan ke dalam layanan, pelanggan adalah Pengendali Data Pribadi dan ROUTEL adalah Prosesor Data Pribadi, yang bertindak atas instruksi pelanggan.`,
  prevails:
    "Kebijakan ini merupakan terjemahan dari versi bahasa Inggris. Apabila terdapat perbedaan antara versi-versi tersebut, versi bahasa Inggris yang berlaku, kecuali apabila peraturan perundang-undangan mewajibkan versi bahasa Indonesia yang berlaku.",
  sections: [
    {
      title: "1. Cakupan kebijakan ini",
      body: [
        "Kebijakan ini mencakup situs web routel.app, aplikasi ROUTEL (versi gratis, masa uji coba, dan paket berbayar), serta email yang kami pertukarkan dengan Anda. Kebijakan ini berlaku bagi setiap orang yang data pribadinya kami proses: pengguna ROUTEL, orang yang menghubungi kami, dan orang yang datanya dimasukkan pelanggan ke dalam layanan atau diterima di kotak surat yang dihubungkannya.",
      ],
    },
    {
      title: "2. Peraturan yang diikuti kebijakan ini",
      body: [
        "Kebijakan ini disusun untuk memenuhi peraturan pelindungan data pribadi di negara-negara tempat ROUTEL ditawarkan:",
        "- Qatar: Undang-Undang No. 13 Tahun 2016 tentang Pelindungan Privasi Data Pribadi.\n- Arab Saudi: Undang-Undang Pelindungan Data Pribadi (PDPL) beserta peraturan pelaksanaannya.\n- Malaysia: Personal Data Protection Act 2010 (PDPA).\n- Indonesia: UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP).\n- India: Digital Personal Data Protection Act, 2023 (DPDP Act) beserta peraturan pelaksanaannya.",
        "Hak Anda adalah hak berdasarkan hukum yang berlaku bagi Anda, biasanya hukum negara tempat Anda berada atau tempat perusahaan yang memasukkan data Anda terdaftar. Apabila peraturan-peraturan tersebut berbeda, kami mengikuti peraturan yang berlaku bagi data yang bersangkutan.",
      ],
    },
    {
      title: "3. Data yang kami kumpulkan",
      body: [
        "- Data akun: nama Anda, email kantor, nomor telepon, nama perusahaan dan jabatan, serta catatan masuk (sign-in) akun Anda.\n- Data bisnis yang dimasukkan pelanggan: mitra bisnis dan kontak mereka, pengiriman, dokumen, faktur, pembayaran, dan catatan akuntansi. Data ini dapat mencakup data pribadi pelanggan, pemasok, dan staf milik pelanggan itu sendiri.\n- Data kotak surat, hanya jika pelanggan menghubungkan kotak surat Microsoft 365 atau Zoho: email dan lampiran yang diambil layanan untuk dikaitkan dengan pemesanan dan untuk membaca dokumen.\n- Kontak dari email dan kartu nama, hanya jika admin pelanggan mengaktifkannya: nama dan alamat email pada header email yang sudah ada di kotak surat yang dihubungkannya, serta kartu nama yang dipindai penggunanya (bagian 6).\n- Data SDM dan penggajian yang disimpan pelanggan tentang karyawannya (dokumen identitas, kewarganegaraan, tanggal lahir, rincian gaji dan rekening bank, catatan cuti yang dapat mencakup surat keterangan dokter, tanda tangan elektronik); lokasi pengemudi apabila mereka mengizinkannya, serta foto dan kuitansi yang mereka kirim. Sebagian dari data ini merupakan data pribadi yang bersifat spesifik; pelanggan, sebagai Pengendali Data Pribadi, wajib memiliki persetujuan atau dasar pemrosesan lain yang disyaratkan hukumnya, dan akses dibatasi pada peran yang ditetapkan pelanggan.\n- Data penggunaan dan teknis: halaman dan tindakan yang digunakan, peramban dan perangkat, alamat IP, serta log server yang disimpan untuk keamanan dan penanganan gangguan.\n- Formulir situs web: apa yang Anda masukkan saat meminta demo atau menulis kepada kami.",
        "Kami tidak mengumpulkan lebih dari yang dibutuhkan layanan, dan kami tidak mengumpulkan data kartu pembayaran di situs web.",
      ],
    },
    {
      title: "4. Tujuan dan dasar penggunaan",
      body: [
        "- Untuk menyediakan layanan yang diminta Anda atau perusahaan Anda, dan mengelola akun Anda: berdasarkan perjanjian dengan Anda atau perusahaan Anda.\n- Untuk menjaga keamanan layanan, mencegah penyalahgunaan, dan memperbaiki gangguan: berdasarkan kepentingan sah kami, dalam batas yang diizinkan hukum yang berlaku.\n- Untuk menanggapi permintaan yang Anda kirimkan, seperti permintaan demo: berdasarkan permintaan itu sendiri.\n- Untuk mengirimkan pemberitahuan tentang layanan, seperti perubahan ketentuan atau paket Anda: berdasarkan perjanjian.\n- Untuk mengirimkan email pemasaran: hanya dengan persetujuan Anda, yang dapat Anda tarik kapan saja melalui email tersebut atau dengan menulis kepada kami.",
        "Untuk data bisnis yang dimasukkan atau diterima pelanggan, pelanggan menentukan tujuan pemrosesannya dan wajib memiliki dasar hukumnya sendiri; kami memprosesnya hanya untuk menyediakan layanan kepada pelanggan tersebut.",
        "Kami tidak menjual data pribadi, dan kami tidak menggunakannya untuk keputusan otomatis yang menimbulkan akibat hukum bagi Anda.",
      ],
    },
    {
      title: "5. Pembacaan dokumen dengan AI dan asisten AI",
      body: [
        "ROUTEL menggunakan AI untuk membaca dokumen agar orang tidak perlu mengetiknya, dan untuk menjalankan asistennya. Yang dibacanya:",
        "- dokumen pengangkut, seperti konfirmasi pemesanan, Bill of Lading, dan pemberitahuan kedatangan;\n- tagihan pemasok (faktur AP), untuk mengusulkan biaya pada pemesanan, serta faktur demurrage dan detention dari perusahaan pelayaran, untuk dibandingkan dengan tarif perusahaan pelayaran tersebut;\n- faktur komersial dan packing list, untuk mengusulkan baris pemberitahuan pabean dan usulan kode HS;\n- faktur pajak yang diterbitkan dari sistem penagihan lain, untuk dikaitkan dengan pemesanan;\n- kuitansi pengemudi (bahan bakar, tol, parkir, perbaikan), untuk mengisi biaya perjalanan;\n- lampiran yang masuk ke kotak surat yang terhubung, untuk mengusulkan jenis setiap lampiran dan pemesanan terkait; teks email operasional yang menyebutkan perubahan jadwal, untuk mengusulkan tanggal baru; serta email di kotak surat keuangan, untuk mengusulkan faktur yang terkait dengan suatu pembayaran;\n- kartu nama dan tanda tangan email, hanya jika fitur kontak dari email dan kartu nama diaktifkan (bagian 6);\n- pertanyaan dan berkas yang diberikan pengguna kepada asisten.",
        "Konten dikirim ke penyedia model AI pihak ketiga (saat ini OpenAI) hanya untuk diproses, dan hasilnya dikembalikan ke layanan. Kami hanya mengirim apa yang dibutuhkan tugas tersebut. Permintaan dikirim dengan fitur penyimpanan di pihak penyedia dinonaktifkan, sehingga penyedia tidak menyimpannya untuk penggunaan selanjutnya; berdasarkan ketentuan bisnisnya, penyedia dapat menyimpan suatu permintaan hingga 30 hari untuk keperluan keamanan dan pemantauan penyalahgunaan, dan tidak menggunakan konten tersebut untuk melatih modelnya.",
        "Tidak ada hasil bacaan AI yang disimpan sebelum dikonfirmasi oleh seseorang: usulan asisten menunggu konfirmasi, dokumen yang diterima melalui email disetujui di Dokumen, kode HS kepabeanan baru dianggap sah setelah dikonfirmasi oleh PPJK, dan setiap kolom yang dibaca dari kartu nama diperiksa sebelum kontak disimpan. Teks di dalam dokumen diperlakukan sebagai data, bukan sebagai instruksi. Setiap tindakan yang dilakukan asisten dicatat.",
      ],
    },
    {
      title: "6. Kontak dari email dan kartu nama",
      body: [
        "Bagian layanan ini mengenali orang-orang yang berhubungan dengan pelanggan di setiap mitra bisnisnya. Fitur ini nonaktif sampai admin pelanggan mengaktifkannya; halaman pengaturannya menjelaskan apa yang dibaca sebelum fitur diaktifkan.",
        "- Header email: setelah diaktifkan, nama dan alamat email pada kolom From, To, Cc, dan Reply-To dari email yang sudah disinkronkan dari kotak surat pelanggan yang terhubung dikelompokkan di bawah mitra bisnis tempat setiap orang bekerja, berdasarkan alamat persisnya atau domain mitra tersebut. Staf dan domain pelanggan sendiri, alamat no-reply, buletin, dan milis dilewati. Hanya rincian header yang disimpan untuk keperluan ini (alamat, nama, apakah orang tersebut mengirim atau menerima email, tanggal, dan kotak surat); isi email tidak disalin atau disimpan untuk keperluan ini. Alamat pada layanan email gratis yang tidak cocok dengan kontak mana pun disimpan tanpa namanya.\n- Menjadi kontak: seseorang yang ditemukan dalam email menjadi kontak hanya jika pengguna menambahkannya, atau, jika admin memilih penambahan otomatis, setelah orang tersebut muncul dalam sejumlah email yang ditetapkan pada mitra yang dikenal.\n- Tanda tangan email: jika diizinkan admin, AI membaca satu kali tanda tangan email terbaru dari orang baru, untuk mengisi jabatan dan nomor teleponnya, paling banyak 200 per hari per perusahaan. Tanda tangan tersebut kemudian dibuang; hanya jabatan dan nomor telepon yang disimpan.\n- Kartu nama: pengguna dapat memotret kartu (hingga 4 foto untuk satu kartu, atau hingga 20 kartu sekaligus). Setiap foto diperkecil sebelum dibaca, yang sekaligus menghapus data lokasinya, lalu AI membaca nama, jabatan, perusahaan, dan rincian kontak. Pengguna memeriksa dan dapat mengubah setiap kolom sebelum menyimpan. Foto disimpan bersama kontak di penyimpanan privat milik pelanggan dan hanya dapat dibuka dari halaman kontak tersebut, oleh orang yang sudah masuk (sign-in).",
        "- Masa retensi: catatan tentang seseorang yang tidak pernah ditambahkan sebagai kontak dihapus setelah 24 bulan, jangka waktu yang dapat ditetapkan admin pelanggan antara 6 hingga 120 bulan. Kontak yang disimpan dipertahankan sampai pelanggan menghapusnya.\n- Penghapusan: menghapus kontak juga menghapus foto kartunya dan usulannya dari email, dan alamatnya tidak akan diusulkan lagi. Menghapus mitra bisnis menghapus orang-orang yang ditemukan pada mitra tersebut dan foto kartu kontaknya. Ketika fitur dinonaktifkan, tidak ada lagi yang dibaca, dan admin dapat memilih untuk menghapus semua yang telah dikumpulkan tentang orang yang tidak ditambahkan sebagai kontak. Alamat dan domain yang dipilih pengguna untuk diabaikan disimpan hanya agar tidak diusulkan lagi.",
        "Pelanggan adalah Pengendali Data Pribadi atas kontak-kontak ini. Pelanggan bertanggung jawab untuk memiliki dasar hukum untuk menyimpannya dan untuk memberikan pemberitahuan yang disyaratkan hukumnya kepada orang-orang yang bersangkutan. Seseorang yang ingin datanya dihapus dapat meminta kepada pelanggan, atau menulis kepada kami dan kami akan meneruskan permintaan tersebut (bagian 11).",
      ],
    },
    {
      title: "7. Pihak yang memproses data atas nama kami",
      body: [
        "Kami menggunakan penyedia berikut, berdasarkan ketentuan pemrosesan data mereka dan terbatas pada tujuan yang disebutkan:",
        "- Hostinger: server pribadi virtual (VPS) yang menjalankan layanan dan basis datanya.\n- Cloudflare: penyimpanan objek R2 untuk berkas yang Anda unggah dan untuk cadangan, serta DNS.\n- Clerk: proses masuk (sign-in) dan keamanan akun.\n- OpenAI: pemrosesan AI, sebagaimana dijelaskan di bagian 5.\n- Microsoft atau Zoho: hanya jika kotak surat dari penyedia tersebut dihubungkan, dan hanya melalui akses yang diberikan.\n- Vercel: hosting situs web routel.app, termasuk log servernya.\n- Google (Google Analytics): statistik kunjungan situs web routel.app.\n- Zoho: email perusahaan kami, yang menerima permintaan demo dan pesan yang Anda kirim kepada kami.",
        "Kami tidak mengungkapkan data pribadi kepada pihak lain, kecuali jika diwajibkan oleh hukum atau untuk melindungi layanan dan penggunanya dari kerugian.",
      ],
    },
    {
      title: "8. Tempat data Anda disimpan, dan transfer lintas batas",
      body: [
        "Layanan dan basis datanya berjalan di server pribadi virtual Hostinger yang berlokasi di Kuala Lumpur, Malaysia. Berkas yang Anda unggah dan cadangan disimpan di penyimpanan objek Cloudflare R2. Data setiap pelanggan disimpan dalam basis data dan penyimpanannya sendiri, terpisah dari setiap pelanggan lain. Pelanggan paket Enterprise dapat memiliki server khusus sendiri, di lokasi yang disepakati dengannya.",
        "Dengan demikian, data pribadi orang di Qatar, Arab Saudi, Indonesia, atau India ditransfer ke Malaysia, dan beberapa penyedia (bagian 7) memproses data di negara lain. Kami melakukan transfer tersebut hanya untuk menyediakan layanan, dengan pelindungan yang memadai seperti klausul kontrak standar yang melindungi data pada tingkat yang tidak lebih rendah dari yang disyaratkan hukum yang berlaku, setelah penilaian risiko transfer apabila diwajibkan hukum, dan sesuai dengan syarat yang ditetapkan setiap peraturan untuk transfer ke luar negeri, termasuk undang-undang Qatar, PDPL Arab Saudi beserta peraturan transfernya, PDPA Malaysia, UU PDP Indonesia, dan DPDP Act India, yang membolehkan transfer ke luar negeri kecuali ke negara yang dibatasi oleh Pemerintah India.",
      ],
    },
    {
      title: "9. Berapa lama kami menyimpannya",
      body: [
        "- Data akun dan bisnis: selama akun ada. Ketika masa uji coba berakhir atau paket berbayar tidak diperpanjang, akun beralih ke versi gratis dan tidak ada yang dihapus; hal itu bukan penutupan akun. Ketika pelanggan menutup akunnya, kami mengekspor datanya atas permintaan dalam jangka waktu 30 hari, lalu menghapusnya dari layanan aktif dalam jangka waktu 90 hari.\n- Email yang disinkronkan dari kotak surat yang terhubung, beserta lampirannya: sampai pelanggan menghapusnya atau menutup akunnya.\n- Kontak dari email dan kartu nama: sebagaimana diatur di bagian 6.\n- Cadangan: seluruh basis data dicadangkan setiap 24 jam ke Cloudflare R2 (dan, pada beberapa server, juga di host server). Cadangan disimpan dan tidak dihapus berdasarkan jadwal, sehingga data yang dihapus dari layanan tetap ada di cadangan sebelumnya sampai cadangan tersebut dihapus. Atas permintaan terverifikasi untuk menghapus data pribadi, kami menghapusnya dari cadangan atau membuatnya tidak dapat digunakan, sebagaimana disyaratkan hukum yang berlaku.\n- Log server dan keamanan: hingga 12 bulan.\n- Permintaan demo dan korespondensi: hingga 24 bulan setelah kontak terakhir kami.\n- Catatan yang wajib kami simpan menurut hukum, seperti catatan akuntansi usaha kami sendiri: selama jangka waktu yang ditetapkan hukum.",
      ],
    },
    {
      title: "10. Cara kami melindunginya",
      body: [
        "Data dikirim melalui koneksi terenkripsi (TLS). Data setiap pelanggan diisolasi dalam basis data dan penyimpanannya sendiri. Akses oleh staf kami dibatasi pada apa yang dibutuhkan pekerjaan mereka. Token kotak surat disimpan dalam bentuk terenkripsi. Cadangan dibuat setiap 24 jam. Jika terjadi kegagalan pelindungan data pribadi, kami memberi tahu pelanggan yang terdampak tanpa penundaan yang tidak semestinya, dan dalam hal apa pun paling lambat 48 jam setelah memastikan adanya kegagalan yang memengaruhi datanya; kami memberi tahu otoritas yang berwenang dan orang-orang yang terdampak sebagaimana disyaratkan hukum yang berlaku, serta membantu pelanggan memenuhi kewajiban pemberitahuannya sendiri.",
      ],
    },
    {
      title: "11. Hak Anda",
      body: [
        "Bergantung pada hukum yang berlaku bagi Anda, Anda berhak untuk:",
        "- mengetahui cara kami memproses data pribadi Anda, sebagaimana diuraikan dalam kebijakan ini;\n- mengakses data pribadi Anda dan memperoleh salinannya dalam bentuk yang dapat dibaca;\n- meminta kami memperbaiki, melengkapi, atau memperbaruinya;\n- meminta kami menghapus atau memusnahkannya apabila tidak lagi diperlukan untuk tujuan pengumpulannya, dengan memperhatikan catatan yang wajib kami simpan menurut hukum;\n- menarik kembali persetujuan apabila pemrosesan kami didasarkan padanya, tanpa memengaruhi pemrosesan yang telah dilakukan sebelumnya;\n- apabila diatur oleh hukum Anda, mengajukan keberatan atas atau membatasi pemrosesan, atau menerima data Anda dalam format yang umum digunakan.",
        `Untuk menggunakan suatu hak, tulis ke ${PRIVACY_EMAIL}, dan jika Anda memiliki akun, dari alamat email akun tersebut. Kami menanggapi dalam batas waktu yang ditetapkan hukum yang berlaku bagi Anda. Jika data Anda dimasukkan oleh pelanggan kami (misalnya, Anda adalah kontak di salah satu mitra bisnisnya), kami akan meneruskan permintaan Anda kepada pelanggan tersebut, sebagai Pengendali Data Pribadi, dan membantunya menanggapi.`,
        "Anda juga berhak mengajukan pengaduan kepada otoritas pelindungan data yang berwenang di negara Anda, misalnya: di Qatar, National Data Privacy Office pada National Cyber Security Agency; di Arab Saudi, Saudi Data & AI Authority (SDAIA); di Malaysia, Personal Data Protection Commissioner (JPDP); di Indonesia, Kementerian Komunikasi dan Digital (Komdigi), atau lembaga pelindungan data pribadi berdasarkan UU PDP setelah dibentuk; di India, Data Protection Board of India, setelah Anda lebih dulu menyampaikan keluhan kepada kami.",
        `Di India, berdasarkan DPDP Act Anda adalah “Data Principal” dan, untuk data yang kami kendalikan, kami adalah “Data Fiduciary”. Anda dapat menulis ke ${PRIVACY_EMAIL} untuk setiap keluhan tentang data pribadi Anda, dan kami akan menanggapi dalam waktu yang ditetapkan oleh undang-undang tersebut dan peraturannya. Jika Anda belum puas, Anda kemudian dapat mengadu ke Data Protection Board of India. Anda juga dapat menunjuk orang lain untuk menjalankan hak Anda apabila Anda meninggal dunia atau tidak mampu.`,
        `Pejabat Pelindungan Data Pribadi: ${PRIVACY_EMAIL}.`,
      ],
    },
    {
      title: "12. Cookie",
      body: [
        "Situs web menggunakan Google Analytics untuk mengukur kunjungan: halaman mana yang dibuka, dari mana, dan di jenis perangkat apa. Google memasang cookie analitik untuk itu dan memproses statistiknya atas nama kami; Google tidak menerima nama Anda atau apa pun yang Anda ketik di formulir. Aplikasi menggunakan cookie masuk (sign-in) yang dipasang oleh Clerk agar Anda tetap masuk. Keduanya tidak menggunakan cookie iklan. Situs web juga mengingat, selama kunjungan Anda saja, tautan kampanye yang Anda gunakan untuk datang (misalnya tag iklan), agar permintaan demo dapat menyebutkan kampanye mana yang membawanya; data itu hanya sampai kepada kami jika Anda mengirim permintaan demo. Halaman harga juga membaca perkiraan negara Anda dari koneksi Anda, hanya untuk membuka pada mata uang yang sesuai; data itu tidak disimpan.",
      ],
    },
    {
      title: "13. Anak-anak",
      body: [
        "Layanan ini ditujukan untuk penggunaan bisnis dan tidak ditujukan bagi siapa pun yang berusia di bawah 18 tahun. Kami tidak dengan sengaja mengumpulkan data mereka.",
      ],
    },
    {
      title: "14. Perubahan kebijakan ini",
      body: [
        "Kami dapat memperbarui kebijakan ini. Apabila perubahannya penting, kami akan memberi tahu Anda di dalam layanan atau melalui email sebelum perubahan berlaku. Tanggal di bagian atas menunjukkan versi yang berlaku.",
      ],
    },
    {
      title: "15. Kontak",
      body: [`Untuk segala hal terkait data pribadi: ${PRIVACY_EMAIL}. Untuk hal lainnya: ${CONTACT_EMAIL}.`],
    },
  ],
};
