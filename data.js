// Data soal Latihan Pendidikan Pancasila
// Dikelompokkan per Kegiatan Belajar (KB), masing-masing punya Test Formatif 1 & 2

const QUIZ_DATA = [
  {
    kb: "Kegiatan Belajar 1",
    title: "Pengantar Pendidikan Pancasila",
    sets: [
      {
        setTitle: "Test Formatif 1",
        questions: [
          { q: "Bagian dari Pengantar Pendidikan Pancasila adalah ….", options: { A: "Apa itu Pancasila?", B: "Ada apa dengan Pancasila?", C: "Di mana Pancasila?", D: "Filsafat Pancasila" }, answer: "A" },
          { q: "Kata \u201cPancasila\u201d berasal dari bahasa ….", options: { A: "Jawa Kuno", B: "Sanskerta", C: "Melayu", D: "Hindia Belanda" }, answer: "B" },
          { q: "Panca berarti ….", options: { A: "empat", B: "lima", C: "tiga", D: "dua" }, answer: "B" },
          { q: "Pancasila berarti lima ….", options: { A: "butir", B: "asas", C: "hukum", D: "aturan" }, answer: "B" },
          { q: "Contoh pengamalan sila ke 5 Pancasila, ialah ….", options: { A: "mengikuti tes masuk UKM sesuai prosedur yang berlaku", B: "membantu mengantar teman ke kampus", C: "meminta perlakuan spesial ke dosen karena relasi khusus", D: "meminta tolong isi daftar hadir ke teman, padahal tidak masuk" }, answer: "A" },
          { q: "Berikuti ini merupakan dinamika dalam memahami Pendidikan Pancasila di perguruan tinggi, kecuali ….", options: { A: "tantangan global", B: "interpretasi beragam", C: "pluralitas", D: "ekonomi" }, answer: "D" },
          { q: "Berikut ini yang bukan termasuk penerapan Pancasila, yaitu ….", options: { A: "membayar pajak kendaraan bermotor", B: "tidak pernah ikut ronda karena terlalu malam", C: "hadir di pernikahan mantan", D: "mengadakan gerakan bagi nasi bungkus" }, answer: "C" },
          { q: "Berikut ini merupakan tantangan pluralitas, kecuali menghadapi ….", options: { A: "isu-isu artis terkini", B: "Pilpres 2024 mendatang", C: "perbedaan suku", D: "perbedaan agama" }, answer: "A" },
          { q: "Berikut ini yang termasuk tantangan globalisasi, kecuali ….", options: { A: "teknologi informasi yang semakin berkembang", B: "munculnya berita hoax", C: "penggunaan media sosial dengan bijak", D: "menjadi YouTuber" }, answer: "D" },
          { q: "Salah satu tujuan Pendidikan Pancasila di perguruan tinggi supaya ….", options: { A: "mahasiswa aktif dalam politik", B: "mahasiswa cakap menyampaikan protes", C: "mahasiswa aktif membuat konten", D: "memenuhi kewajiban sks" }, answer: "D" },
          { q: "Pendidikan Pancasila mendorong mahasiswa untuk menjadi warga negara yang ….", options: { A: "pasif dan partisipatif", B: "individualis dan partisipatif", C: "aktif dan partisipatif", D: "aktif dan responsif" }, answer: "C" },
          { q: "Pancasila dijadikan sebagai landasan negara dan dasar hukum untuk mengatur kehidupan ….", options: { A: "pribadi, politik, dan ekonomi Indonesia", B: "sosial, golongan, dan ekonomi Indonesia", C: "sosial, politik, dan budaya Indonesia", D: "sosial, politik, dan ekonomi Indonesia" }, answer: "D" },
          { q: "Keadilan sosial bagi seluruh rakyat Indonesia. Prinsip ini menekankan perlunya pembangunan ekonomi yang adil dan merata untuk ….", options: { A: "semua rakyat pulau jawa di Indonesia", B: "kalangan atas di Indonesia", C: "semua partai di Indonesia", D: "semua rakyat Indonesia" }, answer: "D" },
          { q: "Pancasila di perguruan tinggi memiliki peran penting dalam membentuk ….", options: { A: "karakter, identitas bangsa, dan kemampuan berpikir kritis mahasiswa", B: "jiwa, raga, dan identitas mahasiswa", C: "karakter, moral, dan kemampuan demonstrasi mahasiswa", D: "moral, etika, dan kemampuan olahraga mahasiswa" }, answer: "A" },
          { q: "Prinsip yang menyatakan bahwa Indonesia mengakui adanya Tuhan yang Maha Esa, menunjukkan adanya jaminan kebebasan ….", options: { A: "berbudaya dan menghormati semua suku dan kepercayaan dalam masyarakat Indonesia", B: "beragama dan menghormati semua agama dan kepercayaan dalam masyarakat Indonesia", C: "berpendapat dan menghormati budaya dan kepercayaan dalam masyarakat Indonesia", D: "bertakhta dan menghormati semua agama dan kepercayaan dalam masyarakat Indonesia" }, answer: "B" }
        ]
      },
      {
        setTitle: "Test Formatif 2",
        questions: [
          { q: "Berikut ini yang termasuk dalam ruang lingkup Pendidikan Pancasila, kecuali ….", options: { A: "Pancasila menjadi dasar negara", B: "Pancasila menjadi pilar negara", C: "Pancasila menjadi ideologi", D: "Pengantar Pendidikan Pancasila" }, answer: "B" },
          { q: "Objek formal adalah ….", options: { A: "sudut pandang", B: "materi yang dikaji", C: "opini", D: "pendapat" }, answer: "A" },
          { q: "Tindakan nyata dalam usaha persatuan dan kesatuan adalah ….", options: { A: "kerja bakti di kampus", B: "demonstrasi", C: "mengikuti kegiatan UKM", D: "menggunakan transportasi umum ke kampus" }, answer: "A" },
          { q: "Salah satu pendekatan yang dapat diterapkan untuk memahami Pancasila, adalah ….", options: { A: "mendirikan pusat studi Pancasila", B: "mengikuti workshop Pancasila sebagai pilar", C: "kehadiran kampung Pancasila", D: "film bertema Pancasila" }, answer: "C" },
          { q: "Berikut ini yang termasuk objek material Pendidikan Pancasila adalah….", options: { A: "keragaman budaya", B: "kegiatan keagamaan di kampus", C: "tugas kuliah", D: "teks pembukaan UUD 1945" }, answer: "D" },
          { q: "Berikut merupakan tantangan Pendidikan Pancasila di perguruan tinggi, kecuali ….", options: { A: "keragaman latar budaya mahasiswa", B: "penggunaan bahasa Indonesia", C: "banyaknya fakultas dan disiplin ilmu", D: "perbedaan pemahaman nilai nilai Pancasila" }, answer: "B" },
          { q: "Berikut ini merupakan tindakan di luar ideologi Pancasila, kecuali ….", options: { A: "intoleransi", B: "terorisme", C: "sukuisme", D: "tenggang rasa" }, answer: "D" },
          { q: "Reaksi yang mencerminkan pemahaman Pancasila adalah ….", options: { A: "menyebar informasi tanpa konfirmasi", B: "menerima informasi satu pihak", C: "membantu teman yang merasa sendiri", D: "acuh terhadap teman yang lama tidak terlihat di kampus" }, answer: "C" },
          { q: "Contoh penerapan etika di kampus adalah ….", options: { A: "menghubungi dosen tengah malam karena tidak puas dengan nilai", B: "meminta tolong teman mengisi daftar hadir padahal tidak masuk", C: "tidak menggunakan knalpot brong di lingkungan kampus", D: "datang terlambat saat kuliah karena bangun kesiangan" }, answer: "C" },
          { q: "Berikut ini merupakan penerapan tenggang rasa dalam pluralitas di kampus, yaitu dengan memaklumi ….", options: { A: "gaya dan logat bahasa teman lain daerah", B: "dosen yang terlambat mengajar", C: "teman yang tidak mengumpulkan tugas kuliah", D: "kawan yang ketiduran di kelas saat kuliah" }, answer: "A" },
          { q: "Pancasila sebagai ideologi merujuk pada seperangkat ….", options: { A: "akal, moral, nilai, dan keyakinan", B: "pandangan, nilai, keyakinan, dan prinsip-prinsip", C: "nilai, asas, keyakinan, dan etika", D: "etika, moral, nilai, dan keyakinan" }, answer: "B" },
          { q: "Pancasila sebagai ideologi digunakan sebagai landasan negara Indonesia dan menjadi pedoman bagi seluruh warga negara dalam mengatur hubungan ….", options: { A: "pribadi, politik, dan budaya", B: "politik, luar negeri, dan ekonomi", C: "masyarakat, politik, dan kesenian", D: "sosial, politik, dan ekonomi" }, answer: "D" },
          { q: "Sebagai sistem filsafat, Pancasila mengandung prinsip-prinsip filsafat yang mendasari setiap aspek kehidupan manusia, termasuk tata nilai ….", options: { A: "etika dan estetika", B: "moral dan ketuhanan", C: "etika dan moral", D: "etika dan adab" }, answer: "C" },
          { q: "Pancasila memberikan arah dan panduan bagi pengembangan ilmu pengetahuan dan penelitian di Indonesia merupakan makna dari Pancasila menjadi dasar pengembangan ….", options: { A: "ilmu", B: "moral", C: "etika", D: "budaya" }, answer: "A" },
          { q: "Berikut ini merupakan teks-teks dasar yang berhubungan dengan Pancasila, kecuali ….", options: { A: "Pembukaan UUD 1945", B: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945", C: "Piagam Nasional", D: "Dekrit Presiden 5 Juli 1959" }, answer: "C" }
        ]
      }
    ]
  },
  {
    kb: "Kegiatan Belajar 2",
    title: "Sejarah Pancasila",
    sets: [
      {
        setTitle: "Test Formatif 1",
        questions: [
          { q: "Apa makna philosophische grondslag?", options: { A: "Filsafat negara.", B: "Dasar filsafat negara.", C: "Pilar negara.", D: "Fundamen negara." }, answer: "B" },
          { q: "Kata philosophische grondslag berasal dari bahasa ….", options: { A: "Belanda", B: "Jerman", C: "Prancis", D: "Inggris" }, answer: "A" },
          { q: "Sidang BPUPK diketuai oleh ….", options: { A: "Wilopo", B: "Sudirman", C: "Soekarno", D: "Radjiman Wedodiningrat" }, answer: "D" },
          { q: "Sumber sejarah yang otentik tentang Pancasila dapat ditemukan di ….", options: { A: "risalah sidang BPUPK", B: "arsip", C: "foto", D: "gedung" }, answer: "A" },
          { q: "Panitia sembilan bertugas untuk menyusun ….", options: { A: "rancangan anggaran negara", B: "struktur pemerintahan", C: "anggota DPR", D: "rancangan pembukaan UUD RI" }, answer: "D" },
          { q: "Perubahan tujuh kalimat dalam Piagam Jakarta masuk ke dalam fase ….", options: { A: "pembuahan", B: "perumusan", C: "pengesahan", D: "pembaharuan" }, answer: "C" },
          { q: "Rumusan Pancasila sebagai dasar negara yang secara konstitusional mengikat kehidupan berbangsa dan bernegara merupakan Pancasila versi ….", options: { A: "1 Juni 1945", B: "22 Juni 1945", C: "17 Agustus 1945", D: "18 Agustus 1945" }, answer: "D" },
          { q: "Pemahaman Pancasila mulai terjadi reduksi sejak ….", options: { A: "pasca-Soekarno", B: "pasca-Soeharto", C: "pasca-Reformasi", D: "era kolonial" }, answer: "C" },
          { q: "Ketuhanan YME, Perikemanusiaan, Kebangsaan, Kerakyatan, dan Keadilan merupakan bagian dari rumusan Pancasila dalam ….", options: { A: "UUD 1945", B: "Dekrit Presiden", C: "RIS dan UUDS 1950", D: "Pasca-Perubahan UUD 1945" }, answer: "A" },
          { q: "Hari lahir Pancasila ditetapkan berdasarkan ….", options: { A: "Kepres RI No. 22 tahun 2016", B: "Kepres RI No. 23 tahun 2016", C: "Kepres RI No. 24 tahun 2016", D: "Kepres RI No. 25 tahun 2016" }, answer: "B" }
        ]
      },
      {
        setTitle: "Test Formatif 2",
        questions: [
          { q: "Fase perumusan Pancasila terjadi pada ….", options: { A: "sidang BPUPK", B: "KMB", C: "peristiwa Rengasdengklok", D: "proklamasi RI" }, answer: "A" },
          { q: "Berikut adalah tujuan diberikannya pendidikan Pancasila, kecuali ….", options: { A: "mengajarkan tentang Pancasila", B: "mengajarkan tentang kedudukan Pancasila", C: "mengajarkan tentang fungsi Pancasila", D: "merumuskan Pancasila" }, answer: "D" },
          { q: "Dokumen sejarah yang dapat digunakan untuk menelusuri sejarah Pancasila ialah ….", options: { A: "kitab Sutasoma", B: "risalah sidang BPUPK", C: "video sidang BPUPK", D: "foto KMB" }, answer: "B" },
          { q: "Pancasila menjadi dasar negara ditetapkan melalui rapat ….", options: { A: "pleno PPKI", B: "besar BPUPK", C: "sidang PPKI", D: "koordinasi BPUPK dan PPKI" }, answer: "C" },
          { q: "Proses perumusan Pancasila dimulai dari ….", options: { A: "penyusunan sila-sila Pancasila", B: "usulan gagasan dasar negara", C: "usulan nama Pancasila", D: "usulan bentuk negara" }, answer: "B" },
          { q: "Pentingnya pendekatan sejarah dalam mempelajari Pancasila karena untuk ….", options: { A: "menghindari tafsir Pancasila", B: "memahami arti penting Pancasila dalam berbangsa dan bernegara", C: "mengetahui sejarah Pancasila secara baik dan benar", D: "mengungkap fakta sejarah Pancasila secara menyeluruh" }, answer: "C" },
          { q: "Berikut ini, yang menjadi bagian dari pembentuk sistem pengetahuan Pancasila, kecuali ….", options: { A: "sejarah Pancasila", B: "fakta sejarah", C: "peristiwa sejarah", D: "penafsiran sejarah Pancasila" }, answer: "D" },
          { q: "Berikut ini yang bukan termasuk syarat-syarat ilmiah pengetahuan Pancasila ialah ….", options: { A: "ada objek material", B: "bermetode", C: "bersistem", D: "bersifat parsial" }, answer: "D" },
          { q: "Nilai-nilai Pancasila dianggap sudah sejak lama menjadi bagian dari kehidupan bangsa Indonesia. Sila-sila Pancasila yang dirumuskan saat ini ialah bagian dari proses panjang sejarah Indonesia. Uraian di atas termasuk fase ….", options: { A: "perumusan Pancasila", B: "perintisan Pancasila", C: "penetapan Pancasila", D: "pengembangan Pancasila" }, answer: "B" },
          { q: "UUD Sementara berlaku sejak ….", options: { A: "17 Agustus 1945", B: "17 Agustus 1950", C: "17 Agustus 1965", D: "17 Agustus 1998" }, answer: "B" }
        ]
      }
    ]
  },
  {
    kb: "Kegiatan Belajar 3",
    title: "Pancasila sebagai Dasar Negara",
    sets: [
      {
        setTitle: "Test Formatif 1",
        questions: [
          { q: "Pancasila berkedudukan sebagai dasar negara, artinya ….", options: { A: "ditulis dalam lambang negara", B: "dijadikan dasar mengatur negara", C: "diajarkan pada pendidikan formal", D: "ditulis di dalam dokumen negara" }, answer: "B" },
          { q: "Secara yuridis, Penerimaan Pancasila sebagai Dasar Negara berlandaskan pada payung hukum ….", options: { A: "Keputusan MPRS nomor: XIX/MPRS/1966", B: "Keputusan MPRS nomor: XX/MPRS/1966", C: "Keputusan MPRS nomor: XXI/MPRS/1966", D: "Keputusan MPRS nomor: XXII/MPRS/1966" }, answer: "B" },
          { q: "Pembukaan UUD 1945 terdapat alinea dengan spesifikasinya masing-masing. Alinea berapakah yang memuat dasar negara, tujuan negara, ketentuan negara dan dasar filsafat negara alinea ….", options: { A: "1", B: "2", C: "3", D: "4" }, answer: "D" },
          { q: "Pancasila sebagai dasar negara merupakan etika bagi bangsa Indonesia dalam menjalankan kehidupan berbangsa dan bernegara. Nilai-nilai etika yang dapat kita temukan dalam Pancasila dimanifestasikan dalam bentuk tatanan seperti berikut, kecuali ….", options: { A: "tatanan hidup beragama dengan kebebasan beribadah sesuai dengan keyakinan masing-masing", B: "tatanan bela negara, hak dan kewajiban warga negara untuk membela negara", C: "tatanan pendidikan, dengan tujuan mencerdaskan kehidupan bangsa", D: "semua pernyataan adalah benar" }, answer: "D" },
          { q: "Sebagai suatu nilai, Pancasila memberikan dasar-dasar yang bersifat fundamental dan universal bagi manusia baik dalam hidup bermasyarakat, berbangsa dan bernegara. Pancasila berkedudukan sebagai sumber dari segala sumber hukum di negara Indonesia, dikenal dengan norma ….", options: { A: "susila", B: "agama", C: "hukum", D: "kehidupan" }, answer: "C" },
          { q: "Cita-cita dan tujuan bangsa Indonesia secara terperinci termuat dalam ….", options: { A: "sila-sila Pancasila", B: "program pembangunan jangka panjang", C: "Pembukaan UUD 1945", D: "pasal-pasal UUD 1945" }, answer: "C" },
          { q: "Pancasila adalah leitmotive dan leitstar, dorongan pokok dan bintang penunjuk jalan. Hal tersebut dikemukakan oleh tokoh bernama …..", options: { A: "Kaelan", B: "Hamka", C: "Ruslan Abdulgani", D: "Kansil" }, answer: "C" },
          { q: "Pancasila sebagai dasar filsafat negara maka Pancasila pada hakikatnya merupakan satu cita hukum yang menguasai hukum dasar baik hukum tertulis dan tidak tertulis. Ini disebut juga dengan ….", options: { A: "Staatfundamental Organization", B: "Staat fundamental Norm", C: "Onrechmatige daad", D: "Zaakwarneming" }, answer: "B" },
          { q: "Realisasi Pancasila harus memiliki pengetahuan yang jelas dan benar tentang fungsi dan kedudukan Pancasila. Hal ini disebut ….", options: { A: "realisasi Pancasila secara konkret", B: "realisasi Pancasila secara menyeluruh", C: "realisasi Pancasila sesuai dengan perkembangan zaman", D: "realisasi Pancasila secara ideal" }, answer: "B" },
          { q: "Sikap positif yang perlu dikembangkan sebagai pengamalan nilai-nilai Pancasila. Contoh sikap positif tersebut yaitu ….", options: { A: "selalu mengikuti perkembangan budaya asing", B: "bergaya hidup individualistik", C: "menaati norma dan peraturan yang berlaku", D: "pantang menyerah kalau keinginan belum tercapai" }, answer: "C" }
        ]
      },
      {
        setTitle: "Test Formatif 2",
        questions: [
          { q: "Cita-cita dan tujuan bangsa Indonesia secara terperinci termuat dalam ….", options: { A: "program pembangunan nasional", B: "sila-sila Pancasila", C: "pembukaan UUD 1945 alinea IV", D: "pasal-pasal UUD 1945" }, answer: "C" },
          { q: "Pancasila merupakan sumber dari segala sumber hukum. Hal itu mengandung konsekuensi ….", options: { A: "Pancasila sebagai satu-satunya hukum", B: "semua peraturan yang sebelum ada UUD 1945 batal berlakunya", C: "Pancasila harus diamalkan dalam kehidupan bersama", D: "semua peraturan perundang-undangan tidak boleh bertentangan dengan Pancasila" }, answer: "D" },
          { q: "Pancasila sebagai jiwa bangsa Indonesia lahir bersamaan dengan adanya bangsa Indonesia sendiri sejak zaman dahulu kala, Pancasila telah ada sejak adanya bangsa Indonesia yang memberikan corak khas kepada bangsa Indonesia yang tak dapat dipisahkan dari bangsa Indoensia, serta sebagai pembeda dengan bangsa yang lain merupakan fungsi Pancasila sebagai ….", options: { A: "pandangan hidup bangsa Indonesia", B: "Pancasila sebagai jiwa bangsa Indonesia", C: "Pancasila sebagai kepribadian bangsa Indonesia", D: "Pancasila sebagai sistem etika" }, answer: "C" },
          { q: "Pancasila merupakan perjanjian luhur yang telah disepakati secara nasional sebagai dasar negara pada tanggal 18 Agustus 1945 pada sidang PPKI (Panitia Persiapan Kemerdekaan Indonesia), merupakan fungsi Pancasila sebagai ….", options: { A: "pandangan hidup bangsa Indonesia", B: "jiwa bangsa Indonesia", C: "kepribadian bangsa Indonesia", D: "perjanjian luhur" }, answer: "D" },
          { q: "Kita mengenal nilai dasar, nilai instrumental, dan nilai praksis. Pernyataan syarat berisi nilai-nilai dasar di bawah ini adalah ….", options: { A: "Undang-Undang Dasar 1945", B: "Batang Tubuh UUD 1945", C: "Pembukaan UUD 1945", D: "Penjelasan UUD 194" }, answer: "C" },
          { q: "Pengertian Pancasila dalam sejarah bangsa Indonesia menunjukan hal-hal sebagai berikut, kecuali ….", options: { A: "Pancasila merupakan produk otentik pendiri negara Indonesia (the founding father)", B: "merupakan hasil usulan dari salah satu anggota BPUPKI", C: "nilai-nilai Pancasila bersumber dan digali dari nilai agama, kebudayaan, dan adat istiadat", D: "Pancasila merupakan pandangan hidup bangsa dan dasar filsafat kenegaraan" }, answer: "B" },
          { q: "Pada tanggal berapakah Pancasila ditetapkan sebagai dasar Negara Republik Indonesia?", options: { A: "18 Agustus 1945.", B: "2 Juni 1945.", C: "17 Agustus 1945.", D: "1 Juni 1945." }, answer: "A" },
          { q: "Secara harfiah istilah filsafat mengandung makna cinta akan ….", options: { A: "kejujuran", B: "kebenaran", C: "kebijaksanaan", D: "kemewahan" }, answer: "C" },
          { q: "Rumusan teks Pancasila yang tercantum di dalam \u201cPiagam Jakarta\u201d pada tanggal 22 Juni 1945 di rumah Soekarno tersebut disetujui oleh ….", options: { A: "BPUPKI", B: "Pemerintah Jepang", C: "PPKI", D: "Panitia Sembilan" }, answer: "D" },
          { q: "Berikut tokoh-tokoh yang merupakan bagian dari tim sembilan, kecuali ….", options: { A: "Ir. Soekarno", B: "Moh. Hatta", C: "Moh. Yamin", D: "Bung Tomo" }, answer: "D" }
        ]
      }
    ]
  },
  {
    kb: "Kegiatan Belajar 4",
    title: "Pancasila sebagai Ideologi Negara",
    sets: [
      {
        setTitle: "Test Formatif 1",
        questions: [
          { q: "Dasar negara yang dimiliki oleh suatu bangsa biasanya bersumber dari ciri-ciri khas bangsa bersangkutan. Hal itu sering disebut ….", options: { A: "pandangan hidup bangsa", B: "pedoman hidup bangsa", C: "kepribadian bangsa", D: "ideologi negara" }, answer: "D" },
          { q: "Dalam hal menyaring budaya asing maka kedudukan Pancasila berfungsi sebagai ….", options: { A: "perjanjian luhur bangsa", B: "dasar negara Indonesia", C: "etika hidup bangsa", D: "jiwa dan kepribadian bangsa" }, answer: "D" },
          { q: "Pancasila dilaksanakan secara objektif, artinya Pancasila digunakan sebagai ….", options: { A: "pendoman perilaku sehari-hari", B: "asas tunggal partai politk", C: "sumber hukum negara", D: "dasar hukum penyelenggarakaan bangsa" }, answer: "A" },
          { q: "Pancasila memuat nilai-nilai dan cita-cita yang bersifat mendasar dan tidak langsung bersifat operasional karena Pancasila sebagai ideologi ….", options: { A: "nasional", B: "pembangunan", C: "terbuka", D: "masa depan" }, answer: "C" },
          { q: "Nilai-nilai dasar yang terkandung dalam UUD 1945 ialah menjunjung tinggi hak asasi manusia dengan berpangkal atas ….", options: { A: "Ketetapan Majelis Permusyawaratan Rakyat", B: "pengakuan warga negara sebagai makhluk pribadi dan makhluk sosial", C: "keseimbangan antara individu dan masyarakat", D: "hak-hak kodrat seorang manusia" }, answer: "D" },
          { q: "Nilai-nilai yang terkandung dalam demokrasi Pancasila adalah sebagai berikut, kecuali ….", options: { A: "mengakui perbedaan pendapat", B: "menjunjung nilai persatuan dan kesatuan", C: "mengutamakan musyawarah untuk mufakat", D: "memberikan kebebasan individu seluas-luasnya" }, answer: "D" },
          { q: "Nilai-nilai yang terkandung dalam Pancasila perlu dijabarkan dalam suatu sistem norma. Pancasila termuat dalam Pembukaan Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 yang merupakan tertib hukum tertinggi dalam Negara Republik Indonesia serta merupakan pokok kaidah negara yang fundamental. Pancasila mampu dijabarkan ke dalam langkah-langkah yang bersifat operasional. Dalam hal ini Pancasila ditinjau dari dimensi ….", options: { A: "idealisme", B: "realitas", C: "filosofi", D: "normatif" }, answer: "D" },
          { q: "Ideologi yang menerangkan pada kebebasan ekonomi oleh pihak swasta disebut ….", options: { A: "sosialis", B: "marxis", C: "Pancasilais", D: "kapitalis" }, answer: "D" },
          { q: "Ideologi yang menekankan pada kebebasan individu secara mutlak disebut ….", options: { A: "liberalis", B: "komunis", C: "kapitalis", D: "sosialis" }, answer: "A" },
          { q: "Melakukan pelarangan terhadap pandangan ekstrem yang menggelisahkan masyarakat dan penerimaan norma yang baru melalui konsensus merupakan bentuk perwujudan ….", options: { A: "keterbukaan ideologi Pancasila", B: "kemajuan teknologi bangsa", C: "rendahnya peradaban bangsa.", D: "ketertinggalan budaya bangsa" }, answer: "A" }
        ]
      },
      {
        setTitle: "Test Formatif 2",
        questions: [
          { q: "Bangsa Indonesia bangga mempunyai ideologi berupa Pancasila dengan alasan ….", options: { A: "sesuai dengan perkembangan dan pertumbuhan masyarakat", B: "mampu mempersatukan bangsa Indonesia yang majemuk", C: "setiap rencana perebutan kekuasaan dapat digagalkan", D: "dapat menyelesaikan segala masalah di tanah air" }, answer: "B" },
          { q: "Suatu negara tidak akan dapt berdiri kokoh, bahkan mudah goyah oleh berbagai tantangan dan persoalan kehidupan berbangsa dan bernegara jika ….", options: { A: "negara tersebut makmur", B: "tidak mempunyai ideologi", C: "tidak mempunyai pengetahuan tentang ketatanegaraan", D: "mempunyai sejarah pahit" }, answer: "B" },
          { q: "Ideologi merupakan suatu konsep pengetahuan dan nilai yang secara keseluruhan menjadi landasan bagi seseorang atau masyarakat. Makna Pancasila sebagai ideologi terbuka adalah ….", options: { A: "nilai-nilai dasar Pancasila dapat menyesuaikan diri dengan perkembangan zaman dan dapat diterapkan dalam berbagai kehidupan bangsa dari masa ke masa", B: "nilai-nilai dasar dan cita-citanya berasal dari ideologi asing yang lebih bersifat modern", C: "nilai-nilai dasar ideologinya diciptakan oleh pejabat-pejabat negara yang memiliki kepentingan pribadi dan kelompok", D: "nilai-nilai dasarnya merupakan konsensus dari nilai-nilai ideologi lain yang dapat berlaku secara universal bagi semua negara" }, answer: "A" },
          { q: "Manfaat yang didapat jika suatu negara mempunyai ideologi negara yaitu supaya ….", options: { A: "tidak terpengaruh negara lain", B: "dapat mengantar bangsa dan negara mencapai cita-citanya", C: "dapat bersaing dengan negara lain", D: "menjadi negara yang baik" }, answer: "B" },
          { q: "Perhatikan pernyataan berikut! (1) Berakar dari nilai-nilai yang berasal dari luar bangsanya. (2) Berakar dari hasil pemikiran dan gagasan seseorang. (3) Digali dan diambil dari kekayaan moral dan rohani budaya masyarakat itu sendiri. (4) Tidak diciptakan oleh negara, tetapi ditemukan oleh masyarakat sendiri. Ciri khas ideologi terbuka ditunjukkan pernyataan nomor ….", options: { A: "(1) dan (2)", B: "(1) dan (3)", C: "(2) dan (3)", D: "(3) dan (4)" }, answer: "D" },
          { q: "Makna Pancasila sebagai ideologi terbuka adalah ideologi yang ….", options: { A: "tidak dapat berinteraksi dengan perkembangan zaman", B: "dapat berinteraksi dengan perkembangan zaman", C: "mengandung semangat kekeluargaan", D: "mengandung adanya semangat kerja sama" }, answer: "B" },
          { q: "Pancasila memuat nilai-nilai dan cita-cita yang bersifat mendasar dan tidak langsung bersifat operasional karena Pancasila sebagai ideologi ….", options: { A: "nasional", B: "pembangunan", C: "terbuka", D: "masa depan" }, answer: "C" },
          { q: "Tujuan negara Indonesia yang bersifat internasional sebagaimana tertuang dalam Pembukaan UUD 1945 yaitu ….", options: { A: "mewujudkan kemerdekaan negara Indonesia dari cengkeraman penjajah demi kehormatan bangsa dan negara", B: "banyak menciptakan lapangan kerja dengan mengirim TKI ke luar negeri", C: "memajukan kesejahteraan umum dan mencerdaskan kehidupan bangsa", D: "ikut melaksanakan ketertiban dunia yang berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial" }, answer: "D" },
          { q: "Perhatikan pernyataan berikut! (1) Stabilitas nasional yang dinamis. (2) Memasukkan pemikiran-pemikiran yang mengandung ideologi komunis. (3) Berkembangnya paham liberal. (4) Larangan terhadap pandangan ekstrem yang menggelisahkan masyarakat. (5) Penerimaan norma yang baru harus melalui konsensus. Keterbukaan ideologi Pancasila ditunjukkan oleh nomor …", options: { A: "(1), (2), dan (3)", B: "(1), (4), dan (5)", C: "(2), (3), dan (4)", D: "(3), (4), dan (5)" }, answer: "B" },
          { q: "Yang bukan merupakan batas dari keterbukaan Pancasila sebagai ideologi adalah ….", options: { A: "stabilitas nasional yang dinamis", B: "larangan terhadap ideologi marxisme, leninisme, komunisme", C: "mencegah berkembangnya paham liberalis", D: "penciptaan norma yang baru dari konsekuensi globalisasi" }, answer: "D" }
        ]
      }
    ]
  },
  {
    kb: "Kegiatan Belajar 5",
    title: "Pancasila sebagai Sistem Filsafat",
    sets: [
      {
        setTitle: "Test Formatif 1",
        questions: [
          { q: "Secara etimologis, istilah filsafat berasal dari bahasa ….", options: { A: "Inggris", B: "Indonesia", C: "Latin", D: "Yunani" }, answer: "D" },
          { q: "Objek material filsafat yang bersifat abstrak adalah ….", options: { A: "ide", B: "benda", C: "tempat", D: "lokasi" }, answer: "A" },
          { q: "Berikut ini yang tidak termasuk ciri filsafat adalah ….", options: { A: "universal", B: "radikal", C: "sistematis", D: "mitologis" }, answer: "D" },
          { q: "Berikut ini yang tidak termasuk dalam kategori ciri ciri berpikir filsafat adalah ….", options: { A: "universal", B: "konseptual", C: "koheren", D: "rasional" }, answer: "A" },
          { q: "Filsafat muncul dan berkembang karena berkembangnya pengetahuan dan pemikiran kritis. Titik tolak lahirnya filsafat karena ….", options: { A: "adanya banyak pemikir", B: "adanya pemikiran kritis", C: "kemenangan logos atas mitos", D: "adanya buku ajar" }, answer: "C" },
          { q: "Berikut ini yang tidak termasuk ciri sistem ….", options: { A: "suatu kesatuan dari bagian-bagian,", B: "saling berhubungan, dan saling ketergantungan.", C: "terjadi dalam konteks ruang dan waktu tertentu", D: "menyatu" }, answer: "D" },
          { q: "Berikut ini yang tidak termasuk dalam kategori pengetahuan ….", options: { A: "umum", B: "kritis", C: "agama", D: "ilmiah" }, answer: "B" },
          { q: "Makna dan fungsi filsafat sebagai sistem pengetahuan ialah ….", options: { A: "mendapatkan pengetahuan yang memadai", B: "dapat berpikir maksimal", C: "untuk memberikan pemahaman pengetahuan yang objektif", D: "mampu berpikir dan bersikap kritis" }, answer: "C" },
          { q: "Pengetahuan ilmiah diartikan sebagai pengetahuan yang ….", options: { A: "pengetahuan yang diperoleh dari proses ilmiah dengan menggunakan metode tertentu untuk melakukan sistematisasi dan konseptualisasi pengetahuan biasa menjadi ilmu", B: "dilakukan dengan proses perenungan dan penelitian", C: "dilakukan oleh para ilmuwan", D: "dilakukan di laboratorium" }, answer: "A" },
          { q: "Perkembangan pemikiran dan ilmu pengetahuan sudah semakin masif di abad ke-21 ini dan oleh karena itu filsafat tetap diperlukan untuk menjawab persoalan-persoalan kehidupan manusia. Berdasarkan pernyataan ini, dapat diketahui bahwa filsafat bersifat ….", options: { A: "akual", B: "teoritis", C: "kontekstual", D: "rasial" }, answer: "A" }
        ]
      },
      {
        setTitle: "Test Formatif 2",
        questions: [
          { q: "\u201cPancasila memiliki nilai simbolik, bahwa untuk membentuk negara Indonesia yang merdeka perlu memiliki dasar negara yang mengandung nilai-nilai filosofis dan bersatunya suku-suku bangsa yang mendiami wilayah Indonesia\u201d. Pernyataan tersebut memiliki nilai simbolik yang terdapat di dalam sila ke ….", options: { A: "1", B: "2", C: "3", D: "4" }, answer: "C" },
          { q: "Rangkaian pembelajaran pendidikan Pancasila mengarahkan empat bentuk pemahaman. Berikut ini jawaban yang bukan termasuk pemahaman pembelajaran Pancasila ialah ….", options: { A: "kultural", B: "filosofis", C: "yuridis", D: "sosiologis" }, answer: "A" },
          { q: "Sifat objektif Pancasila ialah ….", options: { A: "sesuai pemikiran para pendiri bangsa", B: "realitas pada masa penjajah", C: "realitas dalam kehidupan masyarakat indonesia", D: "dasar ilmiah" }, answer: "C" },
          { q: "Sifat subjektif, Pancasila ialah ….", options: { A: "pandangan subjektif umum", B: "hasil dari pemikiran bangsa indonesia", C: "gagasan idealitas kelompok", D: "ide Soekarno" }, answer: "B" },
          { q: "Yang dimaksud pengertian sistem adalah ….", options: { A: "abstrak dan konkret", B: "kesatuan yang saling berkaitan", C: "berbentuk hierarkis piramidal", D: "terukur" }, answer: "B" },
          { q: "Pancasila sebagai sistem filsafat memiliki tiga landasan nilai yaitu nilai ….", options: { A: "sosial, budaya, ekonomi", B: "dasar, budaya, dan sosial", C: "dasar, instrumental, dan praksis", D: "dasar, budaya, dan instrumental" }, answer: "C" },
          { q: "Unsur-unsur dalam sila-sila Pancasila telah ditemukan dalam kehidupan berbangsa dan bernegara, kecuali ….", options: { A: "budaya", B: "adat istiadat", C: "tradisi", D: "estetika" }, answer: "D" },
          { q: "Yang menyangkut kenyataan objektif dari Pancasila ialah Pancasila ….", options: { A: "sebagai jati diri bangsa", B: "adalah milik bangsa Indonesia", C: "sebagai dasar negara Indonesia", D: "menjadi objek studi" }, answer: "C" },
          { q: "Berikut ini yang bukan termasuk unsur yang dapat digunakan sebagai implementasi Pancasila sebagai sistem filsafat adalah Pancasila ….", options: { A: "dalam perbuatan", B: "secara substansi", C: "secara realitas", D: "secara nilai" }, answer: "A" },
          { q: "Pengertian nilai instrumental ialah ….", options: { A: "nilai berupa alat", B: "suatu nilai yang dapat menjadi pedoman yang dapat diukur dan dapat diarahkan", C: "nilai yang dapat digunakan sebagai alat", D: "nilai yang berasal dari nilai dasar" }, answer: "B" }
        ]
      }
    ]
  },
  {
    kb: "Kegiatan Belajar 6",
    title: "Pancasila sebagai Etika dan Paradigma Pembangunan",
    sets: [
      {
        setTitle: "Test Formatif 1",
        questions: [
          { q: "Pancasila merupakan paradigma pembangunan, artinya Pancasila berisi anggapan-anggapan dasar yang merupakan kerangka keyakinan. Adapun kerangka keyakinan tersebut berfungsi sebagai ….", options: { A: "acuan, atau pedoman dalam perencanaan, pelaksanaan, pengawasan, dan pemanfaatan hasil-hasil pembangunan", B: "tolak ukur dalam mengembangkan dan kajian dalam rangka menyukseskan proses pembangunan nasional", C: "pegangan bagi para pelaksana dan pengguna serta upaya pemeliharaan hasil-hasil pembangunan di segala bidang", D: "penjamin mutu atau kualitas hasil\u2013hasil pembangunan untuk meningkatkan sumber daya manusia" }, answer: "A" },
          { q: "Sebagai paradigma pembangunan Pancasila mempunyai kedudukan sebagai berikut, kecuali ….", options: { A: "cita-cita bangsa indonesia", B: "jiwa bangsa", C: "moral pembangunan", D: "menghormati HAM" }, answer: "D" },
          { q: "Paradigma adalah asumsi teoritis yang umum (merupakan suatu sumber nilai) yang merupakan sumber hukum, metode serta cara penerapan dalam ilmu pengetahuan sehingga sangat menentukan sifat ciri dan karakter ilmu pengetahuan tersebut merupakan pendapat dari ….", options: { A: "George Alexander Louis", B: "Max Webler", C: "Miriam Budiharjo", D: "Thomas S.Khun" }, answer: "D" },
          { q: "Berikut ini yang bukan merupakan nilai yang sudah dipegang teguh masyarakat di kawasan nusantara adalah ….", options: { A: "percaya kepada Tuhan dan toleran", B: "gotong royong", C: "berperilaku tidak adil", D: "musyawarah" }, answer: "C" },
          { q: "Nilai-nilai Pancasila sudah terwujud dalam kehidupan bermasyarakat sebelum Pancasila sebagai dasar negara dirumuskan. Hal ini berkaitan dengan nilai Pancasila sebagai ….", options: { A: "pedoman hidup bangsa", B: "pandangan hidup bangsa", C: "pegangan hidup bangsa", D: "kepribadian bangsa" }, answer: "D" },
          { q: "Pancasila lahir bersamaan dengan lahirnya bangsa Indonesia sebagai ciri, sikap dan tingkah laku bangsa Indonesia, sebagai pedoman dan pegangan pembangunan bangsa dan negara agar berdiri dengan kokoh. Hal ini merupakan fungsi Pancasila sebagai …..", options: { A: "pandangan hidup bangsa indonesia", B: "Pancasila sebagai jiwa bangsa indonesia", C: "Pancasila sebagai kepribadian bangsa indonesia", D: "Pancasila sebagai ideologi bangsa" }, answer: "D" },
          { q: "Di bawah ini pernyataan yang salah adalah ….", options: { A: "Pancasila merupakan produk otentik the founding fathers Indonesia", B: "nilai-nilai Pancasila bersumber dan digali dari nilai-nilai religi, budaya dan adat istiadat bangsa", C: "nilai-nilai Pancasila merupakan hasil pemikiran seluruh bangsa", D: "pancasila merupakan pandangan hidup dan filsafat negara" }, answer: "C" },
          { q: "Etika merupakan kata yang berasal dari Yunani yakni ethos, yang tidak termasuk arti kata ethos adalah ….", options: { A: "tempat tinggal yang biasa", B: "cara berfikir", C: "kebiasaan", D: "cara pandang" }, answer: "D" },
          { q: "Sikap atau kualitas yang melekat pada suatu objek, adalah pengertian dari ….", options: { A: "hukum", B: "norma", C: "etika", D: "nilai" }, answer: "D" },
          { q: "Berhasilnya pembangunan nasional bergantung pada ….", options: { A: "banyaknya modal", B: "kepentingan presiden", C: "banyaknya para ahli", D: "partisipasi rakyat" }, answer: "D" }
        ]
      },
      {
        setTitle: "Test Formatif 2",
        questions: [
          { q: "Maksud dan tujuan adanya implementasi Pancasila dalam pembuatan kebijakan negara adalah, kecuali ….", options: { A: "mengembangkan pola pikir dan pola tindak berdasarkan konsep, prinsip, dan nilai yang terkandung dalam Pancasila", B: "mengembangkan sikap dan perilaku dalam mempertahankan dan menjaga kelestarian Pembukaan UUD 1945", C: "mengembangkan kemampuan mengoperasionalisasikan demokrasi dan HAM berdasarkan Pancasila", D: "mengembangkan kemampuan dalam penyusunan peraturan perundangundangan yang sejalan dan tidak bertentangan dengan Pancasila sebagai dasar negara" }, answer: "B" },
          { q: "Contoh implementasi Pancasila dalam pembuatan kebijakan negara berdasarkan pada sila kelima Pancasila, adalah ….", options: { A: "pemerintah melakukan mediasi tanah Adat Bulukumba di kawasan pertambangan PT Nusa Halmahera Mineral", B: "kebijakan pemerintah dalam pengaturan beragama", C: "pemerintah memberikan pinjaman untuk masyarakat menengah ke bawah untuk membuat suatu usaha dalam rangka perbaikan kesejahteraan rakyat", D: "pemerintah mengirim kontingen Garuda sebanyak 27 kontingen ke berbagai negara" }, answer: "C" },
          { q: "Contoh implementasi nilai religius Pancasila dalam praktik penyelenggaraan pemerintah yaitu ….", options: { A: "memberikan kesempatan kepada warga negara untuk tidak menganut agama", B: "membuat kebijakan hari libur nasional pada saat hari raya keagamaan", C: "mewajibkan warga negara menjadi umat agama yang baik", D: "membebaskan setiap orang membentuk agama sendiri" }, answer: "B" },
          { q: "Contoh pengamalan sila kedua adalah ….", options: { A: "taat menjalankan ibadah sesuai dengan kepercayaan", B: "memaksakan kehendak orang lain dalam kepentingan bersama", C: "menaati peraturan atau norma yang berlaku", D: "mengakui bahwa setiap warga negara Indonesia memiliki hak dan kewajiban yang sama" }, answer: "C" },
          { q: "Bagi bangsa Indonesia, pilihan yang tepat dalam menerapkan paham demokrasi adalah dengan menerapkan Demokrasi Pancasila. Paham Demokrasi Pancasila sesuai dengan kepribadian bangsa yang digali dari tata nilai sosial budaya sendiri. Hal ini telah dipraktikkan secara turun temurun jauh sebelum Indonesia merdeka. Kenyataan ini dapat kita lihat pada masyarakat desa yang menerapkan ….", options: { A: "voting", B: "kerja sama", C: "sikap individual", D: "musyawarah mufakat" }, answer: "D" },
          { q: "Pengamalan Bineka Tunggal Ika harus diterapkan dalam ….", options: { A: "kehidupan bermasyarakat dan bernegara", B: "kehidupan antarmasyarakat sesama suku", C: "kehidupan dengan rekan sejawat", D: "hubungan antarsesama mahasiswa" }, answer: "A" },
          { q: "Semboyan Bineka Tunggal Ika menggambarkan persatuan dan kesatuan, ini mengandung makna bahwa ….", options: { A: "dalam bergaul harus dapat menyesuaikan diri", B: "kebudayaan daerah harus terus dilestarikan", C: "dalam pergaulan tidak boleh membedakan suku", D: "kebudayaan masyarakat tidak tergantikan budaya lain" }, answer: "C" },
          { q: "Ideologi Pancasila adalah ideologi terbuka, yang berarti ideologi yang ….", options: { A: "bersumber dari pemikiran kelompok yang berkuasa", B: "merupakan cita-cita suatu kelompok", C: "lahir dari nilai, cita-cita, dan budaya masyarakatnya", D: "dipaksakan dari luar" }, answer: "C" },
          { q: "Hubungan negara dengan agama menurut Pancasila adalah sebagai berikut, kecuali ….", options: { A: "negara Indonesia adalah negara yang berdasarkan atas Ketuhanan Yang Maha Esa", B: "diberikannya tempat bagi penganut ateisme sebagai wujud kebebasan individu", C: "menghindari pertentangan agama baik inter maupun antarpemeluk agama", D: "memberikan toleransi terhadap orang lain yang sedang menjalani ibadah menurut agama yang dianutnya" }, answer: "B" },
          { q: "Bung Hatta memandang sila kedua memiliki konsekuensi ke dalam dan ke luar. Ke dalam artinya adalah ….", options: { A: "membangun bangsa tidak sekedar terlibat dan sibuk dalam pemerintahan dan birokrasi", B: "pedoman negara dalam memuliakan nilai-nilai kemanusiaan dan HAM", C: "masyarakat Indonesia perlu lebih selektif dalam menerima pengaruh global terhadap nilai kemanusiaan", D: "menjadi pedoman politik luar negeri bebas aktif" }, answer: "B" }
        ]
      }
    ]
  },
  {
    kb: "Soal Tambahan",
    title: "Kumpulan Soal Studi Kasus & Esai Pilihan Ganda",
    sets: [
      {
        setTitle: "Latihan Tambahan",
        questions: [
          { q: "Dalam konteks perkembangan teknologi informasi yang pesat, peran Pancasila sebagai kontrol sosial menjadi penting karena…", options: { A: "Pancasila mengarahkan masyarakat untuk menolak teknologi asing", B: "Pancasila menjadi pedoman dalam menyaring informasi dan membangun toleransi", C: "Pancasila mampu membatasi kebebasan berpendapat", D: "Pancasila dapat menggantikan sistem hukum yang ada" }, answer: "B" },
          { q: "Tantangan utama dalam menafsirkan Pancasila di era globalisasi adalah…", options: { A: "Dominasi budaya lokal yang menghambat modernisasi", B: "Perubahan nilai dan cara pandang masyarakat yang cepat dan kompleks", C: "Ketidakhadiran lembaga formal yang mengajarkan Pancasila", D: "Kurangnya literasi digital di kalangan masyarakat" }, answer: "B" },
          { q: "Landasan epistemologis Pancasila menekankan pentingnya…", options: { A: "Tradisi dan adat sebagai sumber utama pengetahuan", B: "Pengalaman, akal sehat, dan hati nurani dalam memperoleh pengetahuan", C: "Kekuasaan negara dalam menentukan kebenaran", D: "Kekuatan militer dalam menjaga kedaulatan" }, answer: "B" },
          { q: "Salah satu bentuk degradasi toleransi yang menjadi perhatian dalam pendidikan Pancasila adalah, ...", options: { A: "Meningkatnya konflik antar kelompok masyarakat karena perbedaan", B: "Menurunnya partisipasi politik mahasiswa", C: "Ketergantungan terhadap teknologi asing", D: "Menurunnya minat terhadap budaya lokal" }, answer: "A" },
          { q: "Seorang mahasiswa aktif dalam kegiatan sosial kampus dengan menjadi relawan pengajar anak jalanan. Tindakan tersebut mencerminkan salah satu tujuan Pendidikan Pancasila, yaitu membentuk ...", options: { A: "kemampuan teknis dalam bidang teknologi informasi", B: "warga negara yang paham ilmu ekonomi global", C: "pola pikir yang hanya berorientasi pada politik praktis", D: "sikap peduli, bertanggung jawab, dan berkontribusi pada masyarakat" }, answer: "D" },
          { q: "Apa yang membedakan antara fakta sejarah dan tafsir sejarah dalam konteks lahirnya Pancasila?", options: { A: "Fakta sejarah tidak dapat dibuktikan, tafsir sejarah dapat diuji secara empiris", B: "Fakta sejarah bersifat subjektif, tafsir sejarah bersifat objektif", C: "Fakta sejarah selalu berubah, tafsir sejarah tetap", D: "Fakta sejarah adalah peristiwa yang terjadi, tafsir sejarah adalah interpretasi terhadap peristiwa tersebut" }, answer: "D" },
          { q: "Dalam lintasan sejarah bangsa Indonesia, Pancasila berperan sebagai tonggak sejarah karena…", options: { A: "Pancasila menggantikan semua sistem hukum colonial", B: "Pancasila menjadi titik awal konsensus ideologis bangsa Indonesia", C: "Pancasila menjadi dasar pembentukan sistem ekonomi nasional", D: "Pancasila menjadi alat propaganda politik sejak kemerdekaan" }, answer: "B" },
          { q: "Dalam sidang BPUPK tanggal 29 Mei 1945, Mr. Muhammad Yamin menyampaikan usul mengenai dasar negara. Kontribusi Yamin dalam perumusan Pancasila adalah ....", options: { A: "merumuskan konsep integrasi politik berdasarkan semangat kekeluargaan dan gotong royong", B: "mengusulkan lima asas dasar negara yang mencakup peri kebangsaan, peri kemanusiaan, peri ketuhanan, peri kerakyatan, dan kesejahteraan rakyat", C: "mengusulkan agar sila pertama berbunyi \u201cKetuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya", D: "menekankan pentingnya musyawarah mufakat sebagai satu-satunya asas dasar negara" }, answer: "B" },
          { q: "Dalam berbagai konstitusi Indonesia, nilai-nilai Pancasila mengalami…", options: { A: "Penghapusan total dalam masa Orde Baru", B: "Penurunan status menjadi norma sosial semata", C: "Penggantian dengan ideologi liberal", D: "Penyesuaian dan penguatan sesuai dengan konteks politik dan hukum" }, answer: "D" },
          { q: "Aspek ontologis dalam sejarah Pancasila menekankan pada…", options: { A: "Cara memperoleh pengetahuan tentang Pancasila", B: "Nilai-nilai moral yang terkandung dalam Pancasila", C: "Peran Pancasila dalam sistem pemerintahan", D: "Hakikat keberadaan manusia dan bangsa sebagai dasar lahirnya Pancasila" }, answer: "D" },
          { q: "Fungsi utama Pancasila sebagai dasar falsafah negara adalah…", options: { A: "Menjadi dasar hukum pidana nasional", B: "Menjadi pedoman etis dan moral dalam kehidupan berbangsa dan bernegara", C: "Menjadi simbol budaya lokal", D: "Menjadi alat politik pemerintah" }, answer: "B" },
          { q: "Sumber historis Pancasila sebagai dasar negara merujuk pada…", options: { A: "Tradisi kerajaan Nusantara yang menggunakan lima prinsip", B: "Undang-undang yang mengatur pendidikan Pancasila", C: "Proses perumusan nilai-nilai Pancasila oleh para pendiri bangsa", D: "Perjanjian internasional yang mengakui Pancasila" }, answer: "C" },
          { q: "Sumber yuridis Pancasila sebagai dasar negara tercantum dalam…", options: { A: "Undang-Undang Dasar Sementara 1950", B: "Dekrit Presiden 5 Juli 1959", C: "Piagam Jakarta", D: "Pembukaan Undang-Undang Dasar 1945" }, answer: "D" },
          { q: "Dalam menghadapi polarisasi politik akibat pemilu, muncul ujaran kebencian di media sosial yang mengancam persatuan bangsa. Dari perspektif fungsi Pancasila sebagai dasar falsafah negara, langkah yang tepat adalah ....", options: { A: "membiarkan polarisasi politik karena itu bagian wajar dari demokrasi", B: "mengabaikan nilai-nilai Pancasila karena tidak memiliki peran dalam dinamika politik modern", C: "mengutamakan kepentingan kelompok tertentu meskipun mengorbankan persatuan nasional", D: "menggunakan Pancasila sebagai pedoman etika politik untuk menjaga persatuan dan mencegah perpecahan" }, answer: "D" },
          { q: "Tantangan utama dalam mempertahankan Pancasila sebagai dasar falsafah negara di era globalisasi adalah…", options: { A: "Ketidakhadiran lembaga pendidikan formal", B: "Masuknya ideologi asing yang bertentangan dengan nilai-nilai Pancasila", C: "Penurunan angka partisipasi pemilu", D: "Kurangnya sumber daya alam" }, answer: "B" },
          { q: "Filsafat Pancasila sebagai sistem berpikir mengandung nilai ontologis, epistemologis, dan aksiologis. Dalam konteks epistemologis, Pancasila menekankan pada....", options: { A: "Kebenaran yang bersifat empiris dan rasional", B: "Kebenaran mutlak yang bersumber dari wahyu", C: "Kebenaran yang bersifat pragmatis dan utilitarian", D: "Kebenaran yang bersifat dogmatis dan ideologis" }, answer: "A" },
          { q: "Mengapa Pancasila tetap relevan sebagai ideologi bangsa di era globalisasi dan digitalisasi?", options: { A: "Karena Pancasila tidak terpengaruh oleh perubahan sosial", B: "Karena Pancasila hanya berlaku dalam konteks lokal", C: "Karena Pancasila mengandung nilai-nilai universal yang dapat diadaptasi dalam berbagai konteks", D: "Karena Pancasila bersifat fleksibel dan dapat diganti sesuai kebutuhan" }, answer: "C" },
          { q: "Dalam konteks pertahanan dan keamanan, sila ketiga Pancasila berfungsi sebagai…", options: { A: "Alat untuk memperkuat supremasi hukum", B: "Prinsip pemersatu bangsa dalam menghadapi ancaman disintegrasi", C: "Landasan untuk pembentukan militer professional", D: "Dasar untuk pengembangan teknologi pertahanan" }, answer: "B" },
          { q: "Bagaimana sila pertama Pancasila berkontribusi terhadap stabilitas sosial budaya di Indonesia?", options: { A: "Dengan menetapkan satu agama resmi Negara", B: "Dengan membatasi ekspresi budaya asing", C: "Dengan menjamin kebebasan beragama dan toleransi antar umat beragama", D: "Dengan menghapuskan praktik kepercayaan lokal" }, answer: "C" },
          { q: "Dalam konteks ideologi bangsa, sila keempat Pancasila memiliki relevansi kuat terhadap sistem politik Indonesia karena…", options: { A: "Menegaskan prinsip musyawarah dan demokrasi dalam pengambilan keputusan", B: "Menekankan supremasi hukum dalam pemerintahan", C: "Menyediakan dasar untuk sistem ekonomi kerakyatan", D: "Menolak sistem multipartai dalam demokrasi" }, answer: "A" },
          { q: "Apa yang membedakan Pancasila sebagai ideologi terbuka dibandingkan dengan ideologi tertutup?", options: { A: "Pancasila menolak pengaruh budaya asing", B: "Pancasila tidak memiliki landasan filosofis yang kuat", C: "Pancasila dapat disesuaikan dengan perkembangan zaman tanpa kehilangan nilai dasarnya", D: "Pancasila hanya berlaku dalam konteks hukum formal" }, answer: "C" },
          { q: "Makna filsafat sebagai sistem pengetahuan dalam Pancasila dapat dilihat dari kemampuannya untuk....", options: { A: "Menyederhanakan kompleksitas budaya lokal", B: "Memberikan landasan nilai dalam berpikir dan bertindak", C: "Menggantikan sistem hukum positif dalam masyarakat", D: "Menyatukan berbagai aliran filsafat dunia secara mutlak" }, answer: "B" },
          { q: "Hubungan antara filsafat dan ilmu pengetahuan dalam konteks Pancasila menunjukkan bahwa filsafat berfungsi sebagai….", options: { A: "Penyangkal terhadap objektivitas ilmu pengetahuan", B: "Penentu arah dan nilai dalam pengembangan ilmu pengetahuan", C: "Penghambat perkembangan teknologi modern", D: "Pengganti metode ilmiah dalam pengambilan keputusan" }, answer: "B" },
          { q: "Dalam sejarah perkembangan filsafat, sistem filsafat idealisme menekankan pada….", options: { A: "Realitas sebagai interaksi antara manusia dan lingkungan", B: "Realitas sebagai hasil dari pengalaman inderawi", C: "Realitas sebagai konstruksi sosial dan budaya", D: "Realitas sebagai ide atau gagasan yang mendasari segala sesuatu" }, answer: "D" },
          { q: "Cara berpikir yang selaras dengan sistem filsafat Pancasila adalah…", options: { A: "Relativistik dan skeptis terhadap norma", B: "Holistik, integral, dan berorientasi pada kemanusiaan", C: "Dogmatis dan tertutup terhadap perubahan", D: "Individualistis dan bebas nilai" }, answer: "B" },
          { q: "Di era globalisasi, ilmu pengetahuan berkembang sangat cepat dan sering kali membawa nilai sekularisme serta materialisme. Bagaimana Pancasila sebagai paradigma pengembangan ilmu dapat berperan?", options: { A: "Mengikuti semua arus perkembangan ilmu tanpa kritik", B: "Menjadi filter agar perkembangan ilmu tetap sejalan dengan moral dan kepribadian bangsa", C: "Menghapus nilai budaya dalam pengembangan ilmu agar netral secara global", D: "Menutup diri dari perkembangan ilmu global" }, answer: "B" },
          { q: "Salah satu ciri Pancasila sebagai paradigma pengembangan ilmu adalah mengintegrasikan nilai etika dan budaya lokal dalam ilmu pengetahuan. Contoh penerapan prinsip ini adalah ...", options: { A: "Membuat kebijakan pembangunan berbasis riset tanpa melibatkan masyarakat lokal", B: "Menolak teknologi luar negeri karena dianggap bertentangan dengan budaya bangsa", C: "Menggunakan pengetahuan tradisional dalam pengelolaan obat herbal dengan riset ilmiah modern", D: "Menghapus semua tradisi lokal agar sesuai dengan standar ilmu global" }, answer: "C" },
          { q: "Seorang peneliti menemukan teknologi baru yang sangat menguntungkan secara ekonomi, tetapi berpotensi merusak lingkungan. Dalam paradigma pengembangan ilmu berbasis Pancasila, langkah yang paling sesuai adalah ...", options: { A: "Menunda penerapan hingga ditemukan cara yang ramah lingkungan", B: "Menolak teknologi tersebut karena pasti merusak lingkungan", C: "Menerapkan teknologi karena keuntungannya besar bagi ekonomi nasional", D: "Menerapkan teknologi hanya di wilayah tertentu agar kerusakannya terbatas" }, answer: "A" },
          { q: "Kemajuan teknologi kecerdasan buatan (AI) dapat meningkatkan efisiensi, tetapi juga berpotensi menimbulkan pengangguran dan kesenjangan sosial. Jika Pancasila dijadikan paradigma pengembangan ilmu, sikap yang paling tepat adalah ...", options: { A: "Menghentikan penggunaan AI agar tidak menimbulkan masalah sosial", B: "Mengembangkan AI dengan tetap memperhatikan keadilan sosial dan kemanusiaan", C: "Membiarkan AI berkembang tanpa intervensi karena mengikuti arus global", D: "Menggunakan AI hanya untuk kepentingan ekonomi tanpa mempertimbangkan dampaknya" }, answer: "B" },
          { q: "Seorang mahasiswa mengajukan ide penelitian yang inovatif, tetapi idenya berpotensi menimbulkan diskriminasi terhadap kelompok tertentu. Dalam perspektif Pancasila sebagai paradigma pengembangan ilmu, respons yang tepat adalah ...", options: { A: "Menolak semua ide baru karena berisiko bagi masyarakat", B: "Menerima ide tersebut dengan syarat ada keuntungan ekonomi", C: "Mendukung ide tersebut karena inovasi harus bebas nilai", D: "Mengkaji ulang ide penelitian agar sejalan dengan nilai kemanusiaan dan keadilan sosial" }, answer: "D" },
          { q: "Pancasila sebagai paradigma ketahanan nasional menekankan pentingnya....", options: { A: "Penyeragaman budaya demi stabilitas nasional", B: "Dominasi kekuatan ekonomi global", C: "Ketahanan yang bersumber dari nilai-nilai luhur bangsa", D: "Ketergantungan pada kekuatan militer asing" }, answer: "C" },
          { q: "Dalam pembangunan ekonomi, paradigma Pancasila menolak sistem ekonomi yang….", options: { A: "Menempatkan manusia sebagai subjek pembangunan", B: "Mengedepankan keseimbangan antara sektor publik dan swasta", C: "Berorientasi pada pasar bebas tanpa batas nilai moral", D: "Berbasis pada prinsip gotong royong dan keadilan" }, answer: "C" },
          { q: "Pancasila sebagai paradigma pembangunan hukum menekankan bahwa hukum nasional harus….", options: { A: "Mengutamakan kepentingan ekonomi di atas segalanya", B: "Berdasarkan pada kekuasaan politik yang dominan", C: "Berakar pada nilai-nilai Pancasila dan keadilan sosial", D: "Mengikuti sistem hukum negara maju secara penuh" }, answer: "C" },
          { q: "Dalam konteks pembangunan nasional, Pancasila sebagai paradigma pembangunan menolak pendekatan yang….", options: { A: "Mengabaikan nilai-nilai kemanusiaan dan keadilan sosial", B: "Berbasis partisipasi masyarakat", C: "Mengintegrasikan budaya lokal dalam pembangunan", D: "Mengedepankan pertumbuhan ekonomi berkelanjutan" }, answer: "A" },
          { q: "Pancasila sebagai paradigma pengembangan ilmu pengetahuan menekankan bahwa ilmu harus….", options: { A: "Berorientasi pada efisiensi dan keuntungan ekonomi", B: "Bebas nilai dan netral secara moral", C: "Mengutamakan kebebasan akademik tanpa batas", D: "Berakar pada nilai-nilai kemanusiaan dan keadilan sosial" }, answer: "D" }
        ]
      }
    ]
  }
];
