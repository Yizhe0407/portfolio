// No SVG: Next does not compress it, so visitors would download the full original
type ImagePath = `/projects/${string}.${"webp" | "jpg"}`;

export type Project = {
  id: string;
  title: string;
  // For tight spots such as the home page tech cards
  shortTitle: string;
  yearMonth: string;
  summary: string;
  about: string;
  highlights?: string[];
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  // Covers and gallery images are 16:9 (ideally 1920×1080). Rename the file when replacing one:
  // Next caches by URL, so the same name keeps showing the old image
  imageSrc?: ImagePath;
  imageAlt?: string;
  gallery?: ProjectImage[];
  featured?: boolean;
};

export type ProjectImage = {
  src: ImagePath;
  alt: string;
};

export const projects: Project[] = [
  {
    id: "taiwanese-voice-bus-assistant",
    title: "台語即時語音公車助理",
    shortTitle: "台語公車助理",
    yearMonth: "2026-11",
    summary:
      "AI 模型全在本機運作的台語語音公車助理，長者在站牌前用台語提問，系統以台語語音回答到站資訊。",
    about:
      "為雲林縣公車站牌的資訊服務機設計的實務專題，讓不習慣用手機的長者直接開口問公車多久到站。我負責系統架構、前後端、語音流程與對話代理，以及台語語音合成模型的微調。語音辨識、語言模型與語音合成能全部在一台 MacBook Pro 上執行，不使用雲端 AI 服務。",
    highlights: [
      "以約 10 小時的台語語料微調 Piper 華語預訓練模型，訓練出台語語音合成模型",
      "到站時間由程式向交通部 TDX 查詢，語言模型只負責理解問題與組織回答，每句話播出前再核對時間與路線號",
      "語音辨識聽錯路線號或站名時，改查讀音最接近的結果，並向使用者確認",
      "以 WebRTC 傳輸語音，回答逐句合成播放，播報途中可以直接插話",
      "回答時，畫面同步顯示那班車開到哪一站、還有幾站，以及抵達目的地的時間",
      "地圖路線規劃結合 OpenTripPlanner，並標示 MOOVO 公共自行車站點與可借車數",
    ],
    tech: ["PyTorch", "Piper (VITS)", "Qwen3.5-4B", "FastAPI", "Vue", "TypeScript", "WebRTC", "OpenTripPlanner"],
    githubUrl: "https://github.com/Yizhe0407/taigi-agent",
    imageSrc: "/projects/taigi-home-16x9.webp",
    imageAlt: "Kiosk 首頁：下一班車與本站今日班次",
    gallery: [
      { src: "/projects/taigi-voice-answer-16x9.webp", alt: "詢問目的地：小芸回答的同時，畫面顯示公車位置與抵達時間" },
      { src: "/projects/taigi-voice-confirm-16x9.webp", alt: "語音辨識聽錯路線號時，改查最接近的路線並向使用者確認" },
      { src: "/projects/taigi-plan-16x9.jpg", alt: "地圖路線規劃與 MOOVO 公共自行車站點" },
    ],
    featured: true,
  },
  {
    id: "dam-digital-asset-management",
    title: "DAM 數位資產管理系統",
    shortTitle: "DAM",
    yearMonth: "2026-12",
    summary:
      "產學合作的企業圖片資產管理平台，整合多模態 LLM 自動標註屬性、AI 圖像生成與用量成本追蹤。",
    about:
      "與企業產學合作、由我擔任主要開發者的內部圖片資產管理系統。多模態 LLM 依屬性字典自動標註每張圖片，設計師可用參考圖生成新圖，或圈選區域局部修改。另有資料夾逐層權限、兩步驟驗證（TOTP），以及含屬性資料的 ZIP 背景打包下載。",
    highlights: [
      "AI 局部修圖：以筆刷圈選區域並描述要改的內容，原圖保留在版本紀錄中可隨時切回",
      "以 SSE 即時同步多人操作，只推送使用者有權限看到的資料夾",
      "圖片辨識與生成交給背景佇列處理，伺服器中途當機也不會漏掉工作；AI 服務限流時會自動暫停並恢復",
      "AI 辨識與生成可分別切換 OpenAI、Gemini，後台依模型單價統計每日成本",
      "屬性字典以 Excel 匯入並分版本發布，每張圖片的屬性修改都可對照前後差異",
    ],
    tech: ["React", "Fastify", "PostgreSQL", "Drizzle ORM", "BullMQ", "Redis", "OpenAI", "Gemini", "Playwright", "Grafana", "Docker", "TypeScript", "Node.js", "Tailwind CSS"],
    imageSrc: "/projects/dam-library-16x9.webp",
    imageAlt: "圖片庫：資料夾樹、群組與圖片格狀檢視",
    gallery: [
      { src: "/projects/dam-details-16x9.webp", alt: "圖片詳情：AI 依屬性字典自動填寫的屬性" },
      { src: "/projects/dam-generation-16x9.webp", alt: "AI 圖像生成：選參考圖、輸入提示詞並產生多張結果" },
      { src: "/projects/dam-region-edit-16x9.webp", alt: "AI 局部修圖：圈選區域並描述要改的內容" },
      { src: "/projects/dam-schema-16x9.webp", alt: "屬性字典的版本管理與發布" },
      { src: "/projects/dam-ai-cost-16x9.webp", alt: "AI 用量與每日成本統計" },
    ],
    featured: true,
  },
  {
    id: "howbeam",
    title: "Howbeam",
    shortTitle: "Howbeam",
    yearMonth: "2026-11",
    summary: "把網頁操作錄成圖文教學的瀏覽器擴充功能，點一下就多一個步驟。",
    about:
      "寫操作教學時，截圖、畫紅框、貼進文件往往比操作本身更花時間。Howbeam 在使用者照常點擊網頁時自動完成這些工作，錄完只要補上說明，就能匯出成文件。",
    highlights: [
      "每次點擊自動截圖、框出點到的元素，並產生步驟標題",
      "標註模式可在同一張畫面標出多個重點，適合介紹介面",
      "內建圖片編輯器，可加文字與箭頭、裁切，或用馬賽克遮住個資",
      "可匯出 PDF、HTML、Markdown 與圖片",
      "所有資料只存在自己的瀏覽器，不需帳號，也不會上傳",
    ],
    tech: ["TypeScript", "React", "WXT", "Chrome Extension", "IndexedDB", "PDFKit", "Tailwind CSS", "Vitest", "Playwright"],
    githubUrl: "https://github.com/Yizhe0407/Howbeam",
    imageSrc: "/projects/howbeam-editor-16x9.webp",
    imageAlt: "編輯器：左側是步驟與章節，中間是自動框出按鈕的截圖",
    gallery: [
      { src: "/projects/howbeam-recording-16x9.webp", alt: "錄製中：滑鼠所在的按鈕有紅框，右下角是錄製控制列" },
      { src: "/projects/howbeam-mark-16x9.webp", alt: "標註模式：在同一張畫面標出三個重點" },
      { src: "/projects/howbeam-image-editor-16x9.webp", alt: "圖片編輯器：用馬賽克遮住電話，加上文字與箭頭" },
      { src: "/projects/howbeam-pdf-export-16x9.webp", alt: "匯出的 PDF 教學文件" },
    ],
  },
  {
    id: "e-portfolios-in-health-profession-education",
    title: "健康照護整合學習歷程平台",
    shortTitle: "學習歷程平台",
    yearMonth: "2026-02",
    summary:
      "與聯新醫院產學合作的醫療教育學習平台，涵蓋課程、測驗、問卷、Mini-CEX 評分與 EPA 信任等級。",
    about:
      "讓醫院把臨床教學的課程、測驗、評量與證書集中管理的平台，與聯新醫院產學合作，由兩人團隊開發，我負責測驗、問卷、點名、成績與證書等系統。教師以 Mini-CEX 評分並記錄 EPA 信任等級，系統再彙整成每位學員的能力成長曲線。",
    highlights: [
      "測驗支援限時與防作弊，問卷自動統計每題的回覆分布",
      "證書可自訂版面並批次發放，重複操作不會重複發證",
      "一鍵複製整門課程，包含課堂、教材、測驗、問卷、EPA 與評量表",
      "以 Redis 快取常用資料，並用分散式鎖避免排程重複執行",
      "以 monorepo 整合前後端，共用 TypeScript 型別與 Zod 驗證規則",
    ],
    tech: ["Next.js", "Express", "Prisma", "MySQL", "Redis", "Zod", "MinIO", "Docker", "Nginx", "TypeScript", "React", "Node.js", "Tailwind CSS"],
    liveUrl: "https://www.ennova.today/mls",
    imageSrc: "/projects/ennova-16x9.webp",
    imageAlt: "課程列表：課程狀態、報名期間與選課條件",
    gallery: [
      { src: "/projects/ennova-mini-cex-16x9.webp", alt: "Mini-CEX 評分：各項臨床技能分數與 EPA 信任等級" },
      { src: "/projects/ennova-epa-growth-16x9.webp", alt: "EPA 能力分析：學員半年的成長曲線與核心能力雷達圖" },
      { src: "/projects/ennova-grades-16x9.webp", alt: "成績總覽：評量、EPA、測驗、問卷與點名彙整在同一張表" },
      { src: "/projects/ennova-survey-stats-16x9.webp", alt: "問卷統計：逐題顯示回覆分布" },
      { src: "/projects/ennova-certificate-16x9.webp", alt: "學員完成課程後領取的數位結業證書" },
    ],
    featured: true,
  },
  {
    id: "mega-line-reserve",
    title: "Mega Line Reserve",
    shortTitle: "Mega Line",
    yearMonth: "2026-01",
    summary:
      "汽車保養廠的 LINE 預約系統，顧客在 LINE 內選擇服務與時段，店家在後台管理服務項目與名額。",
    about:
      "為汽車保養廠獨立開發的預約系統。以 LINE LIFF 登入，顧客不必另外下載 App 或註冊帳密，在 LINE 內四個步驟就能完成預約，聊天室也會留下預約明細。",
    highlights: [
      "名額檢查與預約寫入放在同一筆資料庫交易，多人同時搶同一時段也不會超收",
      "顧客可自行修改或取消預約，異動內容同樣以 LINE 訊息通知",
      "店家可設定每週的可預約時段與名額，並一次複製到其他天",
      "預約時間過後由排程自動標記完成，資料庫每日自動備份",
    ],
    tech: ["Next.js", "MySQL", "Docker", "Node.js", "TypeScript", "React", "Express", "Prisma", "Tailwind CSS"],
    githubUrl: "https://github.com/Yizhe0407/mega-line-reserve",
    liveUrl: "https://mega.yizhe.dev",
    imageSrc: "/projects/mega-iphone-booking-16x9.webp",
    imageAlt: "預約流程：選擇服務、挑選日期時段並確認",
    gallery: [
      { src: "/projects/mega-iphone-history-16x9.webp", alt: "預約紀錄：查看詳情並自行修改或取消" },
      { src: "/projects/mega-time-slots-16x9.webp", alt: "後台時段管理：每週可預約時段與名額" },
      { src: "/projects/mega-services-16x9.webp", alt: "後台服務管理：服務項目、價格與所需時間" },
    ],
    featured: true,
  },
  {
    id: "foodtinder",
    title: "FoodTinder",
    shortTitle: "FoodTinder",
    yearMonth: "2025-12",
    summary: "用左右滑動決定要吃什麼的 iOS App，右滑收藏附近餐廳，左滑跳過。",
    about:
      "iOS 課程的期末專題，想解決「等下吃什麼」的選擇困難。App 一次只顯示一家附近餐廳，使用者看照片、類別與距離，左右滑動就能決定，不必在長長的清單裡比較。",
    highlights: [
      "以 SwiftUI 原生手勢實作滑動卡片，卡片隨手指傾斜，滑動距離不足時彈回原位",
      "依目前位置向 Yelp 查詢餐廳，可篩選類別、搜尋半徑、最低評分與是否營業中",
      "綜合排序同時考量評分、距離與有無照片",
      "收藏清單保存在手機上，可直接撥打電話或開啟 Apple Maps 導航",
    ],
    tech: ["Swift", "SwiftUI", "MapKit", "Core Location", "Yelp API"],
    imageSrc: "/projects/foodtinder-swipe-16x9.webp",
    imageAlt: "滑動卡片：左滑跳過、右滑收藏",
    gallery: [
      { src: "/projects/foodtinder-details-16x9.webp", alt: "餐廳詳情與地圖、收藏清單、搜尋篩選設定" },
    ],
  },
  {
    id: "dorm-inspection-reservation",
    title: "宿舍預約檢查系統",
    shortTitle: "宿舍檢查",
    yearMonth: "2025-06",
    summary: "學生線上預約退宿檢查，檢查人員登入後登記結果，雙方都能隨時查看進度。",
    about:
      "網站前端課程的期末專題。退宿前的房間檢查原本靠人工安排，容易遺漏，也不容易查到結果，因此把預約、登記與查詢都搬到線上。",
    highlights: [
      "學生免登入，依序選擇棟別、樓層與房號就能送出預約",
      "檢查人員登入後標記合格或不合格，系統同時記錄是誰檢查的",
      "預約清單可依等待檢查、合格與不合格篩選",
    ],
    tech: ["Next.js", "Express", "MongoDB", "Zustand", "TypeScript", "React", "Node.js", "Tailwind CSS"],
    githubUrl: "https://github.com/Yizhe0407/web_final",
    imageSrc: "/projects/dorm-inspection-16x9.webp",
    imageAlt: "預約清單、選擇房間，以及檢查人員登記結果的畫面",
  },
];

export function getProjectImages(project: Project): ProjectImage[] {
  if (!project.imageSrc) return [];
  return [
    { src: project.imageSrc, alt: project.imageAlt ?? project.title },
    ...(project.gallery ?? []),
  ];
}

export const featuredProjects = projects.filter((project) => project.featured);

export const latestProjects = projects
  .slice()
  .sort((a, b) => b.yearMonth.localeCompare(a.yearMonth))
  .slice(0, 2);
