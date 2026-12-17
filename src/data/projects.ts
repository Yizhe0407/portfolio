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
    yearMonth: "2026-09",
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
    id: "e-portfolios-in-health-profession-education",
    title: "健康照護整合學習歷程平台",
    shortTitle: "學習歷程平台",
    yearMonth: "2026-02",
    summary:
      "與聯新醫院產學合作的醫療教育學習平台，涵蓋課程、測驗、問卷與 EPA、Mini-CEX 臨床技能評量。",
    about:
      "與聯新醫院產學合作的醫療教育訓練平台，涵蓋課程、測驗、問卷、EPA 與 Mini-CEX 臨床技能評量、點名與數位證書，由兩人團隊開發。",
    highlights: [
      "建立 monorepo 並將全專案遷移到 TypeScript，前後端共用 Zod 驗證",
      "改用 httpOnly Cookie 驗證並加密個資欄位，上線前依程式碼稽核修補安全問題",
      "導入 Redis 快取、分散式鎖與跨實例限流",
      "開發邀請註冊、成績管理、資料匯出與 PDF 證書批次發證，以 Nginx、MinIO 與 Docker 部署",
    ],
    tech: ["Next.js", "Express", "Prisma", "MySQL", "Redis", "Zod", "MinIO", "Docker", "Nginx", "TypeScript", "React", "Node.js", "Tailwind CSS"],
    liveUrl: "https://www.ennova.today/mls",
    imageSrc: "/projects/ennova-16x9.webp",
    featured: true,
  },
  {
    id: "mega-line-reserve",
    title: "Mega Line Reserve",
    shortTitle: "Mega Line",
    yearMonth: "2026-01",
    summary:
      "基於 LINE LIFF 的預約管理系統，顧客在 LINE 內預約，商家在後台管理時段。",
    about:
      "整合 LINE LIFF 的預約管理平台。顧客在 LINE 內完成預約並收到自動通知，商家在後台管理營業時段與資源。",
    tech: ["Next.js", "MySQL", "Docker", "Node.js", "TypeScript", "React", "Express", "Prisma", "Tailwind CSS"],
    githubUrl: "https://github.com/Yizhe0407/mega-line-reserve",
    liveUrl: "https://mega.yizhe.dev",
    imageSrc: "/projects/mega-16x9.webp",
    featured: true,
  },
  {
    id: "skynet",
    title: "SkyNet",
    shortTitle: "SkyNet",
    yearMonth: "2024-06",
    summary: "自訂關注地區的天氣清單，查看每日天氣預報。",
    about:
      "可自訂關注地區的天氣清單，查看各地每日天氣預報。",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "React", "Vercel", "Clerk"],
    githubUrl: "https://github.com/Yizhe0407/SkyNet",
    liveUrl: "https://sky-net-steel.vercel.app/",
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
