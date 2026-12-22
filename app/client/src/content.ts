// Content for Upward Energy — sourced ONLY from the deep research report
// (~/workspace/upward-energy-app/research-2026-11-28.md). Honesty labels are
// preserved exactly as the research assigns them. Quotes appear only where
// the research verified them against a source text; everything else is a
// labelled summary. The retracted Jiang 2003 testosterone claim is never
// presented as fact — it appears only in the honesty box, marked retracted.

export type Honesty = "Traditional" | "Ancient" | "Modern revival" | "Modern research";

export const DISCLAIMER =
  "Ye app traditional teachings aur general wellness information deta hai — ye medical advice nahi hai. Koi health condition ho to pehle doctor se poochho.";

// ---------- Today checklist (pre-filled from day 1) ----------

export type ChecklistItem = {
  id: string;
  label: string;
  detail?: string;
  exerciseId?: string;
};

export const CHECKLIST: { group: "Morning" | "Day" | "Evening"; items: ChecklistItem[] }[] = [
  {
    group: "Morning",
    items: [
      {
        id: "rise-brahma-muhurta",
        label: "Brahma Muhurta me uthna",
        detail: "Suraj ugne se ~96 minute pehle — time roz sunrise ke saath badalta hai",
      },
      {
        id: "deep-breathing",
        label: "Deep diaphragmatic breathing — 5 min",
        exerciseId: "deep-breathing",
      },
      {
        id: "mula-bandha-am",
        label: "Mula Bandha practice",
        exerciseId: "mula-bandha",
      },
      {
        id: "cold-finish",
        label: "Thanda snaan / cold finish",
        exerciseId: "cold-shower",
      },
      {
        id: "morning-walk",
        label: "Morning walk / dhoop — 10 min",
        exerciseId: "nature-walk",
      },
    ],
  },
  {
    group: "Day",
    items: [
      {
        id: "gaze-guard",
        label: "Gaze guard — trigger aaye to Urge Protocol",
        detail: "Evagrius: thought ko pehli baar me hi pakdo",
      },
      { id: "deep-work", label: "Ek gehra kaam block — bina phone ke" },
      { id: "post-meal-walk", label: "Khane ke baad 10 min chalna" },
      {
        id: "midday-meal",
        label: "Dopahar ka khana sabse bada, time par",
        detail: "Ayurvedic agni framing — Traditional",
      },
    ],
  },
  {
    group: "Evening",
    items: [
      {
        id: "light-dinner",
        label: "Halka khana, jaldi — sone se 2–3 ghante pehle",
      },
      {
        id: "nadi-shodhana-pm",
        label: "Nadi Shodhana / dhyaan — 10 min",
        exerciseId: "nadi-shodhana",
      },
      { id: "screens-off", label: "Screens band — sone se 1 ghanta pehle" },
      {
        id: "sleep-on-time",
        label: "Time par sona — kal ke Brahma Muhurta ke liye",
      },
    ],
  },
];

export const URGE_STEPS: { title: string; detail: string }[] = [
  {
    title: "Thanda paani — chehre aur kalai par",
    detail: "2–3 minute thanda paani chehre/kalai par lagao. Dil ki rhythm ki problem ho to ye step skip karo — walking aur breathing hi karo.",
  },
  {
    title: "Bahar niklo — 5 minute walk",
    detail: "Ghar/room se bahar khuli hawa me chalo. Jagah badalna hi aadhi jeet hai.",
  },
  {
    title: "Slow breathing — 10 gehri saansein",
    detail: "Naak se dheere saans lo, aur bhi dheere chhodo. Dhyaan sirf saans par.",
  },
  {
    title: "Jagah / company badlo",
    detail: "Trigger wali jagah, phone ya company se door ho jao — debate mat karo, bas move karo.",
  },
  {
    title: "Delay & review — 15 minute ruko",
    detail: "Urge ek lehar hai — aati hai, jaati hai. 15 minute baad phir socho: kya ab bhi wahi khichaav hai?",
  },
];

// ---------- Teaching of the day (rotates by day of year) ----------

export const TEACHINGS: { text: string; source: string; label: Honesty; quote: boolean }[] = [
  {
    text: "Brahmacarya-pratiṣṭhāyāṃ vīrya-lābhaḥ — continence firmly established hone par energy (vīrya) milti hai.",
    source: "Patanjali, Yoga Sutras 2.38",
    label: "Ancient",
    quote: true,
  },
  {
    text: "The chaste brain has tremendous energy, gigantic will power — without that there can be no mental strength.",
    source: "Swami Vivekananda, Raja Yoga (commentary on Sutra 2.38)",
    label: "Traditional",
    quote: true,
  },
  {
    text: "The sexual energy must be transmuted into spiritual energy or Ojas Sakti by the practice of Japa, prayer, meditation, study of religious books, Pranayama and Asanas.",
    source: "Swami Sivananda, Practice of Brahmacharya",
    label: "Traditional",
    quote: true,
  },
  {
    text: "Temptation pehle ek thought (logismos) bankar aata hai — use pehli baar me hi pakdo, consent banne se pehle. Bhojan ki discipline pehle, kyunki gluttony hi porneia ko khilati hai.",
    source: "Evagrius Ponticus, Praktikos — summary",
    label: "Ancient",
    quote: false,
  },
  {
    text: "Ek newborn ki tarah — essence (jing) bhara hua, bina force kiye. Lao Tzu sikhata hai: essence ko dissipate mat karo, aur life ko force mat karo — forcing the Way nahi hai.",
    source: "Lao Tzu, Tao Te Ching Ch. 55 — summary",
    label: "Ancient",
    quote: false,
  },
  {
    text: "Din ko ek rule do — prayer, kaam, padhai, neend fixed hours par. Desire ko moment-to-moment ladne ke bajaye structure se order karo.",
    source: "Rule of Saint Benedict, Chs. 4 & 48 — summary",
    label: "Ancient",
    quote: false,
  },
  {
    text: "Kaam (lust) paanch choron me se ek hai jo mann ko lootte hain. Ilaaj: Naam Japna, imaandaari ka kaam, seva aur achhi sangat — grihasth jeevan ke andar hi.",
    source: "Sikh tradition, Guru Granth Sahib — summary",
    label: "Traditional",
    quote: false,
  },
];

// ---------- Exercises ----------

export type Exercise = {
  id: string;
  name: string;
  group: "Breathwork" | "Root Lock / Bandha" | "Asanas" | "Qigong / Taoist" | "Physical" | "Meditation";
  duration: string;
  minutes: number; // timer default
  bestTime: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All levels";
  label: Honesty;
  source: string;
  timer: boolean;
  descriptionOnly: boolean;
  safety?: string;
  what: string;
  steps: string[];
};

