import type { Locale } from "@/lib/locales/types";

export type TarotElement = "air" | "fire" | "water" | "earth" | "aether";

export type TarotMotif =
  | "sunburst"
  | "chalice"
  | "crescent"
  | "pillars"
  | "compass"
  | "scales"
  | "star"
  | "eclipse"
  | "key"
  | "wheel"
  | "crown";

export interface TarotCard {
  id: number;
  roman: string;
  slug: string;
  element: TarotElement;
  motif: TarotMotif;
  name: Record<Locale, string>;
  archetype: Record<Locale, string>;
  upright: {
    keywords: Record<Locale, [string, string, string]>;
    meaning: Record<Locale, string>;
    advice: Record<Locale, string>;
  };
  reversed: {
    keywords: Record<Locale, [string, string, string]>;
    meaning: Record<Locale, string>;
    advice: Record<Locale, string>;
  };
}

export interface DrawnCardResult {
  card: TarotCard;
  isReversed: boolean;
  positionIndex: number;
}

export interface SynthesizedCardInsight {
  cardId: number;
  roman: string;
  name: string;
  positionLabel: string;
  isReversed: boolean;
  keywords: [string, string, string];
  interpretation: string;
  advice: string;
}

export interface SynthesizedReading {
  headline: string;
  themeLabel: string;
  energySummary: string;
  cardInsights: SynthesizedCardInsight[];
  synthesis: string;
  reflectionQuestion: string;
  elementalBalance: string;
}

