// 【特色外掛層】12 張肌群圖卡極簡人體正/背面 SVG 目標肌群高亮資料（依 card.id 動態掛載）
window.FITNESS_MUSCLE_MAPS = {
  "M1-01": {
    image: "assets/muscles/M1-01.jpg",
    view: "front",
    title: "胸大肌全束位置示意圖",
    region: "上肢前側・水平推主導",
    anatomy: "鎖骨部（上胸）、胸肋部（中胸）、腹部（下胸）呈扇形匯聚於肱骨",
    jointAction: "肩關節水平內收（夾胸）＋ 肩屈曲（上斜推）",
    cue: "沉肩收胛貼椅面，大臂與軀幹呈 45°～60° 夾角往胸中推夾",
    caution: "手肘大開 90° 聳肩推舉極易造成肩峰下夾擠與前肩刺痛",
    zones: [
      { cx: 118, cy: 55, rx: 11, ry: 8, rot: -10 },
      { cx: 142, cy: 55, rx: 11, ry: 8, rot: 10 },
      { cx: 99, cy: 49, rx: 5, ry: 6, rot: 15, secondary: true },
      { cx: 161, cy: 49, rx: 5, ry: 6, rot: -15, secondary: true }
    ],
    labels: [
      { x1: 148, y1: 54, x2: 186, y2: 44, tx: 190, ty: 47, anchor: "start", text: "胸大肌（主發力）" },
      { x1: 99, y1: 49, x2: 68, y2: 38, tx: 64, ty: 41, anchor: "end", text: "前三角（協同）" }
    ]
  },
  "M2-01": {
    image: "assets/muscles/M2-01.png",
    view: "back",
    title: "背闊肌位置示意圖",
    region: "背部外側・垂直拉主導",
    anatomy: "起於胸腰筋膜與下胸椎，斜向上外側覆蓋腋下止於肱骨",
    jointAction: "肩關節內收（寬握下拉）＋ 肩伸展（窄握／直臂下壓）",
    cue: "雙手當掛鉤、先沉肩遠離耳朵，把兩側手肘垂直向下插進褲袋",
    caution: "聳肩死握與過度後仰會讓二頭肌與下背搶走超過 60% 張力",
    zones: [
      { cx: 115, cy: 69, rx: 10, ry: 15, rot: -18 },
      { cx: 145, cy: 69, rx: 10, ry: 15, rot: 18 }
    ],
    labels: [
      { x1: 150, y1: 68, x2: 190, y2: 62, tx: 194, ty: 65, anchor: "start", text: "背闊肌（倒三角寬度）" },
      { x1: 112, y1: 72, x2: 72, y2: 80, tx: 68, ty: 83, anchor: "end", text: "手肘下拉軌跡" }
    ]
  },
  "M2-02": {
    image: "assets/muscles/M2-02.png",
    view: "back",
    title: "上背中背位置示意圖",
    region: "上背中央・水平拉主導",
    anatomy: "中下斜方肌、菱形肌（肩胛內側）與後三角肌",
    jointAction: "肩胛骨後收（夾背）＋ 肩水平外展",
    cue: "胸靠或核心穩住，想像兩片肩胛骨往脊椎中間夾碎一顆核桃",
    caution: "划船時脖子前伸聳肩會讓上斜方代償，越練肩頸越緊繃",
    zones: [
      { cx: 130, cy: 52, rx: 16, ry: 12 },
      { cx: 101, cy: 49, rx: 6, ry: 6, secondary: true },
      { cx: 159, cy: 49, rx: 6, ry: 6, secondary: true }
    ],
    labels: [
      { x1: 136, y1: 52, x2: 186, y2: 40, tx: 190, ty: 43, anchor: "start", text: "中下斜方＋菱形肌" },
      { x1: 101, y1: 49, x2: 68, y2: 52, tx: 64, ty: 55, anchor: "end", text: "後三角（協同）" }
    ]
  },
  "M3-01": {
    image: "assets/muscles/M3-01.jpg",
    view: "front",
    title: "三角肌三束位置示意圖",
    region: "肩關節外緣・立體南瓜肩",
    anatomy: "前束（肩屈）、中束（外展寬度）、後束（水平外展防圓肩）",
    jointAction: "肩關節外展（側平舉）與肩胛平面 30° 垂直上推",
    cue: "側平舉保持沉肩微前傾 30°，把手肘往左右牆壁遠遠推出去",
    caution: "切忌做「小指朝上倒水」內旋側平舉，極易引發肩峰下夾擠",
    zones: [
      { cx: 99, cy: 48, rx: 8, ry: 9, rot: 15 },
      { cx: 161, cy: 48, rx: 8, ry: 9, rot: -15 }
    ],
    labels: [
      { x1: 166, y1: 47, x2: 196, y2: 36, tx: 200, ty: 39, anchor: "start", text: "三角肌前/中束" },
      { x1: 94, y1: 49, x2: 62, y2: 50, tx: 58, ty: 53, anchor: "end", text: "肩胛平面 30°" }
    ]
  },
  "M4-01": {
    image: "assets/muscles/M4-01.jpg",
    view: "front",
    title: "股四頭肌位置示意圖",
    region: "大腿前側・膝主導深蹲",
    anatomy: "股直肌（跨雙關節）、股外側肌、股內側肌（淚滴肌）、股中間肌",
    jointAction: "膝關節伸展（深蹲、腿推、坐姿腿屈伸）",
    cue: "足底三點穩抓地，下蹲膝蓋自然對齊第二三腳趾方向前推",
    caution: "深蹲起身切忌膝蓋內扣（X 型腿）或腿推頂端完全反折鎖死膝蓋",
    zones: [
      { cx: 114, cy: 112, rx: 8, ry: 17, rot: 4 },
      { cx: 146, cy: 112, rx: 8, ry: 17, rot: -4 }
    ],
    labels: [
      { x1: 152, y1: 108, x2: 190, y2: 96, tx: 194, ty: 99, anchor: "start", text: "股四頭肌（4 束）" },
      { x1: 110, y1: 122, x2: 72, y2: 128, tx: 68, ty: 131, anchor: "end", text: "膝蓋對齊腳尖" }
    ]
  },
  "M4-02": {
    image: "assets/muscles/M4-02.jpg",
    view: "back",
    title: "臀大肌與臀中肌位置示意圖",
    region: "骨盆後外側・髖伸與穩定",
    anatomy: "臀大肌（核心推進體積）＋ 臀中肌（上外側防膝內扣）",
    jointAction: "髖關節伸展、外展與外旋（臀推、分腿蹲、髖外展）",
    cue: "臀推收下巴看前方、小腿垂直地面，頂峰用骨盆微後傾夾臀",
    caution: "仰頭看天花板＋肋骨外翻頂腰會讓腰椎小面關節承受巨大壓力",
    zones: [
      { cx: 119, cy: 96, rx: 11, ry: 11 },
      { cx: 141, cy: 96, rx: 11, ry: 11 },
      { cx: 110, cy: 88, rx: 5, ry: 6, secondary: true },
      { cx: 150, cy: 88, rx: 5, ry: 6, secondary: true }
    ],
    labels: [
      { x1: 151, y1: 88, x2: 192, y2: 78, tx: 196, ty: 81, anchor: "start", text: "臀中肌（側臀穩定）" },
      { x1: 114, y1: 99, x2: 74, y2: 106, tx: 70, ty: 109, anchor: "end", text: "臀大肌（髖伸引擎）" }
    ]
  },
  "M4-03": {
    image: "assets/muscles/M4-03.jpg",
    view: "back",
    title: "膕繩肌位置示意圖",
    region: "大腿後側・髖鉸鏈＋膝屈",
    anatomy: "股二頭肌（長/短頭）、半腱肌、半膜肌（跨髖膝雙關節）",
    jointAction: "髖伸展（羅馬尼亞硬舉 RDL）＋ 膝屈曲（坐姿腿彎舉）",
    cue: "RDL 膝微彎鎖定、槓貼腿滑行，屁股往後推至極限即夾臀站起",
    caution: "為了讓槓鈴碰地而圓背彎腰，是重訓引發椎間盤突出的常見原因",
    zones: [
      { cx: 115, cy: 116, rx: 7, ry: 15, rot: 4 },
      { cx: 145, cy: 116, rx: 7, ry: 15, rot: -4 }
    ],
    labels: [
      { x1: 151, y1: 116, x2: 190, y2: 110, tx: 194, ty: 113, anchor: "start", text: "膕繩肌（腿後側）" },
      { x1: 112, y1: 102, x2: 74, y2: 96, tx: 70, ty: 99, anchor: "end", text: "髖鉸鏈折疊軸" }
    ]
  },
  "M4-04": {
    image: "assets/muscles/M4-04.png",
    view: "back",
    title: "小腿三頭肌與內收肌示意圖",
    region: "小腿後側＋大腿內側",
    anatomy: "腓腸肌（直膝站姿）＋ 比目魚肌（屈膝坐姿）＋ 大腿內收肌群",
    jointAction: "踝關節蹠屈（提踵推進）＋ 髖關節內收與深蹲底部伸髖",
    cue: "提踵慢下 3 秒、最底端死停 2 秒消除跟腱彈力反射再踮高",
    caution: "快上快下靠跟腱彈跳只會磨損阿基里斯腱，小腿幾乎不長肉",
    zones: [
      { cx: 108, cy: 137, rx: 5, ry: 10 },
      { cx: 152, cy: 137, rx: 5, ry: 10 },
      { cx: 124, cy: 109, rx: 5, ry: 10, secondary: true },
      { cx: 136, cy: 109, rx: 5, ry: 10, secondary: true }
    ],
    labels: [
      { x1: 156, y1: 137, x2: 194, y2: 134, tx: 198, ty: 137, anchor: "start", text: "腓腸肌／比目魚肌" },
      { x1: 122, y1: 109, x2: 74, y2: 108, tx: 70, ty: 111, anchor: "end", text: "內收肌群（深蹲助推）" }
    ]
  },
  "M5-01": {
    image: "assets/muscles/M5-01.png",
    view: "front",
    title: "肱二頭肌與肱肌位置示意圖",
    region: "上臂前側・屈肘與前臂旋後",
    anatomy: "肱二頭肌（長頭外側峰＋短頭內側）＋ 深層肱肌（頂高厚度）",
    jointAction: "肘關節屈曲 ＋ 前臂旋後（小指微內旋）",
    cue: "鎖死大臂位置（上斜/牧師/錘式），慢放離心 2～3 秒不甩腰",
    caution: "做直桿彎舉若前臂手腕內側刺痛，請立即換成 EZ 曲桿或啞鈴",
    zones: [
      { cx: 92, cy: 67, rx: 5, ry: 10, rot: 14 },
      { cx: 168, cy: 67, rx: 5, ry: 10, rot: -14 }
    ],
    labels: [
      { x1: 173, y1: 66, x2: 202, y2: 58, tx: 205, ty: 61, anchor: "start", text: "肱二頭肌＋肱肌" },
      { x1: 88, y1: 72, x2: 56, y2: 78, tx: 52, ty: 81, anchor: "end", text: "大臂鎖定不晃" }
    ]
  },
  "M5-02": {
    image: "assets/muscles/M5-02.png",
    view: "back",
    title: "肱三頭肌位置示意圖",
    region: "上臂後側・佔手臂 2/3 圍度",
    anatomy: "長頭（跨肩最大束）、外側頭（馬蹄線條）、內側頭",
    jointAction: "肘關節伸展（過頭臂屈伸拉長長頭＋繩索下壓雕外側）",
    cue: "先輕重下壓熱身肘關節，過頭伸展大臂固定於耳側完整拉伸",
    caution: "大重量冷身硬做仰臥碎顱者極易引發肘尖鷹嘴突與肌腱發炎",
    zones: [
      { cx: 92, cy: 68, rx: 5.5, ry: 11, rot: 14 },
      { cx: 168, cy: 68, rx: 5.5, ry: 11, rot: -14 }
    ],
    labels: [
      { x1: 173, y1: 67, x2: 202, y2: 58, tx: 205, ty: 61, anchor: "start", text: "三頭長頭／外側頭" },
      { x1: 88, y1: 72, x2: 54, y2: 78, tx: 50, ty: 81, anchor: "end", text: "肘關節固定軸" }
    ]
  },
  "M6-01": {
    image: "assets/muscles/M6-01.png",
    view: "front",
    title: "核心肌群 360° 示意圖",
    region: "軀幹核心・抗伸展與抗旋轉",
    anatomy: "腹直肌（六塊肌）、腹內外斜肌、深層腹橫肌（天然護腰）",
    jointAction: "建立 360° 腹內壓穩定脊椎 ＋ 動態捲曲骨盆",
    cue: "吸氣撐開腹壁與側腰（像準備挨一拳），吐氣捲肋骨靠近骨盆",
    caution: "傳統抱頭仰臥起坐與塌腰硬撐平板皆易造成頸椎與腰椎壓迫",
    zones: [
      { shape: "rect", x: 119, y: 65, w: 22, h: 28, rx: 6 },
      { cx: 111, cy: 78, rx: 4.5, ry: 12, secondary: true },
      { cx: 149, cy: 78, rx: 4.5, ry: 12, secondary: true }
    ],
    labels: [
      { x1: 140, y1: 72, x2: 188, y2: 64, tx: 192, ty: 67, anchor: "start", text: "腹直肌（捲骨盆）" },
      { x1: 109, y1: 80, x2: 66, y2: 86, tx: 62, ty: 89, anchor: "end", text: "腹斜＋腹橫肌（抗旋）" }
    ]
  },
  "M6-02": {
    image: "assets/muscles/M6-02.png",
    view: "back",
    title: "穩定小肌群示意圖",
    region: "肩胛與脊柱深層・防傷保險",
    anatomy: "旋轉肌袖（肩關節窩）、前鋸肌（肋側）、豎脊肌（脊椎兩側）",
    jointAction: "肩外旋穩定、肩胛貼合上迴旋、脊椎等長抗折",
    cue: "每次重訓前花 5 分鐘做彈力帶外旋＋靠牆天使＋鳥狗式（RPE 6）",
    caution: "出現夜間肩痛醒或局部關節尖銳刺痛時請立即停練就醫評估",
    zones: [
      { cx: 112, cy: 52, rx: 7, ry: 6 },
      { cx: 148, cy: 52, rx: 7, ry: 6 },
      { shape: "rect", x: 124, y: 62, w: 12, h: 28, rx: 4, secondary: true }
    ],
    labels: [
      { x1: 154, y1: 52, x2: 192, y2: 42, tx: 196, ty: 45, anchor: "start", text: "旋轉肌袖（肩穩）" },
      { x1: 124, y1: 76, x2: 72, y2: 80, tx: 68, ty: 83, anchor: "end", text: "豎脊肌（脊椎抗折）" }
    ]
  },
  "M7-01": {
    image: "assets/muscles/M7-01.png",
    view: "back",
    title: "肩膀旋轉肌袖復健示意圖",
    region: "肩關節復健・棘上／棘下／小圓肌",
    anatomy: "旋轉肌袖四條深層肌腱緊密包覆肱骨頭，最常見棘上肌部分撕裂",
    jointAction: "鐘擺減壓 → 爬牆角度 → 等長推牆 → 0° 輕彈力帶離心外旋",
    cue: "嚴守疼痛 ≤ 3/10 分，所有動作在肩胛平面（微前傾 30°）進行",
    caution: "嚴禁猛吊公園單槓或大甩手；若無力掉手恐為全斷須立即骨科檢查"
  },
  "M7-02": {
    image: "assets/muscles/M7-02.png",
    view: "front",
    title: "膝蓋與股四頭肌復健示意圖",
    region: "膝關節保護・股內側肌（VMO）＋臀中肌",
    anatomy: "股四頭肌幫膝蓋承重吸震、臀中肌防止走路下蹲膝內扣",
    jointAction: "膝下壓毛巾 → 直腿抬高 → 靠牆微蹲（30°–45°）→ 低台階慢下",
    cue: "任何蹲起與階梯皆保持膝蓋對準第二三腳趾、切忌扶膝轉圈",
    caution: "若出現關節卡死伸不直、嚴重紅腫發熱或軟腳錯位請立即骨科就醫"
  },
  "M7-03": {
    image: "assets/muscles/M7-03.png",
    view: "front",
    title: "中老年肌少症居家椅子抗阻示意圖",
    region: "中老年抗肌少・快縮肌與防跌平衡",
    anatomy: "股四頭肌與臀大肌是守住上下樓梯與防跌反應的核心大引擎",
    jointAction: "靠牆餐椅起立坐下（起 1 秒、坐慢控 3 秒）＋ 扶椅提踵與單腳平衡",
    cue: "用力時嘴巴出聲數數（1、2、3）避免憋氣衝高血壓，搭配每餐 25g 軟蛋白",
    caution: "血壓 > 180/110、頭暈胸悶或剛術後請先暫停訓練並諮詢醫師"
  },
  "M7-04": {
    image: "assets/muscles/M7-04.png",
    view: "back",
    title: "肌肉／肌腱部分撕裂離心復健示意圖",
    region: "軟組織修復・PEACE & LOVE 離心重塑",
    anatomy: "透過無痛漸進慢速離心負荷，引導新生膠原纖維沿受力方向整齊排列",
    jointAction: "0–3 天 PEACE 保護 → 第 4 天等長啟動 → 2–6 週慢放 3 秒離心強化",
    cue: "雙腳踮起 → 患側單腳慢放 3 秒，復健前 45 分鐘可補膠原 15g＋維C",
    caution: "前 2 週嚴禁大力推拿、筋膜槍猛震痛點或硬拉筋扯開結痂纖維"
  }
};