export const EXERCISES: Exercise[] = [
  {
    id: "deep-breathing",
    name: "Deep Diaphragmatic Breathing",
    group: "Breathwork",
    duration: "5 min",
    minutes: 5,
    bestTime: "Morning",
    level: "Beginner",
    label: "Traditional",
    source: "Yoga & Qigong — general foundation practice",
    timer: true,
    descriptionOnly: false,
    safety: "Sabse safe practice hai. Chakkar aaye to ruk jao. Breath practices kabhi gaadi chalate hue mat karo.",
    what: "Dheeri pet-wali saans — pranayama aur qigong dono ki neev. Dhyaan ko ikattha karti hai, mann ko shaant karti hai.",
    steps: [
      "Seedha baitho ya let jao, ek haath pet par rakho.",
      "Naak se 4 ginti me saans lo — pet phule, chhaati kam hile.",
      "6 ginti me dheere saans chhodo.",
      "5 minute aise hi chalo — saans ko force mat karo.",
    ],
  },
  {
    id: "nadi-shodhana",
    name: "Nadi Shodhana (Alternate-Nostril)",
    group: "Breathwork",
    duration: "5–10 min",
    minutes: 10,
    bestTime: "Morning / Evening",
    level: "Beginner",
    label: "Traditional",
    source: "Hatha Yoga Pradipika, Ch. 2 (pranayama)",
    timer: true,
    descriptionOnly: false,
    safety: "Pehle BINA retention ke shuru karo. Chakkar ya ghabrahat ho to turant ruk jao.",
    what: "Baayein-daayein naak se baari-baari saans — tradition kehta hai ye ida/pingala channels ko balance karke dhyaan ke liye taiyaar karta hai.",
    steps: [
      "Aaram se baitho, reedh seedhi.",
      "Daayein angoothe se daayein naak band karo, baayein se saans lo.",
      "Baayein naak band karke daayein se saans chhodo.",
      "Daayein se lo, baayein se chhodo — ye ek round hai.",
      "5–10 minute bina saans roke practice karo.",
    ],
  },
  {
    id: "kapalabhati",
    name: "Kapalabhati",
    group: "Breathwork",
    duration: "3–5 min",
    minutes: 3,
    bestTime: "Morning",
    level: "Intermediate",
    label: "Traditional",
    source: "Hatha Yoga Pradipika, Ch. 2 — shatkarma",
    timer: true,
    descriptionOnly: false,
    safety:
      "High BP, heart disease, hernia, pregnancy, haal ki abdominal surgery ya epilepsy ho to MAT karo. Forceful breathing akele shuru mat karo — pehle teacher se seekho. Chakkar aaye to ruk jao.",
    what: "Zor se saans bahar phenkne wali 'skull-shining' breath — tradition ise energise aur clear karne wali maanta hai.",
    steps: [
      "Seedha baitho. Ek gehri saans lo.",
      "Pet ko andar kheenchkar naak se chhoti, tez saans bahar phenko; saans lena apne aap hoga.",
      "Beginner: 20–30 phenk ka ek round, phir aaram.",
      "3 round tak badhao — kabhi chakkar ki hadd tak nahi.",
    ],
  },
  {
    id: "kumbhaka",
    name: "Breath Retention with Root Lock (Kumbhaka)",
    group: "Breathwork",
    duration: "5 min",
    minutes: 5,
    bestTime: "Morning",
    level: "Advanced",
    label: "Traditional",
    source: "Hatha Yoga Pradipika, Chs. 2–3",
    timer: true,
    descriptionOnly: false,
    safety:
      "Chakkar / behoshi ka risk hai — SIRF baithkar ya letkar karo. Gaadi chalate hue KABHI NAHI. High BP, heart condition, glaucoma ya pregnancy ho to avoid karo. Dheere-dheere, teacher ke saath badhao.",
    what: "Saans andar rokkar mula bandha lagana — text kehta hai isse prana upar ki or majboor hota hai. Advanced practice hai.",
    steps: [
      "Surakshit jagah baitho — peeche sahara ho to behtar.",
      "Dheere saans lo, phir halka mula bandha lagakar saans aaram se roko.",
      "Jitni der aaram se ruk sake, utna hi — zor bilkul nahi.",
      "Dheere saans chhodo, bandha release karo.",
      "Har round ke baad normal saans lo; chakkar lage to yahin khatm.",
    ],
  },
  {
    id: "mula-bandha",
    name: "Mula Bandha / Pelvic Floor",
    group: "Root Lock / Bandha",
    duration: "5 min",
    minutes: 5,
    bestTime: "Any time",
    level: "Beginner",
    label: "Ancient",
    source: "Hatha Yoga Pradipika 3.61–69",
    timer: true,
    descriptionOnly: false,
    safety:
      "Halki contraction rakho, hamesha poori tarah release karo. Pelvic pain ho to ruk jao. Beginner saans zor se rokkar strain mat karo. (Modern note: pelvic-floor training standard physiotherapy exercise bhi hai.)",
    what: "Perineum ko halka kheenchna — text kehta hai isse neeche jaane wala apana upar khichta hai, prana-apana milte hain aur kundalini seedhi hoti hai.",
    steps: [
      "Aaram se baitho, reedh seedhi, saans normal.",
      "Perineum (pelvic floor) ko halka sa upar kheenchon — jaise peshaab rok rahe ho.",
      "3–5 second rakho, phir poori tarah chhodo.",
      "10–15 baar dohrao; jab aadat bane to saans ke saath jodo.",
    ],
  },
  {
    id: "vajroli",
    name: "Vajroli Mudra",
    group: "Root Lock / Bandha",
    duration: "—",
    minutes: 0,
    bestTime: "—",
    level: "All levels",
    label: "Ancient",
    source: "Hatha Yoga Pradipika, Ch. 3 (mudra list, v. 7)",
    timer: false,
    descriptionOnly: true,
    safety:
      "Sirf padho — bina guide ke practice nahi. Ye guru se seekhi jaane wali practice hai; text ne ise khud gupt rakha hai. Is app me koi step-by-step instruction nahi hai.",
    what: "Hatha Yoga Pradipika ki dus mudraon me se ek. Tradition kehta hai vajroli bindu (vital fluid) ko rokne / upar kheenchne ki practice hai — sirf guru ke nirdeshan me, parampara ke andar seekhi jaati hai. Yahan sirf itna bataya gaya hai ki tradition kya kehta hai.",
    steps: [],
  },
  {
    id: "deer-exercise",
    name: "Deer Exercise (Chia System)",
    group: "Qigong / Taoist",
    duration: "—",
    minutes: 0,
    bestTime: "—",
    level: "All levels",
    label: "Modern revival",
    source: "Mantak Chia, Taoist Secrets of Love / Healing Love system",
    timer: false,
    descriptionOnly: true,
    safety:
      "Sirf padho — bina guide ke practice nahi. Chia ke system me ye Healing Love modules ke andar, basics ke baad seekhai jaati hai. Is app me koi step-by-step instruction nahi hai.",
    what: "Mantak Chia ke system me deer exercise ek pelvic-floor / gland-massage practice ke roop me pesh ki jaati hai, jiske baare me system kehta hai ki ye sexual energy ko upar kheenchti hai. Yahan sirf system ka varnan hai — practice nahi.",
    steps: [],
  },
  {
    id: "microcosmic-orbit",
    name: "Microcosmic Orbit Meditation",
    group: "Qigong / Taoist",
    duration: "10–20 min",
    minutes: 15,
    bestTime: "Evening",
    level: "Intermediate",
    label: "Modern revival",
    source: "Mantak Chia, Universal Healing Tao (Taoist sources par based system)",
    timer: true,
    descriptionOnly: false,
    safety:
      "Baithkar, aankhein band karke — gaadi chalate hue kabhi nahi. Sir me dabav ya headache ho to ruk jao, dhyaan pairon/pet par le aao aur aaram karo (ye system ki apni chetaavni hai).",
    what: "Dhyaan ko peeche ke channel (tailbone → reedh → sir) se upar aur saamne ke channel se neeche ghumana — jing ko qi me refine karne ka Chia system ka central practice.",
    steps: [
      "Seedha baitho, jeebh ka sira upar ke taaloo par halka rakho.",
      "Dhyaan naabhi ke peeche rakho, saans dheere.",
      "Saans ke saath dhyaan ko reedh se upar sir tak le jao.",
      "Saans chhodte hue dhyaan saamne se neeche naabhi tak lao.",
      "9–18 chakkar ke baad dhyaan naabhi par tika kar aaram karo.",
    ],
  },
  {
    id: "headstand",
    name: "Headstand (Sirshasana)",
    group: "Asanas",
    duration: "1–3 min",
    minutes: 2,
    bestTime: "Morning",
    level: "Advanced",
    label: "Traditional",
    source: "Hatha / Yoga lineages; Sivananda ne ise sublimation ke liye gina hai",
    timer: false,
    descriptionOnly: false,
    safety:
      "High BP, glaucoma / retina ki problem, gardan ki chot ya cervical disc problem, heart condition, pregnancy, ya haal ki eye/head surgery ho to MAT karo. Gardan par bojh iska sabse bada risk hai — sirf qualified teacher ke saath, sahare ke saath seekho, kabhi force mat karo. Safe alternative: Legs Up the Wall.",
    what: "Ulta khada hona — tradition kehta hai flow ulta hokar bindu bachta hai aur energy upar jaati hai. Sivananda ne ise sublimation ke asanas me rakha.",
    steps: [
      "Sirf tab karo jab teacher ke saath pehle seekh chuke ho.",
      "Deewar ke sahare, ghutno par baithkar baahen zameen par tripod banao.",
      "Dheere pair upar le jao — gardan par zyada bojh na aaye.",
      "1–3 minute rukkar dheere neeche aao; bachche ke pose me aaram karo.",
    ],
  },
  {
    id: "shoulderstand",
    name: "Shoulderstand (Sarvangasana)",
    group: "Asanas",
    duration: "1–3 min",
    minutes: 2,
    bestTime: "Morning / Evening",
    level: "Intermediate",
    label: "Traditional",
    source: "Hatha / Yoga lineages; Sivananda, Practice of Brahmacharya",
    timer: false,
    descriptionOnly: false,
    safety:
      "Headstand wale hi nishedh: high BP, glaucoma, gardan ki problem, heart condition, pregnancy. Kandhon ke neeche folded kambal rakho; pose me hote hue gardan KABHI mat ghumao. Safe alternative: Bridge ya Legs Up the Wall.",
    what: "Kandhon par poora shareer ulta — Sivananda ki sublimation list ka doosra bada asana.",
    steps: [
      "Kandhon ke neeche 1–2 folded kambal rakhkar leto.",
      "Pair upar uthao, haathon se kamar ko sahara do.",
      "Shareer ko kandhon par seedha rakho — gardan free rahe.",
      "1–3 minute baad ghutne modkar dheere neeche aao.",
    ],
  },
  {
    id: "viparita-karani",
    name: "Legs Up the Wall (Viparita Karani)",
    group: "Asanas",
    duration: "5–10 min",
    minutes: 10,
    bestTime: "Evening",
    level: "Beginner",
    label: "Traditional",
    source: "Hatha Yoga Pradipika, Ch. 3 (mudra list)",
    timer: true,
    descriptionOnly: false,
    safety: "Poore inversions ka low-risk alternative. Glaucoma ho to lambi der tak mat karo — shaq ho to doctor se poochho.",
    what: "Deewar par pair upar — halka inversion jo bina gardan ke bojh ke flow ko ulta karta hai.",
    steps: [
      "Deewar ke paas side se baitho, phir pair deewar par upar ghumao.",
      "Kamar deewar ke jitna paas ho sake rakho.",
      "Baahen khuli, aankhein band — 5–10 minute aaram.",
      "Side karwat lekar dheere utho.",
    ],
  },
  {
    id: "cobra",
    name: "Cobra (Bhujangasana)",
    group: "Asanas",
    duration: "1–2 min",
    minutes: 2,
    bestTime: "Morning",
    level: "Beginner",
    label: "Traditional",
    source: "Hatha lineages — modern asana practice",
    timer: false,
    descriptionOnly: false,
    safety: "Peeth ki chot / spondylitis ho to force mat karo. Tez dard, sunnpan ya jhunjhunahat ho to ruk jao.",
    what: "Saamne ki or jhukav kholne wala backbend — chhaati aur solar-plexus kshetra ko kholta hai.",
    steps: [
      "Pet ke bal leto, haath kandhon ke neeche.",
      "Saans lete hue chhaati uthao — kohni halki mudi rahe.",
      "Naabhi zameen ke paas rakho, kandhe kaanon se door.",
      "3–5 saans rukkar dheere neeche aao.",
    ],
  },
  {
    id: "bridge",
    name: "Bridge (Setu Bandha)",
    group: "Asanas",
    duration: "1–2 min",
    minutes: 2,
    bestTime: "Morning / Evening",
    level: "Beginner",
    label: "Traditional",
    source: "Hatha lineages — modern asana practice",
    timer: false,
    descriptionOnly: false,
    safety: "Gardan ki problem ho to sir mat ghumao. Tez dard ho to ruk jao — Shoulderstand ka safer alternative hai.",
    what: "Kamar uthakar bridge banana — pelvic floor engagement ke saath reedh ko kholta hai; shoulderstand ka halka roop.",
    steps: [
      "Peeth ke bal leto, ghutne mude, pair zameen par.",
      "Pairon se dabakar kamar upar uthao.",
      "Chaaho to halka mula bandha jodo.",
      "5–8 saans rukkar karvat-dar-karvat neeche aao.",
    ],
  },
  {
    id: "camel",
    name: "Camel (Ustrasana)",
    group: "Asanas",
    duration: "30–60 sec",
    minutes: 1,
    bestTime: "Morning",
    level: "Intermediate",
    label: "Traditional",
    source: "Hatha lineages — modern asana practice",
    timer: false,
    descriptionOnly: false,
    safety: "Gardan aur ghutno par strain pad sakta hai — peeche force mat karo. Peeth ki chot ho to skip karo; tez dard par ruk jao.",
    what: "Gehra backbend — dil (heart centre) aur gala kholne ke liye pesh kiya jaata hai.",
    steps: [
      "Ghutno par khade ho, haath kamar par.",
      "Dheere peeche jhuko — chhaati upar ki or kholo.",
      "Aaram ho to haath ediyon par rakho; gardan zor se peeche mat phenko.",
      "2–3 saans baad haath kamar par laakar seedha ho jao.",
    ],
  },
  {
    id: "forward-fold",
    name: "Seated Forward Fold (Paschimottanasana)",
    group: "Asanas",
    duration: "1–3 min",
    minutes: 2,
    bestTime: "Evening",
    level: "Beginner",
    label: "Traditional",
    source: "Hatha lineages — modern asana practice",
    timer: false,
    descriptionOnly: false,
    safety: "Disc problem ya osteoporosis ho to savdhaani — bhari spinal flexion risky hai. Pair kheenchkar force mat karo.",
    what: "Aage jhukav mann ko shaant karta hai aur dhyaan andar le jaata hai — shaam ke wind-down ke liye.",
    steps: [
      "Pair seedhe karke baitho, reedh lambi.",
      "Saans chhodte hue kamar se aage jhuko — peeth se nahi.",
      "Jahan aaram se ruke, wahan 1–3 minute saans lo.",
      "Dheere upar aao.",
    ],
  },
  {
    id: "cold-shower",
    name: "Cold Shower / Cold Finish",
    group: "Physical",
    duration: "30 sec – 2 min",
    minutes: 1,
    bestTime: "Morning",
    level: "Beginner",
    label: "Modern research",
    source: "Modern research — cold exposure studies (research §14)",
    timer: true,
    descriptionOnly: false,
    safety:
      "Cold shock ka risk hai — heart condition ya uncontrolled BP ho to achanak thande me mat jao. Chhoti cool finish se shuru karo. Paani me saans rokne wale khel KABHI nahi. Beqabu kaanpna, sunnpan ya chakkar ho to bahar aao.",
    what: "Thanda paani research me alertness aur norepinephrine/dopamine ke tezi se badhne se juda hai — asar asal hai par seemit; mood/immunity ke bade daave proven nahi.",
    steps: [
      "Normal garam snaan ke aakhir me paani thanda karo.",
      "Pehle 30 second — pairon aur baahon se shuru karo.",
      "Dheere-dheere 1–2 minute tak badhao, saans shaant rakho.",
      "Bahar aakar shareer ko garam hone do.",
    ],
  },
  {
    id: "sprint-legs",
    name: "Sprinting / Heavy Leg Work",
    group: "Physical",
    duration: "15–25 min",
    minutes: 20,
    bestTime: "Day",
    level: "Intermediate",
    label: "Modern research",
    source: "Traditional advice + Modern research — exercise (research §14)",
    timer: false,
    descriptionOnly: false,
    safety: "Warm-up zaroor karo; dheere-dheere badhao. Joints/heart ki savdhaani har vigorous exercise jaisi — dard ho to ruk jao.",
    what: "Fazil physical energy ko sakht training me badalna — Sivananda-era ki salah aur modern coaching dono ki common recommendation. Exercise hi is poori report ka sabse strong research-supported asar hai.",
    steps: [
      "5 minute warm-up — tez chalna, halki jog.",
      "6–8 chhote sprint ya heavy leg set (squat/lunge) poori taakat se.",
      "Har set ke beech 60–90 second aaram.",
      "5 minute cool-down walk.",
    ],
  },
  {
    id: "nature-walk",
    name: "Walking in Nature",
    group: "Physical",
    duration: "20–40 min",
    minutes: 30,
    bestTime: "Morning / Day",
    level: "All levels",
    label: "Traditional",
    source: "Cross-tradition contemplative practice — monastic walking, Taoist wandering",
    timer: false,
    descriptionOnly: false,
    safety: "Aam walking ki suraksha — traffic aur raaste ka dhyaan rakho.",
    what: "Hariyali me chalna — lagbhag har parampara ka shaant, sthir practice. Energy ko zameen se jodkar upar ke liye jagah banata hai.",
    steps: [
      "Phone jeb me — park ya pedon wale raaste par jao.",
      "Natural speed par 20–40 minute chalo.",
      "Saans aur pairon ki aahat par dhyaan rakho.",
    ],
  },
  {
    id: "chakra-meditation",
    name: "Chakra-by-Chakra Upward Meditation",
    group: "Meditation",
    duration: "10–20 min",
    minutes: 15,
    bestTime: "Evening",
    level: "Intermediate",
    label: "Traditional",
    source: "Tantric / Yoga subtle-body model",
    timer: true,
    descriptionOnly: false,
    safety:
      "Dhyaan me mushkil bhaavnaayein ubhar sakti hain — takleef ho to ruk jao, aankhein kholo, pair zameen par mehsoos karo. Ye kisi mental-health condition ka ilaaj nahi hai.",
    what: "Dhyaan ko saans ke saath root se crown tak ek-ek centre par le jaana — upward flow ka seedha dhyaan-roop.",
    steps: [
      "Seedha baitho, aankhein band.",
      "Dhyaan root (reedh ke neeche) par rakho — 4 saans.",
      "Ek-ek karke sacral, naabhi, dil, gala, maathe tak upar badho — har jagah 4 saans.",
      "Crown par rukkar poori reedh ko ek roshni ki rekha ki tarah mehsoos karo.",
      "Dhyaan naabhi par laakar dheere aankhein kholo.",
    ],
  },
  {
    id: "mantra-om",
    name: "Mantra Japa (Om)",
    group: "Meditation",
    duration: "10 min",
    minutes: 10,
    bestTime: "Morning / Evening",
    level: "All levels",
    label: "Ancient",
    source: "Patanjali, Yoga Sutras 1.28; Sivananda ka mukhya sublimation saadhan",
    timer: true,
    descriptionOnly: false,
    safety: "Koi physical risk nahi. Dhyaan gehara ho to gaadi chalate hue mat karo — aankhein khuli rakho ya practice baad ke liye rakho.",
    what: "Naam/Om ka jaap — Sivananda ke anusaar sexual energy ko ojas me badalne ka sabse bada saadhan. Patanjali (YS 1.28) Om ke jaap ko uske arth ke chintan se jodta hai.",
    steps: [
      "Aaram se baitho, maala ho to haath me lo.",
      "Saans chhodte hue dheere 'Om' ya apna mantra bolo.",
      "Mann bhatke to bina jhunjhlahat wapas lao.",
      "10 minute ke baad 1 minute maun me baitho.",
    ],
  },
  {
    id: "trataka",
    name: "Trataka (Candle Gazing)",
    group: "Meditation",
    duration: "5–10 min",
    minutes: 5,
    bestTime: "Evening",
    level: "Beginner",
    label: "Traditional",
    source: "Hatha Yoga Pradipika, Ch. 2 — shatkarma set",
    timer: true,
    descriptionOnly: false,
    safety:
      "Visual stimuli se trigger hone wali epilepsy ya gambhir eye disease ho to avoid karo. Aankhon me strain/headache ho to ruk jao. Lau (flame) ko surakshit, sthir jagah rakho — ya chhapa hua bindu use karo.",
    what: "Ek bindu/lau par bina palak jhapkaaye dekhna — ekagrata (concentration) ki classic practice.",
    steps: [
      "Mombatti aankh ki seedh me, 2–3 feet door rakho.",
      "Lau ko bina palak jhapkaaye, aaram se dekho.",
      "Aankhein paani bhar aaye to band karke lau ko mann me dekho.",
      "5–10 minute me 3–4 chakkar.",
    ],
  },
];