export const MAJOR_ARCANA: TarotCard[] = [
  {
    id: 0,
    roman: "0",
    slug: "the-fool",
    element: "air",
    motif: "compass",
    name: { th: "เดอะ ฟูล", en: "The Fool", zh: "愚者" },
    archetype: { th: "ก้าวแรกแห่งความเป็นไปได้", en: "Threshold of Pure Potential", zh: "純粹潛能的起點" },
    upright: {
      keywords: {
        th: ["การเริ่มต้นใหม่", "ความเปิดกว้าง", "ศรัทธาในการเดินทาง"],
        en: ["Fresh Beginning", "Open Horizon", "Trusting Leap"],
        zh: ["全新起點", "開放視野", "無畏啟程"],
      },
      meaning: {
        th: "พลังงานของก้าวแรกที่ยังไม่ถูกตีกรอบด้วยความกลัวเก่าๆ เส้นทางตรงหน้าอาจยังไม่เห็นปลายทางครบทั้งหมด แต่ความพร้อมที่จะเรียนรู้และลองเดินคือจุดเปลี่ยนสำคัญ",
        en: "An unburdened first step invites you beyond old assumptions. You do not need every mile mapped out before honoring curiosity and setting out.",
        zh: "不被過去恐懼框住的純淨能量正在開啟。即使前方尚未完全明朗，懷抱好奇與誠意踏出第一步，便是轉折的關鍵。",
      },
      advice: {
        th: "ลดความกังวลว่าต้องสมบูรณ์แบบตั้งแต่วันแรก แล้วเปิดพื้นที่ให้ความอยากรู้นำทางอย่างมีสติ",
        en: "Release the demand for perfection on day one; take one deliberate step while staying observant.",
        zh: "放下第一步就必須完美的執念，在保持覺察的前提下勇敢展開行動。",
      },
    },
    reversed: {
      keywords: {
        th: ["ความลังเล", "การก้าวข้ามขั้นตอน", "ความประมาท"],
        en: ["Hesitation", "Unchecked Impulse", "Fear of Falling"],
        zh: ["猶豫不前", "倉促決定", "缺乏準備"],
      },
      meaning: {
        th: "อาจมีเสียงเตือนให้ชะลอจังหวะเพื่อตรวจดูข้อมูลหรือเงื่อนไขที่มองข้ามไป ความลังเลที่ค้างอยู่อาจเกิดจากความไม่ชัดเจนมากกว่าความไม่พร้อม",
        en: "Either overthinking is stalling a necessary departure, or haste is tempting you to skip crucial groundwork before committing.",
        zh: "你可能因過度猶豫而停滯，或因急躁而忽略了基礎檢視。此時適合先釐清條件與風險再前進。",
      },
      advice: {
        th: "เช็กรายละเอียดพื้นฐานให้ครบก่อนตัดสินใจใหญ่ แล้วความมั่นใจจะกลับมาเอง",
        en: "Verify one practical detail you have avoided; clarity will replace hesitation.",
        zh: "先補齊你一直迴避檢視的一個關鍵細節，安心感自然會浮現。",
      },
    },
  },
  {
    id: 1,
    roman: "I",
    slug: "the-magician",
    element: "air",
    motif: "key",
    name: { th: "เดอะ เมจิเชียน", en: "The Magician", zh: "魔術師" },
    archetype: { th: "เจตจำนงและการลงมือสร้าง", en: "Focused Craft & Agency", zh: "專注意志與顯化" },
    upright: {
      keywords: {
        th: ["ศักยภาพพร้อมใช้", "สมาธิชัดเจน", "ทักษะและการสื่อสาร"],
        en: ["Skillful Agency", "Clear Focus", "Resource Alignment"],
        zh: ["資源齊備", "高度專注", "溝通創造"],
      },
      meaning: {
        th: "คุณมีเครื่องมือ ทักษะ และข้อมูลเพียงพออยู่กับตัวแล้ว ช่วงเวลานี้เหมาะกับการรวบรวมความคิดให้เป็นรูปธรรมและสื่อสารเจตนาอย่างตรงไปตรงมา",
        en: "Every element required to shape an outcome is already within reach. Channel scattered ideas into one disciplined, tangible action.",
        zh: "你手中已經具備達成目標的工具與能力。現在最適合收斂分散的念頭，將構想落實成明確行動與對話。",
      },
      advice: {
        th: "เลือกหนึ่งเป้าหมายหลักและใช้ทักษะที่ถนัดที่สุดลงมือทำทันที",
        en: "Select a single priority today and apply your strongest craft directly.",
        zh: "選定一個核心焦點，立即運用你最擅長的專業去推動。",
      },
    },
    reversed: {
      keywords: {
        th: ["พลังกระจาย", "ความสงสัยในตนเอง", "การสื่อสารคลาดเคลื่อน"],
        en: ["Scattered Focus", "Self-Doubt", "Mixed Signals"],
        zh: ["能量分散", "自我懷疑", "表達失焦"],
      },
      meaning: {
        th: "ความคิดดีๆ อาจยังไม่ส่งผลเพราะถูกดึงความสนใจไปหลายทิศทาง หรือมีการสื่อสารที่ยังไม่ตรงกับความตั้งใจจริง",
        en: "Talent is diffusing across too many half-built plans, or words and actions are falling slightly out of alignment.",
        zh: "想法過多卻缺乏主軸，或外在表達與內在真正意圖出現落差，導致推進力道減弱。",
      },
      advice: {
        th: "ตัดสิ่งรบกวนที่ไม่จำเป็นออกชั่วคราว และทบทวนว่าคุณต้องการสื่อสารอะไรกันแน่",
        en: "Trim peripheral commitments and realign what you say with what you genuinely intend.",
        zh: "暫時刪減無關緊要的支線任務，重新校準內心意圖與對外說法。",
      },
    },
  },
  {
    id: 2,
    roman: "II",
    slug: "the-high-priestess",
    element: "water",
    motif: "crescent",
    name: { th: "เดอะ ไฮ พรีสเทส", en: "The High Priestess", zh: "女祭司" },
    archetype: { th: "ปัญญาจากความนิ่งและสัญชาตญาณ", en: "Quiet Intuition & Depth", zh: "深層直覺與靜觀" },
    upright: {
      keywords: {
        th: ["สัญชาตญาณแม่นยำ", "การสังเกตเงียบๆ", "ความจริงที่ยังไม่เปิดเผย"],
        en: ["Inner Knowing", "Still Observation", "Subtle Truth"],
        zh: ["敏銳直覺", "沉靜觀察", "隱藏脈絡"],
      },
      meaning: {
        th: "คำตอบที่แท้จริงไม่ได้อยู่ในเสียงรบกวนภายนอก แต่อยู่ในสิ่งที่คุณสังเกตเห็นมานานแล้ว จงให้เวลากับความนิ่งก่อนเร่งสรุปผล",
        en: "Not every insight yields to force. Step back from noise and listen to the subtle pattern you already sense beneath surface appearances.",
        zh: "真正的線索不在外界喧囂之中，而在你早已隱約察覺的細節裡。此刻適合靜下心觀察，不必急於表態。",
      },
      advice: {
        th: "เก็บแผนหรือความรู้สึกบางส่วนไว้กับตัวเองก่อน รอจนภาพรวมชัดเจนขึ้นจึงค่อยขยับ",
        en: "Hold your counsel a little longer; let unforced clarity surface before speaking.",
        zh: "先保留你的底牌與判斷，等待更多自然浮現的訊號再出手。",
      },
    },
    reversed: {
      keywords: {
        th: ["เพิกเฉยต่อลางสังหรณ์", "ความลับหรือความอึดอัด", "รับข้อมูลมากเกินไป"],
        en: ["Ignored Intuition", "Information Overload", "Guardedness"],
        zh: ["忽略直覺", "資訊過載", "過度防備"],
      },
      meaning: {
        th: "การฟังความเห็นภายนอกมากเกินไปกำลังกลบเสียงภายในใจตัวเอง หรือมีเรื่องค้างคาที่ควรเปิดใจพูดคุยอย่างนุ่มนวล",
        en: "External opinions are drowning out your own inner compass, or withheld feelings need gentle honesty.",
        zh: "外界過多雜音蓋過了你內在的聲音，或者有未說出口的感受需要被溫和地正視。",
      },
      advice: {
        th: "ปิดเสียงเปรียบเทียบสักพัก แล้วเขียนความรู้สึกจริงออกมาเป็นข้อๆ",
        en: "Pause external advice for twenty-four hours and write down what you already know to be true.",
        zh: "暫停向外尋求過多建議，靜心寫下你內心最真實的感受與疑問。",
      },
    },
  },
  {
    id: 3,
    roman: "III",
    slug: "the-empress",
    element: "earth",
    motif: "chalice",
    name: { th: "ดิ เอ็มเพรส", en: "The Empress", zh: "皇后" },
    archetype: { th: "ความอุดมสมบูรณ์และการบ่มเพาะ", en: "Abundance & Nurturing Growth", zh: "豐盛滋養與創造力" },
    upright: {
      keywords: {
        th: ["ความเจริญงอกงาม", "ความอบอุ่น", "พลังสร้างสรรค์"],
        en: ["Flourishing", "Warmth", "Creative Fertility"],
        zh: ["自然豐盛", "溫柔滋養", "靈感湧現"],
      },
      meaning: {
        th: "สิ่งที่คุณดูแลและใส่ใจอย่างต่อเนื่องกำลังเริ่มผลิดอกออกผล เป็นช่วงเวลาที่เหมาะกับการบำรุงความสัมพันธ์ งานศิลปะ และสุขภาพกายใจ",
        en: "What you tend patiently is maturing into tangible richness. Nurture beauty, comfort, and steady creative cultivation.",
        zh: "你長期投入心力耕耘的事物正在迎來成長。現在適合以從容與善意照顧身心、關係與創作項目。",
      },
      advice: {
        th: "ให้รางวัลตัวเองและดูแลรากฐานชีวิตให้มั่นคง ผลลัพธ์ที่ดีจะเติบโตตามธรรมชาติ",
        en: "Invest in comfort, nourishment, and patience; growth responds better to care than pressure.",
        zh: "照顧好生活品質與身心節奏，用滋養取代緊迫逼策。",
      },
    },
    reversed: {
      keywords: {
        th: ["ทุ่มเทจนลืมตัวเอง", "ความคิดสร้างสรรค์ติดขัด", "ความกังวลเรื่องคุณค่า"],
        en: ["Depletion", "Creative Block", "Overgiving"],
        zh: ["過度付出", "靈感停滯", "自我忽略"],
      },
      meaning: {
        th: "คุณอาจดูแลคนอื่นหรือภาระงานมากจนหลงลืมการเติมพลังให้ตัวเอง ภาวะฝืดเคืองที่เกิดขึ้นกำลังขอให้กลับมาพักและจัดสมดุล",
        en: "Care directed solely outward leaves your own well dry. Creative or emotional stagnation signals a need to replenish first.",
        zh: "你把過多精力給予他人與責任，卻忘了替自己充電。目前的疲乏提醒你需要先收回照顧自己的能量。",
      },
      advice: {
        th: "หันกลับมาดูแลความต้องการของตัวเองเป็นอันดับแรกในสัปดาห์นี้",
        en: "Restore one personal ritual that feeds your body and creative spirit before giving more.",
        zh: "本週先恢復一件能真正讓自己放鬆與恢復元氣的小習慣。",
      },
    },
  },
  {
    id: 4,
    roman: "IV",
    slug: "the-emperor",
    element: "fire",
    motif: "pillars",
    name: { th: "ดิ เอ็มเพอเรอร์", en: "The Emperor", zh: "皇帝" },
    archetype: { th: "โครงสร้าง วินัย และขอบเขต", en: "Structure, Order & Stewardship", zh: "秩序結構與穩定承擔" },
    upright: {
      keywords: {
        th: ["ความมั่นคง", "กรอบกติกาชัดเจน", "ภาวะผู้นำ"],
        en: ["Stability", "Clear Boundaries", "Strategic Leadership"],
        zh: ["穩固根基", "明確界線", "理性領導"],
      },
      meaning: {
        th: "สถานการณ์ต้องการการตัดสินใจที่เด็ดขาด การวางระบบ และการรักษาขอบเขตที่ชัดเจน ความมีวินัยในตอนนี้จะสร้างเกราะคุ้มกันระยะยาว",
        en: "Order and clear boundaries create safety for ambition to stand. Lead with measured authority, consistency, and accountability.",
        zh: "局勢需要清晰的規則、系統化規劃與明確立場。當下的自律與決斷力將為未來建立穩固護城河。",
      },
      advice: {
        th: "จัดลำดับความสำคัญเป็นระบบและกล้าปฏิเสธสิ่งที่เกินขอบเขตความรับผิดชอบ",
        en: "Establish firm timelines and decline obligations that dilute your primary structure.",
        zh: "梳理優先順序並果斷守住界線，把精力留給真正重要的結構。",
      },
    },
    reversed: {
      keywords: {
        th: ["ความแข็งตึงเกินไป", "การควบคุมที่สร้างแรงต้าน", "ขาดความยืดหยุ่น"],
        en: ["Rigidity", "Control Friction", "Unsteady Ground"],
        zh: ["過度強硬", "控制焦慮", "缺乏彈性"],
      },
      meaning: {
        th: "ความพยายามควบคุมทุกตัวแปรอาจกำลังสร้างความเครียดหรือแรงเสียดทาน หรืออีกด้านคือโครงสร้างเดิมเริ่มหลวมจนต้องจัดระเบียบใหม่",
        en: "Holding too tightly breeds resistance, or conversely, neglected structure is making routines feel unpredictable.",
        zh: "試圖掌控每個變數反而造成緊繃與阻力，或者原有的計畫紀律出現鬆動，需要重新校準彈性與規則。",
      },
      advice: {
        th: "แยกแยะระหว่างเรื่องที่ควบคุมได้จริงกับเรื่องที่ควรปล่อยให้เป็นไปตามจังหวะ",
        en: "Separate non-negotiable standards from rigid habits that can safely soften.",
        zh: "區分真正不可退讓的原則與可以放軟調整的執行方式。",
      },
    },
  },
  {
    id: 5,
    roman: "V",
    slug: "the-hierophant",
    element: "earth",
    motif: "pillars",
    name: { th: "เดอะ ไฮโรแฟนต์", en: "The Hierophant", zh: "教皇" },
    archetype: { th: "ภูมิปัญญาร่วมและหลักยึดมั่น", en: "Lineage, Counsel & Ethics", zh: "傳承智慧與信念準則" },
    upright: {
      keywords: {
        th: ["คำแนะนำจากผู้รู้", "คุณค่าที่ยึดถือ", "การเรียนรู้เชิงลึก"],
        en: ["Wise Mentorship", "Shared Values", "Deep Study"],
        zh: ["良師指引", "核心價值", "深耕學習"],
      },
      meaning: {
        th: "การยึดหลักการที่พิสูจน์แล้วหรือขอคำปรึกษาจากผู้มีประสบการณ์จะช่วยลดความผิดพลาดได้ดี เหมาะกับการศึกษาเพิ่มเติมและทำตามพันธสัญญาอย่างซื่อสัตย์",
        en: "Time-tested methods, study, and trusted mentors offer reliable bearings. Honor commitments and align choices with enduring values.",
        zh: "遵循經過驗證的方法、向資深前輩請益，或回歸專業進修，能為你減少試錯成本並穩健推進。",
      },
      advice: {
        th: "เปิดใจรับคำชี้แนะจากผู้เชี่ยวชาญหรือคนที่คุณนับถือในสายงานนั้น",
        en: "Seek perspective from a credible mentor or proven framework before improvising.",
        zh: "向值得信賴的前輩或經典方法尋求建議，不必獨自摸索。",
      },
    },
    reversed: {
      keywords: {
        th: ["ตั้งคำถามต่อกรอบเดิม", "ต้องการอิสระทางความคิด", "กฎเกณฑ์ที่ล้าสมัย"],
        en: ["Unconventional Path", "Questioning Dogma", "Inner Authority"],
        zh: ["打破成規", "獨立思考", "重審舊習"],
      },
      meaning: {
        th: "รูปแบบหรือความคาดหวังแบบเดิมอาจไม่ตอบโจทย์ชีวิตของคุณในบทนี้แล้ว ถึงเวลาเลือกเก็บเฉพาะแก่นที่ยังใช่และกล้าออกแบบวิถีของตัวเอง",
        en: "Inherited rules or expectations no longer fit who you are becoming. Keep the spirit of wisdom while releasing empty formality.",
        zh: "傳統框架或他人的期待已不再貼合你現階段的成長，是時候保有智慧本質、同時勇於走出自己的方式。",
      },
      advice: {
        th: "ทบทวนว่าคุณทำสิ่งนี้เพราะเห็นคุณค่าจริง หรือทำเพียงเพราะเคยชินตามคนอื่น",
        en: "Ask which rule you follow out of conviction versus quiet habit.",
        zh: "分辨自己遵循的究竟是內心認同的價值，還是單純因循慣性。",
      },
    },
  },
  {
    id: 6,
    roman: "VI",
    slug: "the-lovers",
    element: "air",
    motif: "chalice",
    name: { th: "เดอะ เลิฟเวอร์ส", en: "The Lovers", zh: "戀人" },
    archetype: { th: "การประสานใจและการเลือกอย่างซื่อสัตย์", en: "Harmony & Conscious Choice", zh: "真誠連結與重要抉擇" },
    upright: {
      keywords: {
        th: ["ความสอดคล้อง", "การตัดสินใจด้วยหัวใจ", "พันธมิตรที่ลงตัว"],
        en: ["Alignment", "Heartfelt Choice", "Mutual Resonance"],
        zh: ["價值共鳴", "誠實選擇", "契合夥伴"],
      },
      meaning: {
        th: "ความสัมพันธ์หรือความร่วมมือที่มีพื้นฐานจากความจริงใจกำลังเบ่งบาน นอกจากนี้ไพ่ยังสื่อถึงจุดที่ต้องเลือกทางที่สอดคล้องกับตัวตนที่แท้จริงของคุณ",
        en: "Deep resonance grows where honesty meets mutual respect. This card signals an important choice aligned with your authentic values.",
        zh: "建立在坦誠與互相尊重上的關係或合作正走向契合；同時也象徵一個需要與本心對齊的重要決定。",
      },
      advice: {
        th: "เลือกเส้นทางที่ทำให้คุณเคารพตัวเองได้เต็มที่ ทั้งต่อหน้าและลับหลัง",
        en: "Choose the commitment you can stand behind with undivided integrity.",
        zh: "選擇那條即使在無人看見時、你依然能坦然面對自己的道路。",
      },
    },
    reversed: {
      keywords: {
        th: ["ความขัดแย้งในใจ", "ค่านิยมไม่ตรงกัน", "การผัดวันตัดสินใจ"],
        en: ["Inner Division", "Misaligned Values", "Indecision"],
        zh: ["內心拉扯", "價值分歧", "猶豫不決"],
      },
      meaning: {
        th: "ความไม่ลงตัวที่เกิดขึ้นอาจมาจากความคาดหวังที่ไม่ตรงกัน หรือการพยายามรักษาสองทางเลือกที่ไม่เข้ากันไว้พร้อมๆ กัน",
        en: "Friction arises when priorities pull in opposite directions or when pleasing everyone delays an honest decision.",
        zh: "當試圖同時討好兩端或價值觀出現落差時，內心的消耗便會浮現。需要面對真實的取捨。",
      },
      advice: {
        th: "สื่อสารความคาดหวังให้ชัดเจนก่อนรับปากหรือเดินหน้าต่อ",
        en: "Clarify unspoken expectations before renewing any agreement.",
        zh: "在繼續投入之前，先把未說清的期待與底線坦誠溝通。",
      },
    },
  },
  {
    id: 7,
    roman: "VII",
    slug: "the-chariot",
    element: "water",
    motif: "compass",
    name: { th: "เดอะ แชริออต", en: "The Chariot", zh: "戰車" },
    archetype: { th: "แรงขับเคลื่อนและการคุมบังเหียน", en: "Momentum & Mastery of Direction", zh: "堅定前進與駕馭方向" },
    upright: {
      keywords: {
        th: ["ความก้าวหน้าเร็ว", "ความมุ่งมั่น", "การเอาชนะอุปสรรค"],
        en: ["Decisive Momentum", "Determined Will", "Forward Breakthrough"],
        zh: ["強勁推進", "意志堅定", "突破阻礙"],
      },
      meaning: {
        th: "พลังขับเคลื่อนกำลังพุ่งไปข้างหน้าอย่างชัดเจน แม้จะมีแรงดึงสองขั้วอยู่รอบตัว แต่ถ้าคุณจับเป้าหมายให้มั่นจะสามารถผ่านจุดติดขัดได้",
        en: "Progress accelerates when conflicting impulses are harnessed toward one clear destination. Stay steady at the reins.",
        zh: "只要目標鎖定清晰，即使身處拉扯與考驗之中，你仍能憑藉自律與決心突破僵局、加速前進。",
      },
      advice: {
        th: "กำหนดทิศทางให้ชัดแล้วเดินหน้าต่อเนื่อง อย่าปล่อยให้อารมณ์ชั่วคราวทำให้ไขว้เขว",
        en: "Commit to one route for the next milestone and keep your eyes on the road ahead.",
        zh: "為下個階段定好唯一航向並持續推進，不被一時情緒打亂節奏。",
      },
    },
    reversed: {
      keywords: {
        th: ["เร่งรีบจนเสียศูนย์", "ทิศทางไม่นิ่ง", "ความเหนื่อยล้าจากการฝืน"],
        en: ["Spinning Wheels", "Loss of Direction", "Forced Pace"],
        zh: ["方向失焦", "用力過猛", "節奏失衡"],
      },
      meaning: {
        th: "ความพยายามเร่งให้ถึงเส้นชัยเร็วเกินไปอาจทำให้พลังงานรั่วไหลและหลงทิศ การหยุดตั้งหลักไม่ได้แปลว่าถอยหลัง",
        en: "Pushing harder without checking your map wastes momentum. Pausing to recalibrate direction saves time overall.",
        zh: "在未校準方向前盲目加速，只會加速疲乏與偏離。暫停下來重新校正，反而能更快抵達。",
      },
      advice: {
        th: "ลดความเร็วลงหนึ่งระดับเพื่อตรวจเช็กว่าเป้าหมายปลายทางยังเหมือนเดิมหรือไม่",
        en: "Ease off the accelerator briefly to confirm you are still heading where you actually want to go.",
        zh: "稍微放慢車速，確認眼前的終點是否依然是你真正想去的地方。",
      },
    },
  },
  {
    id: 8,
    roman: "VIII",
    slug: "strength",
    element: "fire",
    motif: "sunburst",
    name: { th: "สเตร็งท์", en: "Strength", zh: "力量" },
    archetype: { th: "ความกล้าหาญอันอ่อนโยน", en: "Gentle Courage & Self-Mastery", zh: "柔韌勇氣與內在定力" },
    upright: {
      keywords: {
        th: ["ความเข้มแข็งจากภายใน", "ความเมตตาต่อตนเอง", "ความอดทนที่สง่างาม"],
        en: ["Calm Courage", "Compassion", "Quiet Resilience"],
        zh: ["內在定力", "溫柔包容", "持久韌性"],
      },
      meaning: {
        th: "ชัยชนะที่แท้จริงในสถานการณ์นี้ไม่ได้มาจากการปะทะแข็งกร้าว แต่มาจากความนิ่ง สุขุม และความเมตตาที่เอาชนะความกลัวได้จากภายใน",
        en: "True resilience looks like patience rather than force. Your calm, compassionate presence softens tensions others cannot break.",
        zh: "此刻的化解之道不在於硬碰硬，而在於沉穩的耐心與同理心。柔和而堅定的態度能平息外在與內心的焦躁。",
      },
      advice: {
        th: "ใช้ความเข้าใจและความสม่ำเสมอรับมือกับปัญหาที่ตึงเครียด",
        en: "Meet friction with steadiness and patience instead of matching its volume.",
        zh: "以穩定與善意回應壓力，不必用同樣的焦慮去對抗環境。",
      },
    },
    reversed: {
      keywords: {
        th: ["หมดไฟ", "สงสัยในความสามารถ", "อารมณ์อ่อนไหว"],
        en: ["Inner Fatigue", "Self-Criticism", "Thin Patience"],
        zh: ["精力耗損", "自我苛責", "耐心見底"],
      },
      meaning: {
        th: "ความเหนื่อยสะสมอาจทำให้คุณเผลอตำหนิตัวเองรุนแรงเกินไป หรือรู้สึกว่ากำลังใจลดลงกว่าปกติ",
        en: "Exhaustion is disguising itself as inadequacy. You are not weak—your reserves simply need quiet restoration.",
        zh: "累積的疲憊正偽裝成自我懷疑。你並非不夠強大，而是內在儲備急需安靜的休養與接納。",
      },
      advice: {
        th: "พูดกับตัวเองอย่างใจดีเหมือนที่พูดกับเพื่อนสนิท และพักผ่อนให้เพียงพอ",
        en: "Replace harsh inner commentary with the tone you would offer a close friend.",
        zh: "像安慰摯友一樣對待自己，今天先允許自己減壓休息。",
      },
    },
  },
  {
    id: 9,
    roman: "IX",
    slug: "the-hermit",
    element: "earth",
    motif: "star",
    name: { th: "เดอะ เฮอร์มิต", en: "The Hermit", zh: "隱士" },
    archetype: { th: "การใคร่ครวญและแสงนำทางภายใน", en: "Solitude & Inner Lantern", zh: "獨處沉思與內在明燈" },
    upright: {
      keywords: {
        th: ["ความสงบเพื่อทบทวน", "ปัญญาจากประสบการณ์", "การถอยเพื่อมองชัด"],
        en: ["Wise Solitude", "Self-Reflection", "Measured Guidance"],
        zh: ["清醒獨處", "深度省思", "內在智慧"],
      },
      meaning: {
        th: "นี่คือจังหวะอันมีค่าของการเว้นระยะจากความวุ่นวาย เพื่อฟังความคิดของตัวเองให้ชัดขึ้น แสงตะเกียงในมืออาจส่องเห็นเพียงก้าวถัดไป แต่นั่นก็เพียงพอแล้ว",
        en: "Stepping away from crowd noise reveals truths haste cannot see. The lantern illuminates one step ahead—trust the quiet pace.",
        zh: "從繁雜人群中適度抽離，能讓你看清忙亂時無法察覺的真相。手上的提燈雖只照亮眼前一步，已足夠帶你走出迷霧。",
      },
      advice: {
        th: "จัดเวลาอยู่กับตัวเองอย่างตั้งใจโดยไม่มีหน้าจอรบกวนอย่างน้อย 30 นาที",
        en: "Carve out uninterrupted quiet time away from screens to audit your genuine priorities.",
        zh: "替自己保留一段不被訊息打擾的獨處時光，整理真正重要的優先序。",
      },
    },
    reversed: {
      keywords: {
        th: ["ความโดดเดี่ยว", "ปิดกั้นความช่วยเหลือ", "จมอยู่กับความคิดวนซ้ำ"],
        en: ["Isolation", "Refusing Support", "Overthinking"],
        zh: ["過度孤立", "拒絕援手", "反覆內耗"],
      },
      meaning: {
        th: "การเก็บตัวที่นานเกินไปอาจเปลี่ยนจากความสงบเป็นความเหงาหรือการคิดวนในกรอบเดิม ลองเปิดประตูให้มุมมองใหม่จากคนไว้ใจ",
        en: "Healthy solitude has tipped into withdrawal or circular rumination. Let trusted company offer fresh air.",
        zh: "健康的沉澱若持續過久，容易轉成封閉與反覆鑽牛角尖。試著向信任的人敞開一點對話窗口。",
      },
      advice: {
        th: "ทักทายหรือแลกเปลี่ยนความคิดกับคนที่เข้าใจคุณสักคนในวันนี้",
        en: "Reach out to one grounded person and share what you have been carrying alone.",
        zh: "今天就聯絡一位理解你的朋友，分享那些你獨自承受已久的念頭。",
      },
    },
  },
  {
    id: 10,
    roman: "X",
    slug: "wheel-of-fortune",
    element: "fire",
    motif: "wheel",
    name: { th: "วีล ออฟ ฟอร์จูน", en: "Wheel of Fortune", zh: "命運之輪" },
    archetype: { th: "จังหวะวงรอบและจุดเปลี่ยนของเวลา", en: "Cycles & Pivotal Turning Points", zh: "週期轉換與契機流轉" },
    upright: {
      keywords: {
        th: ["จุดเปลี่ยนจังหวะ", "โอกาสที่วนกลับมา", "การปรับตัวตามกระแส"],
        en: ["Turning Cycle", "Serendipity", "Timely Shift"],
        zh: ["局勢轉折", "契機降臨", "順勢應變"],
      },
      meaning: {
        th: "กงล้อสถานการณ์กำลังหมุนเปลี่ยนเข้าสู่บทใหม่ สิ่งที่เคยนิ่งอาจเริ่มเคลื่อนไหวรวดเร็ว จงมองหาจังหวะที่เปิดขึ้นและปรับตัวด้วยใจที่เปิดกว้าง",
        en: "Circumstances are shifting into a new phase. Notice unexpected openings and remain nimble while patterns rearrange.",
        zh: "停滯多時的局勢正在轉動進入新週期。留意突然出現的連動與巧合，保持靈活身段便能乘勢而上。",
      },
      advice: {
        th: "พร้อมรับความเปลี่ยนแปลงอย่างคล่องตัว และคว้าโอกาสเล็กๆ ที่เข้ามาถูกจังหวะ",
        en: "Stay adaptable; act promptly on timely openings without clinging to yesterday's plan.",
        zh: "保持策略彈性，當合適的窗口開啟時果斷跟上。",
      },
    },
    reversed: {
      keywords: {
        th: ["จังหวะล่าช้า", "รูปแบบเดิมซ้ำรอย", "ต้านทานความเปลี่ยนแปลง"],
        en: ["Temporary Delay", "Repeating Loop", "Resistance to Change"],
        zh: ["暫時延宕", "舊習重演", "抗拒變動"],
      },
      meaning: {
        th: "ความล่าช้าหรือเหตุการณ์ซ้ำเดิมกำลังชวนให้คุณสังเกตว่าอะไรคือจุดที่ยังยึดติด ไม่ใช่โชคร้ายถาวร แต่เป็นช่วงพักก่อนหมุนต่อ",
        en: "Delays or familiar patterns are surfacing so you can break an old loop rather than repeat it.",
        zh: "眼前的延遲或重複狀況，其實是在提醒你看見並打破舊循環，而非永遠停滯。",
      },
      advice: {
        th: "เปลี่ยนวิธีการตอบสนองต่อเหตุการณ์เดิมสักหนึ่งอย่าง แล้ววงจรจะเริ่มขยับ",
        en: "Alter one habitual reaction in a recurring scenario to shift the cycle.",
        zh: "面對熟悉的老問題時刻意換一種回應方式，循環就會開始鬆動。",
      },
    },
  },
  {
    id: 11,
    roman: "XI",
    slug: "justice",
    element: "air",
    motif: "scales",
    name: { th: "จัสติซ", en: "Justice", zh: "正義" },
    archetype: { th: "ความเที่ยงตรงและเหตุผลที่สมดุล", en: "Clarity, Balance & Accountability", zh: "公正衡平與因果清晰" },
    upright: {
      keywords: {
        th: ["ความยุติธรรม", "ความชัดเจนของเหตุและผล", "ข้อตกลงที่โปร่งใส"],
        en: ["Fair Balance", "Objective Truth", "Clear Accountability"],
        zh: ["客觀平衡", "透明契約", "因果明確"],
      },
      meaning: {
        th: "ถึงเวลาชั่งน้ำหนักข้อเท็จจริงอย่างปราศจากอคติ การกระทำและความซื่อสัตย์ที่ผ่านมาจะสะท้อนผลกลับมาอย่างสมเหตุสมผล เหมาะกับการตรวจเอกสารและสัญญา",
        en: "Truth and fairness govern the outcome. Weigh evidence objectively, honor agreements, and let transparent facts settle uncertainty.",
        zh: "此刻需要不偏不倚地檢視事實與條款。過往的誠信與付出將得到相對應的回饋，也適合處理合約與權責劃分。",
      },
      advice: {
        th: "ตัดสินใจบนฐานข้อเท็จจริงและความเป็นธรรมต่อทุกฝ่ายรวมถึงตัวคุณเอง",
        en: "Base your next decision strictly on verified facts and fair mutual terms.",
        zh: "以客觀證據與雙方都公平的準則做出決定，不委屈自己也不偏頗他人。",
      },
    },
    reversed: {
      keywords: {
        th: ["ความไม่สมดุล", "เลี่ยงความจริง", "อคติในการตัดสิน"],
        en: ["Imbalance", "Avoided Accountability", "Clouded Judgment"],
        zh: ["失衡偏頗", "逃避責任", "判斷受擾"],
      },
      meaning: {
        th: "อาจมีความรู้สึกว่ากติกาไม่เป็นธรรม หรือมีมุมมองที่เอนเอียงเพราะอารมณ์ ควรตรวจทานรายละเอียดที่คลุมเครือให้กระจ่างก่อนสรุป",
        en: "Either an unfair arrangement needs correction, or personal bias is tipping the scales before all facts are reviewed.",
        zh: "你可能感受到互動中的不對等，或情緒影響了客觀判斷。先釐清模糊的細節再下定論。",
      },
      advice: {
        th: "มองสถานการณ์จากมุมบุคคลที่สามเพื่อเช็กว่าจุดสมดุลหายไปตรงไหน",
        en: "Review the situation as a neutral third party to spot where fairness slipped.",
        zh: "試著站在第三方旁觀者的角度，檢查究竟哪個環節失去了平衡。",
      },
    },
  },
  {
    id: 12,
    roman: "XII",
    slug: "the-hanged-man",
    element: "water",
    motif: "eclipse",
    name: { th: "เดอะ แฮงก์แมน", en: "The Hanged Man", zh: "倒吊人" },
    archetype: { th: "การหยุดพักเพื่อเปลี่ยนมุมมอง", en: "Sacred Pause & Reframing", zh: "暫停換位與視角翻轉" },
    upright: {
      keywords: {
        th: ["เปลี่ยนมุมมอง", "การยอมรับจังหวะหยุด", "ปล่อยวางการฝืน"],
        en: ["New Perspective", "Intentional Pause", "Wise Surrender"],
        zh: ["視角轉換", "主動沉澱", "放下強求"],
      },
      meaning: {
        th: "การที่เรื่องบางอย่างยังไม่ขยับในตอนนี้ไม่ใช่ความสูญเปล่า แต่เป็นพื้นที่ให้คุณมองปัญหาจากมุมกลับด้าน คำตอบใหม่จะเกิดเมื่อหยุดฝืนดึงดัน",
        en: "Temporary suspension is inviting a complete shift in vantage point. Letting go of brute force unlocks a fresher way forward.",
        zh: "眼前的暫時停頓並非白費力氣，而是邀請你倒轉視角觀看問題。當你停止硬推，新的解法自然會浮現。",
      },
      advice: {
        th: "หยุดดันทุรังในวิธีเดิมชั่วคราว แล้วตั้งคำถามว่าถ้ามองกลับด้านเรื่องนี้กำลังสอนอะไร",
        en: "Suspend the old tactic for a moment and examine the problem from the opposite angle.",
        zh: "先暫停舊的硬推方式，反過來思考這段等待正在替你過濾什麼。",
      },
    },
    reversed: {
      keywords: {
        th: ["ติดค้างโดยไม่จำเป็น", "ลังเลไม่ลงมือ", "เสียสละจนเกินพอดี"],
        en: ["Needless Stalling", "Martyrdom", "Ready to Move"],
        zh: ["無謂拖延", "過度犧牲", "準備解套"],
      },
      meaning: {
        th: "ช่วงเวลาของการรอคอยสิ้นสุดลงแล้ว หากยังจมอยู่กับความลังเลอาจกลายเป็นการเสียเวลาโดยเปล่าประโยชน์ ถึงเวลาปลดปมและขยับตัว",
        en: "The pause has served its purpose; remaining frozen now stems from fear or misplaced obligation rather than wisdom.",
        zh: "沉澱期其實已經足夠，若繼續停在原地只是出於拖延或過度忍讓。現在可以起身解開束縛了。",
      },
      advice: {
        th: "เลือกหนึ่งพันธะที่ไม่จำเป็นแล้วปล่อยวางเพื่อคืนเวลาให้ตัวเอง",
        en: "Release one thankless delay and take a concrete step out of limbo.",
        zh: "放棄一件早就無效的消耗或等待，用一個具體小行動走出僵局。",
      },
    },
  },
  {
    id: 13,
    roman: "XIII",
    slug: "death",
    element: "water",
    motif: "eclipse",
    name: { th: "เดธ", en: "Death", zh: "死神" },
    archetype: { th: "การปิดฉากเพื่อเกิดใหม่", en: "Profound Transition & Renewal", zh: "徹底告別與蛻變新生" },
    upright: {
      keywords: {
        th: ["การผลัดเปลี่ยนบทชีวิต", "ปล่อยสิ่งที่หมดวาระ", "พื้นที่สำหรับการเริ่มต้น"],
        en: ["Deep Transformation", "Clean Closure", "Natural Renewal"],
        zh: ["深度蛻變", "乾脆結束", "騰出新生空間"],
      },
      meaning: {
        th: "บทหนึ่งของสถานการณ์กำลังปิดฉากลงอย่างสมบูรณ์เพื่อให้บทใหม่เกิดขึ้นได้จริง การปล่อยมือจากสิ่งที่หมดหน้าที่แล้วคือความก้าวหน้า",
        en: "An old chapter has reached natural completion. Allowing outdated forms to end clears essential space for genuine renewal.",
        zh: "某個階段已經完成它的任務並走向自然終點。乾脆地告別過時的人事物，才能讓真正的新生進駐生命。",
      },
      advice: {
        th: "กล้าปิดประตูบานที่จบไปแล้วอย่างเคารพ เพื่อเปิดรับอากาศใหม่",
        en: "Grant clean closure to what has finished so new vitality has room to enter.",
        zh: "帶著感謝與尊重關閉已經結束的章節，迎接全新的起點。",
      },
    },
    reversed: {
      keywords: {
        th: ["ยึดติดอดีต", "กลัวการเปลี่ยนแปลง", "ชะลอสิ่งที่ควรจบ"],
        en: ["Clinging to the Past", "Fear of Letting Go", "Slow Transition"],
        zh: ["執著過往", "害怕轉變", "拖延蛻變"],
      },
      meaning: {
        th: "การรั้งสิ่งที่ไม่สอดคล้องกับปัจจุบันไว้กำลังใช้พลังงานมากเกินไป ความเปลี่ยนผ่านที่หลีกเลี่ยงไม่ได้จะนุ่มนวลขึ้นทันทีที่ยอมรับ",
        en: "Holding onto an expired chapter drains energy meant for your next stage. Transition softens the moment resistance eases.",
        zh: "死守早已不再合適的現狀正消耗大量心力。一旦願意鬆手接受變化，過程反而會變得平順許多。",
      },
      advice: {
        th: "สำรวจว่ามีนิสัย งาน หรือความกังวลใดที่ถึงเวลาวางลงได้แล้ว",
        en: "Name one habit or attachment that belongs to last year and gently set it down.",
        zh: "誠實點出一件早就屬於過去的執念或習慣，溫柔地將它放下。",
      },
    },
  },
  {
    id: 14,
    roman: "XIV",
    slug: "temperance",
    element: "fire",
    motif: "chalice",
    name: { th: "เทมเพอแรนซ์", en: "Temperance", zh: "節制" },
    archetype: { th: "การหลอมรวมและจังหวะพอดี", en: "Alchemy, Balance & Calm Pace", zh: "調和融合與中庸之道" },
    upright: {
      keywords: {
        th: ["ความกลมกลืน", "ความพอดี", "การเยียวยาอย่างค่อยเป็นค่อยไป"],
        en: ["Harmony", "Measured Blending", "Patient Healing"],
        zh: ["和諧平衡", "細水長流", "溫和修復"],
      },
      meaning: {
        th: "ความสำเร็จในเรื่องนี้เกิดจากการผสมผสานความต่างเข้าด้วยกันอย่างใจเย็น ไม่เร่งร้อน ไม่สุดโต่ง จังหวะที่สม่ำเสมอจะพาไปสู่จุดลงตัว",
        en: "Lasting results come from patient synthesis rather than extremes. Blend contrasting needs carefully and trust gradual integration.",
        zh: "事情的圓滿來自於不極端、不急躁的細水長流。將原本衝突的兩端慢慢融合，就能走出穩定長遠的平衡之道。",
      },
      advice: {
        th: "ปรับจังหวะชีวิตและการทำงานให้อยู่ในจุดที่ทำได้ยาวโดยไม่ฝืน",
        en: "Choose the sustainable middle path today instead of all-or-nothing leaps.",
        zh: "選擇今天能長期持續下去的中道節奏，避開非黑即白的極端衝刺。",
      },
    },
    reversed: {
      keywords: {
        th: ["สุดโต่ง", "ขาดความอดทน", "จังหวะชีวิตแปรปรวน"],
        en: ["Excess", "Impatience", "Friction Between Extremes"],
        zh: ["失衡極端", "急躁缺耐", "內在拉扯"],
      },
      meaning: {
        th: "การแกว่งไปมาระหว่างความเร่งรีบจัดกับความเหนื่อยล้าทำให้แผนรวนได้ง่าย กลับมาปรับสมดุลทีละน้อยก่อนเดินต่อ",
        en: "Swinging between overdrive and exhaustion disrupts steadiness. Re-center your pace before adding further demands.",
        zh: "在過度衝刺與突然精疲力竭之間來回擺盪，使進度難以穩定。先調回平穩呼吸再繼續。",
      },
      advice: {
        th: "ลดระดับความเข้มข้นลงครึ่งหนึ่งแล้วรักษาความต่อเนื่องแทน",
        en: "Halve the intensity today and restore steady rhythm over dramatic bursts.",
        zh: "今天把用力程度減半，用穩定節律取代一次性透支。",
      },
    },
  },
  {
    id: 15,
    roman: "XV",
    slug: "the-devil",
    element: "earth",
    motif: "key",
    name: { th: "เดอะ เดวิล", en: "The Devil", zh: "惡魔" },
    archetype: { th: "เงื่อนไขที่ผูกมัดและการรู้เท่าทัน", en: "Attachment, Shadow & Liberation", zh: "執念束縛與覺醒掙脫" },
    upright: {
      keywords: {
        th: ["ความยึดติด", "แรงดึงดูดระยะสั้น", "เงื่อนไขที่มองไม่เห็น"],
        en: ["Attachment", "Temptation", "Hidden Contract"],
        zh: ["過度執迷", "短期誘惑", "隱形枷鎖"],
      },
      meaning: {
        th: "มีบางสิ่งกำลังดึงพลังหรือเวลาของคุณผ่านความกลัว ความเคยชิน หรือผลตอบแทนฉาบฉวย ลองมองใกล้ๆ จะเห็นว่ากุญแจปลดล็อกอยู่ในมือคุณเอง",
        en: "An old habit, fear, or tempting shortcut holds undue leverage over your energy. Look closely—the chain is looser than it appears.",
        zh: "某種慣性、恐懼或短期利益正在消耗你的自由。仔細一看其實那副鎖鏈並不緊，真正決定去留的鑰匙一直都在你手裡。",
      },
      advice: {
        th: "ยอมรับแรงจูงใจที่แท้จริงของตัวเองอย่างตรงไปตรงมา แล้วทวงอำนาจตัดสินใจคืน",
        en: "Name the attachment honestly without shame; awareness immediately weakens its hold.",
        zh: "不帶自責地誠實看見自己真正執著的事物，覺察本身就是鬆綁的開始。",
      },
    },
    reversed: {
      keywords: {
        th: ["การหลุดพ้น", "ตื่นรู้จากวงจรเดิม", "ทวงคืนอิสรภาพ"],
        en: ["Breakaway", "Reclaimed Power", "Cleared Illusion"],
        zh: ["掙脫束縛", "清醒斷捨", "拿回主導權"],
      },
      meaning: {
        th: "คุณกำลังมองทะลุภาพลวงตาหรือความสัมพันธ์/นิสัยที่ไม่ดีต่อใจ และพร้อมก้าวออกมาเพื่อรักษาคุณค่าของตัวเอง",
        en: "You are seeing past an unhealthy pattern and stepping out of a limiting loop with newfound clarity.",
        zh: "你正看穿原本令人迷惑的消耗模式，準備好以更清醒堅定的姿態走出限制、找回主導權。",
      },
      advice: {
        th: "ยืนยันขอบเขตใหม่ที่ตั้งไว้ให้มั่นคงและอย่าหันกลับไปหาข้ออ้างเดิม",
        en: "Protect your newly drawn boundary and avoid sliding back into familiar excuses.",
        zh: "堅守你剛剛劃出的新界線，不再用舊藉口把自己送回原位。",
      },
    },
  },
  {
    id: 16,
    roman: "XVI",
    slug: "the-tower",
    element: "fire",
    motif: "sunburst",
    name: { th: "เดอะ ทาวเวอร์", en: "The Tower", zh: "高塔" },
    archetype: { th: "การทลายกรอบปลอมเพื่อความจริง", en: "Sudden Awakening & Truth", zh: "破除假象與頓悟重建" },
    upright: {
      keywords: {
        th: ["จุดเปลี่ยนฉับพลัน", "ความจริงเปิดเผย", "การรื้อโครงสร้างเปราะบาง"],
        en: ["Sudden Clarity", "Upheaval", "Stripped Illusion"],
        zh: ["突發變革", "真相大白", "拆除虛幻"],
      },
      meaning: {
        th: "เหตุการณ์หรือความจริงที่ปะทุขึ้นกำลังรื้อสิ่งที่ไม่มั่นคงมานาน แม้จะสั่นสะเทือนในระยะสั้น แต่ทำให้คุณไม่ต้องเสียเวลาสร้างต่อบนฐานที่เปราะบาง",
        en: "A sudden jolt clears away structures built on shaky assumptions. Though startling, it frees you from investing in what could not last.",
        zh: "突如其來的衝擊正揭穿長久以來的脆弱假象。雖然當下震動劇烈，卻能阻止你繼續把時間浪費在無法長久的基礎上。",
      },
      advice: {
        th: "ตั้งสติรักษาความปลอดภัยและแก่นแท้ก่อน แล้วค่อยสร้างใหม่บนความจริง",
        en: "Let fragile facades fall away and rebuild strictly on what proved solid.",
        zh: "先穩住基本盤與核心安全感，讓虛假外殼自然倒塌，在真實地基上重新建立。",
      },
    },
    reversed: {
      keywords: {
        th: ["ชะลอการเปลี่ยนแปลง", "รับมือแรงสั่นสะเทือนภายใน", "หลีกเลี่ยงวิกฤตใหญ่"],
        en: ["Averted Shock", "Internal Shift", "Delayed Reckoning"],
        zh: ["緩衝衝擊", "內在震盪", "延遲面對"],
      },
      meaning: {
        th: "คุณอาจรู้สึกถึงแรงสั่นคลอนอยู่ลึกๆ หรือสามารถลดความรุนแรงของปัญหาได้ทันท่วงที หากเลือกแก้ไขก่อนจะถึงจุดแตกหัก",
        en: "A quieter internal restructuring is underway, or timely honesty can soften a disruption before it escalates.",
        zh: "變革正以較緩和的內在重組方式發生，或者只要你及時誠實處理隱憂，便能大幅降低外在衝擊。",
      },
      advice: {
        th: "อย่าปล่อยปัญหาเล็กที่รู้ดีว่ามีอยู่ให้สะสมจนกลายเป็นเรื่องใหญ่",
        en: "Address the quiet crack you already see before external pressure forces the issue.",
        zh: "趁現在還能自主調整，主動修補你早就發現的那道小裂縫。",
      },
    },
  },
  {
    id: 17,
    roman: "XVII",
    slug: "the-star",
    element: "air",
    motif: "star",
    name: { th: "เดอะ สตาร์", en: "The Star", zh: "星星" },
    archetype: { th: "ความหวัง การเยียวยา และแสงนำทาง", en: "Hope, Renewal & Quiet Faith", zh: "希望微光與心靈療癒" },
    upright: {
      keywords: {
        th: ["ความหวังใหม่", "การเยียวยาใจ", "ความสงบกระจ่าง"],
        en: ["Quiet Hope", "Healing", "Luminous Clarity"],
        zh: ["純淨希望", "深層療癒", "明朗願景"],
      },
      meaning: {
        th: "หลังจากช่วงเวลาที่เหนื่อยล้าหรือสับสน พลังแห่งความหวังและความใสกระจ่างกำลังกลับคืนมา คุณมาถูกทางแล้วแม้ผลลัพธ์จะค่อยๆ ปรากฏทีละน้อย",
        en: "Calm optimism returns after turbulence. Healing unfolds softly, confirming that your authentic direction holds steady promise.",
        zh: "歷經混亂與疲憊後，澄澈的希望與平靜正在回歸。你走在真誠且正確的軌道上，療癒與進展正溫柔地發生。",
      },
      advice: {
        th: "เชื่อมั่นในวิสัยทัศน์ระยะยาวและปฏิบัติกับตัวเองด้วยความหวังที่สงบ",
        en: "Stay open, generous, and patient—clarity is guiding you toward brighter ground.",
        zh: "保持內在真誠與從容信心，星光正引導你走向更開闊的風景。",
      },
    },
    reversed: {
      keywords: {
        th: ["ท้อแท้ชั่วคราว", "หมดศรัทธา", "มองไม่เห็นจุดหมาย"],
        en: ["Discouragement", "Creative Dryness", "Lost Spark"],
        zh: ["暫時氣餒", "信心動搖", "靈感枯竭"],
      },
      meaning: {
        th: "ความเหนื่อยใจทำให้แสงแห่งความหวังดูเลือนรางลง แต่ดาวเหนือไม่ได้หายไปไหน เพียงแค่เมฆอารมณ์กำลังบังสายตาอยู่ชั่วคราว",
        en: "Fatigue is tinting the horizon gray, making hope feel distant. The promise remains intact beneath temporary cloud cover.",
        zh: "並非希望真的消失，而是疲勞與失望暫時遮住了視線。現在先停止自我質疑，給心靈一點恢復空間。",
      },
      advice: {
        th: "โฟกัสที่ความหวังเล็กๆ ที่จับต้องได้ในสัปดาห์นี้แทนการมองไกลจนท้อ",
        en: "Shrink your horizon to one small encouraging step you can feel today.",
        zh: "把目光從過於遙遠的目標收回來，先完成一件今天就能感受到微光的小事。",
      },
    },
  },
  {
    id: 18,
    roman: "XVIII",
    slug: "the-moon",
    element: "water",
    motif: "crescent",
    name: { th: "เดอะ มูน", en: "The Moon", zh: "月亮" },
    archetype: { th: "เงาสะท้อน จินตนาการ และความไม่แน่นอน", en: "Mystery, Subconscious & Mist", zh: "潛意識迷霧與細微感知" },
    upright: {
      keywords: {
        th: ["ความคลุมเครือ", "เสียงจากจิตใต้สำนึก", "ความละเอียดอ่อน"],
        en: ["Deep Intuition", "Unclear Terrain", "Hidden Currents"],
        zh: ["迷霧不明", "潛意識訊號", "直覺敏感"],
      },
      meaning: {
        th: "ข้อมูลบางส่วนยังซ่อนอยู่ในเงามืดหรือถูกขยายด้วยความกังวล จงเดินผ่านหมอกนี้ด้วยสติ สังเกตความฝันและความรู้สึกโดยไม่ด่วนสรุปตามความกลัว",
        en: "Shadows distort shapes along an unfamiliar path. Move slowly, distinguish intuition from anxiety, and verify before leaping.",
        zh: "部分資訊仍在陰影之中，恐懼容易將未知放大。放慢腳步前行，分辨什麼是真實直覺、什麼只是焦慮幻想。",
      },
      advice: {
        th: "เลื่อนการตัดสินใจสำคัญออกไปก่อนจนกว่าจะได้ข้อมูลจริงครบถ้วน",
        en: "Wait for daylight on major commitments and cross-check assumptions calmly.",
        zh: "在所有疑點與事實尚未明朗之前，先暫緩重大承諾或結論。",
      },
    },
    reversed: {
      keywords: {
        th: ["หมอกจางลง", "ความจริงคลี่คลาย", "คลายความสับสน"],
        en: ["Clearing Fog", "Exposed Illusion", "Easing Anxiety"],
        zh: ["迷霧散去", "誤會釐清", "心緒平復"],
      },
      meaning: {
        th: "ความสับสนและเรื่องค้างคาใจกำลังค่อยๆ คลี่คลาย ความจริงที่เคยไม่ชัดเริ่มปรากฏรูปทรงให้คุณรับมือได้อย่างมีสติ",
        en: "Confusion is lifting; concealed details or misunderstandings are resolving so you can navigate with steadier footing.",
        zh: "原先模糊不清的狀況或內心不安正逐漸散去，隱藏的細節陸續明朗，使你能更踏實地做判斷。",
      },
      advice: {
        th: "ยอมรับความจริงที่ปรากฏตรงหน้าด้วยใจสงบและวางความกลัวเก่าทิ้งไป",
        en: "Welcome the clarifying facts as they emerge and release earlier worst-case stories.",
        zh: "平靜接納逐漸浮現的事實，放掉先前自己嚇自己的悲觀劇本。",
      },
    },
  },
  {
    id: 19,
    roman: "XIX",
    slug: "the-sun",
    element: "fire",
    motif: "sunburst",
    name: { th: "เดอะ ซัน", en: "The Sun", zh: "太陽" },
    archetype: { th: "ความแจ่มชัด ชีวิตชีวา และความสำเร็จ", en: "Vitality, Joy & Radiance", zh: "光明喜悅與坦蕩成功" },
    upright: {
      keywords: {
        th: ["ความสำเร็จชัดเจน", "พลังบวกและความอบอุ่น", "ความจริงใจเปิดเผย"],
        en: ["Radiant Clarity", "Warm Joy", "Well-Earned Success"],
        zh: ["坦蕩光明", "正向活力", "收穫成果"],
      },
      meaning: {
        th: "แสงสว่างเต็มเปี่ยมส่องลงบนสถานการณ์นี้ ความจริงใจ ความขยัน และทัศนคติที่เปิดกว้างกำลังนำพาความสุขและความสำเร็จที่จับต้องได้",
        en: "Warmth, visibility, and genuine vitality illuminate your path. Honest effort and open-heartedness yield joyful results.",
        zh: "陽光驅散所有陰霾。真誠的態度與踏實的努力正在轉化為清晰可見的成果、信任與內心喜悅。",
      },
      advice: {
        th: "แสดงตัวตนและผลงานอย่างมั่นใจ และแบ่งปันความยินดีนี้กับคนรอบข้าง",
        en: "Step into full visibility and celebrate progress openly with those you trust.",
        zh: "大方展現你的實力與成果，並把這份溫暖喜悅分享給身邊夥伴。",
      },
    },
    reversed: {
      keywords: {
        th: ["ความสำเร็จที่ล่าช้าเล็กน้อย", "มองข้ามความก้าวหน้า", "เหนื่อยเกินไป"],
        en: ["Clouded Joy", "Muted Enthusiasm", "Perfectionist Blindspot"],
        zh: ["喜悅受掩", "低估進展", "過度追求完美"],
      },
      meaning: {
        th: "ผลลัพธ์พื้นฐานยังคงเป็นบวก แต่ความคาดหวังที่สูงเกินจริงหรือความเหน็ดเหนื่อยอาจทำให้คุณมองข้ามความสำเร็จที่เกิดขึ้นแล้ว",
        en: "The underlying outcome remains warm, yet perfectionism or fatigue is dimming your ability to enjoy present progress.",
        zh: "整體走向依然光明，只是過高的標準或一時疲憊讓你忽略了眼前的成就，喜悅感略微打了折扣。",
      },
      advice: {
        th: "จดบันทึก 3 เรื่องดีๆ ที่เกิดขึ้นแล้วในสัปดาห์นี้เพื่อเติมแสงสว่างให้ใจ",
        en: "Acknowledge three wins you already achieved instead of jumping straight to the next demand.",
        zh: "寫下本週已經做到的三個亮點，別急著苛求下一個目標而忘了肯定自己。",
      },
    },
  },
  {
    id: 20,
    roman: "XX",
    slug: "judgement",
    element: "fire",
    motif: "crown",
    name: { th: "จัดจ์เมนต์", en: "Judgement", zh: "審判" },
    archetype: { th: "เสียงเรียกและการตื่นรู้บทใหม่", en: "Awakening, Calling & Renewal", zh: "覺醒召喚與格局躍升" },
    upright: {
      keywords: {
        th: ["การตื่นรู้", "เสียงเรียกจากภายใน", "การอภัยและยกระดับ"],
        en: ["Inner Calling", "Awakening", "Clean Reckoning"],
        zh: ["內在召喚", "寬恕釋懷", "全面覺醒"],
      },
      meaning: {
        th: "คุณกำลังได้ยินเสียงเรียกให้ก้าวข้ามตัวตนเดิมไปสู่ระดับที่ใหญ่และจริงใจกว่าเก่า การให้อภัยอดีตช่วยปลดล็อกพลังเพื่อบทถัดไป",
        en: "A clarifying call asks you to step into a broader version of yourself. Forgiving past missteps frees energy for your true vocation.",
        zh: "一個清晰的內在召喚正在催促你跨越舊格局。原諒過去的遺憾與試錯，將為你釋放出迎接新使命的強大力量。",
      },
      advice: {
        th: "ตอบรับโอกาสหรือเสียงเรียกร้องในใจที่เคาะประตูมานานแล้ว",
        en: "Answer the purpose-driven invitation you have quietly postponed.",
        zh: "正式回應那個已在你心頭叩門許久的理想或邀約。",
      },
    },
    reversed: {
      keywords: {
        th: ["ตัดสินตัวเองรุนแรง", "ลังเลต่อการเปลี่ยนแปลง", "ติดกับความผิดพลาดเดิม"],
        en: ["Self-Judgement", "Ignored Call", "Lingering Regret"],
        zh: ["嚴苛自責", "迴避召喚", "沉溺悔恨"],
      },
      meaning: {
        th: "เสียงวิจารณ์ตัวเองที่รุนแรงกำลังขัดขวางไม่ให้คุณก้าวต่อ ทั้งที่บทเรียนนั้นผ่านไปแล้ว ปล่อยวางความรู้สึกผิดและรับโอกาสเริ่มต้นใหม่",
        en: "Harsh self-criticism is blocking your next chapter. Treat past detours as data rather than permanent verdicts.",
        zh: "過於嚴厲的自我批判正阻礙你前進。過去的彎路只是經驗數據而非終身判決，允許自己重新出發。",
      },
      advice: {
        th: "ถอดบทเรียนให้จบภายในวันนี้ แล้วให้อภัยตัวเองเพื่อเดินหน้าต่อ",
        en: "Extract the lesson, pardon yourself, and turn toward what comes next.",
        zh: "今天就把教訓收進口袋，與自己和解，將視線轉向未來。",
      },
    },
  },
  {
    id: 21,
    roman: "XXI",
    slug: "the-world",
    element: "earth",
    motif: "crown",
    name: { th: "เดอะ เวิลด์", en: "The World", zh: "世界" },
    archetype: { th: "ความสมบูรณ์และการก้าวสู่วงจรใหม่", en: "Completion, Wholeness & Mastery", zh: "圓滿完成與境界昇華" },
    upright: {
      keywords: {
        th: ["ความสำเร็จครบวงจร", "ความลงตัว", "พร้อมสู่ระดับโลก/ขั้นถัดไป"],
        en: ["Wholeness", "Fulfillment", "Expanded Horizon"],
        zh: ["圓滿達成", "融會貫通", "邁向更大舞台"],
      },
      meaning: {
        th: "วงจรสำคัญกำลังจบลงอย่างสง่างามและสมบูรณ์ จิ๊กซอว์ทุกชิ้นเชื่อมเข้าหากันเป็นภาพใหญ่ และเปิดประตูสู่ขอบฟ้าที่กว้างไกลกว่าเดิม",
        en: "A major cycle reaches graceful completion. Scattered efforts unite into mastery, opening wider horizons ahead.",
        zh: "一段重要旅程正迎來圓滿收官。過往累積的點滴正式串聯成完整版圖，也替你打開通往更高舞台的大門。",
      },
      advice: {
        th: "เฉลิมฉลองความสำเร็จครบวงจรนี้ก่อนจะออกเดินทางสู่วงจรใหม่ที่ใหญ่กว่าเดิม",
        en: "Honor the completion fully before launching your next expansive endeavor.",
        zh: "好好慶祝並總結這段圓滿成果，然後帶著成熟智慧迎接下一圈旅程。",
      },
    },
    reversed: {
      keywords: {
        th: ["ยังขาดจิ๊กซอว์ชิ้นสุดท้าย", "ไม่ยอมปิดงาน", "ใกล้เส้นชัยแล้ว"],
        en: ["Unfinished Thread", "Final Stretch", "Delayed Closure"],
        zh: ["最後一哩路", "尚欠臨門一腳", "未完待續"],
      },
      meaning: {
        th: "คุณมาไกลมากแล้ว เหลือเพียงรายละเอียดสุดท้ายไม่กี่จุดในการปิดงานหรือเคลียร์ใจให้สมบูรณ์ จงเก็บงานให้เรียบร้อยก่อนเริ่มสิ่งใหม่",
        en: "You stand inches from completion, yet one loose thread remains untied. Finish what is already ninety percent built.",
        zh: "你距離圓滿只差臨門一腳，卻還有幾個收尾細節尚未完成。先專心把這百分之十收好，再開啟下一項計畫。",
      },
      advice: {
        th: "ลิสต์งานค้าง 1–2 ชิ้นสุดท้ายที่ต้องปิดให้เสร็จภายในสัปดาห์นี้",
        en: "List the final two steps needed to declare this chapter complete and finish them.",
        zh: "列出目前最需要收尾的一到兩件事，本週專注完成它。",
      },
    },
  },
];

