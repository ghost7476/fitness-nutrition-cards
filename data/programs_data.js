// 健身與飲食情境實戰課表與案例拆解（6 篇，支援 ！展開解析＋自動直達圖卡與 SVG 視覺分頁）
window.PROGRAM_CARDS = [
  {
    id: "P-01",
    category: "beginner",
    badge: "🏢 新手 3 練減脂",
    badgeClass: "",
    title: "上班族新手一週 3 練（全身課表）＋ 超商外食減脂實戰",
    quote: "「剛辦健身房會員，平日晚上只有 50 分鐘能練，又沒時間自己煮飯，怎麼排課表跟吃外食才不會白忙一場？」",
    verdict: "核心策略：一週 3 天全身複合課表（週一／三／五）＋ 溫和赤字 350 kcal ＋ 超商／自助餐高蛋白公式",
    summary: "新手神經適應快，一週練 3 次「全身大肌群複合動作」比傳統一週只練一次胸的五分化進步快 1 倍！",
    steps: [
      "<strong>Day 1／3／5 全身 50 分鐘模板</strong>：動態熱身 5 分 → 腿部主項（高腳杯／槓鈴深蹲 3×8）→ 胸推（啞鈴臥推 3×10）→ 背拉（滑輪下拉 3×10）→ 髖鉸鏈（啞鈴 RDL 3×10）→ 肩/核心（啞鈴側平舉 3×12 ＋ 死蟲式 2×10）。",
      "<strong>強度與漸進控制</strong>：主項維持 RPE 7.5～8（做完留 2 下餘力），只要連續兩次都能標準做滿目標下數，下次就微幅加 2.5 kg。",
      "<strong>超商／外食一日菜單（約 1,650 卡 / 蛋白 125g）</strong>：早＝無糖豆漿＋茶葉蛋 2 顆＋地瓜；午＝自助餐滷雞腿去皮＋3 樣過水菜＋半碗飯；練前＝香蕉 1 根；練後＝超商舒肥雞胸＋和風沙拉＋御飯糰。",
      "<strong>休息日（週二／四／六）</strong>：不強制跑有氧，只要維持每日步數 8,000 步（通勤多走一站），輕鬆累積 NEAT 消耗。"
    ],
    links: [
      { label: "→ 看股四頭肌深蹲卡", href: "index.html#M4/M4-01" },
      { label: "📐 RPE 強度光譜尺", href: "index.html#M4/M4-01?tab=scale", visual: true },
      { label: "→ 看台灣外食紅綠燈", href: "nutrition.html#N3/N3-01", secondary: true },
      { label: "📐 外食對照矩陣", href: "nutrition.html#N3/N3-01?tab=matrix", visual: true }
    ]
  },
  {
    id: "P-02",
    category: "hypertrophy",
    badge: "💪 推拉腿增肌",
    badgeClass: "amber",
    title: "進階乾淨增肌：推拉腿（PPL）週期與練前後補給節奏",
    quote: "「已經規律重訓半年以上、體脂約 14%（女 22%），想把胸背肩膀練厚實，但很怕一增肌就變成肚子一圈油！」",
    verdict: "核心策略：推拉腿（Push / Pull / Legs）高頻分化 ＋ 精準小盈餘 +250 kcal ＋ 圍繞訓練吃碳水",
    summary: "乾淨增肌的關鍵是「熱量只比 TDEE 多 200～300 卡」，把多出的碳水全塞進練前與練後，同時穩吃一水肌酸 5g。",
    steps: [
      "<strong>Push 推日（胸＋前中肩＋三頭）</strong>：上斜啞鈴臥推 4×8 → 平板推胸 3×10 → 蝴蝶機夾胸 3×12 → 滑輪側平舉 4×15 → 過頭繩索三頭伸展 3×12。",
      "<strong>Pull 拉日（背闊＋上背＋後肩＋二頭）</strong>：寬握／對握下拉 4×10 → 胸靠寬握划船 4×10 → 繩索臉拉 3×15 → 上斜啞鈴彎舉 3×12 → 錘式彎舉 3×12。",
      "<strong>Legs 腿日（股四＋臀＋腿後＋小腿）</strong>：深蹲／哈克深蹲 4×8 → 羅馬尼亞硬舉 RDL 4×8 → 保加利亞分腿蹲 3×10 → 坐姿腿彎舉 3×12 → 站姿提踵（底停 2 秒）4×12。",
      "<strong>乾淨增肌飲食節奏</strong>：蛋白 1.8g/kg、脂肪 0.9g/kg、剩餘全給碳水（4–5g/kg）；每日固定補充 5g 一水肌酸，控制每月體重僅上升 0.5～0.8 kg。"
    ],
    links: [
      { label: "→ 看胸大肌推舉卡", href: "index.html#M1/M1-01" },
      { label: "📐 練背角度矩陣", href: "index.html#M2/M2-02?tab=matrix", visual: true },
      { label: "→ 看練前後補給卡", href: "nutrition.html#N2/N2-01", secondary: true },
      { label: "📐 訓練日 24h 時間軸", href: "nutrition.html#N2/N2-01?tab=timeline", visual: true }
    ]
  },
  {
    id: "P-03",
    category: "recomp",
    badge: "⚖️ 泡芙人體態重組",
    badgeClass: "orange",
    title: "「體重正常但肚子大、四肢細」泡芙人（Skinny Fat）體態重組拆解",
    quote: "「BMI 完全正常甚至偏輕，但體脂率偏高（男 >20%、女 >30%）、肚子軟軟一圈，到底該先減脂還是先增肌？」",
    verdict: "核心策略：不要極端節食也不要大吃增肌！執行「TDEE ±0～−150 卡 ＋ 高蛋白 2.0g/kg ＋ 漸進重訓」體態重組",
    summary: "泡芙人的根源是「肌肉量過低＋長期節食／久坐導致代謝低」，狂跑有氧只會越跑越扁，必須靠重訓把肌肉引擎蓋起來！",
    steps: [
      "<strong>停止狂減熱量</strong>：若再砍到 1,100 卡只會掉光僅存的肌肉！把熱量設在「接近 TDEE 或微赤字 150 卡」，讓身體有能量長新肌肉。",
      "<strong>拉高蛋白質至 2.0 g/kg</strong>：每餐吃足 1.5 個掌心原型蛋白，搭配 211 餐盤與先菜後肉再飯壓平血糖，優先消除內臟脂肪。",
      "<strong>重訓優先於有氧</strong>：每週 3～4 次中大重量漸進重訓（主攻深蹲、硬舉、划船、推舉），有氧改以每日快走 8,000 步替代長時間慢跑。",
      "<strong>追蹤指標換掉體重計</strong>：前 8～12 週體重可能幾乎沒變（甚至微升 0.5 kg），改看「肚臍腰圍縮小＋訓練重量上升＋側面拍照線條」才是真進步！"
    ],
    links: [
      { label: "→ 看 TDEE 熱量公式", href: "nutrition.html#N1/N1-01", secondary: true },
      { label: "📐 增肌/減脂/重組韋恩圖", href: "nutrition.html#N1/N1-01?tab=venn", visual: true },
      { label: "→ 看蛋白質攻略卡", href: "nutrition.html#N1/N1-02", secondary: true },
      { label: "→ 看核心腹內壓卡", href: "index.html#M6/M6-01" }
    ]
  },
  {
    id: "P-04",
    category: "fix",
    badge: "🛡️ 三大痛點排雷",
    badgeClass: "rose",
    title: "三大動作排雷現場：練胸肩痛、練背手痠、深蹲腰痠怎麼救？",
    quote: "「每次臥推前肩就刺痛、滑輪下拉只覺得手臂痠爆、深蹲站起來下背超緊繃，是不是我天生不適合重訓？」",
    verdict: "核心策略：90% 都是「關節軌道＋代償順序」出錯！降重 20% 修正三個關鍵點，馬上無痛找到目標肌發力感",
    summary: "動作痛絕不是「忍過去就會變強」，而是身體發出的力線警報；花兩週把軌道調正，後續重量才能安全飆升。",
    steps: [
      "<strong>排雷 1｜臥推前肩痛</strong>：檢查是否「手肘大開 90°＋聳肩」！練前先做彈力帶肩外旋 2 組，上凳確實沉肩收胛，將大臂收進 45°～60° 箭頭軌跡，或暫換啞鈴中立握。",
      "<strong>排雷 2｜練背二頭痠爆</strong>：原因多為「握太死＋沒先沉肩」！果斷戴上助力帶把雙手變鐵鉤，每下啟動前先做肩胛下壓，想像手肘垂直向下插進褲袋，背闊立刻有感。",
      "<strong>排雷 3｜深蹲／RDL 下背痠</strong>：深蹲檢查是否「硬鎖膝蓋不過腳尖導致折腰」或「腳踝太緊屁股眨眼」（腳跟墊 2.5kg 槓片測試）；RDL 切記膝微彎鎖定、槓貼腿滑，屁股推不動就站起絕不彎腰湊地！",
      "<strong>紅旗警訊</strong>：若調整軌道後仍有關節局部尖銳針刺痛、夜間痛醒或手腳麻木，請立即停練並尋求物理治療師評估。"
    ],
    links: [
      { label: "📐 胸推力線 vs 傷肩路徑", href: "index.html#M1/M1-01?tab=arrows", visual: true },
      { label: "→ 看背闊肌啟動卡", href: "index.html#M2/M2-01" },
      { label: "📐 深蹲 vs RDL 韋恩圖", href: "index.html#M4/M4-03?tab=venn", visual: true },
      { label: "→ 看穩定小肌群保養", href: "index.html#M6/M6-02" }
    ]
  },
  {
    id: "P-05",
    category: "lifestyle",
    badge: "🍻 聚餐熬夜補救",
    badgeClass: "amber",
    title: "聚餐爆卡／熬夜加班後的 48 小時傷害控制 SOP",
    quote: "「昨晚公司聚餐吃了麻辣鍋＋喝兩杯酒，還加班熬夜到凌晨兩點，早上站上體重計直接暴增 1.8 公斤，毀了嗎？」",
    verdict: "核心策略：千萬別隔天絕食懲罰自己！1.8 公斤裡有 85% 是高鈉與酒精水腫，執行 48 小時無痛補救立刻回正軌",
    summary: "偶爾一頓大餐不可能讓你一夕胖 2 公斤（要多吃 15,400 卡才可能！），真正會毀掉減脂的是「自暴自棄連吃三天」。",
    steps: [
      "<strong>第 1 步（馬上止損心態）</strong>：告訴自己「體重暴增＝高鈉＋肝醣儲水」，絕不在隔天絕食或狂跑 2 小時有氧懲罰自己，那只會誘發下一輪暴食。",
      "<strong>第 2 步（排水消腫公式）</strong>：隔天正常吃「高蛋白＋高鉀蔬菜＋足量白開水（體重×45ml）」，澱粉與油脂略減半，幫腎臟把昨晚多餘的鈉排掉。",
      "<strong>第 3 步（熬夜日訓練降階）</strong>：昨晚睡不滿 5 小時，今天重訓組數減 30%、避開大重量深蹲硬舉 PR，改做器械泵感組或直接快走 40 分鐘＋提早 1 小時上床補眠。",
      "<strong>第 4 步（週均熱量平攤）</strong>：把聚餐多出的約 800 卡分散到接下來 4 天各微調少 200 卡（少半碗飯或少喝拿鐵），完全無痛消化！"
    ],
    links: [
      { label: "→ 看睡眠與皮質醇卡", href: "nutrition.html#N5/N5-01", secondary: true },
      { label: "→ 看水分與高鉀消腫", href: "nutrition.html#N2/N2-02", secondary: true },
      { label: "→ 看平台期與補碳日", href: "nutrition.html#N5/N5-02", secondary: true },
      { label: "→ 看 80/20 彈性飲食", href: "nutrition.html#N3/N3-02", secondary: true }
    ]
  },
  {
    id: "P-06",
    category: "beginner",
    badge: "🏠 居家 30 分高效練",
    badgeClass: "",
    title: "沒時間去健身房？居家一對啞鈴 30 分鐘全身高效循環課表",
    quote: "「帶小孩或加班實在抽不出時間通勤去健身房，家裡只有一對可調式啞鈴跟瑜珈墊，也能有效增肌減脂嗎？」",
    verdict: "核心策略：善用「單邊訓練＋拮抗超級組（Superset）＋慢速離心」，30 分鐘就能打出媲美健身房的高品質刺激",
    summary: "肌肉只認「機械張力與接近力竭」，根本不在乎你在豪華健身房還是客廳地板！單邊動作更讓輕啞鈴發揮雙倍效果。",
    steps: [
      "<strong>超級組 A（下肢前鏈＋上肢推，做 3 輪、輪間休 60 秒）</strong>：保加利亞分腿蹲（每腳 10 下，靠沙發）＋ 地板啞鈴臥推或標準伏地挺身（12 下，離心慢放 3 秒）。",
      "<strong>超級組 B（下肢後鏈＋上肢拉，做 3 輪、輪間休 60 秒）</strong>：啞鈴單腳／雙腳羅馬尼亞硬舉 RDL（12 下）＋ 俯身單臂啞鈴划船（每邊 12 下，扶椅子穩住）。",
      "<strong>收尾組 C（肩中束＋核心抗動，做 2 輪）</strong>：啞鈴側平舉（15 下）＋ 死蟲式或平板支撐肩點（40 秒）。",
      "<strong>居家備餐神隊友</strong>：冰箱常備即食舒肥雞胸、冷凍毛豆、雞蛋與電鍋蒸地瓜，練完 5 分鐘端上桌，把通勤時間全省下來睡覺！"
    ],
    links: [
      { label: "→ 看臀腿分腿蹲卡", href: "index.html#M4/M4-02" },
      { label: "→ 看三角肌側平舉卡", href: "index.html#M3/M3-01" },
      { label: "→ 看核心死蟲式卡", href: "index.html#M6/M6-01" },
      { label: "→ 看週末懶人備餐", href: "nutrition.html#N3/N3-02", secondary: true }
    ]
  }
];