export const EXERCISE_GROUPS = [
  "All",
  "Breathwork",
  "Root Lock / Bandha",
  "Asanas",
  "Qigong / Taoist",
  "Physical",
  "Meditation",
] as const;

// ---------- Rules & Habits ----------

export type Rule = {
  id: string;
  title: string;
  kab: string;
  kya: string;
  source: string;
  label: Honesty;
  checklistId?: string;
};

export const RULES: Rule[] = [
  {
    id: "brahma-muhurta",
    title: "Brahma Muhurta Rising",
    kab: "Roz — suraj ugne se ~96 minute pehle (48-minute ka window, sunrise ke saath roz badalta hai)",
    kya: "Healthy person brahma muhurta me uthe — 'rakṣārtham āyuṣaḥ', life ki raksha ke liye. Ye koi fixed 3 AM rule NAHI hai; time mausam aur sheher ke sunrise se bandha hai.",
    source: "Ashtanga Hridayam, Sutrasthana 2.1",
    label: "Ancient",
    checklistId: "rise-brahma-muhurta",
  },
  {
    id: "brahmacharya",
    title: "Brahmacharya — the Master Rule",
    kab: "Har samay — vichaar, shabd aur karm teeno me",
    kya: "Continence ka matlab suppression nahi, transmutation hai: energy ko roko mat, disha do — japa, dhyaan, pranayama, study se wahi energy ojas banti hai. Urdhvaretas wahi hai jisme energy upar behti hai.",
    source: "Patanjali YS 2.38 · Vivekananda · Sivananda, Practice of Brahmacharya",
    label: "Traditional",
  },
  {
    id: "retention-honest",
    title: "Semen Retention — Honest Framing",
    kab: "Personal choice — koi zabardasti nahi",
    kya: "Traditions retention ko ojas/vitality se jodte hain — ye unki teaching hai. Modern research bade daavo (testosterone, strength, 'superpowers') ko confirm NAHI karta. Apna faisla dono baatein jaankar lo.",
    source: "Sivananda · Chia (traditional framing) — research status: Modern research box dekho",
    label: "Traditional",
  },
  {
    id: "gaze-guard",
    title: "Guard the Senses / Gaze",
    kab: "Poora din — khaaskar trigger ke pehle pal me",
    kya: "Thought ko pehli baar me pakdo; mauke se bhaago, debate mat karo; apne vichaar kisi bharosemand bade (elder) ko batao. Qur'an bhi yahi kehta hai — nazar neeche, maryada ki hifazat.",
    source: "Evagrius, Praktikos · Cassian · Benedict Rule Ch. 4 · Qur'an 24:30–31",
    label: "Ancient",
    checklistId: "gaze-guard",
  },
  {
    id: "food-first",
    title: "Food Moderation First",
    kab: "Har meal",
    kya: "Ladai mez (table) se shuru hoti hai — Evagrius aur Cassian dono kehte hain gluttony hi lust ko khilati hai. Pet halka = mann halka.",
    source: "Evagrius · Cassian, Conferences 5",
    label: "Ancient",
  },
  {
    id: "fixed-hours",
    title: "Fixed Hours — Ruled Day",
    kab: "Roz — prayer, kaam, padhai, neend fixed samay par",
    kya: "Ek rule wala din desire ko structure se order karta hai — har ghante ladne ki zaroorat hi nahi padti. Benedict ka poora Rule yahi ek idea hai.",
    source: "Rule of Saint Benedict, Chs. 4, 48",
    label: "Ancient",
  },
  {
    id: "sangat",
    title: "Sangat — Achhi Company",
    kab: "Roz — company sochkar chuno",
    kya: "Company desire ko aakar deti hai. Uplifting sangat rakho, trigger company se door raho. Sikh parampara ka ilaaj hi hai: Naam, kaam, seva aur sangat.",
    source: "Sikh tradition · Sivananda ki company par salah",
    label: "Traditional",
  },
  {
    id: "sleep-regularity",
    title: "Sleep Regularity",
    kab: "Roz — ek hi samay sona, ek hi samay uthna",
    kya: "Neend ki kami hormones aur energy dono giaraati hai — ek JAMA study me ek hafta ~5 ghante ki neend se testosterone 10–15% gira. Honest lesson: 'zyaada so', sirf 'retain kar' nahi.",
    source: "Leproult & Van Cauter, JAMA 2011",
    label: "Modern research",
    checklistId: "sleep-on-time",
  },
  {
    id: "screen-management",
    title: "Screen / Trigger Management",
    kab: "Roz — khaaskar raat ko",
    kya: "Cues hatao: trigger apps/content door, phone doosre kamre me. Urge aaye to Urge Protocol — delay & review. Ye ek modern practical tool hai, prachin teaching ke bhesh me mat dekho.",
    source: "Modern practical tool",
    label: "Modern research",
    checklistId: "screens-off",
  },
  {
    id: "speech",
    title: "Speech Discipline",
    kab: "Poora din",
    kya: "Zubaan sambhalo — sach, napa-tula, kam bolna. Benedict ke instruments: 'guard the tongue, not to love much speaking.' Jain satya vow bhi yahi disha deta hai.",
    source: "Benedict Rule Ch. 4 · Jain satya vow",
    label: "Ancient",
  },
  {
    id: "no-idleness",
    title: "No Idleness — Work Rhythm",
    kab: "Poora din — haath hamesha kaam me",
    kya: "Khaali-pan fantasy ko khilata hai. Cassian aur Benedict dono haath ke kaam ko dawa maante hain — 'idleness is the enemy of the soul' (Benedict, summary).",
    source: "Cassian · Rule of Benedict Ch. 48",
    label: "Ancient",
    checklistId: "deep-work",
  },
];

