export type Contest = {
  year: string;
  title: string;
  rank: string;
  award?: string;
  place?: number;
  highlights?: string[];
};

export const contests: Contest[] = [
  {
    year: "2026",
    title: "教育部技職盃黑客松競賽 - 中區分賽",
    rank: "第一名",
    award: "評審團大獎",
    place: 1,
    highlights: [
      "開發 ECOBOX 校園循環餐盒平台，結合宿舍 IoT 歸還桶與邊緣 AI 視覺辨識，歸還與回收全程不需人工。",
      "以手機門號與學號雙重綁定防止冒用，歸還可得點數並折抵宿舍水電費。",
    ],
  },
  {
    year: "2026",
    title: "ITSA 生成式 AI 應用網頁設計競賽 - 決賽",
    rank: "佳作",
    highlights: [
      "在競賽時限內以 PHP、MySQL 與 JavaScript 完成全端網頁系統，並用生成式 AI 輔助還原設計稿與驗證前後端功能。",
    ],
  },
  {
    year: "2025",
    title: "雲湧智生：臺灣生成式 AI 應用黑客松競賽 - 零售創新",
    rank: "第一名",
    award: "優選獎",
    place: 1,
    highlights: [
      "針對東森購物命題，整合 AWS Nova Pro (LLM)、Amazon Transcribe (STT) 與部署在 SageMaker 的 GPT-SoVITS (TTS)，做出全自動的 AI 語音銷售。",
      "對話 LLM 依會員資料擬定策略與客戶交談，另一個分析 LLM 即時監看對話，讓對話 LLM 隨時調整話術。",
    ],
  },
  {
    year: "2025",
    title: "雲科大 AI 賽車",
    rank: "第三名",
    place: 3,
    highlights: [
      "以 PyTorch 訓練強化學習模型，針對彎道與直線調整獎勵函數，減少出界並縮短完賽時間。",
    ],
  },
];
