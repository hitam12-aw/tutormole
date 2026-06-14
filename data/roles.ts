export interface MetaHero {
  name: string;
  imagePath: string;
  tier: "S+" | "S" | "A";
  description: string;
}

export interface RoleGuide {
  id: string;
  name: string;
  laneName: string;
  iconName: string;
  description: string;
  principles: string[];
  dos: string[];
  donts: string[];
  priorities: {
    early: string;
    mid: string;
    late: string;
  };
  mistakes: string[];
  metaHeroes: MetaHero[];
}

export const rolesData: RoleGuide[] = [
  {
    id: "gold",
    name: "Gold Lane",
    laneName: "Marksman",
    iconName: "Coins",
    description: "Gold Lane ditujukan khusus untuk Marksman yang membutuhkan item mahal untuk meningkatkan damage. Tugas utama Anda adalah bertahan hidup di early game, melakukan farming secara efisien, dan menjadi carry tim saat team fight di late game.",
    principles: [
      "Prioritaskan last-hit minion untuk mendapatkan bonus gold 35% dari siege minion (minion gerobak).",
      "Perhatikan pergerakan mid-laner dan jungler musuh di minimap sebelum melewati garis tengah sungai.",
      "Tetap hidup dalam situasi apa pun; mati di awal game akan memperlambat build item Anda hingga beberapa menit.",
      "Buat setidaknya satu item pertahanan situasional (misalnya Wind of Nature atau Rose Gold Meteor) untuk bertahan dari burst damage musuh.",
      "Posisikan diri Anda di belakang frontline (garis depan) saat team fight dan serang target terdekat yang paling mengancam."
    ],
    dos: [
      "Freeze minion wave (tahan gelombang minion) di dekat turret Anda jika jungler musuh menghilang atau Anda kalah matchup.",
      "Ambil gold crab (kelomang gold) kapan pun dirasa aman dan lane Anda sudah terdorong.",
      "Bersembunyilah di semak-semak selama team fight untuk menyembunyikan posisi Anda sampai musuh mengeluarkan skill penting mereka."
    ],
    donts: [
      "Jangan melakukan rotasi ke lane lawan di awal game, karena akan membuat turret Anda rentan hancur dan kehilangan gelombang minion.",
      "Jangan masuk ke semak-semak yang belum terbuka secara langsung. Gunakan skill jarak jauh untuk memeriksanya terlebih dahulu atau tunggu Roamer Anda.",
      "Jangan memulai pertarungan (initiate). Biarkan Tank/Fighter menyerap crowd control musuh terlebih dahulu."
    ],
    priorities: {
      early: "Fokus sepenuhnya pada farming. Jangan bermain agresif kecuali Roamer atau Jungler Anda melakukan gank. Bermain aman dan lindungi turret Anda.",
      mid: "Mulai rotasi to Mid Lane untuk membantu membersihkan minion dan menghancurkan turret setelah turret luar Gold Lane Anda hancur. Ambil monster hutan kecil jika aman.",
      late: "Anda adalah sumber damage utama tim. Tempel Roamer Anda, jaga posisi dengan sempurna saat team fight, amankan Lord, dan hancurkan pertahanan garis depan musuh."
    },
    mistakes: [
      "Terus mendorong minion saat tertinggal, membuat Anda menjadi target gank yang mudah di dekat turret musuh.",
      "Tidak menyesuaikan build item pertahanan, seperti menolak membeli Wind of Nature saat melawan physical assassin atau Athena's Shield saat menghadapi magic burst.",
      "Mengejar musuh yang sekarat hingga masuk ke area gelap tanpa visi dan berakhir tereliminasi."
    ],
    metaHeroes: [
      {
        name: "Claude",
        imagePath: "/images/heroes/claude.png",
        tier: "S",
        description: "Mobilitas luar biasa dengan Battle Mirror Image. Mampu membersihkan wave dan mengincar garis belakang musuh dengan cepat."
      },
      {
        name: "Moskov",
        imagePath: "/images/heroes/moskov.png",
        tier: "S+",
        description: "Attack speed sangat tinggi, pasif penetrasi basic attack, serta ultimate global Spear of Destruction."
      },
      {
        name: "Harith",
        imagePath: "/images/heroes/harith.png",
        tier: "S+",
        description: "Magic damage burst konstan, lincah dengan Chrono Dash, serta shield kuat yang membuatnya mandiri di lane."
      },
      {
        name: "Granger",
        imagePath: "/images/heroes/granger.png",
        tier: "S",
        description: "Marksman burst damage fisik tinggi dengan mobilitas lincah dan jangkauan tembakan jarak jauh."
      }
    ]
  },
  {
    id: "exp",
    name: "Exp Lane",
    laneName: "Fighter / Tank",
    iconName: "ShieldAlert",
    description: "Exp Lane ditujukan untuk hero Fighter atau Tank yang berskala baik dengan level. Peran Anda adalah memenangkan pertarungan 1v1, mengelola tekanan minion, serta menjadi inisiator kedua atau penyerang lini belakang musuh.",
    principles: [
      "Amankan level 4 secepat mungkin untuk membuka skill ultimate sebelum kontes Turtle pertama dimulai.",
      "Gunakan manajemen wave (freezing atau cutting minion) untuk menahan exp dan gold dari exp laner musuh.",
      "Lakukan rotasi untuk membantu mengamankan Turtle saat spawn di sisi Exp Lane.",
      "Beli item pertahanan sesuai dengan tipe damage lawan di lane Anda terlebih dahulu, kemudian counter item carries musuh.",
      "Lakukan flank atau incar lini belakang musuh (Mage/Marksman) saat team fight untuk mengacaukan damage dealer mereka."
    ],
    dos: [
      "Potong minion (cut wave) di belakang turret luar musuh jika Anda memiliki mobilitas tinggi, lalu rotasikan to mid atau jungle.",
      "Halangi Jungler musuh mendekati area Turtle dengan berjaga di semak-semak terdekat dan menarik perhatian mereka.",
      "Lakukan split push di sisi berlawanan dari objektif aktif (misal: dorong lane bawah saat Lord spawn di atas)."
    ],
    donts: [
      "Jangan biarkan turret luar Anda hancur terlalu cepat hanya demi bergabung dalam pertempuran kecil yang kurang penting di sisi peta lain.",
      "Jangan membuat item full damage jika tim Anda kekurangan tank atau inisiator garis depan yang andal.",
      "Jangan sia-siakan skill ultimate pada Exp laner musuh jika kontes Turtle akan dimulai dalam 15 detik ke depan.",
      "Jangan mati di early game, tereliminasi awal akan membuat Anda tertinggal level, kehilangan momentum prioritas lane, serta kendali atas kontes Turtle."
    ],
    priorities: {
      early: "Menangkan duel 1v1 atau amankan prioritas lane. Bantu Jungler Anda mengamankan Lithowanderer (monster air) dan Turtle pertama.",
      mid: "Lakukan split push untuk memberi tekanan pada lane, potong minion untuk rotasi lebih cepat, dan bergabunglah dalam pertarungan untuk menahan damage musuh.",
      late: "Berperan sebagai tameng garis depan atau flanker mematikan. Mulai pertempuran, batasi ruang gerak carry musuh dari objektif, atau split push untuk memecah formasi musuh."
    },
    mistakes: [
      "Hanya berdiam di Exp Lane sepanjang permainan dan mengabaikan objektif Turtle/Lord, membiarkan tim bertarung dalam situasi 4v5.",
      "Mengejar Exp laner musuh tanpa henti sementara lini belakang tim Anda disapu bersih oleh assassin lawan.",
      "Mendorong minion secara buta tanpa visi map, menyebabkan sering tereliminasi akibat rotasi mid/jungle musuh."
    ],
    metaHeroes: [
      {
        name: "Sora",
        imagePath: "/images/heroes/sora.png",
        tier: "S+",
        description: "Hero kustom Exp Lane dengan kemampuan duel tangguh dan ketahanan luar biasa dalam pertempuran tim."
      },
      {
        name: "Paquito",
        imagePath: "/images/heroes/paquito.png",
        tier: "S+",
        description: "Combo skill tanpa cooldown (Champ Stance) yang memberikan burst damage tinggi serta shield tebal."
      },
      {
        name: "Lapu-Lapu",
        imagePath: "/images/heroes/lapulapu.png",
        tier: "S",
        description: "Fighter inisiator perang dengan reduksi damage tinggi saat masuk mode Heavy Sword dan CC area besar."
      },
      {
        name: "Uranus",
        imagePath: "/images/heroes/uranus.png",
        tier: "S",
        description: "Regenerasi HP pasif luar biasa yang mampu menyerap damage musuh secara terus-menerus di garis depan."
      }
    ]
  },
  {
    id: "mid",
    name: "Mid Lane",
    laneName: "Mage",
    iconName: "Sparkles",
    description: "Mid Lane adalah pusat peta, ditempati oleh Mage dengan kemampuan clear wave yang kuat dan damage AoE (area). Peran Anda adalah mengontrol tengah map, membersihkan minion dengan cepat, dan melakukan rotasi ke side lane.",
    principles: [
      "Bersihkan gelombang minion mid secara instan menggunakan skill Anda untuk membuka waktu rotasi.",
      "Selalu lakukan rotasi bersama Roamer atau Jungler Anda; berjalan sendirian di area sungai sangat berbahaya.",
      "Periksa semak-semak side-lane dengan skill jarak jauh (bush check) sebelum memasukinya.",
      "Posisikan diri Anda di area aman di belakang frontline saat team fight berlangsung.",
      "Prioritaskan untuk mempertahankan turret luar mid, karena turret tersebut adalah kunci pelindung sumber daya jungle Anda."
    ],
    dos: [
      "Ikuti pergerakan Roamer Anda untuk melakukan gank bersama di Gold Lane.",
      "Pantau arah rotasi mid-laner musuh dan segera berikan sinyal peringatan hilang (ping alert).",
      "Gunakan skill AoE untuk membatasi jalan masuk musuh saat kontes Turtle atau Lord berlangsung."
    ],
    donts: [
      "Jangan membersihkan minion wave di side lane sendirian di awal game kecuali side-laner tersebut tereliminasi atau sedang rotasi.",
      "Jangan melewati sungai secara buta. Jika Roamer Anda belum membukanya, ambil rute yang lebih aman lewat jungle Anda.",
      "Jangan buang skill ultimate burst Anda pada Tank/Roamer musuh kecuali posisi mereka benar-benar terisolasi."
    ],
    priorities: {
      early: "Bersihkan minion dengan cepat, dukung Jungler saat perebutan buff, dan rotasikan diri ke side lane (terutama Gold Lane) untuk mengamankan kill awal.",
      mid: "Pertahankan turret tengah, kuasai visi map bersama Roamer, dan berikan damage magic besar dalam setiap pertempuran mid-game.",
      late: "Jaga posisi tetap aman di lini belakang. Gunakan crowd control untuk melindungi Marksman Anda atau eliminasi carry musuh yang lengah."
    },
    mistakes: [
      "Gagal membersihkan wave mid sebelum melakukan rotasi, sehingga turret mid Anda mudah dicicil atau dihancurkan lawan.",
      "Rotasi melalui sungai tanpa pengawasan visi, menjadi mangsa mudah bagi assassin musuh yang bersembunyi.",
      "Menggunakan seluruh skill pada hero tank musuh, menyisakan cooldown kosong saat carry musuh maju menyerang."
    ],
    metaHeroes: [
      {
        name: "Gord",
        imagePath: "/images/heroes/gord.png",
        tier: "S",
        description: "Mage poker dengan clear wave instan dan damage true damage berkelanjutan lewat pancaran energi."
      },
      {
        name: "Yve",
        imagePath: "/images/heroes/yve.png",
        tier: "S+",
        description: "Kontrol area luar biasa (Real World Manipulation) untuk membatasi pergerakan musuh saat perang."
      },
      {
        name: "Zetian",
        imagePath: "/images/heroes/zetian.png",
        tier: "S+",
        description: "Hero Mage khusus dengan kemampuan area kontrol magis dan damage burst tinggi."
      },
      {
        name: "Kimmy",
        imagePath: "/images/heroes/kimmy.png",
        tier: "S",
        description: "Mage/Marksman hibrida dengan damage cicilan tanpa henti sambil terus bergerak lincah."
      }
    ]
  },
  {
    id: "jungle",
    name: "Jungle",
    laneName: "Assassin / Fighter",
    iconName: "Sword",
    description: "Jungler menggunakan spell Retribution untuk mengamankan monster hutan, buff, dan objektif penentu kemenangan. Anda menentukan tempo permainan awal, prioritas rotasi, dan eksekusi gank.",
    principles: [
      "Optimalkan rute jungle Anda (Buff Biru -> Buff Merah -> Creep) untuk mencapai level 4 sebelum Turtle pertama muncul di menit ke-2.",
      "Simpan Retribution Anda untuk Turtle, Lord, dan buff musuh. Jangan gunakan pada monster kecil sesaat sebelum objektif muncul.",
      "Incar dan eliminasi carry musuh (Marksman/Mage) selama gank dan team fight.",
      "Bekerjasamalah dengan Roamer dan Exp Laner untuk mengamankan area objektif dan menjauhkan Jungler musuh.",
      "Pertahankan efisiensi farming; Jungler yang tertinggal gold dan level akan kehilangan efektivitas scaling Retribution."
    ],
    dos: [
      "Perhatikan sisa HP Turtle/Lord dengan cermat agar bisa menekan Retribution tepat pada batas eksekusi (HP bar kuning/merah).",
      "Curi monster hutan musuh (counter-jungle) jika Jungler lawan terlihat di sisi berlawanan pada peta.",
      "Biarkan tim Anda membuka pertempuran terlebih dahulu agar Anda bisa masuk belakangan untuk menyapu sisa musuh yang sekarat."
    ],
    donts: [
      "Jangan memulai Turtle atau Lord jika Roamer Anda tidak memiliki visi posisi musuh atau jika tim Anda kalah jumlah.",
      "Jangan memaksakan gank pada lane yang sudah kalah telak. Fokus membantu lane yang menang untuk mempercepat efek bola salju (snowball).",
      "Jangan mengejar musuh hingga masuk jauh ke bawah turret mereka di awal permainan."
    ],
    priorities: {
      early: "Fokus membersihkan jungle secepat mungkin. Capai level 4, lakukan gank di Gold/Exp Lane, dan amankan Turtle pertama.",
      mid: "Amankan setiap Turtle, beri tekanan pada turret musuh, serang jungle musuh untuk membatasi farm mereka, dan cari momen culik musuh.",
      late: "Fokus sepenuhnya pada perebutan Lord. Jika memakai Assassin, fokus split push dan flank carry musuh. Jika memakai Tank/Fighter, amankan area Lord pit."
    },
    mistakes: [
      "Menggunakan Retribution terlalu cepat pada Turtle atau Lord, memudahkan Jungler musuh mencuri objektif tersebut.",
      "Lupa melakukan farm karena terus mencari pertarungan, berakibat tertinggal jauh dalam perolehan gold dan level.",
      "Gagal mengamankan buff sendiri, membiarkannya dicuri oleh roamer atau jungler lawan secara gratis."
    ],
    metaHeroes: [
      {
        name: "Leomord",
        imagePath: "/images/heroes/leomord.png",
        tier: "S",
        description: "Fighter jungler berkuda yang sangat mematikan di fase late game saat HP musuh berada di bawah 40%."
      },
      {
        name: "Soyou",
        imagePath: "/images/heroes/soyou.png",
        tier: "S+",
        description: "Fighter modern dengan mekanik charge/tahan skill, mobilitas gesit, dan damage area yang kuat."
      },
      {
        name: "Harley",
        imagePath: "/images/heroes/harley.png",
        tier: "S",
        description: "Mage assassin lincah dengan trik kartu mematikan untuk menculik single target secara instan."
      },
      {
        name: "Fanny",
        imagePath: "/images/heroes/fanny.png",
        tier: "S",
        description: "Assassin dengan mobilitas kabel tanpa batas. Sangat mematikan di tangan mekanik tinggi untuk menculik carries."
      }
    ]
  },
  {
    id: "roam",
    name: "Roam",
    laneName: "Support / Tank",
    iconName: "Compass",
    description: "Roamer membeli item roaming khusus, mengorbankan farm pribadi demi membantu rekan satu tim. Tugas Anda adalah memetakan area, membuka visi semak-semak, melindungi carries, dan memicu team fight.",
    principles: [
      "Berikan visi map secara terus-menerus dengan memeriksa dan menjaga semak-semak penting dekat objektif dan lane.",
      "Lindungi (peel) Marksman dan Mage Anda dari serbuan assassin atau fighter musuh.",
      "Ganggu Jungler musuh saat mereka membersihkan buff pertama untuk menunda rotasi level 4 mereka.",
      "Beli item pertahanan yang meng-counter damage dealer utama musuh (misal: Antique Cuirass untuk skill physical caster).",
      "Pimpin rotasi tim menggunakan ping perintah, sinyal bahaya, dan inisiasi pertempuran."
    ],
    dos: [
      "Periksa semak-semak terlebih dahulu sebelum Mage atau Marksman Anda mendekatinya untuk mencegah jebakan gank.",
      "Gunakan skill crowd control Anda untuk membatalkan skill ultimate musuh yang berbahaya (seperti ulti Pharsa atau Odette).",
      "Korbankan hero Anda jika itu menjamin Marksman atau Jungler utama tim dapat selamat dari serbuan maut lawan."
    ],
    donts: [
      "Jangan membersihkan minion wave sendirian kecuali sedang mempertahankan turret kosong yang diserang.",
      "Jangan menetap di satu lane sepanjang permainan. Anda adalah milik seluruh tim di map, bukan hanya Gold Lane saja.",
      "Jangan memicu pertempuran jika rekan satu tim Anda berada terlalu jauh untuk memberikan bantuan damage."
    ],
    priorities: {
      early: "Bantu Jungler mengamankan buff dengan aman, perebutkan Lithowanderer, berikan visi sungai, dan jaga lane yang tertekan.",
      mid: "Rotasi bersama Mage dan Jungler untuk mencari kill, kuasai visi hutan musuh, dan bentuk baris pertahanan untuk Turtle.",
      late: "Tetap berada di dekat carry utama (biasanya Marksman) untuk melindunginya, atau cari momen untuk mengunci banyak musuh sekaligus menggunakan ultimate Anda."
    },
    mistakes: [
      "Bermain pasif di belakang carries tim, memaksa carry menyerap damage musuh and memeriksa semak-semak secara langsung.",
      "Gagal membeli item counter, seperti mengabaikan Dominance Ice ketika musuh memiliki hero regen HP tinggi (misal: Yu Zhong, Estes, Esmeralda).",
      "Memulai inisiasi pertarungan tanpa memastikan damage dealer tim siap dengan skill mereka atau berada dalam jangkauan menyerang."
    ],
    metaHeroes: [
      {
        name: "Marcel",
        imagePath: "/images/heroes/marcel.png",
        tier: "S+",
        description: "Hero Roamer khusus dengan kemampuan inisiasi perang tangguh dan perlindungan carry yang kuat."
      },
      {
        name: "Grock",
        imagePath: "/images/heroes/grock.png",
        tier: "S+",
        description: "Tank dengan kekebalan CC dekat dinding (Ancestral Gift) dan damage burst fisik tinggi dari Wild Charge."
      },
      {
        name: "Kalea",
        imagePath: "/images/heroes/kalea.png",
        tier: "S+",
        description: "Hero Support khusus dengan healing berkala dan buff movement speed untuk rekan satu tim."
      },
      {
        name: "Tigreal",
        imagePath: "/images/heroes/tigreal.png",
        tier: "S+",
        description: "Inisiator murni terkuat saat ini dengan ultimate magnet (Implosion) yang mampu menyatukan musuh sekaligus."
      }
    ]
  }
];