// ---------- Food ----------

export type FoodItem = { name: string; why: string; label: Honesty; warning?: string };

export const FOOD_KHAO: FoodItem[] = [
  {
    name: "Doodh & Ghee",
    why: "Ayurvedic dietetics me ojas-badhane wale, poshak khane ke roop me gine jaate hain. Calorie-dense hain — maatra ka dhyaan rakho.",
    label: "Traditional",
  },
  {
    name: "Bheege Badaam (Almonds)",
    why: "Paramparik roop se taakat aur ojas ke liye — Sivananda ki diet salah bhi yahi line leti hai.",
    label: "Traditional",
  },
  {
    name: "Khajoor (Dates) & Anjeer (Figs)",
    why: "Ayurveda me nourishing, ojas-supporting phal ke roop me suchit.",
    label: "Traditional",
  },
  {
    name: "Sattvic Pattern",
    why: "Taaza, halka masaledar, ghar ka bana khana — moderate maatra me, regular time par. Hatha Yoga Pradipika (Ch. 1) mitahara — naape hue aahaar — ko aage rakhta hai.",
    label: "Traditional",
  },
  {
    name: "Ashwagandha",
    why: "Ayurvedic rasayana — paramparik roop se taakat/vitality ke liye. Modern research: stress/anxiety ke liye 'possibly effective' (MedlinePlus). Koi dose ya brand yahan nahi diya gaya.",
    label: "Traditional",
    warning:
      "Thyroid ki dawa, BP/diabetes ki dawa, immunosuppressants aur sedatives ke saath interact kar sakta hai; thyroid hormone badha sakta hai; rare liver injury report hui hai; pregnancy me avoid. Dawa chal rahi ho to pehle doctor se poochho. (MedlinePlus)",
  },
  {
    name: "Shilajit",
    why: "Ayurvedic rasayana (mineral pitch) — paramparik vigour ke liye. Modern saboot chhote trials tak seemit hai; products ki shuddhta vary karti hai, contamination asal chinta hai.",
    label: "Traditional",
    warning:
      "Pregnancy/breastfeeding me suraksha ki jaankari kaafi nahi; bina-regulation wale products contaminated ho sakte hain. Dawa chal rahi ho to pehle doctor se poochho. (MedlinePlus / Natural Medicines)",
  },
];

