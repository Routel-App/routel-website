import type { LegalTranslationCopy } from "./types";
import { CONTACT_EMAIL, ENTITY, PRIVACY_EMAIL } from "./terms";

/**
 * The terms of use in Bahasa Melayu. A faithful translation of the English
 * text in terms.ts: keep the two in step.
 */
export const termsMs: LegalTranslationCopy = {
  metaTitle: "Terma Penggunaan",
  metaDescription: "Terma yang menjadi asas ROUTEL menyediakan laman webnya, versi percuma, percubaan percuma dan pelan berbayar.",
  eyebrow: "Perundangan",
  title: "Terma Penggunaan",
  lead: "Terma ini mengawal penggunaan ROUTEL oleh anda: laman web, versi percuma, percubaan percuma dan pelan berbayar. Dengan membuat akaun atau menggunakan perkhidmatan, anda bersetuju dengan terma ini.",
  updated: "Kemas kini terakhir",
  entity: `Perkhidmatan ini disediakan oleh ${ENTITY} (“ROUTEL”, “kami”).`,
  prevails:
    "Terma ini ialah terjemahan daripada versi bahasa Inggeris. Jika terdapat perbezaan antara versi-versi tersebut, versi bahasa Inggeris hendaklah terpakai, kecuali jika undang-undang menghendaki versi bahasa Melayu terpakai.",
  sections: [
    {
      title: "1. Perkhidmatan",
      body: [
        "ROUTEL ialah sistem pengendalian berhos untuk syarikat perkapalan dan logistik: tempahan, sebut harga, Bil Muatan, invois, kutipan, perakaunan, dokumen, pembantu AI dan modul yang disenaraikan di halaman harga. Apa yang termasuk dalam setiap pelan, dan harganya, dinyatakan di halaman harga dan menjadi sebahagian daripada terma ini.",
        "Perkhidmatan ini untuk kegunaan perniagaan oleh syarikat dan kakitangan mereka yang diberi kuasa. Ia tidak ditawarkan kepada pengguna (consumer) atau kepada sesiapa yang berumur di bawah 18 tahun.",
      ],
    },
    {
      title: "2. Akaun anda",
      body: [
        "Anda membuat akaun bagi pihak sebuah syarikat dan mengesahkan bahawa anda diberi kuasa untuk mengikat syarikat itu. Anda hendaklah merahsiakan butiran log masuk anda, dan anda bertanggungjawab atas segala yang dilakukan di bawah akaun syarikat anda. Maklumkan kepada kami dengan segera jika anda mengesyaki penggunaan tanpa kebenaran.",
        "Satu langganan meliputi satu syarikat (satu pendaftaran perniagaan). Cawangan dan kumpulan syarikat diliputi oleh pelan Enterprise.",
        "Maklumat yang anda berikan kepada kami tentang syarikat anda mestilah tepat dan dikemas kini.",
      ],
    },
    {
      title: "3. Percubaan percuma dan versi percuma",
      body: [
        "Setiap akaun baharu bermula dengan percubaan 14 hari pelan Growth, termasuk pembacaan dokumen oleh AI bagi 30 dokumen. Apabila percubaan tamat, akaun berpindah ke versi percuma melainkan anda melanggan pelan berbayar.",
        "Versi percuma merangkumi satu aktiviti, 5 tempahan sebulan, seorang pengguna, pembantu persediaan syarikat, dan invois awalan. Cetakan daripada versi percuma membawa tanda “Made with Routel”. Sokongan bagi versi percuma ialah panduan pengguna.",
        "Dalam versi percuma, dan semasa percubaan bermula dari hari pertamanya, ROUTEL hanya mengeluarkan “invois awalan”. Invois ini tidak membawa tajuk “invois cukai” dan bukan invois rasmi. Pengeluaran invois cukai daripada sistem pengebilan yang diluluskan ialah tanggungjawab syarikat anda; anda boleh memautkan invois itu kepada tempahan melalui nombornya atau dengan memuat naik failnya. Invois mengekalkan jenis yang dikeluarkan: invois awalan kekal sebagai invois awalan selepas anda melanggan.",
        "Kami boleh mengubah had versi percuma. Kami akan menunjukkan perubahan itu dalam perkhidmatan atau di halaman harga sebelum ia berkuat kuasa.",
      ],
    },
    {
      title: "4. Pelan berbayar",
      body: [
        "Pelan berbayar ialah langganan, dibilkan secara bulanan atau tahunan pada harga di halaman harga. Setiap pelan berbayar mempunyai pengguna tanpa had dan tiada yuran pelaksanaan.",
        "Dalam pelan berbayar, jika negara anda mengenakan VAT atau cukai jualan, invois cukai dikeluarkan di dalam ROUTEL. Bagi syarikat di Arab Saudi, invois itu mematuhi e-invois Pihak Berkuasa Zakat, Cukai dan Kastam (ZATCA). Anda kekal bertanggungjawab atas butiran cukai yang dimasukkan oleh syarikat anda dan atas invois yang dikeluarkannya. Bagi syarikat di India, ROUTEL belum mengeluarkan invois cukai GST yang memenuhi peraturan berkanun India (seperti pembahagian CGST, SGST dan IGST, kod HSN dan SAC, e-invois dengan Nombor Rujukan Invois, dan bil e-way): sehingga ia berbuat demikian, invois yang dihasilkan oleh ROUTEL untuk syarikat India ialah invois komersial, dan syarikat itu bertanggungjawab mengeluarkan invois GST berkanun daripada sistem atau proses yang telah disahkan oleh penasihat cukainya.",
        "Fi yang kami salurkan kepada anda, seperti fi kerajaan bagi sambungan kerajaan, Bil Muatan elektronik atau pengisytiharan kastam, ditunjukkan secara berasingan sebelum anda menanggungnya.",
        "Kami boleh mengubah harga sesuatu pelan dengan notis sekurang-kurangnya 30 hari; harga baharu terpakai mulai tempoh pengebilan anda yang seterusnya. Harga pelanggan pengasas dikunci bagi tempoh yang dinyatakan dalam tawaran.",
        "Anda boleh membatalkan pada bila-bila masa daripada akaun anda atau dengan menulis kepada kami. Pembatalan berkuat kuasa pada akhir tempoh pengebilan semasa, dan fi yang telah dibayar tidak dikembalikan kecuali jika dikehendaki oleh undang-undang. Apabila pelan berbayar tamat atau tidak diperbaharui, akaun berpindah ke versi percuma; tiada apa yang dipadam.",
        "Jika sesuatu bayaran tertunggak, kami boleh menggantung akses kepada ciri berbayar selepas memaklumkan anda dan memberi anda masa untuk membayar. Data anda disimpan, bukan dipadam, semasa akses digantung.",
      ],
    },
    {
      title: "5. Data anda",
      body: [
        "Segala yang anda masukkan ke dalam ROUTEL, termasuk rakan niaga, penghantaran, dokumen, invois dan buku akaun anda, adalah milik anda. Kami memprosesnya hanya untuk menyediakan perkhidmatan, seperti yang diterangkan dalam notis privasi, dan kami tidak menjualnya.",
        "Anda bertanggungjawab atas data yang anda masukkan, termasuk data peribadi pelanggan, pembekal dan kakitangan anda, dan untuk mempunyai hak bagi memasukkannya. Jika ROUTEL memproses data peribadi bagi pihak anda, kami bertindak sebagai Pemproses Data dan anda sebagai Pengawal Data.",
        "Anda boleh mengeksport data anda pada bila-bila masa selagi akaun anda wujud. Berpindah ke versi percuma bukan penutupan akaun. Apabila anda menutup akaun anda, kami mengeksport data anda atas permintaan dalam tempoh 30 hari, dan kemudian memadamnya daripada perkhidmatan langsung dalam tempoh 90 hari, kecuali rekod yang mesti kami simpan mengikut undang-undang. Sandaran diambil setiap 24 jam dan tidak dipadam mengikut jadual: data yang dipadam daripada perkhidmatan kekal dalam sandaran terdahulu sehingga sandaran itu dibuang, dan atas permintaan yang disahkan kami membuangnya daripada sandaran itu atau menjadikannya tidak boleh digunakan, seperti yang dikehendaki oleh undang-undang yang terpakai.",
      ],
    },
    {
      title: "6. Pemprosesan data",
      body: [
        "Jika ROUTEL memproses data peribadi bagi pihak anda, komitmen berikut terpakai:",
        "- kami memprosesnya hanya atas arahan anda yang didokumenkan, iaitu perkhidmatan sebagaimana anda mengkonfigurasi dan menggunakannya;\n- kakitangan dan kontraktor kami yang boleh mengaksesnya terikat dengan kerahsiaan;\n- kami menggunakan subpemproses yang disenaraikan dalam notis privasi, dan kami memberikan notis sekurang-kurangnya 30 hari tentang subpemproses baharu di laman web atau melalui e-mel, supaya anda boleh membantah;\n- kami membantu anda menjawab permintaan daripada orang yang memiliki data itu;\n- kami memaklumkan anda tentang pelanggaran data peribadi yang menjejaskan data anda tanpa kelewatan yang tidak wajar, dan dalam apa jua keadaan dalam tempoh 48 jam selepas mengesahkannya;\n- apabila akaun anda ditutup, kami memulangkan data anda atas permintaan dan kemudian memadamnya, seperti yang dinyatakan dalam seksyen 5;\n- atas permintaan, kami memberikan maklumat yang munasabah diperlukan untuk menunjukkan bahawa kami mematuhi komitmen ini.",
      ],
    },
    {
      title: "7. Pembantu AI",
      body: [
        "Pembantu AI membaca dokumen, menyediakan draf rekod dan menjawab soalan. Segala yang dicadangkannya untuk disimpan menunggu pengesahan seseorang, dan setiap tindakan yang dilakukannya direkodkan.",
        "Hasil pembantu boleh jadi salah. Kod HS yang dicadangkannya, angka yang dibacanya daripada dokumen, dan jawapan yang diberikannya ialah cadangan untuk disemak oleh seseorang; anda kekal bertanggungjawab atas apa yang disahkan, dikeluarkan dan difailkan oleh syarikat anda.",
        "Dokumen dan mesej yang anda minta pembantu baca diproses oleh penyedia AI pihak ketiga, seperti yang diterangkan dalam notis privasi.",
      ],
    },
    {
      title: "8. Penggunaan yang dibenarkan",
      body: [
        "Anda bersetuju untuk tidak:",
        "- menggunakan perkhidmatan bagi apa-apa yang menyalahi undang-undang, atau memasukkan data yang anda tiada hak untuk memasukkannya;\n- cuba mendapatkan akses kepada data syarikat lain, atau kepada sistem perkhidmatan di luar akaun anda sendiri;\n- menjual semula perkhidmatan, atau menggunakannya untuk membina produk pesaing;\n- mengganggu operasi perkhidmatan, atau membebankannya melebihi penggunaan perniagaan biasa.",
        "Kami boleh menggantung akaun yang melanggar terma ini, selepas memaklumkan anda, melainkan risiko kepada perkhidmatan atau kepada pelanggan lain menghendaki kami bertindak terlebih dahulu.",
      ],
    },
    {
      title: "9. Perkhidmatan pihak ketiga",
      body: [
        "Log masuk, pengehosan, storan fail, penyegerakan e-mel (apabila anda menyambungkan peti mel Microsoft 365 atau Zoho) dan pemprosesan AI disediakan melalui perkhidmatan pihak ketiga yang dinamakan dalam notis privasi. Penggunaan peti mel yang anda sambungkan juga tertakluk kepada terma penyedia itu.",
      ],
    },
    {
      title: "10. Ketersediaan dan sokongan",
      body: [
        "Kami berusaha memastikan perkhidmatan sentiasa tersedia, dengan penyelenggaraan diumumkan lebih awal jika boleh. Sokongan adalah seperti yang dinyatakan bagi pelan anda di halaman harga. Perjanjian tahap perkhidmatan hanya menjadi sebahagian daripada pelan Enterprise.",
        "Jika kami menghentikan perkhidmatan ini, kami akan memaklumkan anda lebih awal, melalui e-mel dan dalam perkhidmatan, dan anda boleh mengeksport data anda sebelum ia berakhir.",
      ],
    },
    {
      title: "11. Harta intelek",
      body: [
        "ROUTEL, perisian, reka bentuk, dokumentasi dan namanya adalah milik kami atau pemberi lesen kami. Terma ini memberi anda hak untuk menggunakan perkhidmatan bagi perniagaan syarikat anda selagi akaun anda aktif, dan tidak lebih daripada itu.",
      ],
    },
    {
      title: "12. Penafian dan had liabiliti",
      body: [
        "Versi percuma dan percubaan disediakan sebagaimana adanya, tanpa waranti. Bagi pelan berbayar, kami menyediakan perkhidmatan dengan kemahiran dan penjagaan yang munasabah, dan kami tidak menjanjikan bahawa ia tidak akan terganggu atau bebas daripada ralat.",
        "Setakat yang dibenarkan oleh undang-undang, jumlah liabiliti kami kepada anda bagi semua tuntutan adalah terhad kepada yang lebih tinggi antara fi yang anda bayar kepada kami dalam tempoh 12 bulan sebelum tuntutan dan USD 100. Kami tidak bertanggungan atas kerugian tidak langsung atau kehilangan keuntungan, atas kehilangan data akibat kegagalan anda menyimpan atau mengeksport salinannya jika anda secara munasabah boleh berbuat demikian, atau atas penalti kawal selia yang timbul daripada dokumen yang disahkan, dikeluarkan atau difailkan oleh syarikat anda.",
        "Had ini tidak terpakai kepada liabiliti bagi fraud, salah laku yang disengajakan atau kecuaian melampau, atau bagi pelanggaran kewajipan kerahsiaan atau perlindungan data kami, dan tiada apa-apa dalam terma ini mengehadkan liabiliti yang tidak boleh dihadkan oleh undang-undang.",
      ],
    },
    {
      title: "13. Perubahan kepada terma ini",
      body: [
        "Kami boleh mengemas kini terma ini. Apabila perubahan itu penting, kami akan memaklumkan anda dalam perkhidmatan atau melalui e-mel sekurang-kurangnya 30 hari sebelum ia berkuat kuasa. Penggunaan perkhidmatan selepas tarikh itu bermakna anda menerima terma yang dikemas kini.",
      ],
    },
    {
      title: "14. Undang-undang yang mentadbir dan pertikaian",
      body: [
        "Setiap langganan adalah untuk satu syarikat di satu negara, iaitu negara bagi penggunaan ROUTEL syarikat itu. Terma ini ditadbir oleh undang-undang negara tempat syarikat anda didaftarkan.",
        "Apa-apa pertikaian yang timbul daripada atau berkaitan dengan terma ini yang tidak dapat diselesaikan secara baik akan diselesaikan secara muktamad melalui timbang tara yang berkedudukan di negara itu, di bawah kaedah-kaedah pusat timbang tara utamanya: di Arab Saudi, Pusat Timbang Tara Komersial Saudi (SCCA); di Qatar, Pusat Antarabangsa Qatar bagi Pendamaian dan Timbang Tara (QICCA); di Malaysia, Pusat Timbang Tara Antarabangsa Asia (AIAC); di Indonesia, Badan Arbitrase Nasional Indonesia (BANI); di India, Pusat Timbang Tara Antarabangsa Mumbai (MCIA). Timbang tara akan dijalankan dalam bahasa Inggeris atau bahasa Arab, sebagaimana yang dipersetujui oleh pihak-pihak, atau dalam bahasa rasmi negara tempat kedudukan timbang tara jika dikehendaki oleh undang-undang (contohnya, bahasa Indonesia di Indonesia). Mana-mana pihak boleh memohon relief interim segera daripada mahkamah yang berwibawa.",
      ],
    },
    {
      title: "15. Hubungi kami",
      body: [`Soalan tentang terma ini: ${CONTACT_EMAIL}. Sebarang perkara berkaitan data peribadi: ${PRIVACY_EMAIL}.`],
    },
  ],
};
