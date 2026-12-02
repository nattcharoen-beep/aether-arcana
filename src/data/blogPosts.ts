import type { Locale } from "@/lib/locales/types";

export interface BlogArticleLocale {
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  sections: { heading: string; paragraphs: string[] }[];
  takeaway: string;
}

export interface BlogPostEntry {
  slug: string;
  image: string;
  locales: Record<Locale, BlogArticleLocale>;
}

export const BLOG_POSTS: BlogPostEntry[] = [
  {
    slug: "art-of-asking-clear-tarot-questions",
    image: "/images/blog-1.jpg",
    locales: {
      th: {
        title: "ศิลปะการตั้งคำถามหน้าสำรับ: เปลี่ยนความกังวลให้เป็นเข็มทิศ",
        excerpt:
          "คำถามแบบใช่หรือไม่มักปิดโอกาสในการมองเห็นบริบท ลองปรับโครงสร้างคำถามแบบเปิดเพื่อรับคำแนะนำที่นำไปลงมือทำได้จริง",
        category: "พื้นฐานการอ่านไพ่",
        readTime: "4 นาที",
        publishedAt: "2026-11-18",
        sections: [
          {
            heading: "ทำไมคำถามปลายเปิดจึงให้ภาพที่ชัดกว่า",
            paragraphs: [
              "เมื่อจิตใจเต็มไปด้วยความเร่งรีบ เรามักถามไพ่ด้วยคำถามสั้นๆ อย่าง 'จะได้ไหม' หรือ 'ดีหรือไม่ดี' ซึ่งกดให้ความซับซ้อนของชีวิตเหลือเพียงคำตอบสองขั้ว ทั้งที่ในความจริง ผลลัพธ์ส่วนใหญ่ขึ้นอยู่กับจังหวะ เวลา และท่าทีของเราเอง",
              "การปรับคำถามจาก 'ฉันจะได้งานนี้ไหม' เป็น 'ฉันควรเตรียมจุดแข็งใดและระวังมุมไหนเพื่อให้มีโอกาสสูงสุดในการสัมภาษณ์ครั้งนี้' จะเปิดพื้นที่ให้สัญลักษณ์ของไพ่ทำงานเหมือนกระจกสะท้อนกลยุทธ์ได้อย่างแม่นยำ",
            ],
          },
          {
            heading: "สูตรตั้งคำถาม 3 ส่วนในห้องอ่านไพ่",
            paragraphs: [
              "1. ระบุบริบทปัจจุบันให้สั้นและตรงประเด็น เช่น งานที่กำลังทำ หรือความสัมพันธ์ในช่วงเปลี่ยนผ่าน",
              "2. โฟกัสที่บทบาทของตัวคุณเองแทนการทายใจคนอื่น เช่น 'ฉันควรวางขอบเขตอย่างไร' แทนการถามว่าคนอื่นคิดอย่างไรตลอดเวลา",
              "3. กำหนดกรอบเวลาที่พอเหมาะ เช่น ช่วง 1 ถึง 3 เดือนข้างหน้า เพื่อให้คำแนะนำสอดคล้องกับการตัดสินใจจริง",
            ],
          },
        ],
        takeaway: "คำถามที่ชัดเจนครึ่งหนึ่ง คือความกระจ่างที่เกิดขึ้นแล้วก่อนจะหยิบไพ่ใบแรกเสียอีก",
      },
      en: {
        title: "The Art of Asking Clear Questions Before You Draw",
        excerpt:
          "Binary yes-or-no prompts rarely capture real life nuance. Reframing your inquiry unlocks actionable reflections from every Major Arcana symbol.",
        category: "Foundations",
        readTime: "4 min read",
        publishedAt: "2026-11-18",
        sections: [
          {
            heading: "Why Open Questions Yield Sharper Mirrors",
            paragraphs: [
              "Under stress, it is natural to ask compressed yes-or-no questions. Yet reducing a living transition to two binary poles hides the leverage points you actually control.",
              "Shifting from 'Will this work out?' to 'What pattern needs my attention to navigate this transition wisely?' invites imagery that clarifies timing, posture, and blind spots.",
            ],
          },
          {
            heading: "A Three-Part Inquiry Frame",
            paragraphs: [
              "Anchor your prompt in current context, keep agency centered on your own choices, and set a realistic horizon such as the coming month or quarter.",
              "Once written clearly, even a single card draw feels calm, structured, and immediately applicable to daily decisions.",
            ],
          },
        ],
        takeaway: "Half of every insightful reading begins in the quiet clarity of the question itself.",
      },
      zh: {
        title: "抽牌前的提問藝術：把焦慮化為清晰的指南針",
        excerpt:
          "單純的是非題往往忽略了局勢中的脈絡與主動權。學會使用開放式提問結構，讓每一次牌面映照都能轉化為具體行動。",
        category: "解牌基礎",
        readTime: "4 分鐘閱讀",
        publishedAt: "2026-11-18",
        sections: [
          {
            heading: "為什麼開放式提問更有幫助",
            paragraphs: [
              "當內心緊繃時，我們常急著問「會不會成功」或「好不好」，但這容易忽略過程中的關鍵變數與自身節奏。",
              "把提問改為「現階段我該調整什麼節奏與態度，才能讓這件事走向更好的平衡」，能讓大阿爾克那的象徵成為極具實務價值的鏡子。",
            ],
          },
          {
            heading: "三步驟精準提問架構",
            paragraphs: [
              "先簡述真實背景，將視角放回自己能掌握的行動，並設定一至三個月的可執行時間窗。",
              "當問題本身清晰誠實時，即使只抽一張牌也能獲得安定而具洞察力的提示。",
            ],
          },
        ],
        takeaway: "寫下清楚問題的那一刻，內在的梳理往往已經完成了一半。",
      },
    },
  },
  {
    slug: "understanding-reversed-major-arcana-cards",
    image: "/images/blog-2.jpg",
    locales: {
      th: {
        title: "เข้าใจไพ่กลับหัว: ไม่ใช่ลางร้าย แต่คือสัญญาณปรับสมดุลภายใน",
        excerpt:
          "หลายคนกังวลทันทีเมื่อเห็นไพ่กลับหัว ความจริงแล้วไพ่กลับหัวเพียงชี้ว่าพลังงานกำลังทำงานอยู่ภายในหรือรอจังหวะแก้ไข",
        category: "การตีความสัญลักษณ์",
        readTime: "5 นาที",
        publishedAt: "2026-11-21",
        sections: [
          {
            heading: "มิติทั้งสามของไพ่กลับหัว",
            paragraphs: [
              "ในแนวทางของ Aether Arcana ไพ่กลับหัวไม่เคยหมายถึงความโชคร้ายตายตัว แต่แบ่งมุมมองออกเป็น 3 แบบ: พลังงานที่ยังเก็บไว้ภายใน, ความตึงเกินไปหรืออ่อนเกินไปของสถานการณ์, และบทเรียนที่กำลังขอให้ทบทวนก่อนขยับต่อ",
              "ตัวอย่างเช่น ไพ่ The Sun กลับหัวไม่ได้แปลว่าความสำเร็จหายไป แต่อาจหมายถึงคุณกำลังมองข้ามความก้าวหน้าเล็กๆ ของตัวเองเพราะความเหนื่อยล้า",
            ],
          },
          {
            heading: "เปลี่ยนมุมมองจากความกลัวเป็นความใส่ใจ",
            paragraphs: [
              "เมื่อเห็นไพ่กลับหัวในการวางไพ่ 3 ใบ ให้ดูความสัมพันธ์กับไพ่ข้างเคียง หากใบอื่นตั้งตรง ไพ่กลับหัวมักทำหน้าที่เป็นจุดเตือนให้ระมัดระวังเพียงเรื่องเดียวเพื่อไม่ให้ภาพรวมสะดุด",
            ],
          },
        ],
        takeaway: "ไพ่กลับหัวคือไฟเตือนเบาๆ ที่ช่วยให้คุณปรับพวงมาลัยก่อนถึงทางโค้ง",
      },
      en: {
        title: "Understanding Reversed Cards Without Superstition",
        excerpt:
          "A reversed Major Arcana card is never a doom omen—it highlights internalized energy, timing friction, or a quiet imbalance ready for repair.",
        category: "Symbolism",
        readTime: "5 min read",
        publishedAt: "2026-11-21",
        sections: [
          {
            heading: "Three Practical Lenses for Reversals",
            paragraphs: [
              "Rather than reading a reversal as simple bad luck, examine whether the archetype is currently internalized, temporarily stalled, or swinging slightly out of balance.",
              "The Sun reversed, for instance, often reflects burnout muting your recognition of real progress already made.",
            ],
          },
          {
            heading: "Reading Reversals in Context",
            paragraphs: [
              "Alongside upright neighbors in a three-card spread, a reversed card isolates the single friction point worth adjusting rather than casting doubt over the whole arc.",
            ],
          },
        ],
        takeaway: "Treat reversals as gentle calibration instruments rather than verdicts.",
      },
      zh: {
        title: "理性看待逆位大阿爾克那：不是厄運，而是校準訊號",
        excerpt:
          "許多人見到逆位牌便感到緊張，其實逆位往往只是提醒能量正在內化、延遲，或某個環節需要微調平衡。",
        category: "象徵解讀",
        readTime: "5 分鐘閱讀",
        publishedAt: "2026-11-21",
        sections: [
          {
            heading: "解讀逆位的三個務實角度",
            paragraphs: [
              "在現代靜觀塔羅系統裡，逆位常代表：力量尚在內在醞釀、執行節奏過快或過慢，以及需要正視的盲點。",
              "舉例來說，「太陽逆位」通常不是失去好結果，而是過度疲勞或完美主義讓你暫時看不見自己已經取得的進展。",
            ],
          },
          {
            heading: "放在整體牌陣中觀察",
            paragraphs: [
              "當三張牌中僅有一張逆位時，它就像儀表板上的溫和提示燈，幫你在真正轉彎前微調方向。",
            ],
          },
        ],
        takeaway: "逆位是一面溫柔的修正鏡，而非令人恐懼的判決。",
      },
    },
  },
  {
    slug: "three-card-arc-past-present-horizon",
    image: "/images/blog-3.jpg",
    locales: {
      th: {
        title: "ผังไพ่ 3 ใบ: อ่านเส้นเรื่องจากรากฐาน ปัจจุบัน สู่ขอบฟ้าถัดไป",
        excerpt:
          "เหตุใดรูปแบบ 3 ตำแหน่งจึงเป็นผังคลาสสิกที่ทรงพลังที่สุดสำหรับการตัดสินใจทั้งเรื่องงานและความสัมพันธ์",
        category: "โครงสร้างการวางไพ่",
        readTime: "4 นาที",
        publishedAt: "2026-11-24",
        sections: [
          {
            heading: "การร้อยเรียงเหตุและผลใน 3 จังหวะ",
            paragraphs: [
              "ไพ่ 1 ใบให้ภาพนิ่งของวันนี้ แต่ไพ่ 3 ใบช่วยแสดงการเคลื่อนไหวของเรื่องราว ใบแรกเปิดให้เห็นรากฐานและประสบการณ์เดิมที่ส่งคุณมาถึงจุดนี้ ใบกลางจับภาพจุดตัดสินใจตรงหน้า และใบที่สามฉายภาพทิศทางที่กำลังก่อตัว",
              "การมองเห็นทั้ง 3 ตำแหน่งพร้อมกันช่วยลดอาการตื่นตระหนกกับปัญหาเฉพาะหน้า เพราะคุณจะเห็นบริบทที่มาและทางออกควบคู่กัน",
            ],
          },
          {
            heading: "เคล็ดลับอ่านความเชื่อมโยงข้ามใบ",
            paragraphs: [
              "สังเกตธาตุประจำไพ่ทั้ง 3 ใบ หากธาตุน้ำกับธาตุไฟสลับกัน แสดงว่าช่วงนี้ใจและเหตุผลอาจต้องหาจุดตรงกลางร่วมกันอย่างตั้งใจ",
            ],
          },
        ],
        takeaway: "ไพ่ 3 ใบเปลี่ยนภาพถ่ายใบเดียวให้กลายเป็นภาพยนตร์สั้นที่เห็นทั้งที่มาและทางไป",
      },
      en: {
        title: "The Three-Card Arc: Reading Root, Threshold, and Horizon",
        excerpt:
          "Why a simple three-position narrative remains the clearest framework for untangling complex career and relational choices.",
        category: "Spreads",
        readTime: "4 min read",
        publishedAt: "2026-11-24",
        sections: [
          {
            heading: "Seeing Motion Instead of a Static Snapshot",
            paragraphs: [
              "While a single draw centers today's posture, three cards reveal trajectory: where the situation grew from, where the friction currently sits, and how momentum wants to unfold next.",
              "Viewing all three together prevents overreacting to temporary turbulence.",
            ],
          },
          {
            heading: "Tracking Elemental Dialogue",
            paragraphs: [
              "Notice how elements speak across cards—for example, Water meeting Earth signals emotions ready to take practical form.",
            ],
          },
        ],
        takeaway: "A three-card arc transforms isolated symbols into an intelligible narrative.",
      },
      zh: {
        title: "經典三牌陣解析：從根基、當下門檻到未來視野",
        excerpt:
          "為什麼簡潔的三位置敘事架構，至今仍是釐清職涯抉擇與人際關係最清晰實用的工具。",
        category: "牌陣結構",
        readTime: "4 分鐘閱讀",
        publishedAt: "2026-11-24",
        sections: [
          {
            heading: "看見流動的脈絡而非單一靜態畫面",
            paragraphs: [
              "單張牌聚焦於當下核心狀態，而三牌陣則描繪出完整故事線：過去累積的根源、眼前正在面對的課題，以及即將展開的趨勢方向。",
              "同時看見起承轉合，能幫助我們不被眼前的局部波動嚇倒。",
            ],
          },
          {
            heading: "觀察牌與牌之間的元素對話",
            paragraphs: [
              "留意風、火、水、土四種元素在三張牌中的消長，往往能看出理性思考與情感感受如何尋找平衡點。",
            ],
          },
        ],
        takeaway: "三牌陣讓個別象徵串聯成有頭有尾的生命對話。",
      },
    },
  },
  {
    slug: "quiet-rituals-and-tarot-journaling",
    image: "/images/blog-4.jpg",
    locales: {
      th: {
        title: "บันทึกหลังเปิดไพ่: เปลี่ยนคำทำนายชั่วคราวให้เป็นปัญญาระยะยาว",
        excerpt:
          "การจดบันทึกคำถามและผลลัพธ์ไว้ทบทวนหลังผ่านไป 30 วัน ช่วยให้คุณเห็นรูปแบบการตัดสินใจของตัวเองได้แม่นยำอย่างน่าทึ่ง",
        category: "การฝึกสติและบันทึก",
        readTime: "5 นาที",
        publishedAt: "2026-11-27",
        sections: [
          {
            heading: "ทำไมความจำจึงพลาดรายละเอียดสำคัญ",
            paragraphs: [
              "หลังเปิดไพ่เสร็จ เรามักจดจำเฉพาะประโยคที่ตรงกับความกังวลในนาทีนั้น แต่เมื่อเวลาผ่านไปสองสัปดาห์ มุมมองบางอย่างของไพ่กลับตรงกับเหตุการณ์จริงมากกว่าที่คิดไว้ในวันแรก",
              "ใน Aether Arcana คุณสามารถบันทึกผลคำทำนายลงในคลังส่วนตัว (หน้าโปรไฟล์) เพื่อย้อนกลับมาอ่านเปรียบเทียบกับพัฒนาการจริงได้ตลอดเวลา",
            ],
          },
          {
            heading: "คำถามทบทวนหลังครบ 1 เดือน",
            paragraphs: [
              "ลองเปิดบันทึกเก่าแล้วถามตัวเองว่า 'คำแนะนำข้อใดที่ฉันได้ลงมือทำจริง และผลลัพธ์ต่างจากวันที่ฉันกังวลมากน้อยแค่ไหน'",
            ],
          },
        ],
        takeaway: "สมุดบันทึกไพ่คือคลังข้อมูลวิวัฒนาการของตัวคุณเองในทุกฤดูกาล",
      },
      en: {
        title: "Journaling Your Draws: Turning Moments Into Pattern Recognition",
        excerpt:
          "Revisiting saved readings thirty days later reveals subtle personal rhythms and proves which guidance genuinely served your life.",
        category: "Reflective Practice",
        readTime: "5 min read",
        publishedAt: "2026-11-27",
        sections: [
          {
            heading: "Beyond Instant Impressions",
            paragraphs: [
              "In the moment of drawing, emotion naturally highlights one line while hiding another. Returning weeks later lets hindsight illuminate symbolism you initially overlooked.",
              "Every saved reading inside your local profile journal preserves your question, card orientation, and synthesis quietly.",
            ],
          },
          {
            heading: "A Monthly Review Habit",
            paragraphs: [
              "Compare past entries alongside actual outcomes once a month to deepen trust in your own intuition.",
            ],
          },
        ],
        takeaway: "A reading journal turns ephemeral reflection into lasting self-knowledge.",
      },
      zh: {
        title: "塔羅日誌習慣：把片刻靈感累積成長期自我覺察",
        excerpt:
          "三十天後回頭翻閱自己保存的抽牌紀錄，常能驚訝地看見決策慣性與真正帶來幫助的關鍵指引。",
        category: "靜心練習",
        readTime: "5 分鐘閱讀",
        publishedAt: "2026-11-27",
        sections: [
          {
            heading: "超越抽牌當下的第一印象",
            paragraphs: [
              "剛抽完牌時，情緒常會只抓緊最符合擔憂的一句話；但過了幾週再重讀，原本忽略的象徵往往恰好對應了真實發生的轉折。",
              "透過 Aether Arcana 的本地紀錄保存功能，你可以隨時在個人頁面回顧提問與牌陣。",
            ],
          },
          {
            heading: "每月一次的安靜覆盤",
            paragraphs: [
              "月底花十分鐘對照紀錄與實際進展，能大幅提升你對自身直覺與判斷的信任感。",
            ],
          },
        ],
        takeaway: "牌陣紀錄本是一份只屬於你自己的內在成長地圖。",
      },
    },
  },
  {
    slug: "ethics-of-modern-reflective-tarot",
    image: "/images/blog-5.jpg",
    locales: {
      th: {
        title: "จริยธรรมของไพ่ทาโรต์ยุคใหม่: พื้นที่ปลอดภัยที่เคารพการตัดสินใจของคุณ",
        excerpt:
          "ศาสตร์การอ่านไพ่ที่ดีไม่ควรสร้างความกลัวหรือพึ่งพาแบบไร้สติ แต่ควรคืนอำนาจการเลือกอย่างมีศักดิ์ศรีให้ผู้ถามเสมอ",
        category: "ปรัชญาและจริยธรรม",
        readTime: "4 นาที",
        publishedAt: "2026-11-30",
        sections: [
          {
            heading: "ไพ่เป็นกระจก ไม่ใช่ผู้พิพากษา",
            paragraphs: [
              "Aether Arcana ออกแบบประสบการณ์ทั้งหมดบนหลักการว่า เทคโนโลยีและสัญลักษณ์โบราณควรช่วยให้คนเราเข้าใจตนเองลึกซึ้งขึ้น โดยไม่ข่มขู่ด้วยความเชื่อเชิงลบหรือไม่รุกล้ำความเป็นส่วนตัว",
              "คำทำนายเชิงสะท้อนความคิดจึงหลีกเลี่ยงการฟันธงเรื่องสุขภาพ การวินิจฉัยทางการแพทย์ หรือคำแนะนำทางการเงินที่มีความเสี่ยงสูง",
            ],
          },
          {
            heading: "ความเงียบและความโปร่งใสในทุกหน้าจอ",
            paragraphs: [
              "เราเลือกใช้สีที่สบายตา ไร้ป๊อปอัปกดดัน และให้คุณควบคุมข้อมูลประวัติการอ่านในอุปกรณ์ของคุณเองอย่างแท้จริง",
            ],
          },
        ],
        takeaway: "การอ่านไพ่ที่งดงามที่สุดคือการเดินออกมาพร้อมความสงบและพลังในการเลือกชีวิตด้วยตัวเอง",
      },
      en: {
        title: "Ethics of Modern Reflective Tarot: Agency Over Fatalism",
        excerpt:
          "Thoughtful symbolic guidance never trades on fear or dependency—it restores calm clarity and personal ownership over your next step.",
        category: "Philosophy",
        readTime: "4 min read",
        publishedAt: "2026-11-30",
        sections: [
          {
            heading: "Mirrors, Never Verdicts",
            paragraphs: [
              "At Aether Arcana, cards serve as contemplative mirrors rather than deterministic decrees. We strictly avoid fear-based claims, medical diagnosis, or speculative financial promises.",
              "Every reflection encourages practical agency and compassionate discernment.",
            ],
          },
          {
            heading: "Calm Interface Ethics",
            paragraphs: [
              "Respecting your attention means zero manipulative countdown timers and transparent local-first control over your saved history.",
            ],
          },
        ],
        takeaway: "Good guidance leaves you calmer, clearer, and more sovereign than before you asked.",
      },
      zh: {
        title: "現代反思塔羅的倫理：把決定權交還給真實的自己",
        excerpt:
          "優質的象徵解讀從不製造恐懼或依賴，而是幫助提問者在紛亂資訊中找回平靜視野與自主選擇的力量。",
        category: "理念與倫理",
        readTime: "4 分鐘閱讀",
        publishedAt: "2026-11-30",
        sections: [
          {
            heading: "牌面是鏡子，而非命令",
            paragraphs: [
              "Aether Arcana 堅持將塔羅定位為促進思考與自我對話的文化藝術工具。我們拒絕任何恐嚇式斷言，也不提供醫療診斷或高風險投資建議。",
              "每一次閱讀都致力於啟發清晰、負責且善待自己的下一步。",
            ],
          },
          {
            heading: "尊重專注力與隱私的介面設計",
            paragraphs: [
              "沒有焦慮倒數、沒有隱蔽追蹤，所有紀錄由你在瀏覽器本地端掌控與管理。",
            ],
          },
        ],
        takeaway: "真正美好的解牌體驗，會讓你在關掉頁面後感到更篤定與自由。",
      },
    },
  },
];

export const BLOG_SLUGS = BLOG_POSTS.map((p) => p.slug);

export function getBlogPost(slug: string): BlogPostEntry | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