type ThemeCategory = "career" | "love" | "finance" | "decision" | "growth";

function detectQuestionTheme(question: string): ThemeCategory {
  const q = question.toLowerCase();
  if (
    /รัก|ความสัมพันธ์|แฟน|แต่งงาน|คนคุย|คู่|ใจ|love|relation|partner|heart|crush|marriage|愛|感情|伴侶|戀|婚姻|關係/.test(
      q
    )
  ) {
    return "love";
  }
  if (
    /เงิน|ลงทุน|ธุรกิจ|รายรับ|หนี้|ทรัพย์|finance|money|invest|income|salary|budget|wealth|錢|財務|投資|收入|理財|薪/.test(
      q
    )
  ) {
    return "finance";
  }
  if (
    /งาน|อาชีพ|โปรเจกต์|เปลี่ยนงาน|เลื่อนตำแหน่ง|เรียน|สอบ|career|work|job|project|business|study|boss|工作|職涯|事業|專案|轉職|學業/.test(
      q
    )
  ) {
    return "career";
  }
  if (
    /เลือก|ตัดสินใจ|ดีไหม|ควร|ย้าย|ทางแยก|choose|decision|should|move|path|change|選擇|決定|該不該|方向|改變/.test(
      q
    )
  ) {
    return "decision";
  }
  return "growth";
}