export const FOOD_KAM: FoodItem[] = [
  {
    name: "Sharaab (Alcohol)",
    why: "Is report ki lagbhag har parampara me varjit/maryadit — Yoga, Buddhist panch-sheel, Islam, Benedictine measure.",
    label: "Traditional",
  },
  {
    name: "Zyada Mirch-Masala / Overeating",
    why: "Ayurveda/Yoga framing: bhaari, zyada teekha khana rajas/tamas badhata hai — mann ko ya to bhadkata hai ya sust karta hai.",
    label: "Traditional",
  },
  {
    name: "Bhaari Tamasic Khana (baasi, processed)",
    why: "Baasi aur bhaari khana tamas (susti, bhaari-pan) se juda maana jaata hai.",
    label: "Traditional",
  },
  {
    name: "Der Raat / Irregular Meals",
    why: "Dinacharya (roz ka regimen) aur Benedictine measure dono ke khilaaf — neend aur subah ki practice dono bigadti hain.",
    label: "Traditional",
  },
];

export const MEAL_TIMELINE: { time: string; title: string; detail: string }[] = [
  { time: "Brahma Muhurta", title: "Uthna", detail: "Suraj ugne se ~96 min pehle" },
  { time: "Subah", title: "Practice pehle", detail: "Halki practice bhaari khane se pehle" },
  { time: "Dopahar", title: "Sabse bada khana", detail: "Agni sabse tez — Ayurvedic framing" },
  { time: "Shaam", title: "Halka khana, jaldi", detail: "Sone se 2–3 ghante pehle khatm" },
  { time: "Raat", title: "Neend", detail: "Fixed time — kal ke uthne ki neev" },
];

// ---------- Traditions ----------

export type Tradition = {
  id: string;
  name: string;
  group: string;
  oneLine: string;
  label: Honesty;
  core: string;
  practice: string;
  source: string;
  quote?: { text: string; note: string };
};

