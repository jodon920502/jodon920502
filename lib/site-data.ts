export const profile = {
  name: "Michael Wu",
  title: "軟體工程師",
  tagline: "熱愛技術、勇於解決問題，從前端到後端打造完整可用的系統。",
  location: "台北市大同區",
  email: "jordon920502@gmail.com",
  intro: [
    "我是吳健瑜（Michael Wu），畢業於德明財經科技大學資訊科技系。在學期間學習多種程式語言與實作技術，並參與多項專題開發，畢業專題《居家語音控制整合健康系統》在校內專題演報中取得該年度第一名。",
    "大四時於微星科技擔任軟體工程實習生，協助研發團隊進行系統功能開發，參與 AI 應用介面、BIOS 檔案比對系統等專案，主要負責後端功能開發、資料庫操作與問題排除，並進一步學習 ASP.NET 的實務應用。",
    "我具備良好的溝通與團隊合作精神，喜歡持續學習新技術，期望將所學應用於實際工作中，為團隊持續創造價值。",
  ],
}

export const socials = [
  { label: "GitHub", href: "https://github.com/jodon920502", icon: "github" as const },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jodon920502", icon: "linkedin" as const },
  { label: "Email", href: "mailto:jordon920502@gmail.com", icon: "mail" as const },
]

export const navItems = [
  { id: "about", label: "關於我" },
  { id: "skills", label: "技能" },
  { id: "experience", label: "經歷" },
  { id: "internships", label: "實習作品" },
  { id: "certifications", label: "證照" },
  { id: "projects", label: "作品" },
  { id: "contact", label: "聯絡" },
]

export const skillGroups = [
  {
    category: "程式語言",
    items: ["Java", "Python", "C#", "PHP", "JavaScript", "HTML"],
  },
  {
    category: "框架與後端",
    items: ["ASP.NET", "Node.js", "React", "Next.js", "SQL", "MS SQL Server"],
  },
  {
    category: "工具與硬體",
    items: ["Git", "GitHub", "Linux", "Arduino", "Raspberry Pi", "ESP32", "Adobe Illustrator"],
  },
]

export const internships = [
  {
    title: "AI 軟體應用與介面設計",
    role: "前端開發",
    description:
      "串接內部訓練後的 AI 模型 API，設計前端整體架構並完成全端顯示，依客戶需求呈現 AI 應用介面。",
    frontend: "React",
    backend: "Node.js",
    database: null,
    tags: ["React", "Node.js", "API 串接"],
  },
  {
    title: "BIOS 檔案比對系統",
    role: "前 / 後端開發",
    description:
      "客戶將兩份需比對的 BIOS 文件（txt）放入系統，系統自動比對欄位並以顏色區分相符與不同的結果，最後顯示於網頁端。",
    frontend: "ASP.NET WebForm",
    backend: "C#",
    database: "MS SQL Server",
    tags: ["ASP.NET WebForm", "C#", "MS SQL Server"],
  },
  {
    title: "資訊新聞 / 論壇爬蟲",
    role: "主要爬蟲開發人員",
    description:
      "由專案 Leader 指定需爬取的網站，使用 Python 將客戶指定的內容擷取並寫回資料庫，透過 Selenium 模擬使用者操作以取得動態內容。",
    frontend: null,
    backend: "Python（requests、BeautifulSoup、Selenium）",
    database: "MS SQL Server",
    tags: ["Python", "BeautifulSoup", "Selenium", "MS SQL Server"],
  },
]

export const certifications = [
  { name: "TQC+ 物件導向程式語言 Java17", issuer: "中華民國電腦技能基金會", category: "程式設計" },
  { name: "ITS Python", issuer: "Certiport / Pearson VUE", category: "程式設計" },
  { name: "MTA Networking Fundamentals", issuer: "Microsoft", category: "資訊網路" },
  { name: "MTA Security Fundamentals", issuer: "Microsoft", category: "資訊安全" },
  { name: "電器修護 丙級技術士", issuer: "勞動部勞動力發展署", category: "電子電機" },
  { name: "冷凍空調裝修 丙級技術士", issuer: "勞動部勞動力發展署", category: "電子電機" },
]

export const experiences = [
  {
    period: "2024/07 — 2025/06",
    role: "軟體工程實習生",
    company: "微星科技 · 研發系統開發",
    companyUrl: "#",
    description:
      "經學校面試進入微星科技，同年 8 月起擔任程式上線人員，參與 AI 應用介面開發、BIOS 檔案比對系統等多個專案，主要負責後端功能開發、資料庫操作及問題排除。",
    tags: ["ASP.NET", "C#", "Node.js", "React", "MS SQL Server"],
  },
  {
    period: "2019/03 — 至今",
    role: "計時組長",
    company: "和德昌麥當勞",
    companyUrl: "#",
    description:
      "2023 年 3 月從服務員升遷為訓練員，負責新進人員訓練與現場排班協調，在服務業中培養了人際溝通與團隊管理的能力。",
    tags: ["團隊管理", "教育訓練", "溝通協作"],
  },
  {
    period: "2021/09 — 2025/06",
    role: "資訊科技系",
    company: "德明財經科技大學",
    companyUrl: "#",
    description:
      "主修資訊科技，考取多張程式與資安相關證照，並於業餘時間自學程式語言相關新知識，累積系統開發與問題解決的能力。",
    tags: ["學歷", "資訊科技"],
  },
  {
    period: "2018/09 — 2021/06",
    role: "冷凍空調科",
    company: "台北市立木柵高工",
    companyUrl: "#",
    description:
      "學習基本電學與 Arduino，在 Arduino 課程中發現對電子領域的興趣，統測時轉考電子類並以成績考上相關科系。",
    tags: ["學歷", "電子", "Arduino"],
  },
]

export const projects = [
  {
    title: "居家語音控制整合健康系統",
    description:
      "大學畢業專題，利用語音控制家電，並透過網頁可視化自身健康狀態。校內專題演報取得該年度第一名。",
    tags: ["Raspberry Pi", "Python", "ESP32", "Next.js"],
    href: "https://github.com/sao-coding/iot",
    image: "/project-iot-health.png",
  },
  {
    title: "點餐系統",
    description:
      "『資料庫應用』課程小專題，提供網頁點餐並記錄會員點餐紀錄，同時顯示外送紀錄。",
    tags: ["ASP.NET MVC", "React", "SQL"],
    href: "https://github.com/3-14159-no-26/OrderSystem",
    image: "/project-order.png",
  },
  {
    title: "智能曬衣機",
    description:
      "高中畢業專題，利用 Arduino、DHT11 感測當前溫濕度，當數值達到指定門檻時自動開啟除濕機控制環境濕度。",
    tags: ["Arduino", "DHT11", "繼電器"],
    href: "#",
    image: null,
  },
]