const THEME_LABELS: Record<ThemeCategory, Record<Locale, string>> = {
  career: {
    th: "ทิศทางการงานและพันธกิจ",
    en: "Vocation & Momentum",
    zh: "事業推進與專注",
  },
  love: {
    th: "ความสัมพันธ์และความสอดคล้องใจ",
    en: "Connection & Resonance",
    zh: "情感連結與對話",
  },
  finance: {
    th: "สมดุลทรัพยากรและความมั่นคง",
    en: "Stewardship & Resources",
    zh: "資源配置與穩健",
  },
  decision: {
    th: "จุดแยกและการตัดสินใจ",
    en: "Crossroads & Clarity",
    zh: "抉擇視野與定位",
  },
  growth: {
    th: "การเติบโตภายในและมุมมองชีวิต",
    en: "Inner Alignment & Path",
    zh: "內在成長與節奏",
  },
};

const ELEMENT_DESCRIPTORS: Record<TarotElement, Record<Locale, string>> = {
  fire: { th: "ธาตุไฟ (แรงผลักดันและเจตจำนง)", en: "Fire (Will & Momentum)", zh: "火元素（行動意志）" },
  water: { th: "ธาตุน้ำ (ความรู้สึกและสัญชาตญาณ)", en: "Water (Intuition & Depth)", zh: "水元素（直覺情感）" },
  air: { th: "ธาตุลม (ความคิดและการสื่อสาร)", en: "Air (Clarity & Mind)", zh: "風元素（思維溝通）" },
  earth: { th: "ธาตุดิน (รากฐานและรูปธรรม)", en: "Earth (Structure & Craft)", zh: "土元素（務實根基）" },
  aether: { th: "ธาตุอีเธอร์ (การเชื่อมโยงภาพรวม)", en: "Aether (Cosmic Synthesis)", zh: "以太（整體共振）" },
};