export const TRADITIONS: Tradition[] = [
  {
    id: "patanjali",
    name: "Patanjali — Yoga Sutras",
    group: "Indian",
    oneLine: "Brahmacharya firmly established ho to vīrya — energy — milti hai.",
    label: "Ancient",
    core: "Brahmacharya paanch yamas me se ek hai (Sutra 2.30). Uska phal ek line me: continence pakka ho to vigour/energy praapt hoti hai. Dhyaan do — Patanjali semen-transmutation physiology ya chakra-by-chakra energy raising NAHI batata; ojas ka mechanism baad ke Yoga/Ayurveda aur modern teachers se aata hai.",
    practice: "Brahmacharya as a yama — vichaar, shabd aur karm me restraint, ashtanga path ke ek ang ke roop me; koi stand-alone technique nahi.",
    source: "Patanjali, Yoga Sutras 2.30, 2.38, 1.28",
    quote: {
      text: "Brahmacarya-pratiṣṭhāyāṃ vīrya-lābhaḥ — 'By the establishment of continence energy is gained.'",
      note: "Vivekananda's translation, Raja Yoga commentary — verified",
    },
  },
  {
    id: "vivekananda",
    name: "Swami Vivekananda",
    group: "Indian",
    oneLine: "Sex energy ko roko aur badlo — wahi ojas bankar dimaag me jama hoti hai.",
    label: "Traditional",
    core: "Manav energy ka jo hissa sex energy ke roop me nikalta hai, use check karke control kiya jaye to woh sukshm energy — ojas — me badal jaata hai, jo dimaag me stored hoti hai. Yahi ojas insaan ko intellectual aur spiritual taakat deti hai. Brahmacharya ki unki paribhasha: chastity in thought, word and deed. Unhone apni smaran-shakti ka shrey brahmacharya ko diya — ye unka reported self-account hai, koi tested fact ya user ke liye vaada nahi.",
    practice: "Continence, sab indriyon par control, dhyaan aur study — energy sexual centre se 'manufacture' hoti hai jab woh bikharti nahi.",
    source: "Raja Yoga (1896); The Complete Works of Swami Vivekananda, vols. 1 & 8",
    quote: {
      text: "The chaste brain has tremendous energy, gigantic will power, without that there can be no mental strength.",
      note: "Commentary on Sutra 2.38, Raja Yoga — verified",
    },
  },
  {
    id: "sivananda",
    name: "Swami Sivananda",
    group: "Indian",
    oneLine: "Energy ko dabaao mat — transmute karo: wahi Ojas Shakti hai.",
    label: "Traditional",
    core: "Is poore vishay par sabse gehra modern source. Sivananda spasht farak karta hai: sublimation (sakaratmak conversion) banam suppression (dabaana). Japa, prayer, dhyaan, scripture-study, pranayama aur asanas se sexual energy Ojas Shakti me badalti hai jo dimaag me jama hoti hai. Jisme seminal energy upar behne lage, use woh Urdhvaretas kehta hai. Ayurvedic dhatu-chain (rasa → rakta → … → shukra) ke hisaab se veerya khane se bani aakhiri dhaatu hai — ye traditional Ayurvedic physiology hai, modern anatomy nahi.",
    practice: "Strict continence (thought/word/deed); Sirshasana, Sarvangasana, Viparita Karani; tez japa aur dhyaan; Gita/Bhagavata/Ramayana ka study; viveka, vairagya, vichara.",
    source: "Swami Sivananda, Practice of Brahmacharya, Divine Life Society",
    quote: {
      text: "The sexual energy must be transmuted into spiritual energy or Ojas Sakti by the practice of Japa, prayer, meditation, study of religious books, Pranayama and Asanas.",
      note: "Divine Life Society text, 'Techniques of Sex Sublimation' — verified",
    },
  },
  {
    id: "hatha-nath",
    name: "Hatha Yoga / Nath — Svatmarama",
    group: "Indian",
    oneLine: "Mula bandha se apana upar khichta hai, kundalini seedhi hoti hai.",
    label: "Ancient",
    core: "Hatha Yoga Pradipika ki dus mudraon (Ch. 3) me mula bandha, viparita karani aur vajroli shamil hain. Mula bandha (vv. 61–69): edi se perineum dabakar anus contract karne se neeche jaane wala apana upar khichta hai; prana-apana milte hain aur garam hui kundalini 'chhadi se maari saanp ki tarah' seedhi hokar central channel me pravesh karti hai. Vajroli sirf varnan ke liye hai — guru-taught, text dwara gupt.",
    practice: "Mula bandha roz ka practice; inversions; vajroli — description only, koi instructions nahi.",
    source: "Svatmarama, Hatha Yoga Pradipika, Chs. 1–3 (15th c., Nath lineage)",
  },
  {
    id: "yogananda",
    name: "Paramahansa Yogananda",
    group: "Indian",
    oneLine: "Kriya Yoga: life energy ko chhe spinal centres ke aas-paas upar-neeche ghumana.",
    label: "Traditional",
    core: "Kriya Yogi mann se life energy ko chhe spinal centres (coccygeal se medullary tak) ke chaaron or upar aur neeche ghumata hai — energy indriyon se hatkar dimaag aur reedh ke centres ko recharge karti hai. Unke Genesis-chintan me 'serpent' wahi coiled spinal energy hai jo sex nerves ko uttejit karti hai. Dhyaan do: asal Kriya technique unke anusaar authorised Kriyaban/initiation se hi milti hai — ye app Kriya initiation NAHI sikhati.",
    practice: "Kriya Yoga (initiation se seekhi jaane wali) — app me sirf us disha ka varnan aur aam spinal-breath dhyaan.",
    source: "Paramahansa Yogananda, Autobiography of a Yogi (1946), Ch. 26 — summary (exact quote SRF edition se unverified)",
  },
  {
    id: "ramana",
    name: "Ramana Maharshi",
    group: "Indian",
    oneLine: "Desire se ek-ek karke mat lado — 'Who am I?' se uski jad tak jao.",
    label: "Traditional",
    core: "Ye koi energy-transmutation system nahi hai. Unka raasta self-enquiry hai: desire aur 'I'-thought ko uske source — Heart — tak trace karo, taaki ichhaayein jad se kamzor padein. Discipline aur regimen enquiry ke sahayak maane gaye hain. (Unki sexual energy par koi specific teaching is research me verify nahi hui — isliye ye entry summary-only hai.)",
    practice: "Self-enquiry — 'Who am I?'; discipline enquiry ke sahayak ke roop me.",
    source: "Ramana Maharshi, Upadesa Saram; Talks with Sri Ramana Maharshi — summary",
  },
  {
    id: "osho",
    name: "Osho — labelled source",
    group: "Indian",
    oneLine: "Sex ko dushman mat banao — accept karke dhyaan se wahi prem aur samadhi banta hai.",
    label: "Modern revival",
    core: "From Sex to Superconsciousness (mool Hindi: Sambhog Se Samadhi Ki Or) me Osho ne ulta framing di: sex energy base energy hai; use nindit karke dabaane ke bajaye accept karke meditate kiya jaye to woh love, prayer aur samadhi me badalti hai. Unhone brahmacharya-as-repression ki aalochna ki. Ye ek modern, contested interpretation hai — classical doctrine nahi. Koi verbatim quote verify nahi hua — summary only.",
    practice: "Acceptance + meditation — repression ke virodh me.",
    source: "Osho, From Sex to Superconsciousness — summary only",
  },
  {
    id: "ayurveda",
    name: "Ayurveda — Ojas & Brahma Muhurta",
    group: "Indian",
    oneLine: "Ojas saaton dhatuon ka saar hai; din Brahma Muhurta se shuru hota hai.",
    label: "Ancient",
    core: "Classical Ayurveda me ojas sabhi saat dhatuon ka essence hai — vitality, immunity aur radiance ka aadhaar; shukra us chain ki aakhiri dhatu hai. Brahma Muhurta raat ka 14th muhurta hai: suraj ugne se ~96 minute pehle shuru hokar ~48 minute pehle khatm hone wala 48-minute window — koi fixed 3 AM nahi. Dhyaan do: shloka 'svastha' — healthy person — ko sambodhit hai.",
    practice: "Brahma Muhurta me uthna; sattvic, naapa hua khana regular time par; ojas-badhane wale paramparik khane (doodh, ghee, badaam, khajoor, anjeer).",
    source: "Vagbhata, Ashtanga Hridayam, Sutrasthana 2.1 (verified); Charaka Samhita (ojas — chapter research me unverified)",
    quote: {
      text: "Brāhme muhūrte uttiṣṭhet svastho rakṣārtham āyuṣaḥ — 'A healthy person should rise in brahma muhurta, to protect life.'",
      note: "Ashtanga Hridayam, Sutrasthana 2.1 — verified",
    },
  },
  {
    id: "lao-tzu",
    name: "Lao Tzu — Tao Te Ching",
    group: "Chinese",
    oneLine: "Essence (jing) ko bikherna band karo — aur life ko force bhi mat karo.",
    label: "Ancient",
    core: "Imaandari pehle: Tao Te Ching semen-retention techniques, microcosmic orbit ya jing→qi→shen alchemy NAHI sikhati — ye baad ke Taoist inner alchemy (neidan) aur modern systems se aata hai. Ch. 55 asal me kehta hai: virtue se bhara vyakti newborn jaisa hai — male-female union jaane bina uski virility jag sakti hai, 'perfection of physical essence (jing)'; aur woh din bhar rota hai bina gala baithe — harmony ki perfection. Phir wahi chapter chetaavni deta hai: life ko force karna aur mann ko vital breath par haavi karna Way nahi hai.",
    practice: "Undissipated essence aur non-forcing — takneekein baad ki paramparaon ki hain, Lao Tzu ki nahi.",
    source: "Lao Tzu, Tao Te Ching, Ch. 55 (Legge translation checked); Ch. 10",
  },
  {
    id: "mantak-chia",
    name: "Mantak Chia — Universal Healing Tao",
    group: "Chinese",
    oneLine: "Jing → Qi → Shen: sexual energy ko roko, ghumao, refine karo.",
    label: "Modern revival",
    core: "Chia ka system: sexual energy ko bahar nikaalne ke bajaye conserve karke transform karo. Jing (essence) qi me, qi shen (spirit) me refine hoti hai. Energy Microcosmic Orbit me ghumti hai — peeche ke channel (Governing Vessel: tailbone → reedh → dimaag) se upar, saamne ke channel (Conception Vessel) se neeche. Practices: testicle breathing, scrotal compression, Power Lock / Big Draw, Orgasmic Upward Draw, Deer Exercise (description only). System ki apni chetaavni: advanced practices basics ke baad, behtar hai senior instructor ke saath; energy 'sir me atak' jaye to headache/distress ho sakta hai — dhyaan neeche lao aur aaram karo.",
    practice: "Microcosmic Orbit meditation; pelvic-floor practices; Deer Exercise — description only, koi instructions nahi.",
    source: "Mantak Chia & Michael Winn, Taoist Secrets of Love (1984); Chia & Abrams, The Multi-Orgasmic Man (1996)",
  },
  {
    id: "tcm",
    name: "TCM View — Jing, Qi, Shen",
    group: "Chinese",
    oneLine: "Jing kidneys me rakhi gehri reserve hai — use sambhalna hi yangsheng hai.",
    label: "Traditional",
    core: "Traditional Chinese Medicine me jing (essence) growth, reproduction aur longevity ki gehri reserve hai; qi functional vital activity hai; shen mann/spirit hai jo dil me rehta hai. Jing ki hifazat — sexual kharch me maryada, neend, zyada kaam se bachna — yangsheng (health-preservation) ka standard vishay hai. Ye ek traditional medical framework hai, modern physiology nahi.",
    practice: "Moderation, neend, overwork se bachna — jing ki hifazat.",
    source: "TCM yangsheng literature; Huangdi Neijing Ch. 1 — summary (exact wording unverified)",
  },
  {
    id: "evagrius",
    name: "Evagrius Ponticus — Desert Fathers",
    group: "Christian",
    oneLine: "Aath logismoi: thought ko pehle pal me pakdo, consent banne se pehle.",
    label: "Ancient",
    core: "Temptation aath tempting thoughts (logismoi) se kaam karta hai — Praktikos Ch. 6 ki list: gluttony, sexual immorality (porneia), love of money, sadness, anger, acedia, vainglory, pride. Monk ka kaam watchfulness hai: thought ko uske pehle aane par hi pakdo aur use scriptural jawab do (unki Antirrhetikos shabdon me yahi kitab hai). Unke kram me food discipline pehle aati hai kyunki gluttony porneia ko khilati hai.",
    practice: "Moderate fasting, vigil, psalmody/prayer, haath ka kaam, vichaaron ko elder ke saamne kholna, maukon se bhaagna.",
    source: "Evagrius, Praktikos Ch. 6; Antirrhetikos; Apophthegmata Patrum; Philokalia",
  },
  {
    id: "cassian",
    name: "John Cassian",
    group: "Christian",
    oneLine: "Ladai mez se shuru hoti hai — gluttony aur fornication ek chain me bandhe hain.",
    label: "Ancient",
    core: "Cassian ne desert teaching ko West tak pahunchaaya. Unke anusaar 'spirit of fornication' gluttony ke saath chain me bandha hai — khane ki adhikta impurity paida karti hai — isliye ladai khane, fasting, vigil aur prayer se shuru hoti hai, aur uska lakshya purity of heart hai, sirf bahari abstinence nahi. Chastity vinamrata, fasting, reading, prayer aur khaali-pan se bachne se banti hai.",
    practice: "Fasting/measure in food, vigil, prayer, reading, manual work, idleness se bachna.",
    source: "John Cassian, Institutes Book 6; Conferences 5, 12, 22 — summary (koi verbatim quote yahan use nahi)",
  },
  {
    id: "benedict",
    name: "St. Benedict — Rule of Life",
    group: "Christian",
    oneLine: "Energy system nahi — ek rule wala din jo poore insaan ko channel karta hai.",
    label: "Ancient",
    core: "Rule of Saint Benedict desire ko moment-to-moment ladne ke bajaye structure se order karta hai: fixed prayer (opus Dei), kaam, padhai, neend, naapa hua khana, obedience aur community accountability. Ch. 4 'Instruments of Good Works' me shamil hai: 'not to commit adultery', 'to chastise the body', 'not to seek after pleasures', 'to love fasting', bure vichaaron ko turant Christ par daalna aur spiritual father ko batana, 'treasure chastity'.",
    practice: "Fixed daily hours, haath ka kaam, khaali samay nahi, saada khana, prayer ke liye jaldi uthna, vichaar kisi bharosemand bade ko batana.",
    source: "Rule of Saint Benedict, Chs. 4, 48, 58 (Fry translation checked)",
  },
  {
    id: "buddhism",
    name: "Buddhist Tradition",
    group: "Buddhist",
    oneLine: "Monks ke liye celibacy neev hai; nishaana kamacchanda — sensual desire — hai.",
    label: "Ancient",
    core: "Monastics ke liye brahmacariya foundational hai: Vinaya Pitaka me sexual intercourse pehla parajika ('defeat') offence hai — Sangha se nishkaasan. Aam grihasthon ke liye teesra updesh sexual misconduct se bachna hai, celibacy nahi. Asal nishaana kamacchanda hai — paanch hindrances me se ek. Vajrayana me channels/drops (bindu) par kaam karne wali practices hain, paramparik roop se sirf initiated practitioners ke liye guru ke saath — yahan sirf varnan hai.",
    practice: "Body ki mindfulness, sense restraint, jhana-dhyaan (jiska sukh sensual sukh ka ooncha vikalp pesh kiya jaata hai). Asubha meditation sirf varnan ke liye — har kisi ke liye upyukt nahi.",
    source: "Vinaya Pitaka (Parajika 1); Pali Canon — five hindrances (e.g., Satipatthana Sutta, MN 10) — summary",
  },
  {
    id: "jain",
    name: "Jain Tradition",
    group: "Jain",
    oneLine: "Brahmacharya paanchva Mahavrata hai — vichaar, shabd, karm me poorna sanyam.",
    label: "Ancient",
    core: "Monks ke liye brahmacharya paanch Mahavratas (ahimsa, satya, asteya, brahmacharya, aparigraha) me se ek hai — paramparik kathan ke anusaar Mahavira ne use Parshvanatha ke chaar vraton me joda. Grihasthon ke liye ye anuvrata hai: apne jeevan-saathi ke prati wafadaari aur santosh. Restraint aatma ki energy ko mukti ke liye bachata hai; kashaya (passions) karma bandhte hain. Koi verbatim Jain quote is research me verify nahi hua — summary only.",
    practice: "Mahavrata/anuvrata ke roop me sanyam; kashaya par nigrani.",
    source: "Jain Agamas; five Mahavratas — summary",
  },
  {
    id: "sikh",
    name: "Sikh Tradition",
    group: "Sikh",
    oneLine: "Kaam paanch choron me se ek hai — ilaaj Naam, kaam, seva, sangat.",
    label: "Traditional",
    core: "Sikh teaching grihasth-centred hai, monastic nahi: kaam (lust) un paanch choron (kaam, krodh, lobh, moh, ahankar) me se ek hai jo mann ko lootte hain. Ilaaj celibacy nahi — Naam Japna, kirat karo (imaandaari ka kaam), seva aur sangat hai, wafadaar grihasth jeevan ke andar. Guru Nanak ne khokhle asceticism ki aalochna ki aur andar ke sanyam ki sarahna ki. Koi specific ang/page yahan nahi diya gaya kyunki is research me koi passage verify nahi hua.",
    practice: "Naam Japna, kirat karo, seva, sangat — grihasth jeevan ke andar sanyam.",
    source: "Guru Granth Sahib — 'five thieves' framework (specific page unverified, isliye koi number nahi)",
  },
  {
    id: "sufi",
    name: "Sufi / Islamic Tradition",
    group: "Sufi / Islamic",
    oneLine: "Nazar neeche, roza dhaal — energy prayer aur dhikr me channel hoti hai.",
    label: "Traditional",
    core: "Qur'an momin mardon aur auraton ko nazar neeche rakhne aur maryada ki hifazat ka nirdesh deta hai (Surah An-Nur 24:30–31). Fasting ko paramparik roop se desire ke khilaaf dhaal kaha gaya hai (prasiddh hadith theme — summary only). Al-Ghazali ke Ihya Ulum al-Din me appetite (pet aur sex) ki discipline ko nafs ki training ke roop me pesh kiya gaya hai. Imaandari: Islam celibacy ko aadarsh nahi maanta — ye entry gaze, fasting, prayer aur remembrance ki hai, retention physiology ki nahi.",
    practice: "Gaze guard karna, roza/fasting, salah, dhikr, seva.",
    source: "Qur'an 24:30–31 (reference verified; wording summary); al-Ghazali, Ihya Ulum al-Din — summary",
  },
  {
    id: "jewish",
    name: "Jewish Tradition",
    group: "Jewish",
    oneLine: "Celibacy nahi — seemaon ke dwara pavitrata (kedusha).",
    label: "Traditional",
    core: "Imaandari se: Judaism celibacy ya semen-retention-as-energy NAHI sikhati. Vivah aur vaivahik sambandh ek mitzvah (onah) hai; sahi intention ke saath vivah ke andar sexuality ko pavitra maana gaya hai — ye Iggeret HaKodesh ('The Holy Letter', 13th c., paramparik roop se Nahmanides se judi — attribution traditional/disputed hai) ka vishay hai. Yahan restraint ka matlab hai: boundaries dwara sanctification — varjit sambandh (Leviticus 18), family-purity (niddah), modesty, aur vivah ke bahar 'seed in vain' na nikaalna (Maimonides, Mishneh Torah, Forbidden Relations 21:9). Leviticus 19:2 — 'You shall be holy' — is poore kshetra ki neev hai.",
    practice: "Boundaries aur pavitrata ke niyam; vivah ke andar sanctified jeevan — upward-energy system ke roop me mat dekho.",
    source: "Leviticus 18, 19:2; Maimonides, Mishneh Torah (Sefer Kedusha); Iggeret HaKodesh (attribution traditional)",
  },
  {
    id: "stoic",
    name: "Greek / Stoic Tradition",
    group: "Greek / Stoic",
    oneLine: "Temperance (sophrosyne): desire ko reason aur sahi judgement se sambhalo.",
    label: "Ancient",
    core: "Stoic raasta self-mastery hai: desire is judgement se banta hai ki koi pleasure 'good' hai — judgement badlo, desire badlega. Epictetus: jo hamare control me hai (hamare judgements aur impulses) usi par kaam karo. Seneca: moderation, saada khana, thanda paani/fasting ke self-tests, aur luxury se doori jo appetite bhadkati hai. Marcus Aurelius baar-baar shareer ke khichaav ke bajaye ruling mind ko mahatva deta hai. Quote savdhaani: online ghoomte Stoic 'quotes' adhiktar paraphrase/misattribution hain — isliye yahan koi quote nahi, sirf verified summary.",
    practice: "Desire ki training, saada khana, swaichhik kasht ke chhote tests, judgement ki jaanch.",
    source: "Epictetus, Enchiridion §1 (verified); Seneca, Moral Letters; Marcus Aurelius, Meditations — summary only",
  },
  {
    id: "kemetic-ancient",
    name: "Ancient Kemetic (Egyptian) — Ka & Ma'at",
    group: "Kemetic / African",
    oneLine: "Ka jeevan-essence hai; Ma'at satya aur santulan ka kram — par chakra-energy system prachin source me NAHI milta.",
    label: "Ancient",
    core: "Prachin Egyptian dharm me ka vyakti ka vital essence/life-force pehlu hai, jo mrityu ke baad offerings se bana rehta hai (Pyramid Texts parampara). Ye koi sexual-energy-raising system nahi hai — chakras Bharatiya framework hai, use Kemet par project karna modern kaam hai. Ma'at satya, santulan, kram aur nyaya hai — devi bhi, cosmic/moral order bhi. 42 Declarations of Innocence (jinhe modern kitabon me '42 Laws of Ma'at' kaha jaata hai) Book of the Dead, Spell 125 se aati hain. Imaandari: koi prachin Egyptian source semen retention ya spine/chakra energy map NAHI sikhati — research me aisa kuch nahi mila, aur app aisa daava nahi karega.",
    practice: "Ma'at ke anusaar jeena — self-mastery, satya, galat kaam se sanyam.",
    source: "Pyramid Texts tradition (ka); Book of the Dead, Spell 125 (42 Declarations)",
  },
  {
    id: "kemetic-revival",
    name: "Kemetic Yoga / Smai Tawi — Modern Revival",
    group: "Kemetic / African",
    oneLine: "1970s me bana modern system — Egyptian temple art se prerit postures, saans aur dhyaan.",
    label: "Modern revival",
    core: "Smai Tawi ('union of the two lands') / Kemetic Yoga 1970s me Dr. Asar Hapi aur Elvrid Lawrence (Master Yirser Ra Hotep) dwara vikasit kiya gaya — Egyptian temple art ke poses ki vyakhya, geometric postures, spinal alignment, breath aur meditation, jiska lakshya 'internal life force energy' ka flow hai. Muata Ashby (Sema Tawi) iske doosre modern teacher hain. Ye modern revival systems hain — modern practice ke roop me moolyavaan, par inhe aparivartit prachin takneek kehna bei-maani hogi.",
    practice: "Kemetic Yoga postures, spinal alignment, breath, meditation — modern system ke roop me.",
    source: "Asar Hapi & Yirser Ra Hotep, Kemetic Yoga / Smai Tawi (1970s); Muata Ashby, Sema Tawi",
  },
];

