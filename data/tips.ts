export interface GeneralTip {
  id: string;
  title: string;
  category: string;
  iconName: string;
  description: string;
  details: {
    subtitle: string;
    points: string[];
  }[];
}

export const generalTips: GeneralTip[] = [
  {
    id: "map-awareness",
    title: "Kesadaran Peta",
    category: "Kontrol Makro",
    iconName: "Map",
    description: "Minimap adalah senjata terkuat Anda. Pemain yang membiasakan diri melirik minimap setiap 3-5 detik memiliki tingkat kemenangan jauh lebih tinggi karena dapat memprediksi pergerakan musuh dan menghindari gank.",
    details: [
      {
        subtitle: "Taktik Utama Visi Map",
        points: [
          "**Aturan 3 Detik**: Latih mata Anda untuk melirik minimap setiap beberapa detik, terutama saat membersihkan minion atau bergerak di antara lane.",
          "**Sinyal Peringatan (Ping)**: Jika lawan di lane Anda menghilang, segera tekan ping 'Lawan Menghilang'. Jangan menunggu sampai mereka berhasil melakukan gank di lane rekan Anda.",
          "**Membaca Posisi**: Jika Anda melihat Jungler atau Roamer musuh di sisi peta yang berlawanan, itu adalah lampu hijau bagi Anda untuk bermain agresif, mendorong turret, atau mencuri monster hutan lawan."
        ]
      }
    ]
  },
  {
    id: "objective-priority",
    title: "Prioritas Objektif",
    category: "Kondisi Menang",
    iconName: "Target",
    description: "Mobile Legends adalah game menghancurkan turret, bukan mencari kill terbanyak. Kills hanyalah sarana untuk mempermudah pengambilan objektif. Fokuslah pada turret, Turtle, dan Lord.",
    details: [
      {
        subtitle: "Hierarki Prioritas Game",
        points: [
          "**Turret > Lord/Turtle > Buff > Kills**: Turret yang hancur memberikan keuntungan wilayah permanen. Jangan mengejar support lawan yang sekarat jika Anda bisa menghancurkan turret inhibitor mereka.",
          "**Manfaat Turtle**: Turtle memberikan gold, exp tambahan untuk seluruh tim, serta shield bagi pengeliminasi. Amankan ketiga Turtle untuk mendominasi early-to-mid game.",
          "**Momen Mengambil Lord**: Jangan mulai menyerang Lord kecuali setidaknya dua hero musuh tereliminasi, atau Jungler musuh sedang mati/terlihat jauh. Gunakan Lord untuk menembus pertahanan high-ground lawan."
        ]
      }
    ]
  },
  {
    id: "counter-building",
    title: "Counter-Building Item",
    category: "Itemisasi",
    iconName: "Wrench",
    description: "Menggunakan susunan item yang persis sama di setiap pertandingan adalah kesalahan fatal. Anda harus menyesuaikan build item untuk menandingi komposisi hero dan tipe damage musuh.",
    details: [
      {
        subtitle: "Item Counter Penting",
        points: [
          "**Anti-Heal (Dominance Ice / Sea Halberd / Necklace of Durance)**: Wajib dibeli saat melawan hero beregen HP tinggi seperti Estes, Esmeralda, Yu Zhong, atau Uranus. Dominance Ice juga mengurangi attack speed lawan.",
          "**Anti-Magic Burst (Athena's Shield)**: Memberikan shield pengurangan magic damage yang besar. Beli ini saat berhadapan dengan mage burst instan seperti Eudora, Gusion, atau Kadita.",
          "**Anti-Magic Continuous (Radiant Armor)**: Meningkatkan magic defense seiring Anda menerima damage magic berkelanjutan. Sangat efektif melawan Valir, Chang'e, atau Yve.",
          "**Anti-Physical Burst (Wind of Nature / Antique Cuirass)**: Marksman wajib membeli Wind of Nature untuk mendapatkan kekebalan damage fisik selama 2 detik. Tank/Fighter wajib membeli Antique Cuirass untuk menekan output damage skill physical caster musuh."
        ]
      }
    ]
  },
  {
    id: "bush-control",
    title: "Kontrol Semak",
    category: "Visi Map",
    iconName: "Eye",
    description: "Semak-semak adalah area gelap (fog of war) di MLBB. Menguasai semak memberi tim Anda keuntungan kejutan, jalan rotasi yang aman, dan informasi penting tentang pergerakan lawan.",
    details: [
      {
        subtitle: "Taktik Menguasai Semak",
        points: [
          "**Jangan Pernah Face-Check**: Jangan pernah berjalan langsung ke semak gelap untuk memeriksa keberadaan musuh. Gunakan skill shot (seperti skill Mage atau tembakan Marksman) yang menghasilkan suara atau efek visual saat mengenai musuh.",
          "**Zoning & Menjaga Visi**: Jika Anda berperan sebagai Tank atau Fighter, berdiamlah di semak-semak dekat objektif untuk mendeteksi musuh yang mendekat. Jangan menyerang monsternya; fokus pantau jalur masuk.",
          "**Menghilangkan Jejak**: Bersembunyi di semak akan menghapus ikon Anda dari minimap musuh secara instan. Gunakan ini untuk melarikan diri dari kejaran atau menyusun jebakan penyergapan."
        ]
      }
    ]
  }
];