export function synthesizeTarotReading(
  question: string,
  drawnCards: DrawnCardResult[],
  lang: Locale,
  positionLabels: string[]
): SynthesizedReading {
  const theme = detectQuestionTheme(question);
  const themeLabel = THEME_LABELS[theme][lang];
  const reversedCount = drawnCards.filter((d) => d.isReversed).length;

  const cardInsights: SynthesizedCardInsight[] = drawnCards.map((item, idx) => {
    const side = item.isReversed ? item.card.reversed : item.card.upright;
    return {
      cardId: item.card.id,
      roman: item.card.roman,
      name: item.card.name[lang],
      positionLabel: positionLabels[idx] || `#${idx + 1}`,
      isReversed: item.isReversed,
      keywords: side.keywords[lang],
      interpretation: side.meaning[lang],
      advice: side.advice[lang],
    };
  });

  const elementCounts: Record<TarotElement, number> = {
    fire: 0,
    water: 0,
    air: 0,
    earth: 0,
    aether: 0,
  };
  for (const item of drawnCards) {
    elementCounts[item.card.element] += 1;
  }
  const dominantElement = (Object.entries(elementCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ??
    "aether") as TarotElement;
  const elementalBalance = ELEMENT_DESCRIPTORS[dominantElement][lang];

  const primaryCard = cardInsights[0];
  const anchorCard = cardInsights[cardInsights.length - 1];
  const trimmedQ = question.trim();

  if (lang === "th") {
    const headline =
      drawnCards.length === 1
        ? `กระจกสะท้อนจากไพ่ ${primaryCard.name} (${primaryCard.roman})`
        : `เส้นเรื่อง 3 ใบ: จาก ${primaryCard.name} สู่ ${anchorCard.name}`;

    const energySummary =
      reversedCount === 0
        ? `พลังงานของคำถามด้าน "${themeLabel}" อยู่ในจังหวะที่เปิดโล่งและเคลื่อนตัวไปข้างหน้าได้ชัดเจน โดยมีจุดเน้นอยู่ที่ ${elementalBalance}`
        : reversedCount === drawnCards.length
        ? `พลังงานของคำถามด้าน "${themeLabel}" กำลังชวนให้คุณมองย้อนเข้าข้างในเพื่อเคลียร์จุดติดขัดก่อนเร่งก้าวต่อ โดยมีฐานอยู่ที่ ${elementalBalance}`
        : `พลังงานของคำถามด้าน "${themeLabel}" มีทั้งแรงหนุนให้ขยับและจุดเตือนให้รอบคอบควบคู่กัน โดยมีแกนหลักคือ ${elementalBalance}`;

    const synthesis =
      drawnCards.length === 1
        ? `สำหรับคำถามเรื่อง "${trimmedQ}" ไพ่ ${primaryCard.name}${primaryCard.isReversed ? " (กลับหัว)" : ""} ชี้ให้เห็นแก่นสำคัญว่า: ${primaryCard.advice} เมื่อคุณจัดวางท่าทีให้สอดคล้องกับพลังงานนี้ คำตอบที่จับต้องได้จะเริ่มเปิดเผยตัวชัดเจนขึ้น`
        : `เมื่อร้อยเรียงไพ่ทั้ง 3 ตำแหน่งเข้ากับคำถาม "${trimmedQ}" จะเห็นการคลี่คลายจากรากฐานของ "${cardInsights[0].name}" ผ่านจุดท้าทายปัจจุบันใน "${cardInsights[1].name}" ไปสู่แนวโน้มระยะถัดไปของ "${cardInsights[2].name}" หัวใจที่ไพ่ทั้งสำรับย้ำตรงกันคือ: ${cardInsights[2].advice}`;

    const reflectionQuestion =
      theme === "love"
        ? "หากคุณสื่อสารความต้องการจริงในใจอย่างนุ่มนวลและซื่อสัตย์ที่สุดในวันนี้ สิ่งแรกที่จะเปลี่ยนไปคืออะไร?"
        : theme === "career"
        ? "อะไรคือหนึ่งงานสำคัญที่หากคุณลงมือทำให้ชัดในสัปดาห์นี้ จะปลดล็อกภาระที่ไม่จำเป็นอีกหลายเรื่องได้ทันที?"
        : theme === "finance"
        ? "ระหว่างความมั่นคงระยะยาวกับความต้องการระยะสั้น สัดส่วนใดที่ทำให้คุณนอนหลับได้สบายใจที่สุดในตอนนี้?"
        : theme === "decision"
        ? "หากตัดความกลัวเสียงวิจารณ์ของคนอื่นออกไปชั่วคราว ทางเลือกใดทำให้คุณรู้สึกเคารพตัวเองมากที่สุด?"
        : "คุณกำลังใช้พลังไปกับการฝืนควบคุมสิ่งที่อยู่นอกเหนืออำนาจ หรือกำลังบ่มเพาะสิ่งที่คุณสร้างเองได้จริง?";

    return {
      headline,
      themeLabel,
      energySummary,
      cardInsights,
      synthesis,
      reflectionQuestion,
      elementalBalance,
    };
  }

  if (lang === "zh") {
    const headline =
      drawnCards.length === 1
        ? `單牌映照：${primaryCard.name}（${primaryCard.roman}）`
        : `三牌脈絡：從「${primaryCard.name}」走向「${anchorCard.name}」`;

    const energySummary =
      reversedCount === 0
        ? `針對「${themeLabel}」的提問，目前整體能量處於流暢外放且可推進的節奏，核心基調落在 ${elementalBalance}。`
        : reversedCount === drawnCards.length
        ? `針對「${themeLabel}」的提問，牌面邀請你先向內校準盲點與顧慮，再決定下一波行動，核心基調為 ${elementalBalance}。`
        : `針對「${themeLabel}」的提問，局勢中同時包含推進動能與需要細心調整的節點，核心基調為 ${elementalBalance}。`;

    const synthesis =
      drawnCards.length === 1
        ? `回到你的提問「${trimmedQ}」，「${primaryCard.name}${primaryCard.isReversed ? "（逆位）" : ""}」給出的核心指引是：${primaryCard.advice} 當你願意在細節上落實這份提醒，方向感會迅速清晰。`
        : `將三張牌連貫對應你的提問「${trimmedQ}」，可以看見事件如何從「${cardInsights[0].name}」的過去脈絡，經過「${cardInsights[1].name}」的當下考驗，走向「${cardInsights[2].name}」的展開趨勢。整體最關鍵的落地行動是：${cardInsights[2].advice}`;

    const reflectionQuestion =
      theme === "love"
        ? "如果今天能用最真誠而不帶防備的方式說出一個內心感受，你最想釐清的是什麼？"
        : theme === "career"
        ? "本週若只把精力押在最關鍵的一件事上，完成哪一項會讓全局壓力立刻下降？"
        : theme === "finance"
        ? "在短期回報與長期安心感之間，什麼樣的配置比例最符合你現階段的真實生活？"
        : theme === "decision"
        ? "若暫時拿掉他人的期待與評價，哪一個選擇能讓半年後的你感到坦然？"
        : "此刻你把較多力氣花在對抗無法掌控的變數，還是專注耕耘自己能決定的行動？";

    return {
      headline,
      themeLabel,
      energySummary,
      cardInsights,
      synthesis,
      reflectionQuestion,
      elementalBalance,
    };
  }

  const headline =
    drawnCards.length === 1
      ? `Single Mirror: ${primaryCard.name} (${primaryCard.roman})`
      : `Three-Card Arc: ${primaryCard.name} into ${anchorCard.name}`;

  const energySummary =
    reversedCount === 0
      ? `The current around "${themeLabel}" flows openly forward, anchored primarily by ${elementalBalance}.`
      : reversedCount === drawnCards.length
      ? `The current around "${themeLabel}" turns inward first—inviting honest calibration before acceleration—centered on ${elementalBalance}.`
      : `The current around "${themeLabel}" balances active momentum alongside quiet points of refinement, guided by ${elementalBalance}.`;

  const synthesis =
    drawnCards.length === 1
      ? `Regarding "${trimmedQ}", ${primaryCard.name}${primaryCard.isReversed ? " (Reversed)" : ""} distills your next move cleanly: ${primaryCard.advice} Acting from this grounded posture transforms uncertainty into clarity.`
      : `Reading across "${trimmedQ}", the spread traces a coherent arc from "${cardInsights[0].name}" through the active threshold of "${cardInsights[1].name}" toward "${cardInsights[2].name}". Together, their unifying counsel is clear: ${cardInsights[2].advice}`;

  const reflectionQuestion =
    theme === "love"
      ? "If you expressed one honest need with warmth and zero defensiveness today, what shift might follow?"
      : theme === "career"
      ? "Which single milestone, if completed calmly this week, would remove the greatest friction from your path?"
      : theme === "finance"
      ? "Between rapid gain and durable peace of mind, which proportion truly supports your next season?"
      : theme === "decision"
      ? "Setting aside outside expectations for one minute, which option lets you stand tallest with self-respect?"
      : "Are you spending more energy wrestling uncontrollable variables, or nurturing what lies directly in your hands?";

  return {
    headline,
    themeLabel,
    energySummary,
    cardInsights,
    synthesis,
    reflectionQuestion,
    elementalBalance,
  };
}