// ---------- Energy Map ----------

export type Chakra = {
  id: string;
  name: string;
  sanskrit: string;
  color: string;
  stuck: string;
  move: string;
  exerciseIds: string[];
};

export const CHAKRAS: Chakra[] = [
  {
    id: "root",
    name: "Root",
    sanskrit: "Muladhara",
    color: "#b91c1c",
    stuck: "Dar, asuraksha, susti — energy zameen me hi atki, shareer bhaari lagta hai.",
    move: "Grounding: pairon ka kaam, mula bandha, prakriti me chalna.",
    exerciseIds: ["mula-bandha", "sprint-legs", "nature-walk"],
  },
  {
    id: "sacral",
    name: "Sacral (Sex Chakra)",
    sanskrit: "Svadhisthana",
    color: "#ea580c",
    stuck: "Urges, cravings, bechaini — energy yahin ghumti rehti hai, upar nahi badhti.",
    move: "Urge Protocol, thanda paani, mula bandha — energy ko roko mat, disha do.",
    exerciseIds: ["mula-bandha", "cold-shower", "kumbhaka"],
  },
  {
    id: "solar",
    name: "Solar Plexus",
    sanskrit: "Manipura",
    color: "#d97706",
    stuck: "Kamzor willpower, gussa, dullness — aag bujhi hui lagti hai.",
    move: "Kapalabhati, sakht training, fixed hours — agni jalao.",
    exerciseIds: ["kapalabhati", "cobra", "sprint-legs"],
  },
  {
    id: "heart",
    name: "Heart",
    sanskrit: "Anahata",
    color: "#15803d",
    stuck: "Bhaari-pan, band mehsoos hona — energy dil tak aakar ruk jaati hai.",
    move: "Backbends, seva, kritagyata — chhaati kholo.",
    exerciseIds: ["camel", "bridge", "cobra"],
  },
  {
    id: "throat",
    name: "Throat",
    sanskrit: "Vishuddha",
    color: "#0369a1",
    stuck: "Ankaha sach, andar ghutan — bolna hai par nikalta nahi.",
    move: "Mantra japa, speech discipline — awaaz ko saaf karo.",
    exerciseIds: ["mantra-om", "shoulderstand"],
  },
  {
    id: "thirdeye",
    name: "Third Eye",
    sanskrit: "Ajna",
    color: "#4338ca",
    stuck: "Bikhra mann, fantasy ka loop — dhyaan kahin tikta nahi.",
    move: "Trataka, nadi shodhana, dhyaan — ek bindu par tikna seekho.",
    exerciseIds: ["trataka", "nadi-shodhana", "chakra-meditation"],
  },
  {
    id: "crown",
    name: "Crown",
    sanskrit: "Sahasrara",
    color: "#7e22ce",
    stuck: "Khali-pan, disconnection — sab kuch karke bhi kuch missing lagta hai.",
    move: "Dhyaan aur maun — energy ka upar ka antim padav.",
    exerciseIds: ["chakra-meditation", "microcosmic-orbit", "headstand"],
  },
];

