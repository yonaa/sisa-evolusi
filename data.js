const D={
 "eras": [
  {
   "id": "fish",
   "label": "Ikan",
   "ma": 500
  },
  {
   "id": "lobe",
   "label": "Ikan berparu",
   "ma": 400
  },
  {
   "id": "tetra",
   "label": "Tetrapoda/amfibi",
   "ma": 370
  },
  {
   "id": "amniote",
   "label": "Amniota",
   "ma": 320
  },
  {
   "id": "synapsid",
   "label": "Sinapsida",
   "ma": 250
  },
  {
   "id": "mammal",
   "label": "Mamalia",
   "ma": 200
  },
  {
   "id": "primate",
   "label": "Primata",
   "ma": 60
  },
  {
   "id": "ape",
   "label": "Kera besar",
   "ma": 25
  },
  {
   "id": "hominin",
   "label": "Hominin",
   "ma": 6
  }
 ],
 "ev": {
  "K": "Kuat",
  "H": "Hipotesis",
  "D": "Diperdebatkan",
  "M": "Mitos"
 },
 "items": [
  {
   "id": "goosebumps",
   "n": "Merinding",
   "g": "see",
   "b": "skin",
   "era": "mammal",
   "ev": "K",
   "why": "Otot arrector pili menegakkan bulu: hangat & tampak besar. Bulu manusia tipis, efek hilang.",
   "try": "Ingat lagu yang bikin merinding.",
   "src": [
    {
     "t": "Shwartz et al. 2020, Cell",
     "u": "https://doi.org/10.1016/j.cell.2020.06.031"
    }
   ]
  },
  {
   "id": "ear-muscle",
   "n": "Otot telinga",
   "g": "see",
   "b": "ear",
   "era": "mammal",
   "ev": "K",
   "why": "Mamalia memutar telinga ke suara. Otot manusia masih berkedut ke arah suara.",
   "try": "Coba gerakkan telinga di depan cermin.",
   "src": [
    {
     "t": "Strauss et al. 2020, eLife",
     "u": "https://doi.org/10.7554/eLife.54536"
    },
    {
     "t": "Hackley 2015, Psychophysiology",
     "u": "https://doi.org/10.1111/psyp.12501"
    }
   ]
  },
  {
   "id": "plica",
   "n": "Plica semilunaris",
   "g": "see",
   "b": "eye",
   "era": "amniote",
   "ev": "D",
   "why": "Lipatan sudut mata, sisa kelopak ketiga (membran niktitans) burung/reptil/kucing.",
   "try": "Lihat sudut dalam mata di cermin.",
   "src": [
    {
     "t": "Atavistic and vestigial structures, Anat Sci Int 2023",
     "u": "https://pubmed.ncbi.nlm.nih.gov/36680662/"
    }
   ]
  },
  {
   "id": "palmaris",
   "n": "Palmaris longus",
   "g": "see",
   "b": "arm",
   "era": "primate",
   "ev": "K",
   "why": "Otot untuk memanjat. ~15% orang tak punya, genggaman tetap normal.",
   "try": "Tempel jempol ke kelingking, tekuk pergelangan: ada tendon tengah?",
   "src": [
    {
     "t": "Palmaris longus agenesis meta-analysis, Clin Anat 2013",
     "u": "https://pubmed.ncbi.nlm.nih.gov/23825029/"
    }
   ]
  },
  {
   "id": "coccyx",
   "n": "Tulang ekor",
   "g": "see",
   "b": "back",
   "era": "ape",
   "ev": "K",
   "why": "Ekor hilang pada kera besar (mutasi TBXT). Embrio manusia masih punya ekor s/d minggu 8.",
   "try": "Raba ujung tulang belakang.",
   "src": [
    {
     "t": "Xia et al. 2024, Nature",
     "u": "https://doi.org/10.1038/s41586-024-07095-8"
    }
   ]
  },
  {
   "id": "wisdom",
   "n": "Gigi bungsu",
   "g": "see",
   "b": "mouth",
   "era": "hominin",
   "ev": "K",
   "why": "Rahang menyusut, gigi ketiga tak muat: tumbuh miring/tak muncul.",
   "src": [
    {
     "t": "Third molar agenesis & craniofacial form, Eur J Orthod 2024",
     "u": "https://pubmed.ncbi.nlm.nih.gov/37870430/"
    }
   ]
  },
  {
   "id": "darwin-tubercle",
   "n": "Darwin's tubercle",
   "g": "see",
   "b": "ear",
   "era": "primate",
   "ev": "D",
   "why": "Tonjolan lipatan telinga, diduga sisa ujung telinga runcing.",
   "try": "Raba tepi atas telinga.",
   "src": [
    {
     "t": "Darwin's Tubercle: review, Dermatol Ther 2016",
     "u": "https://pubmed.ncbi.nlm.nih.gov/27055539/"
    }
   ]
  },
  {
   "id": "preauricular",
   "n": "Sinus preauricular",
   "g": "see",
   "b": "ear",
   "era": "fish",
   "ev": "K",
   "why": "Lubang kecil depan telinga, sisa sambungan lengkung faring (mirip insang) embrio.",
   "src": [
    {
     "t": "Preauricular sinus: review, Int J Pediatr Otorhinolaryngol 2005",
     "u": "https://pubmed.ncbi.nlm.nih.gov/16125253/"
    }
   ]
  },
  {
   "id": "extra-nipple",
   "n": "Puting tambahan",
   "g": "see",
   "b": "chest",
   "era": "mammal",
   "ev": "K",
   "why": "Atavisme garis susu ketiak-selangkangan; mamalia lain punya puting berderet.",
   "src": [
    {
     "t": "Polythelia as atavism, Int J Surg Pathol 2025",
     "u": "https://pubmed.ncbi.nlm.nih.gov/40396943/"
    }
   ]
  },
  {
   "id": "grasp",
   "n": "Refleks genggam bayi",
   "g": "see",
   "b": "hand",
   "era": "primate",
   "ev": "K",
   "why": "Bayi primata berpegangan pada bulu induk. Kaki bayi juga menggenggam.",
   "page": "homunculus.html",
   "src": [
    {
     "t": "Primitive reflexes review, Pediatr Neurol 2004",
     "u": "https://pubmed.ncbi.nlm.nih.gov/15246484/"
    }
   ]
  },
  {
   "id": "moro",
   "n": "Refleks Moro",
   "g": "see",
   "b": "whole",
   "era": "primate",
   "ev": "H",
   "why": "Bayi kaget merentang lalu memeluk, diduga meraih induk. Teori lain: sinyal minta digendong.",
   "src": [
    {
     "t": "Futagi et al. 2012: grasp & Moro reflexes",
     "u": "https://pubmed.ncbi.nlm.nih.gov/22778756/"
    },
    {
     "t": "Moro reaction as nonverbal communication, 2017",
     "u": "https://pubmed.ncbi.nlm.nih.gov/28222331/"
    }
   ]
  },
  {
   "id": "blind-spot",
   "n": "Titik buta",
   "g": "see",
   "b": "eye",
   "era": "fish",
   "ev": "K",
   "why": "Retina vertebrata terbalik, saraf menembus retina. Mata gurita tanpa titik buta.",
   "try": "Tes titik buta: tutup satu mata, titik hilang.",
   "src": [
    {
     "t": "Lamb et al. 2007, Nat Rev Neurosci",
     "u": "https://doi.org/10.1038/nrn2283"
    }
   ]
  },
  {
   "id": "hiccup",
   "n": "Cegukan",
   "g": "feel",
   "b": "chest",
   "era": "tetra",
   "ev": "H",
   "why": "Pola saraf mirip napas insang+paru berudu (Straus 2003). Alternatif: refleks buang udara lambung bayi.",
   "src": [
    {
     "t": "Straus et al. 2003, BioEssays",
     "u": "https://doi.org/10.1002/bies.10224"
    }
   ]
  },
  {
   "id": "phrenic",
   "n": "Saraf diafragma dari leher",
   "g": "feel",
   "b": "neck",
   "era": "fish",
   "ev": "K",
   "why": "Otot napas berasal dari daerah leher lalu turun; saraf ikut panjang. Masalah diafragma terasa di bahu.",
   "src": [
    {
     "t": "Origin of the mammalian diaphragm, Evol Dev 2012",
     "u": "https://pubmed.ncbi.nlm.nih.gov/22947313/"
    }
   ]
  },
  {
   "id": "choking",
   "n": "Tersedak",
   "g": "feel",
   "b": "neck",
   "era": "lobe",
   "ev": "K",
   "why": "Paru tumbuh dari tabung cerna ikan berparu: jalur napas & makan bersilang.",
   "src": [
    {
     "t": "Aerodigestive tract: evolutionary view, Am J Med 1997",
     "u": "https://pubmed.ncbi.nlm.nih.gov/9422615/"
    }
   ]
  },
  {
   "id": "hernia",
   "n": "Hernia inguinal",
   "g": "feel",
   "b": "groin",
   "era": "mammal",
   "ev": "K",
   "why": "Gonad ikan di dada; testis mamalia turun keluar, tinggalkan jalur lemah.",
   "src": [
    {
     "t": "Hutson 2005, J Pediatr Urol",
     "u": "https://doi.org/10.1016/j.jpurol.2004.11.001"
    }
   ]
  },
  {
   "id": "ossicles",
   "n": "Tulang pendengaran",
   "g": "feel",
   "b": "ear",
   "era": "synapsid",
   "ev": "K",
   "why": "Martil (maleus) dulu tulang artikular dan landasan (inkus) dulu tulang kuadrat: sendi rahang nenek moyang mirip reptil. Cincin penahan gendang telinga dulu tulang angular rahang bawah. Sanggurdi (stapes) lebih tua lagi: hiomandibula ikan yang menjadi kolumela, kisah terpisah. Pada embrio, martil tumbuh dari ujung belakang tulang rawan Meckel, masih menempel ke rahang, lalu lepas (teori Reichert–Gaupp: Reichert 1837, Gaupp 1913). Fosil Yanoconodon dan Liaoconodon (~125 jtl) menunjukkan tahap tengah: tulang telinga sudah lepas dari sendi rahang, tapi masih terhubung lewat tulang rawan Meckel yang mengeras. Pelepasan ini kemungkinan terjadi lebih dari sekali.",
   "src": [
    {
     "t": "Anthwal et al. 2012, J Anatomy",
     "u": "https://doi.org/10.1111/j.1469-7580.2012.01526.x"
    },
    {
     "t": "Maier & Ruf 2016, J Anatomy (Reichert–Gaupp)",
     "u": "https://doi.org/10.1111/joa.12379"
    },
    {
     "t": "Meng et al. 2011, Nature (Liaoconodon)",
     "u": "https://doi.org/10.1038/nature09921"
    },
    {
     "t": "Ramírez-Chaves et al. 2016, Front Zool",
     "u": "https://doi.org/10.1186/s12983-016-0171-z"
    },
    {
     "t": "Ramírez-Chaves et al. 2016, Proc R Soc B",
     "u": "https://doi.org/10.1098/rspb.2015.2606"
    }
   ],
   "page": "ear.html"
  },
  {
   "id": "diving",
   "n": "Refleks menyelam",
   "g": "feel",
   "b": "head",
   "era": "mammal",
   "ev": "K",
   "why": "Wajah di air dingin: jantung melambat otomatis, seperti mamalia laut.",
   "try": "Basuh wajah air dingin, rasakan nadi.",
   "src": [
    {
     "t": "Panneton 2013, Physiology",
     "u": "https://doi.org/10.1152/physiol.00020.2013"
    }
   ]
  },
  {
   "id": "hypnic",
   "n": "Sentakan mau tidur",
   "g": "feel",
   "b": "whole",
   "era": "primate",
   "ev": "D",
   "why": "Diduga alarm jatuh primata tidur di pohon.",
   "src": [
    {
     "t": "Sleep-related movement: hypnic jerks 2018, Curr Sleep Med Rep",
     "u": "https://doi.org/10.1007/s40675-018-0104-9"
    }
   ]
  },
  {
   "id": "prune",
   "n": "Jari keriput di air",
   "g": "feel",
   "b": "hand",
   "era": null,
   "ev": "D",
   "why": "Dikendalikan saraf; diduga bantu genggam basah.",
   "src": [
    {
     "t": "Kareklas et al. 2013, Biology Letters",
     "u": "https://doi.org/10.1098/rsbl.2012.0999"
    }
   ]
  },
  {
   "id": "back-pain",
   "n": "Sakit punggung & lutut",
   "g": "feel",
   "b": "back",
   "era": "hominin",
   "ev": "K",
   "why": "Tulang belakang hewan berkaki empat dipaksa tegak.",
   "src": [
    {
     "t": "Whitcome et al. 2007, Nature",
     "u": "https://doi.org/10.1038/nature06342"
    },
    {
     "t": "Plomp et al. 2015, BMC Evol Biol",
     "u": "https://doi.org/10.1186/s12862-015-0336-y"
    }
   ]
  },
  {
   "id": "vit-c",
   "n": "Butuh vitamin C",
   "g": "feel",
   "b": "dna",
   "era": "primate",
   "ev": "K",
   "why": "Gen GULO rusak, kita bisa skorbut. Anjing tidak.",
   "src": [
    {
     "t": "Drouin et al. 2011, Curr Genomics",
     "u": "https://doi.org/10.2174/138920211796429736"
    }
   ]
  },
  {
   "id": "rln",
   "n": "Saraf laring memutar",
   "g": "hidden",
   "b": "neck",
   "era": "fish",
   "ev": "K",
   "why": "Saraf pita suara turun ke dada, memutar aorta, naik lagi: sisa arteri insang. Jerapah ~4 m.",
   "src": [
    {
     "t": "McGill Office for Science and Society",
     "u": "https://www.mcgill.ca/oss/node/9120"
    },
    {
     "t": "Recurrent laryngeal nerve in man & giraffe, Acta Otolaryngol 1981",
     "u": "https://pubmed.ncbi.nlm.nih.gov/7023176/"
    }
   ]
  },
  {
   "id": "plantaris",
   "n": "Otot plantaris",
   "g": "hidden",
   "b": "leg",
   "era": "primate",
   "ev": "D",
   "why": "Dulu dianggap sisa kaki penggenggam; absen di ~4-22% orang. Studi baru: mungkin punya fungsi sensorik, bukan vestigial.",
   "src": [
    {
     "t": "Plantaris not vestigial?, Surg Radiol Anat 2020",
     "u": "https://doi.org/10.1007/s00276-020-02478-8"
    },
    {
     "t": "Plantaris absent in ~22% of limbs, Sci Rep 2021",
     "u": "https://doi.org/10.1038/s41598-021-96391-8"
    }
   ]
  },
  {
   "id": "appendix",
   "n": "Usus buntu",
   "g": "hidden",
   "b": "belly",
   "era": "mammal",
   "ev": "D",
   "why": "Sekum menyusut, tapi punya fungsi imun. Bukan 'tak berguna'.",
   "src": [
    {
     "t": "Smith et al. 2009, J Evol Biol",
     "u": "https://doi.org/10.1111/j.1420-9101.2009.01809.x"
    }
   ]
  },
  {
   "id": "arches",
   "n": "Lengkung faring embrio",
   "g": "embryo",
   "b": "neck",
   "era": "fish",
   "ev": "K",
   "why": "Mirip insang minggu 4; jadi rahang, telinga tengah, laring, tiroid.",
   "src": [
    {
     "t": "Graham 2001, J Anatomy",
     "u": "https://doi.org/10.1046/j.1469-7580.2001.19910133.x"
    }
   ]
  },
  {
   "id": "embryo-tail",
   "n": "Ekor embrio",
   "g": "embryo",
   "b": "back",
   "era": "ape",
   "ev": "K",
   "why": "Tumbuh lalu menyusut jadi tulang ekor.",
   "src": [
    {
     "t": "Xia et al. 2024, Nature",
     "u": "https://doi.org/10.1038/s41586-024-07095-8"
    }
   ]
  },
  {
   "id": "lanugo",
   "n": "Lanugo",
   "g": "embryo",
   "b": "skin",
   "era": "mammal",
   "ev": "K",
   "why": "Bulu halus seluruh tubuh janin, rontok sebelum lahir.",
   "src": [
    {
     "t": "UNSW Embryology: Hair Development",
     "u": "https://embryology.med.unsw.edu.au/embryology/index.php/Integumentary_System_-_Hair_Development"
    },
    {
     "t": "Cleveland Clinic: Lanugo",
     "u": "https://my.clevelandclinic.org/health/body/22487-lanugo"
    }
   ]
  },
  {
   "id": "yolk",
   "n": "Kantung kuning telur",
   "g": "embryo",
   "b": "belly",
   "era": "amniote",
   "ev": "K",
   "why": "Hampir kosong; gen kuning telur (VIT) masih ada tapi rusak.",
   "src": [
    {
     "t": "Brawand et al. 2008, PLoS Biol",
     "u": "https://doi.org/10.1371/journal.pbio.0060063"
    }
   ]
  },
  {
   "id": "olfactory",
   "n": "Gen penciuman mati",
   "g": "genome",
   "b": "dna",
   "era": "primate",
   "ev": "K",
   "why": "~Separuh gen reseptor bau jadi pseudogen.",
   "src": [
    {
     "t": "Gilad et al. 2004, PLoS Biol",
     "u": "https://doi.org/10.1371/journal.pbio.0020005"
    }
   ]
  },
  {
   "id": "erv",
   "n": "Virus purba di DNA",
   "g": "genome",
   "b": "dna",
   "era": null,
   "ev": "K",
   "why": "~8% genom = sisa retrovirus endogen. Kebanyakan mati, tapi beberapa gen virus dipakai ulang: syncytin membangun plasenta, Arc (dari retroelemen mirip virus) membawa RNA antar-sel saraf untuk memori.",
   "src": [
    {
     "t": "Human Genome Consortium 2001, Nature",
     "u": "https://doi.org/10.1038/35057062"
    },
    {
     "t": "Lavialle et al. 2013, Phil Trans R Soc B",
     "u": "https://doi.org/10.1098/rstb.2012.0507"
    },
    {
     "t": "Pastuzyn et al. 2018, Cell (Arc)",
     "u": "https://doi.org/10.1016/j.cell.2017.12.024"
    }
   ]
  },
  {
   "id": "placenta",
   "n": "Plasenta dari gen virus",
   "g": "genome",
   "b": "belly",
   "era": "ape",
   "ev": "K",
   "why": "Gen syncytin-1 berasal dari gen selubung (env) retrovirus yang masuk ke genom primata ~25 juta tahun lalu. Dulu virus memakainya untuk melebur ke sel; kini ia meleburkan sel plasenta jadi satu lapisan (sinsitiotrofoblas) antara ibu dan janin.",
   "src": [
    {
     "t": "Mi et al. 2000, Nature (syncytin-1)",
     "u": "https://doi.org/10.1038/35001608"
    },
    {
     "t": "Lavialle et al. 2013, Phil Trans R Soc B",
     "u": "https://doi.org/10.1098/rstb.2012.0507"
    }
   ]
  },
  {
   "id": "male-nipple",
   "n": "Puting pria",
   "g": "myth",
   "b": "chest",
   "era": null,
   "ev": "M",
   "why": "Bukan sisa evolusi: terbentuk sebelum jenis kelamin ditentukan.",
   "src": [
    {
     "t": "Live Science: Why do men have nipples?",
     "u": "https://www.livescience.com/32467-why-do-men-have-nipples.html"
    },
    {
     "t": "UNSW Sydney newsroom 2019",
     "u": "https://www.unsw.edu.au/newsroom/news/2019/09/why-do-men-have-nipples"
    }
   ]
  },
  {
   "id": "tonsil",
   "n": "Amandel",
   "g": "myth",
   "b": "mouth",
   "era": null,
   "ev": "M",
   "why": "Bukan sisa evolusi: organ imun aktif.",
   "src": [
    {
     "t": "Regionalized immune function of tonsils 1999, Immunol Today",
     "u": "https://doi.org/10.1016/s0167-5699(99)01498-x"
    }
   ]
  }
 ]
};
const L={"ar":{
 "ui": {
  "title": "بقايا التطور في جسم الإنسان",
  "sub": "آثار أسلافنا التي ما زلنا نراها ونشعر بها. مرتبة من الأقدم إلى الأحدث.",
  "try": "جرّب",
  "items": "عنصرًا",
  "ma": "م.س.م",
  "allEv": "كل الأدلة",
  "g": {
   "all": "الكل",
   "see": "مرئي",
   "feel": "محسوس",
   "hidden": "خفي",
   "embryo": "جنين",
   "genome": "جينوم",
   "myth": "خرافة"
  },
  "b": {
   "all": "كل الأجزاء",
   "head": "الرأس",
   "eye": "العين",
   "ear": "الأذن",
   "mouth": "الفم",
   "neck": "الرقبة",
   "chest": "الصدر",
   "arm": "الذراع",
   "hand": "اليد",
   "belly": "البطن",
   "back": "الظهر/العُصعص",
   "groin": "الأربية",
   "leg": "الساق",
   "skin": "الجلد",
   "whole": "الجسم كله",
   "dna": "الحمض النووي"
  }
 },
 "ev": {
  "K": "قوي",
  "H": "فرضية",
  "D": "مختلف عليه",
  "M": "خرافة"
 },
 "eras": {
  "fish": "الأسماك",
  "lobe": "الأسماك ذات الزعانف الفصية",
  "tetra": "رباعيات الأطراف/البرمائيات",
  "amniote": "السلويات",
  "synapsid": "ذوات القوس المتزامنة",
  "mammal": "الثدييات",
  "primate": "الرئيسيات",
  "ape": "القردة العليا",
  "hominin": "البشريات"
 },
 "items": {
  "goosebumps": {
   "n": "قشعريرة الجلد",
   "why": "تعمل عضلات الوُتِّرة (المنتصبة للشعر) على رفع شعر الجسم لحبس الحرارة والظهور بحجم أكبر. شعر الإنسان رفيع جدًا فيضيع الأثر.",
   "try": "تذكّر أغنية تُثير فيك القشعريرة."
  },
  "ear-muscle": {
   "n": "عضلات الأذن",
   "why": "تدير الثدييات آذانها نحو الأصوات. وما زالت عضلات أذن الإنسان ترتعش نحو الأصوات.",
   "try": "حاول تحريك أذنيك أمام المرآة."
  },
  "plica": {
   "n": "الطية الهلالية",
   "why": "طية في زاوية العين، بقايا الجفن الثالث (الغشاء الرامش) عند الطيور والزواحف والقطط.",
   "try": "انظر إلى الزاوية الداخلية لعينك في المرآة."
  },
  "palmaris": {
   "n": "العضلة الراحية الطويلة",
   "why": "عضلة للتسلق. نحو 15% من الناس لا يملكونها، مع قبضة طبيعية.",
   "try": "المس الإبهام بالخنصر وثنِّ الرسغ: هل ترى وترًا في الوسط؟"
  },
  "coccyx": {
   "n": "عصعص (عظم الذيل)",
   "why": "فُقد الذيل لدى القردة العليا (طفرة TBXT). وما زال لأجنة البشر ذيل حتى الأسبوع 8.",
   "try": "تحسّس طرف عمودك الفقري."
  },
  "wisdom": {
   "n": "أضراس العقل",
   "why": "تقلّصت الفكوك فلم يعد للأضراس الثالثة مكان: فتنمو جانبيًا أو لا تبزغ أبدًا."
  },
  "darwin-tubercle": {
   "n": "حدبة داروين",
   "why": "نتوء على حافة الأذن، ربما بقايا طرف أذن مدبّب.",
   "try": "تحسّس الحافة العليا لأذنك."
  },
  "preauricular": {
   "n": "الجيب أمام الأذني",
   "why": "حفرة صغيرة أمام الأذن، بقايا التحام القوس البلعومي الجنيني (الشبيه بالخياشيم)."
  },
  "extra-nipple": {
   "n": "حلمات زائدة",
   "why": "عودة صفة قديمة (ارتداد وراثي) على امتداد خط اللبن من الإبط إلى الأربية؛ فللثدييات الأخرى صفوف من الحلمات."
  },
  "grasp": {
   "n": "منعكس القبض عند الرضيع",
   "why": "تتشبث صغار الرئيسيات بفرو أمها. وأقدام الرضيع تقبض كذلك."
  },
  "moro": {
   "n": "منعكس مورو",
   "why": "الرضيع المذعور يمدّ ذراعيه ثم يضمّهما، ربما ليتشبث بأمه. وثمة نظرية أخرى: إشارة لكي يُحمل."
  },
  "blind-spot": {
   "n": "البقعة العمياء",
   "why": "شبكية الفقاريات موصولة بالمقلوب؛ والعصب يخترقها. أما عين الأخطبوط فلا بقعة عمياء فيها.",
   "try": "اختبار البقعة العمياء: أغمض عينًا واحدة فتختفي نقطة."
  },
  "hiccup": {
   "n": "الفُواق (الحازوقة)",
   "why": "يشبه نمط الأعصاب تنفّس الشرغوف بالخياشيم والرئتين (Straus 2003). والبديل: منعكس لطرد الهواء من معدة الرضيع."
  },
  "phrenic": {
   "n": "عصب الحجاب الحاجز القادم من الرقبة",
   "why": "نشأت عضلات التنفس في منطقة الرقبة ثم نزلت، وتبعها العصب. ولذلك تُحَسّ مشكلات الحجاب الحاجز في الكتف."
  },
  "choking": {
   "n": "الاختناق",
   "why": "نمت الرئتان من أنبوب الأمعاء في الأسماك ذات الزعانف الفصية: فيتقاطع مسار الهواء مع مسار الطعام."
  },
  "hernia": {
   "n": "الفتق الإربي",
   "why": "في الأسماك تقع الغدد التناسلية في الصدر؛ وفي الثدييات تنزل الخصيتان إلى الخارج فتترك ممرًا ضعيفًا."
  },
  "ossicles": {
   "n": "عظيمات الأذن",
   "why": "كانت المطرقة العظمَ المفصلي والسندان العظمَ المربّعي: مفصل فك أسلاف شبيهة بالزواحف. والحلقة التي تحمل طبلة الأذن كانت العظم الزاوي في الفك السفلي. أما الركاب فأقدم: إنه العظم اللامي الفكي عند الأسماك الذي صار العُمَيد، وهذه قصة أخرى. في الجنين تنمو المطرقة من الطرف الخلفي لغضروف ميكل متصلة بالفك ثم تنفصل (نظرية رايشرت–غاوب: رايشرت 1837، غاوب 1913). وتُظهر أحافير يانوكونودون ولياوكونودون (نحو 125 مليون سنة) المرحلة الوسطى: عظام أذن انفصلت عن مفصل الفك لكنها ما زالت مرتبطة بغضروف ميكل متعظّم. ويُرجَّح أن هذا الانفصال تطوّر أكثر من مرة."
  },
  "diving": {
   "n": "منعكس الغوص",
   "why": "عند غمر الوجه في ماء بارد: يبطئ القلب تلقائيًا، كما في الثدييات البحرية.",
   "try": "رشّ ماءً باردًا على وجهك وتحسّس نبضك."
  },
  "hypnic": {
   "n": "ارتجاف النوم",
   "why": "ربما إنذار بالسقوط من الرئيسيات التي كانت تنام فوق الأشجار."
  },
  "prune": {
   "n": "تجعّد الأصابع",
   "why": "يتحكم فيه العصب؛ وربما يحسّن القبضة في الماء."
  },
  "back-pain": {
   "n": "ألم الظهر والركبة",
   "why": "عمود فقري بُني للمشي على أربع أُجبر على الانتصاب."
  },
  "vit-c": {
   "n": "الحاجة إلى فيتامين C",
   "why": "جين GULO معطّل، لذا قد نصاب بالإسقربوط. أما الكلاب فلا."
  },
  "rln": {
   "n": "العصب الحنجري الراجع",
   "why": "عصب الحنجرة ينزل إلى الصدر، يلتف حول الأبهر، ثم يصعد: بقايا شرايين خيشومية. في الزرافة: نحو 4 م."
  },
  "plantaris": {
   "n": "العضلة الأخمصية",
   "why": "عُدّت يومًا بقايا أقدام قابضة؛ وهي غائبة عند ~4-22% من الناس. دراسات أحدث: ربما لها دور حسّي، وليست أثرية."
  },
  "appendix": {
   "n": "الزائدة الدودية",
   "why": "أعور متقلص، لكن لها دورًا مناعيًا. ليست «عديمة الفائدة»."
  },
  "arches": {
   "n": "الأقواس البلعومية الجنينية",
   "why": "تشبه الخياشيم في الأسبوع 4؛ وتتحول إلى الفك والأذن الوسطى والحنجرة والغدة الدرقية."
  },
  "embryo-tail": {
   "n": "الذيل الجنيني",
   "why": "ينمو ثم ينكمش ليصير العصعص."
  },
  "lanugo": {
   "n": "الزغب الجنيني",
   "why": "شعر ناعم يغطي الجنين، ويتساقط قبل الولادة."
  },
  "yolk": {
   "n": "كيس المُحّ",
   "why": "شبه فارغ؛ وجينات المُحّ (VIT) ما زالت في حمضنا النووي، معطّلة."
  },
  "olfactory": {
   "n": "جينات الشم الميتة",
   "why": "~نصف جينات مستقبِلات الروائح جينات كاذبة."
  },
  "erv": {
   "n": "فيروسات قديمة في الحمض النووي",
   "why": "~8% من الجينوم بقايا فيروسات قهقرية داخلية المنشأ. معظمها معطّل، لكن بعض الجينات الفيروسية أُعيد استخدامها: السينسيتين يبني المشيمة، وArc (من عنصر قهقري شبيه بالفيروس) ينقل الحمض النووي الريبي بين الخلايا العصبية من أجل الذاكرة."
  },
  "male-nipple": {
   "n": "حلمات الذكور",
   "why": "ليست من بقايا التطور: إذ تتكوّن قبل تحديد الجنس."
  },
  "tonsil": {
   "n": "اللوزتان",
   "why": "ليستا من بقايا التطور: عضو مناعي نشط."
  },
  "placenta": {
   "n": "مشيمة مبنية من جين فيروسي",
   "why": "جين السينسيتين-1 مصدره جين الغلاف (env) لفيروس قهقري دخل جينوم الرئيسيات قبل نحو 25 مليون سنة. كان الفيروس يستخدمه للاندماج بالخلايا؛ أما اليوم فيدمج خلايا المشيمة في طبقة واحدة (الأرومة الغاذية المخلوية) بين الأم والجنين."
  }
 }
},"en":{
 "ui": {
  "title": "Evolutionary Leftovers in the Human Body",
  "sub": "Traces of our ancestors you can still see and feel. Sorted oldest first.",
  "try": "Try",
  "items": "items",
  "ma": "Mya",
  "allEv": "All evidence",
  "g": {
   "all": "All",
   "see": "Visible",
   "feel": "Felt",
   "hidden": "Hidden",
   "embryo": "Embryo",
   "genome": "Genome",
   "myth": "Myth"
  },
  "b": {
   "all": "All parts",
   "head": "Head",
   "eye": "Eye",
   "ear": "Ear",
   "mouth": "Mouth",
   "neck": "Neck",
   "chest": "Chest",
   "arm": "Arm",
   "hand": "Hand",
   "belly": "Belly",
   "back": "Back/tail",
   "groin": "Groin",
   "leg": "Leg",
   "skin": "Skin",
   "whole": "Whole body",
   "dna": "DNA"
  }
 },
 "ev": {
  "K": "Strong",
  "H": "Hypothesis",
  "D": "Debated",
  "M": "Myth"
 },
 "eras": {
  "fish": "Fish",
  "lobe": "Lobe-finned fish",
  "tetra": "Tetrapods/amphibians",
  "amniote": "Amniotes",
  "synapsid": "Synapsids",
  "mammal": "Mammals",
  "primate": "Primates",
  "ape": "Great apes",
  "hominin": "Hominins"
 },
 "items": {
  "goosebumps": {
   "n": "Goosebumps",
   "why": "Arrector pili muscles raise body hair to trap heat and look bigger. Human hair is too thin, so the effect is lost.",
   "try": "Recall a song that gives you chills."
  },
  "ear-muscle": {
   "n": "Ear muscles",
   "why": "Mammals turn their ears toward sounds. Human ear muscles still twitch toward sounds.",
   "try": "Wiggle your ears in front of a mirror."
  },
  "plica": {
   "n": "Plica semilunaris",
   "why": "Fold in the eye corner, remnant of the third eyelid (nictitating membrane) of birds, reptiles and cats.",
   "try": "Look at the inner corner of your eye in a mirror."
  },
  "palmaris": {
   "n": "Palmaris longus",
   "why": "A climbing muscle. ~15% of people lack it, with normal grip.",
   "try": "Touch thumb to little finger and flex the wrist: is there a middle tendon?"
  },
  "coccyx": {
   "n": "Tailbone",
   "why": "Tail lost in great apes (TBXT mutation). Human embryos still have a tail until week 8.",
   "try": "Feel the tip of your spine."
  },
  "wisdom": {
   "n": "Wisdom teeth",
   "why": "Jaws shrank, third molars don't fit: they grow sideways or never erupt."
  },
  "darwin-tubercle": {
   "n": "Darwin's tubercle",
   "why": "Bump on the ear fold, possibly remnant of a pointed ear tip.",
   "try": "Feel the upper rim of your ear."
  },
  "preauricular": {
   "n": "Preauricular sinus",
   "why": "Tiny pit in front of the ear, remnant of embryonic pharyngeal (gill-like) arch fusion."
  },
  "extra-nipple": {
   "n": "Extra nipples",
   "why": "Atavism along the armpit-to-groin milk line; other mammals have rows of nipples."
  },
  "grasp": {
   "n": "Infant grasp reflex",
   "why": "Primate babies cling to their mother's fur. Baby feet grasp too."
  },
  "moro": {
   "n": "Moro reflex",
   "why": "Startled babies fling arms out then hug, possibly to grab the mother. Other theory: a signal to be picked up."
  },
  "blind-spot": {
   "n": "Blind spot",
   "why": "The vertebrate retina is wired backwards; the nerve pierces it. Octopus eyes have no blind spot.",
   "try": "Blind spot test: cover one eye, a dot vanishes."
  },
  "hiccup": {
   "n": "Hiccups",
   "why": "Nerve pattern resembles tadpole gill+lung breathing (Straus 2003). Alternative: reflex to expel air from a nursing baby's stomach."
  },
  "phrenic": {
   "n": "Diaphragm nerve from the neck",
   "why": "Breathing muscles originated in the neck region and moved down; the nerve followed. Diaphragm problems are felt in the shoulder."
  },
  "choking": {
   "n": "Choking",
   "why": "Lungs grew from the gut tube of lobe-finned fish: airway and food path cross."
  },
  "hernia": {
   "n": "Inguinal hernia",
   "why": "Fish gonads sit in the chest; mammal testes descend outside, leaving a weak path."
  },
  "ossicles": {
   "n": "Ear bones",
   "why": "The malleus (hammer) was the articular and the incus (anvil) the quadrate: the jaw joint of reptile-like ancestors. The ring that holds the eardrum was the angular bone of the lower jaw. The stapes is older still: the hyomandibula of fish, which became the columella, a separate story. In the embryo the malleus grows from the rear of Meckel's cartilage, still attached to the jaw, then detaches (Reichert–Gaupp theory: Reichert 1837, Gaupp 1913). Fossils Yanoconodon and Liaoconodon (~125 Mya) show the in-between: ear bones free of the jaw joint but still linked by ossified Meckel's cartilage. The detachment probably evolved more than once."
  },
  "diving": {
   "n": "Diving reflex",
   "why": "Face in cold water: heart slows automatically, like in marine mammals.",
   "try": "Splash cold water on your face and feel your pulse."
  },
  "hypnic": {
   "n": "Sleep starts",
   "why": "Possibly a falling alarm from primates sleeping in trees."
  },
  "prune": {
   "n": "Pruney fingers",
   "why": "Nerve-controlled; possibly improves wet grip."
  },
  "back-pain": {
   "n": "Back & knee pain",
   "why": "A spine built for four legs forced upright."
  },
  "vit-c": {
   "n": "Needing vitamin C",
   "why": "The GULO gene is broken, so we can get scurvy. Dogs can't."
  },
  "rln": {
   "n": "Looping laryngeal nerve",
   "why": "Voice-box nerve goes down to the chest, loops the aorta, comes back up: remnant of gill arteries. Giraffe: ~4 m."
  },
  "plantaris": {
   "n": "Plantaris muscle",
   "why": "Once seen as a leftover of grasping feet; absent in ~4-22% of people. Newer studies: may have a sensory role, not vestigial."
  },
  "appendix": {
   "n": "Appendix",
   "why": "Shrunken cecum, but has an immune role. Not 'useless'."
  },
  "arches": {
   "n": "Embryonic pharyngeal arches",
   "why": "Gill-like at week 4; become jaw, middle ear, larynx, thyroid."
  },
  "embryo-tail": {
   "n": "Embryonic tail",
   "why": "Grows then shrinks into the tailbone."
  },
  "lanugo": {
   "n": "Lanugo",
   "why": "Fine hair covering the fetus, shed before birth."
  },
  "yolk": {
   "n": "Yolk sac",
   "why": "Nearly empty; yolk genes (VIT) remain in our DNA, broken."
  },
  "olfactory": {
   "n": "Dead smell genes",
   "why": "~Half of odor receptor genes are pseudogenes."
  },
  "erv": {
   "n": "Ancient viruses in DNA",
   "why": "~8% of the genome is endogenous retrovirus remnants. Most are dead, but some viral genes were reused: syncytin builds the placenta, and Arc (from a virus-like retroelement) carries RNA between neurons for memory."
  },
  "male-nipple": {
   "n": "Male nipples",
   "why": "Not an evolutionary leftover: they form before sex is determined."
  },
  "tonsil": {
   "n": "Tonsils",
   "why": "Not an evolutionary leftover: active immune organ."
  },
  "placenta": {
   "n": "A placenta built from a virus gene",
   "why": "The syncytin-1 gene comes from the envelope (env) gene of a retrovirus that entered the primate genome ~25 million years ago. The virus used it to fuse with cells; now it fuses placenta cells into one layer (the syncytiotrophoblast) between mother and fetus."
  }
 }
},"es":{
 "ui": {
  "title": "Vestigios evolutivos en el cuerpo humano",
  "sub": "Huellas de nuestros ancestros que aún puedes ver y sentir. Ordenadas de la más antigua a la más reciente.",
  "try": "Pruébalo",
  "items": "elementos",
  "ma": "Maa",
  "allEv": "Toda la evidencia",
  "g": {
   "all": "Todos",
   "see": "Visibles",
   "feel": "Sensibles",
   "hidden": "Ocultos",
   "embryo": "Embrión",
   "genome": "Genoma",
   "myth": "Mito"
  },
  "b": {
   "all": "Todas las partes",
   "head": "Cabeza",
   "eye": "Ojo",
   "ear": "Oído",
   "mouth": "Boca",
   "neck": "Cuello",
   "chest": "Pecho",
   "arm": "Brazo",
   "hand": "Mano",
   "belly": "Abdomen",
   "back": "Espalda/cóccix",
   "groin": "Ingle",
   "leg": "Pierna",
   "skin": "Piel",
   "whole": "Todo el cuerpo",
   "dna": "ADN"
  }
 },
 "ev": {
  "K": "Sólida",
  "H": "Hipótesis",
  "D": "Debatida",
  "M": "Mito"
 },
 "eras": {
  "fish": "Peces",
  "lobe": "Peces de aletas lobuladas",
  "tetra": "Tetrápodos/anfibios",
  "amniote": "Amniotas",
  "synapsid": "Sinápsidos",
  "mammal": "Mamíferos",
  "primate": "Primates",
  "ape": "Grandes simios",
  "hominin": "Homininos"
 },
 "items": {
  "goosebumps": {
   "n": "Piel de gallina",
   "why": "Los músculos erectores del pelo levantan el vello para retener calor y parecer más grandes. El vello humano es demasiado fino, así que el efecto se pierde.",
   "try": "Recuerda una canción que te ponga la piel de gallina."
  },
  "ear-muscle": {
   "n": "Músculos de la oreja",
   "why": "Los mamíferos orientan las orejas hacia los sonidos. Los músculos de la oreja humana aún se contraen hacia los sonidos.",
   "try": "Intenta mover las orejas frente a un espejo."
  },
  "plica": {
   "n": "Pliegue semilunar",
   "why": "Pliegue en el rincón del ojo, vestigio del tercer párpado (membrana nictitante) de aves, reptiles y gatos.",
   "try": "Mira el ángulo interno de tu ojo en un espejo."
  },
  "palmaris": {
   "n": "Palmar largo",
   "why": "Un músculo para trepar. Cerca del 15 % de las personas carece de él, con un agarre normal.",
   "try": "Junta el pulgar con el meñique y flexiona la muñeca: ¿se ve un tendón en el centro?"
  },
  "coccyx": {
   "n": "Cóccix",
   "why": "Cola perdida en los grandes simios (mutación en TBXT). Los embriones humanos aún tienen cola hasta la semana 8.",
   "try": "Palpa el extremo de tu columna."
  },
  "wisdom": {
   "n": "Muelas del juicio",
   "why": "Las mandíbulas se encogieron y los terceros molares no caben: crecen de lado o nunca salen."
  },
  "darwin-tubercle": {
   "n": "Tubérculo de Darwin",
   "why": "Protuberancia en el pliegue de la oreja, posible vestigio de una punta de oreja puntiaguda.",
   "try": "Palpa el borde superior de tu oreja."
  },
  "preauricular": {
   "n": "Fístula preauricular",
   "why": "Pequeño orificio delante de la oreja, vestigio de la fusión embrionaria de los arcos faríngeos (similares a branquias)."
  },
  "extra-nipple": {
   "n": "Pezones supernumerarios",
   "why": "Atavismo a lo largo de la línea mamaria, de la axila a la ingle; otros mamíferos tienen hileras de pezones."
  },
  "grasp": {
   "n": "Reflejo de prensión del bebé",
   "why": "Las crías de primates se aferran al pelaje de su madre. Los pies del bebé también se aferran."
  },
  "moro": {
   "n": "Reflejo de Moro",
   "why": "Los bebés sobresaltados abren los brazos y luego los cierran en abrazo, quizá para agarrarse a la madre. Otra teoría: una señal para que los carguen."
  },
  "blind-spot": {
   "n": "Punto ciego",
   "why": "La retina de los vertebrados está conectada al revés; el nervio la atraviesa. Los ojos del pulpo no tienen punto ciego.",
   "try": "Prueba del punto ciego: tapa un ojo y un punto desaparece."
  },
  "hiccup": {
   "n": "Hipo",
   "why": "El patrón nervioso se parece a la respiración con branquias y pulmones de un renacuajo (Straus 2003). Alternativa: un reflejo para expulsar el aire del estómago de un bebé lactante."
  },
  "phrenic": {
   "n": "Nervio del diafragma desde el cuello",
   "why": "Los músculos respiratorios se originaron en la región del cuello y descendieron; el nervio los siguió. Los problemas del diafragma se sienten en el hombro."
  },
  "choking": {
   "n": "Atragantamiento",
   "why": "Los pulmones surgieron del tubo digestivo de los peces de aletas lobuladas: la vía aérea y la del alimento se cruzan."
  },
  "hernia": {
   "n": "Hernia inguinal",
   "why": "Las gónadas de los peces están en el tórax; los testículos de los mamíferos descienden hacia afuera y dejan un trayecto débil."
  },
  "ossicles": {
   "n": "Huesecillos del oído",
   "why": "El martillo era el hueso articular y el yunque el cuadrado: la articulación de la mandíbula de antepasados parecidos a reptiles. El anillo que sostiene el tímpano era el hueso angular de la mandíbula. El estribo es aún más antiguo: la hiomandíbula de los peces, que se convirtió en la columela, otra historia. En el embrión el martillo crece del extremo posterior del cartílago de Meckel, todavía unido a la mandíbula, y luego se separa (teoría de Reichert–Gaupp: Reichert 1837, Gaupp 1913). Los fósiles Yanoconodon y Liaoconodon (~125 Ma) muestran la etapa intermedia: huesos del oído libres de la articulación pero aún unidos por cartílago de Meckel osificado. La separación probablemente evolucionó más de una vez."
  },
  "diving": {
   "n": "Reflejo de buceo",
   "why": "Con la cara en agua fría, el corazón se ralentiza automáticamente, como en los mamíferos marinos.",
   "try": "Salpícate la cara con agua fría y siente tu pulso."
  },
  "hypnic": {
   "n": "Sacudidas hípnicas",
   "why": "Posiblemente una alarma de caída de primates que dormían en los árboles."
  },
  "prune": {
   "n": "Dedos arrugados",
   "why": "Controlado por los nervios; posiblemente mejora el agarre en mojado."
  },
  "back-pain": {
   "n": "Dolor de espalda y rodillas",
   "why": "Una columna diseñada para cuatro patas, obligada a mantenerse erguida."
  },
  "vit-c": {
   "n": "Necesidad de vitamina C",
   "why": "El gen GULO está dañado, por eso podemos sufrir escorbuto. Los perros no."
  },
  "rln": {
   "n": "Nervio laríngeo recurrente",
   "why": "El nervio de la laringe baja al tórax, rodea la aorta y vuelve a subir: vestigio de las arterias branquiales. En la jirafa: ~4 m."
  },
  "plantaris": {
   "n": "Músculo plantar",
   "why": "Antes se veía como vestigio de pies prensiles; falta en ~4-22 % de las personas. Estudios recientes: podría tener función sensorial, no es vestigial."
  },
  "appendix": {
   "n": "Apéndice",
   "why": "Ciego reducido, pero con función inmunitaria. No es «inútil»."
  },
  "arches": {
   "n": "Arcos faríngeos embrionarios",
   "why": "Parecidos a branquias en la semana 4; se convierten en mandíbula, oído medio, laringe y tiroides."
  },
  "embryo-tail": {
   "n": "Cola embrionaria",
   "why": "Crece y luego se reduce hasta formar el cóccix."
  },
  "lanugo": {
   "n": "Lanugo",
   "why": "Vello fino que cubre al feto y se desprende antes del nacimiento."
  },
  "yolk": {
   "n": "Saco vitelino",
   "why": "Casi vacío; los genes de la vitelogenina (VIT) siguen en nuestro ADN, inactivos."
  },
  "olfactory": {
   "n": "Genes olfativos inactivos",
   "why": "~La mitad de los genes de receptores olfativos son pseudogenes."
  },
  "erv": {
   "n": "Virus antiguos en el ADN",
   "why": "~8 % del genoma son restos de retrovirus endógenos. La mayoría están muertos, pero algunos genes virales se reutilizaron: la sincitina construye la placenta y Arc (de un retroelemento parecido a un virus) lleva ARN entre neuronas para la memoria."
  },
  "male-nipple": {
   "n": "Pezones masculinos",
   "why": "No son un vestigio evolutivo: se forman antes de que se determine el sexo."
  },
  "tonsil": {
   "n": "Amígdalas",
   "why": "No son un vestigio evolutivo: son un órgano inmunitario activo."
  },
  "placenta": {
   "n": "Una placenta hecha con un gen de virus",
   "why": "El gen sincitina-1 viene del gen de envoltura (env) de un retrovirus que entró en el genoma de los primates hace ~25 millones de años. El virus lo usaba para fusionarse con las células; hoy fusiona las células de la placenta en una sola capa (el sincitiotrofoblasto) entre madre y feto."
  }
 }
},"fr":{
 "ui": {
  "title": "Vestiges évolutifs dans le corps humain",
  "sub": "Des traces de nos ancêtres que vous pouvez encore voir et sentir. Classées de la plus ancienne à la plus récente.",
  "try": "Essayez",
  "items": "éléments",
  "ma": "Ma",
  "allEv": "Toutes les preuves",
  "g": {
   "all": "Tous",
   "see": "Visibles",
   "feel": "Ressentis",
   "hidden": "Cachés",
   "embryo": "Embryon",
   "genome": "Génome",
   "myth": "Mythe"
  },
  "b": {
   "all": "Toutes les parties",
   "head": "Tête",
   "eye": "Œil",
   "ear": "Oreille",
   "mouth": "Bouche",
   "neck": "Cou",
   "chest": "Thorax",
   "arm": "Bras",
   "hand": "Main",
   "belly": "Abdomen",
   "back": "Dos/queue",
   "groin": "Aine",
   "leg": "Jambe",
   "skin": "Peau",
   "whole": "Corps entier",
   "dna": "ADN"
  }
 },
 "ev": {
  "K": "Solide",
  "H": "Hypothèse",
  "D": "Débattu",
  "M": "Mythe"
 },
 "eras": {
  "fish": "Poissons",
  "lobe": "Poissons à nageoires charnues",
  "tetra": "Tétrapodes/amphibiens",
  "amniote": "Amniotes",
  "synapsid": "Synapsides",
  "mammal": "Mammifères",
  "primate": "Primates",
  "ape": "Grands singes",
  "hominin": "Hominines"
 },
 "items": {
  "goosebumps": {
   "n": "Chair de poule",
   "why": "Les muscles arrecteurs des poils dressent le pelage pour retenir la chaleur et paraître plus gros. Les poils humains sont trop fins : l'effet est perdu.",
   "try": "Repensez à une chanson qui vous donne des frissons."
  },
  "ear-muscle": {
   "n": "Muscles de l'oreille",
   "why": "Les mammifères orientent leurs oreilles vers les sons. Les muscles de l'oreille humaine se contractent encore vers les sons.",
   "try": "Bougez vos oreilles devant un miroir."
  },
  "plica": {
   "n": "Repli semi-lunaire",
   "why": "Pli au coin de l'œil, vestige de la troisième paupière (membrane nictitante) des oiseaux, des reptiles et des chats.",
   "try": "Regardez le coin interne de votre œil dans un miroir."
  },
  "palmaris": {
   "n": "Muscle long palmaire",
   "why": "Un muscle de grimpeur. ~15 % des gens en sont dépourvus, sans perte de force de préhension.",
   "try": "Joignez le pouce et le petit doigt et fléchissez le poignet : voyez-vous un tendon central ?"
  },
  "coccyx": {
   "n": "Coccyx",
   "why": "Queue perdue chez les grands singes (mutation de TBXT). Les embryons humains ont encore une queue jusqu'à la semaine 8.",
   "try": "Sentez l'extrémité de votre colonne vertébrale."
  },
  "wisdom": {
   "n": "Dents de sagesse",
   "why": "Les mâchoires ont rétréci, les troisièmes molaires n'ont plus de place : elles poussent de travers ou n'émergent jamais."
  },
  "darwin-tubercle": {
   "n": "Tubercule de Darwin",
   "why": "Bosse sur le bord de l'oreille, peut-être le vestige d'une pointe d'oreille.",
   "try": "Palpez le bord supérieur de votre oreille."
  },
  "preauricular": {
   "n": "Fistule préauriculaire",
   "why": "Minuscule orifice devant l'oreille, vestige de la fusion des arcs pharyngiens (semblables à des branchies) de l'embryon."
  },
  "extra-nipple": {
   "n": "Mamelons surnuméraires",
   "why": "Atavisme le long de la ligne mammaire, de l'aisselle à l'aine ; les autres mammifères ont plusieurs rangées de mamelons."
  },
  "grasp": {
   "n": "Réflexe de préhension du nourrisson",
   "why": "Les bébés primates s'accrochent au pelage de leur mère. Les pieds du bébé agrippent aussi."
  },
  "moro": {
   "n": "Réflexe de Moro",
   "why": "Surpris, le bébé écarte les bras puis les referme, peut-être pour s'agripper à sa mère. Autre hypothèse : un signal pour être pris dans les bras."
  },
  "blind-spot": {
   "n": "Tache aveugle",
   "why": "La rétine des vertébrés est câblée à l'envers ; le nerf la traverse. L'œil de la pieuvre n'a pas de tache aveugle.",
   "try": "Test de la tache aveugle : couvrez un œil, un point disparaît."
  },
  "hiccup": {
   "n": "Hoquet",
   "why": "Le circuit nerveux ressemble à la respiration par branchies et poumons du têtard (Straus 2003). Autre hypothèse : un réflexe pour expulser l'air de l'estomac du nourrisson allaité."
  },
  "phrenic": {
   "n": "Nerf du diaphragme issu du cou",
   "why": "Les muscles respiratoires sont nés dans la région du cou puis sont descendus ; le nerf a suivi. Les problèmes de diaphragme se ressentent dans l'épaule."
  },
  "choking": {
   "n": "Fausse route",
   "why": "Les poumons sont issus du tube digestif des poissons à nageoires charnues : les voies aériennes et alimentaires se croisent."
  },
  "hernia": {
   "n": "Hernie inguinale",
   "why": "Chez les poissons, les gonades sont dans le thorax ; chez les mammifères, les testicules descendent à l'extérieur, laissant un passage fragile."
  },
  "ossicles": {
   "n": "Osselets de l'oreille",
   "why": "Le marteau était l'os articulaire et l'enclume le carré : l'articulation de la mâchoire d'ancêtres proches des reptiles. L'anneau qui tient le tympan était l'os angulaire de la mâchoire inférieure. L'étrier est encore plus ancien : l'hyomandibulaire des poissons, devenu columelle, une autre histoire. Dans l'embryon, le marteau naît de l'extrémité arrière du cartilage de Meckel, encore attaché à la mâchoire, puis s'en détache (théorie de Reichert–Gaupp : Reichert 1837, Gaupp 1913). Les fossiles Yanoconodon et Liaoconodon (~125 Ma) montrent l'étape intermédiaire : osselets libérés de l'articulation mais encore reliés par un cartilage de Meckel ossifié. Ce détachement est probablement apparu plus d'une fois."
  },
  "diving": {
   "n": "Réflexe de plongée",
   "why": "Visage dans l'eau froide : le cœur ralentit automatiquement, comme chez les mammifères marins.",
   "try": "Aspergez-vous le visage d'eau froide et sentez votre pouls."
  },
  "hypnic": {
   "n": "Sursauts d'endormissement",
   "why": "Peut-être une alarme de chute héritée des primates qui dormaient dans les arbres."
  },
  "prune": {
   "n": "Doigts fripés",
   "why": "Contrôlé par les nerfs ; améliore peut-être la prise sur surface mouillée."
  },
  "back-pain": {
   "n": "Douleurs au dos et aux genoux",
   "why": "Une colonne conçue pour quatre pattes, forcée à la station debout."
  },
  "vit-c": {
   "n": "Besoin de vitamine C",
   "why": "Le gène GULO est défectueux, d'où le risque de scorbut. Pas chez le chien."
  },
  "rln": {
   "n": "Nerf laryngé récurrent",
   "why": "Le nerf du larynx descend dans le thorax, contourne l'aorte et remonte : vestige des artères branchiales. Chez la girafe : ~4 m."
  },
  "plantaris": {
   "n": "Muscle plantaire grêle",
   "why": "Longtemps vu comme un reste de pied préhensile ; absent chez ~4 à 22 % des gens. Études récentes : il pourrait avoir un rôle sensoriel, il n'est pas vestigial."
  },
  "appendix": {
   "n": "Appendice",
   "why": "Cæcum atrophié, mais doté d'un rôle immunitaire. Pas « inutile »."
  },
  "arches": {
   "n": "Arcs pharyngiens embryonnaires",
   "why": "Semblables à des branchies à la semaine 4 ; ils deviennent la mâchoire, l'oreille moyenne, le larynx et la thyroïde."
  },
  "embryo-tail": {
   "n": "Queue embryonnaire",
   "why": "Elle pousse puis régresse pour former le coccyx."
  },
  "lanugo": {
   "n": "Lanugo",
   "why": "Fin duvet qui recouvre le fœtus, perdu avant la naissance."
  },
  "yolk": {
   "n": "Vésicule vitelline",
   "why": "Presque vide ; les gènes du vitellus (VIT) restent dans notre ADN, inactivés."
  },
  "olfactory": {
   "n": "Gènes de l'odorat éteints",
   "why": "~La moitié des gènes de récepteurs olfactifs sont des pseudogènes."
  },
  "erv": {
   "n": "Virus anciens dans l'ADN",
   "why": "~8 % du génome est constitué de restes de rétrovirus endogènes. La plupart sont morts, mais certains gènes viraux ont été recyclés : la syncytine construit le placenta, et Arc (issu d'un rétroélément proche des virus) transporte de l'ARN entre neurones pour la mémoire."
  },
  "male-nipple": {
   "n": "Mamelons masculins",
   "why": "Pas un vestige évolutif : ils se forment avant la détermination du sexe."
  },
  "tonsil": {
   "n": "Amygdales",
   "why": "Pas un vestige évolutif : organe immunitaire actif."
  },
  "placenta": {
   "n": "Un placenta fait d'un gène de virus",
   "why": "Le gène syncytine-1 vient du gène d'enveloppe (env) d'un rétrovirus entré dans le génome des primates il y a ~25 millions d'années. Le virus s'en servait pour fusionner avec les cellules ; aujourd'hui il fusionne les cellules du placenta en une seule couche (le syncytiotrophoblaste) entre la mère et le fœtus."
  }
 }
}
,"ja":{
 "ui": {
  "title": "人体に残る進化の名残",
  "sub": "今も見て、感じられる祖先のなごり。古い順に並べています。",
  "try": "試してみよう",
  "items": "件",
  "ma": "百万年前",
  "allEv": "すべての根拠",
  "g": {
   "all": "すべて",
   "see": "見える",
   "feel": "感じる",
   "hidden": "隠れた",
   "embryo": "胚",
   "genome": "ゲノム",
   "myth": "俗説"
  },
  "b": {
   "all": "すべての部位",
   "head": "頭",
   "eye": "目",
   "ear": "耳",
   "mouth": "口",
   "neck": "首",
   "chest": "胸",
   "arm": "腕",
   "hand": "手",
   "belly": "腹",
   "back": "背中・尾骨",
   "groin": "鼠径部",
   "leg": "脚",
   "skin": "皮膚",
   "whole": "全身",
   "dna": "DNA"
  }
 },
 "ev": {
  "K": "有力",
  "H": "仮説",
  "D": "議論中",
  "M": "俗説"
 },
 "eras": {
  "fish": "魚類",
  "lobe": "肉鰭類",
  "tetra": "四肢動物・両生類",
  "amniote": "羊膜類",
  "synapsid": "単弓類",
  "mammal": "哺乳類",
  "primate": "霊長類",
  "ape": "大型類人猿",
  "hominin": "ヒト族"
 },
 "items": {
  "goosebumps": {
   "n": "鳥肌",
   "why": "立毛筋が体毛を立たせ、熱を保ち、体を大きく見せていました。ヒトの体毛は細すぎて、この効果は失われています。",
   "try": "鳥肌が立つような曲を思い出してみましょう。"
  },
  "ear-muscle": {
   "n": "耳の筋肉",
   "why": "哺乳類は音のほうへ耳を向けます。ヒトの耳の筋肉も、音に反応して今もぴくりと動きます。",
   "try": "鏡を見ながら耳を動かしてみましょう。"
  },
  "plica": {
   "n": "半月ひだ",
   "why": "目頭にあるひだで、鳥類・爬虫類・ネコ類の第三のまぶた(瞬膜)の名残です。",
   "try": "鏡で目頭を見てみましょう。"
  },
  "palmaris": {
   "n": "長掌筋",
   "why": "木登りに使われた筋肉です。約15%の人にはありませんが、握力は正常です。",
   "try": "親指と小指をくっつけて手首を曲げると、中央に腱が浮き出ますか?"
  },
  "coccyx": {
   "n": "尾骨",
   "why": "大型類人猿では尾が失われました(TBXT変異)。ヒトの胚も8週目までは尾をもっています。",
   "try": "背骨の先端を触ってみましょう。"
  },
  "wisdom": {
   "n": "親知らず",
   "why": "顎が小さくなり、第三大臼歯が収まりません。横向きに生えたり、生えてこなかったりします。"
  },
  "darwin-tubercle": {
   "n": "ダーウィン結節",
   "why": "耳の縁にある小さな突起で、とがった耳の先の名残と考えられます。",
   "try": "耳の上の縁を触ってみましょう。"
  },
  "preauricular": {
   "n": "耳前瘻孔",
   "why": "耳の前にある小さなくぼみで、胚の咽頭弓(鰓に似た構造)が癒合する際の名残です。"
  },
  "extra-nipple": {
   "n": "副乳",
   "why": "わきの下から鼠径部へ続くミルクラインに沿って現れる先祖返りです。ほかの哺乳類には乳首が列になって並びます。"
  },
  "grasp": {
   "n": "乳児の把握反射",
   "why": "霊長類の赤ちゃんは母親の毛にしがみつきます。ヒトの赤ちゃんは足でもつかみます。"
  },
  "moro": {
   "n": "モロー反射",
   "why": "驚いた赤ちゃんは腕を広げてから抱きつく動作をします。母親にしがみつくためとも考えられ、抱き上げてもらうための合図という説もあります。"
  },
  "blind-spot": {
   "n": "盲点",
   "why": "脊椎動物の網膜は配線が逆向きで、神経が網膜を貫いています。タコの目には盲点がありません。",
   "try": "盲点テスト:片目を隠すと、点が見えなくなります。"
  },
  "hiccup": {
   "n": "しゃっくり",
   "why": "神経の働き方が、オタマジャクシの鰓と肺による呼吸に似ています(Straus 2003)。別の説では、授乳中の赤ちゃんの胃から空気を出す反射とされます。"
  },
  "phrenic": {
   "n": "首から出る横隔神経",
   "why": "呼吸の筋肉はもともと首の領域で生じ、下へ移動しました。神経もそれに従いました。横隔膜の不調は肩に感じられます。"
  },
  "choking": {
   "n": "誤嚥",
   "why": "肺は肉鰭類の消化管から生じたため、気道と食べ物の通り道が交差しています。"
  },
  "hernia": {
   "n": "鼠径ヘルニア",
   "why": "魚類の生殖腺は胸の近くにあります。哺乳類の精巣は体外へ下降し、弱い通り道が残ります。"
  },
  "ossicles": {
   "n": "耳小骨",
   "why": "ツチ骨はもと関節骨、キヌタ骨はもと方形骨で、爬虫類に似た祖先のあご関節でした。鼓膜を支える輪は下あごの角骨でした。アブミ骨はさらに古く、魚の舌顎骨が耳小柱になったもので、別の話です。胚ではツチ骨がメッケル軟骨の後端から育ち、あごにつながったまま、のちに離れます(ライヘルト–ガウプ説:ライヘルト1837年、ガウプ1913年)。ヤノコノドンとリャオコノドンの化石(約1億2500万年前)は中間段階を示します:耳の骨はあご関節から離れていますが、骨化したメッケル軟骨でまだつながっています。この分離はおそらく複数回起きました。"
  },
  "diving": {
   "n": "潜水反射",
   "why": "冷たい水に顔をつけると、海生哺乳類と同じように心拍が自動的に遅くなります。",
   "try": "冷たい水を顔にかけて、脈を感じてみましょう。"
  },
  "hypnic": {
   "n": "ジャーキング(入眠時ひきつけ)",
   "why": "木の上で眠っていた霊長類の、落下に対する警報かもしれません。"
  },
  "prune": {
   "n": "ふやけた指",
   "why": "神経によって制御されており、濡れたときの握りやすさを高める可能性があります。"
  },
  "back-pain": {
   "n": "腰痛とひざの痛み",
   "why": "四足歩行向きの背骨を、直立させたためです。"
  },
  "vit-c": {
   "n": "ビタミンCが必要なこと",
   "why": "GULO遺伝子が壊れているため、壊血病になることがあります。イヌはなりません。"
  },
  "rln": {
   "n": "反回神経",
   "why": "声帯の神経は胸まで下り、大動脈を回って戻ってきます。鰓の動脈の名残です。キリンでは約4 mにもなります。"
  },
  "plantaris": {
   "n": "足底筋",
   "why": "かつては物をつかむ足の名残と見られていました。約4〜22%の人にはありません。新しい研究では感覚の役割をもつ可能性があり、退化器官ではないとされます。"
  },
  "appendix": {
   "n": "虫垂",
   "why": "縮んだ盲腸ですが、免疫の役割があります。「無用」ではありません。"
  },
  "arches": {
   "n": "胚の咽頭弓",
   "why": "4週目には鰓のような形をしており、顎、中耳、喉頭、甲状腺になります。"
  },
  "embryo-tail": {
   "n": "胚の尾",
   "why": "伸びたあと縮み、尾骨になります。"
  },
  "lanugo": {
   "n": "胎毛",
   "why": "胎児を覆う細い毛で、出生前に抜け落ちます。"
  },
  "yolk": {
   "n": "卵黄嚢",
   "why": "ほぼ空っぽです。卵黄の遺伝子(VIT)は壊れた状態でDNAに残っています。"
  },
  "olfactory": {
   "n": "機能しない嗅覚遺伝子",
   "why": "嗅覚受容体遺伝子の~半数は偽遺伝子です。"
  },
  "erv": {
   "n": "DNAの中の古代ウイルス",
   "why": "ゲノムの~8%は内在性レトロウイルスの名残です。多くは働きませんが、一部のウイルス遺伝子は再利用されています。シンシチンは胎盤をつくり、Arc(ウイルスに似たレトロエレメント由来)は記憶のために神経細胞間でRNAを運びます。"
  },
  "male-nipple": {
   "n": "男性の乳首",
   "why": "進化の名残ではありません。性が決まる前に形成されます。"
  },
  "tonsil": {
   "n": "扁桃",
   "why": "進化の名残ではありません。活発に働く免疫器官です。"
  },
  "placenta": {
   "n": "ウイルス遺伝子でできた胎盤",
   "why": "シンシチン-1遺伝子は、約2500万年前に霊長類のゲノムに入ったレトロウイルスのエンベロープ(env)遺伝子に由来します。ウイルスは細胞と融合するために使っていました。今は胎盤の細胞を融合させ、母と胎児の間の一枚の層(合胞体栄養膜)をつくります。"
  }
 }
},"zh":{
 "ui": {
  "title": "人体中的进化遗迹",
  "sub": "祖先留下的痕迹,你至今仍能看到和感受到。按年代由远及近排列。",
  "try": "试一试",
  "items": "项",
  "ma": "百万年前",
  "allEv": "全部证据",
  "g": {
   "all": "全部",
   "see": "可见",
   "feel": "可感",
   "hidden": "隐藏",
   "embryo": "胚胎",
   "genome": "基因组",
   "myth": "误区"
  },
  "b": {
   "all": "全部部位",
   "head": "头部",
   "eye": "眼睛",
   "ear": "耳朵",
   "mouth": "口腔",
   "neck": "颈部",
   "chest": "胸部",
   "arm": "手臂",
   "hand": "手",
   "belly": "腹部",
   "back": "背部/尾骨",
   "groin": "腹股沟",
   "leg": "腿",
   "skin": "皮肤",
   "whole": "全身",
   "dna": "DNA"
  }
 },
 "ev": {
  "K": "证据充分",
  "H": "假说",
  "D": "有争议",
  "M": "误区"
 },
 "eras": {
  "fish": "鱼类",
  "lobe": "肉鳍鱼",
  "tetra": "四足动物/两栖动物",
  "amniote": "羊膜动物",
  "synapsid": "合弓类",
  "mammal": "哺乳动物",
  "primate": "灵长类",
  "ape": "大猿",
  "hominin": "人族"
 },
 "items": {
  "goosebumps": {
   "n": "鸡皮疙瘩",
   "why": "立毛肌会竖起体毛,以保暖并让身体显得更大。人的体毛太细,这种效果已经消失。",
   "try": "回想一首让你起鸡皮疙瘩的歌。"
  },
  "ear-muscle": {
   "n": "耳肌",
   "why": "哺乳动物会把耳朵转向声音来源。人的耳肌听到声音时仍会抽动。",
   "try": "对着镜子试着动一动耳朵。"
  },
  "plica": {
   "n": "半月襞",
   "why": "眼角的一道皱褶,是鸟类、爬行动物和猫的第三眼睑(瞬膜)的残迹。",
   "try": "对着镜子看看眼睛的内眼角。"
  },
  "palmaris": {
   "n": "掌长肌",
   "why": "一块攀爬用的肌肉。约15%的人没有它,握力依然正常。",
   "try": "拇指与小指相碰并屈腕:中间有一根肌腱吗?"
  },
  "coccyx": {
   "n": "尾骨",
   "why": "大猿失去了尾巴(TBXT突变)。人类胚胎直到第8周仍有尾巴。",
   "try": "摸一摸脊柱末端。"
  },
  "wisdom": {
   "n": "智齿",
   "why": "颌骨变小,第三磨牙放不下:它们会长歪,或根本长不出来。"
  },
  "darwin-tubercle": {
   "n": "达尔文结节",
   "why": "耳廓边缘的小突起,可能是尖耳尖的残迹。",
   "try": "摸一摸耳朵的上缘。"
  },
  "preauricular": {
   "n": "耳前瘘管",
   "why": "耳前的小凹坑,是胚胎期咽弓(类似鳃弓)融合留下的痕迹。"
  },
  "extra-nipple": {
   "n": "多余乳头",
   "why": "沿腋下到腹股沟的乳线出现的返祖现象;其他哺乳动物有成排的乳头。"
  },
  "grasp": {
   "n": "婴儿抓握反射",
   "why": "灵长类幼崽会抓住母亲的毛。人类婴儿的脚也会抓握。"
  },
  "moro": {
   "n": "莫罗反射",
   "why": "受惊的婴儿会先张开双臂再抱拢,可能是为了抓住母亲。另一种说法:这是求抱的信号。"
  },
  "blind-spot": {
   "n": "盲点",
   "why": "脊椎动物的视网膜“装反了”,视神经从中穿过。章鱼的眼睛没有盲点。",
   "try": "盲点测试:遮住一只眼,一个点会消失。"
  },
  "hiccup": {
   "n": "打嗝",
   "why": "其神经模式类似蝌蚪的鳃与肺呼吸(Straus 2003)。另一种解释:这是排出哺乳婴儿胃中空气的反射。"
  },
  "phrenic": {
   "n": "来自颈部的膈神经",
   "why": "呼吸肌起源于颈部区域后来下移,神经也随之下行。膈肌的问题会表现为肩部疼痛。"
  },
  "choking": {
   "n": "呛噎",
   "why": "肺由肉鳍鱼的消化管长出:气道与食物通道交叉。"
  },
  "hernia": {
   "n": "腹股沟疝",
   "why": "鱼的生殖腺位于胸腔;哺乳动物的睾丸下降到体外,留下一条薄弱的通道。"
  },
  "ossicles": {
   "n": "听小骨",
   "why": "锤骨曾是关节骨,砧骨曾是方骨:它们是类爬行动物祖先的颌关节。支撑鼓膜的骨环曾是下颌的隅骨。镫骨更古老:它来自鱼类的舌颌骨,后来成为耳柱骨,这是另一个故事。在胚胎中,锤骨从麦克尔软骨的后端长出,起初仍连着下颌,之后才分离(赖歇特–高普理论:赖歇特1837年,高普1913年)。燕尖齿兽和辽尖齿兽化石(约1.25亿年前)展示了中间阶段:耳骨已脱离颌关节,但仍通过骨化的麦克尔软骨相连。这种分离可能不止一次独立演化。"
  },
  "diving": {
   "n": "潜水反射",
   "why": "脸浸入冷水时,心率会自动变慢,和海洋哺乳动物一样。",
   "try": "用冷水拍脸,感受一下脉搏。"
  },
  "hypnic": {
   "n": "入睡抽动",
   "why": "可能是在树上睡觉的灵长类留下的坠落警报。"
  },
  "prune": {
   "n": "泡水起皱的手指",
   "why": "由神经控制;可能有助于增强湿滑时的抓握。"
  },
  "back-pain": {
   "n": "腰背和膝盖疼痛",
   "why": "为四足行走而构造的脊柱被迫直立。"
  },
  "vit-c": {
   "n": "需要维生素C",
   "why": "GULO基因已失效,所以我们会得坏血病。狗则不会。"
  },
  "rln": {
   "n": "喉返神经",
   "why": "喉部神经先下行到胸腔,绕过主动脉再折返向上:这是鳃动脉的遗留。长颈鹿的这条神经约4米。"
  },
  "plantaris": {
   "n": "跖肌",
   "why": "曾被视为抓握足的遗迹;约4-22%的人没有它。新研究认为它可能有感觉功能,并非退化器官。"
  },
  "appendix": {
   "n": "阑尾",
   "why": "是缩小的盲肠,但具有免疫功能。并非“无用”。"
  },
  "arches": {
   "n": "胚胎咽弓",
   "why": "第4周时类似鳃;之后发育为下颌、中耳、喉和甲状腺。"
  },
  "embryo-tail": {
   "n": "胚胎尾巴",
   "why": "先长出,然后缩短成尾骨。"
  },
  "lanugo": {
   "n": "胎毛",
   "why": "覆盖胎儿的细软毛发,出生前脱落。"
  },
  "yolk": {
   "n": "卵黄囊",
   "why": "几乎是空的;卵黄基因(VIT)仍留在我们的DNA中,但已失效。"
  },
  "olfactory": {
   "n": "失效的嗅觉基因",
   "why": "约一半的气味受体基因是假基因。"
  },
  "erv": {
   "n": "DNA中的古老病毒",
   "why": "约8%的基因组是内源性逆转录病毒的残余。大多数已失活,但一些病毒基因被重新利用:合胞素(syncytin)构建胎盘,Arc(来自类病毒逆转录元件)在神经元之间传递RNA,参与记忆。"
  },
  "male-nipple": {
   "n": "男性乳头",
   "why": "并非进化遗迹:它们在性别决定之前就已形成。"
  },
  "tonsil": {
   "n": "扁桃体",
   "why": "并非进化遗迹:是活跃的免疫器官。"
  },
  "placenta": {
   "n": "由病毒基因构建的胎盘",
   "why": "合胞素-1(syncytin-1)基因来自一种逆转录病毒的包膜(env)基因,约2500万年前进入灵长类基因组。病毒曾用它与细胞融合;如今它把胎盘细胞融合成母亲与胎儿之间的一层(合体滋养层)。"
  }
 }
},};
const MEDIA={"goosebumps":{"v":[["-EA2eWZuYDs","The Science of Goosebumps and Music Chills","AsapSCIENCE","1:56"],["rFxu7NEoKC8","Proof of evolution that you can find on your body","Vox","3:55"]],"w":{"en":"https://en.wikipedia.org/wiki/Goose_bumps","id":"https://id.wikipedia.org/wiki/Merinding","zh":"https://zh.wikipedia.org/wiki/%E9%9B%9E%E7%9A%AE%E7%96%99%E7%98%A9","ja":"https://ja.wikipedia.org/wiki/%E9%B3%A5%E8%82%8C","es":"https://es.wikipedia.org/wiki/Piloerecci%C3%B3n","fr":"https://fr.wikipedia.org/wiki/Chair_de_poule","ar":"https://ar.wikipedia.org/wiki/%D9%82%D8%B4%D8%B9%D8%B1%D9%8A%D8%B1%D8%A9_%D8%A7%D9%84%D8%AC%D9%84%D8%AF"},"wt":"Goose bumps"},"ear-muscle":{"v":[["rFxu7NEoKC8","Proof of evolution that you can find on your body","Vox","3:55"]],"w":{"en":"https://en.wikipedia.org/wiki/Outer_ear","zh":"https://zh.wikipedia.org/wiki/%E5%A4%96%E8%80%B3","ja":"https://ja.wikipedia.org/wiki/%E5%A4%96%E8%80%B3","es":"https://es.wikipedia.org/wiki/O%C3%ADdo_externo","fr":"https://fr.wikipedia.org/wiki/Oreille_externe","ar":"https://ar.wikipedia.org/wiki/%D8%A3%D8%B0%D9%86_%D8%AE%D8%A7%D8%B1%D8%AC%D9%8A%D8%A9"},"wt":"Outer ear"},"plica":{"v":[["d37SBsPB7sk","Why do humans have a third eyelid?","TED-Ed","4:36"]],"w":{"en":"https://en.wikipedia.org/wiki/Plica_semilunaris_of_conjunctiva","id":"https://id.wikipedia.org/wiki/Plica_semilunaris_dari_konjungtiva","es":"https://es.wikipedia.org/wiki/Plica_semilunaris","fr":"https://fr.wikipedia.org/wiki/Pli_semi-lunaire_de_la_conjonctive","ar":"https://ar.wikipedia.org/wiki/%D8%AB%D9%86%D9%8A%D8%A9_%D8%A7%D9%84%D9%85%D9%84%D8%AA%D8%AD%D9%85%D8%A9_%D8%A7%D9%84%D9%87%D9%84%D8%A7%D9%84%D9%8A%D8%A9"},"wt":"Plica semilunaris of conjunctiva"},"palmaris":{"v":[["rFxu7NEoKC8","Proof of evolution that you can find on your body","Vox","3:55"]],"w":{"en":"https://en.wikipedia.org/wiki/Palmaris_longus_muscle","zh":"https://zh.wikipedia.org/wiki/%E6%8E%8C%E9%95%B7%E8%82%8C","ja":"https://ja.wikipedia.org/wiki/%E9%95%B7%E6%8E%8C%E7%AD%8B","es":"https://es.wikipedia.org/wiki/M%C3%BAsculo_palmar_largo","fr":"https://fr.wikipedia.org/wiki/Muscle_long_palmaire","ar":"https://ar.wikipedia.org/wiki/%D8%B9%D8%B6%D9%84%D8%A9_%D8%B1%D8%A7%D8%AD%D9%8A%D8%A9_%D8%B7%D9%88%D9%8A%D9%84%D8%A9"},"wt":"Palmaris longus muscle"},"coccyx":{"v":[["sEbhNu-nsG8","How Humans Lost Their Tails","HHMI BioInteractive","4:00"],["rFxu7NEoKC8","Proof of evolution that you can find on your body","Vox","3:55"]],"w":{"en":"https://en.wikipedia.org/wiki/Coccyx","id":"https://id.wikipedia.org/wiki/Tulang_ekor","zh":"https://zh.wikipedia.org/wiki/%E5%B0%BE%E9%AA%A8","ja":"https://ja.wikipedia.org/wiki/%E5%B0%BE%E9%AA%A8","es":"https://es.wikipedia.org/wiki/Coxis","fr":"https://fr.wikipedia.org/wiki/Coccyx","ar":"https://ar.wikipedia.org/wiki/%D8%B9%D8%B5%D8%B9%D8%B5"},"wt":"Coccyx"},"wisdom":{"v":[["pjIyR44Da3s","Why Do We (Still) Have Wisdom Teeth?","SciShow","7:01"]],"w":{"en":"https://en.wikipedia.org/wiki/Wisdom_tooth","id":"https://id.wikipedia.org/wiki/Gigi_bungsu","zh":"https://zh.wikipedia.org/wiki/%E6%99%BA%E9%BD%BF","ja":"https://ja.wikipedia.org/wiki/%E8%A6%AA%E7%9F%A5%E3%82%89%E3%81%9A","es":"https://es.wikipedia.org/wiki/Muela_del_juicio","fr":"https://fr.wikipedia.org/wiki/Dent_de_sagesse","ar":"https://ar.wikipedia.org/wiki/%D8%B6%D8%B1%D8%B3_%D8%A7%D9%84%D8%B9%D9%82%D9%84"},"wt":"Wisdom tooth"},"darwin-tubercle":{"v":[],"w":{"en":"https://en.wikipedia.org/wiki/Darwin's_tubercle","zh":"https://zh.wikipedia.org/wiki/%E8%BE%BE%E5%B0%94%E6%96%87%E7%82%B9","es":"https://es.wikipedia.org/wiki/Tub%C3%A9rculo_de_Darwin","fr":"https://fr.wikipedia.org/wiki/Tubercule_de_Darwin","ar":"https://ar.wikipedia.org/wiki/%D9%86%D8%AA%D9%88%D8%A1_%D8%AF%D8%A7%D8%B1%D9%88%D9%86"},"wt":"Darwin's tubercle"},"preauricular":{"v":[["ndvJjqJUpDk","Explaining a preauricular sinus","Doctor O'Donovan","3:02"]],"w":{"en":"https://en.wikipedia.org/wiki/Preauricular_sinus_and_cyst","zh":"https://zh.wikipedia.org/wiki/%E8%80%B3%E5%89%8D%E7%98%BB%E7%AE%A1","ja":"https://ja.wikipedia.org/wiki/%E5%85%88%E5%A4%A9%E6%80%A7%E8%80%B3%E7%98%BB%E5%AD%94","es":"https://es.wikipedia.org/wiki/Seno_y_quiste_preauricular","fr":"https://fr.wikipedia.org/wiki/Sinus_pr%C3%A9auriculaire","ar":"https://ar.wikipedia.org/wiki/%D9%83%D9%8A%D8%B3_%D9%88%D8%AC%D9%8A%D8%A8_%D8%A3%D9%85%D8%A7%D9%85_%D8%A7%D9%84%D8%A3%D8%B0%D9%86"},"wt":"Preauricular sinus and cyst"},"extra-nipple":{"v":[["w52wbLnX824","This Is Why Some People Have Extra Nipples","Seeker","2:52"]],"w":{"en":"https://en.wikipedia.org/wiki/Supernumerary_nipple","zh":"https://zh.wikipedia.org/wiki/%E5%A4%9A%E4%B9%B3%E9%A0%AD%E7%97%87","ja":"https://ja.wikipedia.org/wiki/%E5%89%AF%E4%B9%B3","es":"https://es.wikipedia.org/wiki/Politelia","fr":"https://fr.wikipedia.org/wiki/Polyth%C3%A9lie","ar":"https://ar.wikipedia.org/wiki/%D8%AD%D9%84%D9%85%D8%A9_%D8%B2%D8%A7%D8%A6%D8%AF%D8%A9"},"wt":"Supernumerary nipple"},"grasp":{"v":[["rFxu7NEoKC8","Proof of evolution that you can find on your body","Vox","3:55"]],"w":{"en":"https://en.wikipedia.org/wiki/Palmar_grasp_reflex","zh":"https://zh.wikipedia.org/wiki/%E8%BE%BE%E5%B0%94%E6%96%87%E5%8F%8D%E5%B0%84","es":"https://es.wikipedia.org/wiki/Reflejo_de_prensi%C3%B3n","fr":"https://fr.wikipedia.org/wiki/R%C3%A9flexe_de_pr%C3%A9hension","ar":"https://ar.wikipedia.org/wiki/%D9%85%D9%86%D8%B9%D9%83%D8%B3_%D8%A7%D9%84%D9%82%D8%A8%D8%B6"},"wt":"Palmar grasp reflex"},"moro":{"v":[["61wM8ot8Vao","What Is the Moro Reflex?","Cleveland Clinic","1:32"]],"w":{"en":"https://en.wikipedia.org/wiki/Moro_reflex","zh":"https://zh.wikipedia.org/wiki/%E8%8E%AB%E7%BD%97%E6%B0%8F%E5%8F%8D%E5%B0%84","ja":"https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%AD%E5%8F%8D%E5%B0%84","es":"https://es.wikipedia.org/wiki/Reflejo_de_Moro","fr":"https://fr.wikipedia.org/wiki/R%C3%A9flexe_de_Moro","ar":"https://ar.wikipedia.org/wiki/%D8%B1%D8%AF_%D9%81%D8%B9%D9%84_%D9%85%D9%88%D8%B1%D9%88"},"wt":"Moro reflex"},"blind-spot":{"v":[["qrKZBh8BL_U","The evolution of the human eye","TED-Ed","4:43"]],"w":{"en":"https://en.wikipedia.org/wiki/Blind_spot_(vision)","id":"https://id.wikipedia.org/wiki/Titik_buta_(penglihatan)","zh":"https://zh.wikipedia.org/wiki/%E7%9B%B2%E9%BB%9E_(%E7%9C%BC)","ja":"https://ja.wikipedia.org/wiki/%E7%9B%B2%E7%82%B9","es":"https://es.wikipedia.org/wiki/Punto_ciego","fr":"https://fr.wikipedia.org/wiki/Point_aveugle","ar":"https://ar.wikipedia.org/wiki/%D9%86%D9%82%D8%B7%D8%A9_%D8%B9%D9%85%D9%8A%D8%A7%D8%A1_(%D8%B1%D8%A4%D9%8A%D8%A9)"},"wt":"Blind spot (vision)"},"hiccup":{"v":[["-AdQLkUkui8","Why do we hiccup?","TED-Ed","4:50"]],"w":{"en":"https://en.wikipedia.org/wiki/Hiccup","id":"https://id.wikipedia.org/wiki/Cegukan","zh":"https://zh.wikipedia.org/wiki/%E6%89%93%E5%97%9D","ja":"https://ja.wikipedia.org/wiki/%E3%81%97%E3%82%83%E3%81%A3%E3%81%8F%E3%82%8A","es":"https://es.wikipedia.org/wiki/Hipo","fr":"https://fr.wikipedia.org/wiki/Hoquet","ar":"https://ar.wikipedia.org/wiki/%D9%81%D9%88%D8%A7%D9%82"},"wt":"Hiccup"},"phrenic":{"v":[["qiecZveYhjs","Your Inner Fish: Neil Shubin - Conversations with History","University of California Television (UCTV)","51:22"]],"w":{"en":"https://en.wikipedia.org/wiki/Phrenic_nerve","zh":"https://zh.wikipedia.org/wiki/%E8%86%88%E7%A5%9E%E7%BB%8F","ja":"https://ja.wikipedia.org/wiki/%E6%A8%AA%E9%9A%94%E7%A5%9E%E7%B5%8C","es":"https://es.wikipedia.org/wiki/Nervio_fr%C3%A9nico","fr":"https://fr.wikipedia.org/wiki/Nerf_phr%C3%A9nique","ar":"https://ar.wikipedia.org/wiki/%D8%B9%D8%B5%D8%A8_%D8%AD%D8%AC%D8%A7%D8%A8%D9%8A"},"wt":"Phrenic nerve"},"choking":{"v":[["pEDlFb-LNYk","Why Do We Choke On Our Spit?","SciShow","5:24"]],"w":{"en":"https://en.wikipedia.org/wiki/Choking","id":"https://id.wikipedia.org/wiki/Tersedak","zh":"https://zh.wikipedia.org/wiki/%E7%95%B0%E7%89%A9%E6%B0%A3%E9%81%93%E9%98%BB%E5%A1%9E","es":"https://es.wikipedia.org/wiki/Atragantamiento","fr":"https://fr.wikipedia.org/wiki/%C3%89touffement","ar":"https://ar.wikipedia.org/wiki/%D8%B4%D8%B1%D9%82%D8%A9"},"wt":"Choking"},"hernia":{"v":[["jYulXTyHZLU","Your Inner Fish Revisited: New Insights into Our Fishy Past","Harvard Museum of Natural History","48:41"]],"w":{"en":"https://en.wikipedia.org/wiki/Inguinal_hernia","id":"https://id.wikipedia.org/wiki/Hernia_inguinalis","zh":"https://zh.wikipedia.org/wiki/%E8%85%B9%E8%82%A1%E6%B2%9F%E7%96%9D","ja":"https://ja.wikipedia.org/wiki/%E9%BC%A0%E5%BE%84%E3%83%98%E3%83%AB%E3%83%8B%E3%82%A2","es":"https://es.wikipedia.org/wiki/Hernia_inguinal","fr":"https://fr.wikipedia.org/wiki/Hernie_inguinale","ar":"https://ar.wikipedia.org/wiki/%D9%81%D8%AA%D9%82_%D9%85%D8%BA%D8%A8%D9%86%D9%8A"},"wt":"Inguinal hernia"},"ossicles":{"v":[["-W75OG0DQEI","You Have Reptile Bones in Your Ears!","HHMI BioInteractive","4:10"],["3jXdKcqkeQ4","How Mammal Jaw Bones Evolved into Ears","SciShow","6:38"]],"w":{"en":"https://en.wikipedia.org/wiki/Evolution_of_mammalian_auditory_ossicles","id":"https://id.wikipedia.org/wiki/Evolusi_tulang_pendengaran_mamalia","zh":"https://zh.wikipedia.org/wiki/%E5%93%BA%E4%B9%B3%E5%8A%A8%E7%89%A9%E5%90%AC%E5%B0%8F%E9%AA%A8%E8%BF%9B%E5%8C%96","es":"https://es.wikipedia.org/wiki/Evoluci%C3%B3n_de_los_os%C3%ADculos_auditivos_en_mam%C3%ADferos","ar":"https://ar.wikipedia.org/wiki/%D8%AA%D8%B7%D9%88%D8%B1_%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85%D8%A7%D8%AA_%D8%A7%D9%84%D8%B3%D9%85%D8%B9%D9%8A%D8%A9_%D9%84%D8%AF%D9%89_%D8%A7%D9%84%D8%AB%D8%AF%D9%8A%D9%8A%D8%A7%D8%AA"},"wt":"Evolution of mammalian auditory ossicles"},"diving":{"v":[["tVqw5HnJg-g","Why Is Being Underwater So Peaceful?","SciShow","2:51"]],"w":{"en":"https://en.wikipedia.org/wiki/Diving_reflex","zh":"https://zh.wikipedia.org/wiki/%E6%BD%9B%E6%B0%B4%E5%8F%8D%E5%B0%84","es":"https://es.wikipedia.org/wiki/Reflejo_de_inmersi%C3%B3n_de_los_mam%C3%ADferos","fr":"https://fr.wikipedia.org/wiki/R%C3%A9flexe_d%27immersion_chez_les_mammif%C3%A8res","ar":"https://ar.wikipedia.org/wiki/%D9%85%D9%86%D8%B9%D9%83%D8%B3_%D8%A7%D9%84%D8%BA%D9%88%D8%B5"},"wt":"Diving reflex"},"hypnic":{"v":[["Mg_66TRsb6Y","Why Do We Jump in Our Sleep?","SciShow","2:46"]],"w":{"en":"https://en.wikipedia.org/wiki/Hypnic_jerk","zh":"https://zh.wikipedia.org/wiki/%E5%85%A5%E7%9D%A1%E6%8A%BD%E5%8B%95","ja":"https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%A3%E3%83%BC%E3%82%AD%E3%83%B3%E3%82%B0","es":"https://es.wikipedia.org/wiki/Espasmo_miocl%C3%B3nico","fr":"https://fr.wikipedia.org/wiki/Secousse_hypnique","ar":"https://ar.wikipedia.org/wiki/%D8%A7%D9%87%D8%AA%D8%B2%D8%A7%D8%B2%D8%A7%D8%AA_%D8%A8%D8%AF%D8%A7%D9%8A%D8%A9_%D8%A7%D9%84%D9%86%D9%88%D9%85"},"wt":"Hypnic jerk"},"back-pain":{"v":[["aPvx_yTWSIE","The Human Back Is A Design Disaster - Cheddar Explores","Cheddar","6:40"]],"w":{"en":"https://en.wikipedia.org/wiki/Low_back_pain","id":"https://id.wikipedia.org/wiki/Nyeri_pinggang","zh":"https://zh.wikipedia.org/wiki/%E4%B8%8B%E8%83%8C%E7%97%9B","ja":"https://ja.wikipedia.org/wiki/%E8%85%B0%E7%97%9B","es":"https://es.wikipedia.org/wiki/Lumbalgia","fr":"https://fr.wikipedia.org/wiki/Lombalgie","ar":"https://ar.wikipedia.org/wiki/%D8%A3%D9%84%D9%85_%D8%A3%D8%B3%D9%81%D9%84_%D8%A7%D9%84%D8%B8%D9%87%D8%B1"},"wt":"Low back pain"},"vit-c":{"v":[["bkO9iFhALL4","Surprising Reason Why Humans Can't Produce Vitamin C Anymore","Anton Petrov","15:24"]],"w":{"en":"https://en.wikipedia.org/wiki/L-gulonolactone_oxidase","id":"https://id.wikipedia.org/wiki/L-gulonolakton_oksidase","ja":"https://ja.wikipedia.org/wiki/L-%E3%82%B0%E3%83%AD%E3%83%8E%E3%83%A9%E3%82%AF%E3%83%88%E3%83%B3%E3%82%AA%E3%82%AD%E3%82%B7%E3%83%80%E3%83%BC%E3%82%BC"},"wt":"L-gulonolactone oxidase"},"rln":{"v":[["wzIXF6zy7hg","The stupidest nerve in the human body","Medlife Crisis","5:33"]],"w":{"en":"https://en.wikipedia.org/wiki/Recurrent_laryngeal_nerve","id":"https://id.wikipedia.org/wiki/Saraf_laring_rekuren","zh":"https://zh.wikipedia.org/wiki/%E5%96%89%E8%BF%94%E7%A5%9E%E7%B6%93","ja":"https://ja.wikipedia.org/wiki/%E5%8F%8D%E5%9B%9E%E7%A5%9E%E7%B5%8C","es":"https://es.wikipedia.org/wiki/Nervio_lar%C3%ADngeo_recurrente","fr":"https://fr.wikipedia.org/wiki/Nerf_laryng%C3%A9_r%C3%A9current","ar":"https://ar.wikipedia.org/wiki/%D8%B9%D8%B5%D8%A8_%D8%AD%D9%86%D8%AC%D8%B1%D9%8A_%D8%B1%D8%A7%D8%AC%D8%B9"},"wt":"Recurrent laryngeal nerve"},"plantaris":{"v":[["-s2QOrv54-Q","Functions of the plantaris muscle","Kenhub","3:19"]],"w":{"en":"https://en.wikipedia.org/wiki/Plantaris_muscle","ja":"https://ja.wikipedia.org/wiki/%E8%B6%B3%E5%BA%95%E7%AD%8B","es":"https://es.wikipedia.org/wiki/M%C3%BAsculo_plantar","fr":"https://fr.wikipedia.org/wiki/Muscle_plantaire","ar":"https://ar.wikipedia.org/wiki/%D8%B9%D8%B6%D9%84%D8%A9_%D8%A3%D8%AE%D9%85%D8%B5%D9%8A%D8%A9"},"wt":"Plantaris muscle"},"appendix":{"v":[["J03A8BQCQC4","Why Your Appendix Actually Matters","SciShow","3:31"]],"w":{"en":"https://en.wikipedia.org/wiki/Appendix_(anatomy)","id":"https://id.wikipedia.org/wiki/Umbai_cacing","zh":"https://zh.wikipedia.org/wiki/%E9%98%91%E5%B0%BE","ja":"https://ja.wikipedia.org/wiki/%E8%99%AB%E5%9E%82","es":"https://es.wikipedia.org/wiki/Ap%C3%A9ndice_vermiforme","fr":"https://fr.wikipedia.org/wiki/Appendice_il%C3%A9o-c%C3%A6cal","ar":"https://ar.wikipedia.org/wiki/%D8%B2%D8%A7%D8%A6%D8%AF%D8%A9_%D8%AF%D9%88%D8%AF%D9%8A%D8%A9"},"wt":"Appendix (anatomy)"},"arches":{"v":[["edkgQEqcmzg","Pharyngeal arches, pouches, and clefts","Osmosis from Elsevier","11:28"]],"w":{"en":"https://en.wikipedia.org/wiki/Pharyngeal_arch","ja":"https://ja.wikipedia.org/wiki/%E5%92%BD%E9%A0%AD%E5%BC%93","es":"https://es.wikipedia.org/wiki/Arco_branquial","fr":"https://fr.wikipedia.org/wiki/Arc_pharyng%C3%A9","ar":"https://ar.wikipedia.org/wiki/%D9%82%D9%88%D8%B3_%D8%A8%D9%84%D8%B9%D9%88%D9%85%D9%8A%D8%A9"},"wt":"Pharyngeal arch"},"embryo-tail":{"v":[["DxkukU3HsI8","Why Humans Don't Have Tails","Insider Science","3:16"],["sEbhNu-nsG8","How Humans Lost Their Tails","HHMI BioInteractive","4:00"]],"w":{"en":"https://en.wikipedia.org/wiki/Human_vestigiality","id":"https://id.wikipedia.org/wiki/Vestigialitas_manusia","es":"https://es.wikipedia.org/wiki/Vestigialidad_humana","fr":"https://fr.wikipedia.org/wiki/Structure_vestigiale_humaine","ar":"https://ar.wikipedia.org/wiki/%D8%A3%D8%AB%D8%A7%D8%B1%D9%8A%D8%A9_%D8%A8%D8%B4%D8%B1%D9%8A%D8%A9"},"wt":"Human vestigiality"},"lanugo":{"v":[["rb_zRbxPcwo","How Did We Get Here? - Why are we so hairy?","UNSW","2:54"]],"w":{"en":"https://en.wikipedia.org/wiki/Lanugo","id":"https://id.wikipedia.org/wiki/Lanugo","zh":"https://zh.wikipedia.org/wiki/%E8%83%8E%E6%AF%9B","es":"https://es.wikipedia.org/wiki/Lanugo","fr":"https://fr.wikipedia.org/wiki/Lanugo","ar":"https://ar.wikipedia.org/wiki/%D9%84%D8%A7%D9%86%D9%88%D8%BA%D9%88"},"wt":"Lanugo"},"yolk":{"v":[["01mMBDEthV8","Embryo Folding: Amniotic Cavity & Yolk Sac - Animated Embryology","About Medicine","3:55"]],"w":{"en":"https://en.wikipedia.org/wiki/Yolk_sac","id":"https://id.wikipedia.org/wiki/Kantong_kuning_telur","zh":"https://zh.wikipedia.org/wiki/%E5%8D%B5%E9%BB%83%E5%9B%8A","ja":"https://ja.wikipedia.org/wiki/%E5%8D%B5%E9%BB%84%E5%9A%A2","es":"https://es.wikipedia.org/wiki/Saco_vitelino","fr":"https://fr.wikipedia.org/wiki/V%C3%A9sicule_vitelline","ar":"https://ar.wikipedia.org/wiki/%D9%83%D9%8A%D8%B3_%D9%85%D8%AD%D9%8A"},"wt":"Yolk sac"},"olfactory":{"v":[["snJnO6OpjCs","How do we smell?","TED-Ed","4:20"]],"w":{"en":"https://en.wikipedia.org/wiki/Olfactory_receptor","zh":"https://zh.wikipedia.org/wiki/%E5%97%85%E8%A6%BA%E5%8F%97%E5%99%A8","ja":"https://ja.wikipedia.org/wiki/%E5%97%85%E8%A6%9A%E5%8F%97%E5%AE%B9%E4%BD%93","fr":"https://fr.wikipedia.org/wiki/R%C3%A9cepteur_olfactif","ar":"https://ar.wikipedia.org/wiki/%D9%85%D8%B3%D8%AA%D9%82%D8%A8%D9%84_%D8%B4%D9%85%D9%8A"},"wt":"Olfactory receptor"},"erv":{"v":[["oXfDF5Ew3Gc","DNA Evidence That Humans & Chimps Share A Common Ancestor: Endogenous Retroviruses","Stated Clearly","12:07"]],"w":{"en":"https://en.wikipedia.org/wiki/Endogenous_retrovirus","id":"https://id.wikipedia.org/wiki/Retrovirus_endogen","zh":"https://zh.wikipedia.org/wiki/%E5%85%A7%E6%BA%90%E6%80%A7%E5%8F%8D%E8%BD%89%E9%8C%84%E7%97%85%E6%AF%92","ja":"https://ja.wikipedia.org/wiki/%E5%86%85%E5%9C%A8%E6%80%A7%E3%83%AC%E3%83%88%E3%83%AD%E3%82%A6%E3%82%A4%E3%83%AB%E3%82%B9","es":"https://es.wikipedia.org/wiki/Retrovirus_end%C3%B3geno","fr":"https://fr.wikipedia.org/wiki/R%C3%A9trovirus_endog%C3%A8ne","ar":"https://ar.wikipedia.org/wiki/%D9%81%D9%8A%D8%B1%D9%88%D8%B3_%D8%B1%D8%A7%D8%AC%D8%B9_%D8%AF%D8%A7%D8%AE%D9%84%D9%8A"},"wt":"Endogenous retrovirus"},"male-nipple":{"v":[["8DnHyn_QgOE","Why Do Men Have Nipples?","SciShow","3:42"]],"w":{"en":"https://en.wikipedia.org/wiki/Nipple","id":"https://id.wikipedia.org/wiki/Puting_susu","zh":"https://zh.wikipedia.org/wiki/%E4%B9%B3%E9%A0%AD","ja":"https://ja.wikipedia.org/wiki/%E4%B9%B3%E9%A6%96","es":"https://es.wikipedia.org/wiki/Pez%C3%B3n","fr":"https://fr.wikipedia.org/wiki/Mamelon","ar":"https://ar.wikipedia.org/wiki/%D8%AD%D9%84%D9%85%D8%A9"},"wt":"Nipple"},"tonsil":{"v":[["OAfw3akpRe8","Vestigial Structures","SciShow","4:20"]],"w":{"en":"https://en.wikipedia.org/wiki/Tonsil","id":"https://id.wikipedia.org/wiki/Amandel","zh":"https://zh.wikipedia.org/wiki/%E6%89%81%E6%A1%83%E9%AB%94","ja":"https://ja.wikipedia.org/wiki/%E6%89%81%E6%A1%83","es":"https://es.wikipedia.org/wiki/Am%C3%ADgdala_bucal","fr":"https://fr.wikipedia.org/wiki/Tonsille","ar":"https://ar.wikipedia.org/wiki/%D9%84%D9%88%D8%B2%D8%A9"},"wt":"Tonsil"},"prune":{"v":[["kqhoLNUTS8I","Why Do We Wrinkle When Wet?","SciShow","2:10"]],"w":{}},"placenta":{"v":[["CDA1ISk0rlI","The Viral Origins of the Placenta","The Royal Institution","3:56"]],"w":{"en":"https://en.wikipedia.org/wiki/Syncytin-1"},"wt":"Syncytin-1"}};