export const HONESTY_SUPPORTED: string[] = [
  "Exercise energy, mood aur neend sudhaarta hai — is poori report ka sabse strong, sabse replicated research finding.",
  "Neend ki regularity aur poori neend hormones aur energy ke liye asal me mayne rakhti hai (kam neend se testosterone 10–15% gira — JAMA 2011).",
  "Thanda paani (cold immersion) norepinephrine/dopamine tezi se badhata hai aur log alert mehsoos karte hain; stress/sleep-quality par asar asal hai par chhota aur seemit (2025 meta-analysis).",
  "Pelvic-floor training ke asal physiotherapy upyog hain (continence aadi) — 'energy raising' uski traditional framing hai.",
];

export const HONESTY_NOT_SUPPORTED: string[] = [
  "Long-term retention se testosterone badhna: mashhoor 'day-7, ~145%' wala aankda EK chhote 2003 study (Jiang et al.) se aaya tha jo 2021 me RETRACT ho gaya aur kabhi replicate nahi hua. Ye fact NAHI hai.",
  "Retention se strength, muscle, confidence ya 'superpowers': koi controlled study nahi — sirf anecdote.",
  "Har ejaculation shareer ko 'khaali' karta hai: hormones kuch ghanton me normal ho jaate hain; koi cumulative depletion proven nahi.",
  "Ojas, jing, kundalini, chakras measurable physiology ke roop me: ye traditional subtle-body frameworks hain — koi modern instrument inhe maapta nahi. Inhe parampara ke roop me samman do, lab-fact ke roop me nahi.",
];
