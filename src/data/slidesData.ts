export interface SlideMeta {
  id: number;
  act: string;
  timeRange: string;
  durationLabel: string;
  title: string;
  /** Exactly one accent per page. */
  accent: string;
  /** Number of build steps, including the opening state. */
  builds: number;
  speakerNotes: string;
}

const CLAY = '#d97757';
const SLATE = '#141413';
const GREEN = '#0f5c56';

export const SLIDES_META: SlideMeta[] = [
  {
    id: 1,
    act: 'ACT 1｜問題',
    timeRange: '0:00 – 0:12',
    durationLabel: '12 秒',
    title: '理賠案件預測與防詐系統',
    accent: CLAY,
    builds: 2,
    speakerNotes:
      '（停 2 秒再開口。）我們做的不是一個會聊天的 AI，是一套理賠人員敢拿去用、主管敢簽名的初審系統。',
  },
  {
    id: 2,
    act: 'ACT 1｜問題',
    timeRange: '0:12 – 0:30',
    durationLabel: '18 秒',
    title: '10.78 萬',
    accent: CLAY,
    builds: 3,
    speakerNotes:
      '先看一個跟保險無關的數字。2025 年台灣新生兒 10.78 萬，十年少掉一半。（停）到 2030 年，工作年齡人口會再少 123 萬。這不是預測，是已經發生的事。',
  },
  {
    id: 3,
    act: 'ACT 1｜問題',
    timeRange: '0:30 – 0:52',
    durationLabel: '22 秒',
    title: '155.6 萬件',
    accent: CLAY,
    builds: 3,
    speakerNotes:
      '但案量不會跟著人一起變少。2024 年汽車保險付出 155.6 萬次賠款，承接的理賠人員大約 1,600 名，平均每個工作日 6,200 件。第一線的說法是「加班整理案件是常態，一天接三四十通電話」。',
  },
  {
    id: 4,
    act: 'ACT 1｜問題',
    timeRange: '0:52 – 1:02',
    durationLabel: '10 秒',
    title: '那，為什麼不直接接 ChatGPT？',
    accent: SLATE,
    builds: 1,
    speakerNotes: '（這頁只問問題，不要急著回答。說完停 2 秒。）',
  },
  {
    id: 5,
    act: 'ACT 1｜問題',
    timeRange: '1:02 – 1:28',
    durationLabel: '26 秒',
    title: '理賠需要的是可稽核',
    accent: CLAY,
    builds: 4,
    speakerNotes:
      '因為金管會的《金融業運用人工智慧指引》要求透明可解釋、保留人工介入。一個講不出理由的模型，不管多準，都放不進理賠流程。',
  },
  {
    id: 6,
    act: 'ACT 2｜系統',
    timeRange: '1:28 – 1:50',
    durationLabel: '22 秒',
    title: '前 80% 交給 AI，最後 20% 留給人',
    accent: CLAY,
    builds: 4,
    speakerNotes:
      '我們把六大作業環節拆開，重複的查表、比對、試算交給 AI，剩下需要判斷的交回人。人不是被取代，是被從文書作業裡撈出來。',
  },
  {
    id: 7,
    act: 'ACT 2｜系統',
    timeRange: '1:50 – 2:55',
    durationLabel: '65 秒',
    title: '整套系統，從資料長上來',
    accent: CLAY,
    builds: 7,
    speakerNotes:
      '① 這是整套系統，我從最底下講上來。\n② 底層是某產物保險的真實理賠資料，已去識別化：道路救援 1,039 筆、第三人責任險 1,041 筆，加上近十年 969 份民事判決書。\n③ 兩個險種各抽 700 筆訓練，剩下的完全不給模型看，留著驗證。\n④ 往上是三合一檢索。BM25 用關鍵字找條款原文，向量檢索找語意相似案件，知識圖譜找判例關聯。單用任何一種都有盲區。\n⑤ 再往上是三個代理人：規則用 Mistral QLoRA、理賠用 Gemma LoRA、法官用 Gemini 3.5。分開，是為了讓它們互相稽核。\n⑥ 最上面是介面，部署在 Google Cloud Run，每個代理人是獨立微服務。\n⑦ 右邊這條回授線最重要：300 筆沒訓練過的資料驗證代理人輸出，另外五輪 60 題檢查檢索回來的知識有沒有被讀錯。這條線，是這套系統敢說自己是白盒的原因。',
  },
  {
    id: 8,
    act: 'ACT 2｜系統',
    timeRange: '2:55 – 3:15',
    durationLabel: '20 秒',
    title: '每一句結論，都綁定唯一證據',
    accent: CLAY,
    builds: 3,
    speakerNotes:
      '白盒的定義不是 AI 說了算，是 AI 必須把出處攤開。兩個險種引用的證據種類不同：第三人責任險看條款、鑑定書與判決；道路救援看里程次數上限與收費標準。稽核人員都可以逐條回查。',
  },
  {
    id: 9,
    act: 'ACT 2｜系統',
    timeRange: '3:15 – 3:38',
    durationLabel: '23 秒',
    title: 'AI 無權自行修改金額',
    accent: SLATE,
    builds: 5,
    speakerNotes:
      '系統只能輸出這三種結果，而且不能自己改金額。法官代理人發現問題，只能退回或轉人工。（指右邊畫面）而且每一件都會輸出 JSON 推論紀錄，三位代理人的判斷、引用編號與算法都存檔，稽核時可以完整回查模型的思考路徑。最後拍板的一定是人。',
  },
  {
    id: 10,
    act: 'ACT 3｜實機',
    timeRange: '3:38 – 4:18',
    durationLabel: '40 秒',
    title: '案一：文件齊全，自動放行',
    accent: GREEN,
    builds: 4,
    speakerNotes:
      '接下來是系統實際跑的畫面，不是示意圖。第一件：骨折住院、本車肇責七成，文件齊全。規則代理人確認責任成立，理賠代理人拆出每一項金額共 23 萬 6,400 元，法官代理人比對歷史區間後同意放行。全程 56.1 秒，人工原本要十幾分鐘。',
  },
  {
    id: 11,
    act: 'ACT 3｜實機',
    timeRange: '4:18 – 4:58',
    durationLabel: '40 秒',
    title: '案二：重大傷害，轉人工',
    accent: CLAY,
    builds: 4,
    speakerNotes:
      '第二件：失能 7 級、請求勞動力減損，試算 216 萬。法官代理人沒有放行——失能屬重大傷害、金額達保險金額 72%、相似先例不足，三個理由都寫出來。但請注意，理賠人員打開畫面時，試算、條款、判例全部備妥了，他只做最後的決定。',
  },
  {
    id: 12,
    act: 'ACT 3｜實機',
    timeRange: '4:58 – 5:28',
    durationLabel: '30 秒',
    title: '案三：不在承保範圍，擋下來',
    accent: CLAY,
    builds: 3,
    speakerNotes:
      '第三件最關鍵：受傷的是本車駕駛人，第三人責任險本來就不賠。系統建議賠付 0 元，而且註明這類結論不能由系統自動拍板，一樣轉人工。前兩件證明它算得準，這一件證明它擋得住不該賠的。',
  },
  {
    id: 13,
    act: 'ACT 4｜實證',
    timeRange: '5:28 – 5:45',
    durationLabel: '17 秒',
    title: '70%',
    accent: CLAY,
    builds: 3,
    speakerNotes:
      '這些不是概念驗證。底座是 2,080 筆真實去識別化理賠資料加 969 份判決。第一個數字：人力成本預估節省 70%。',
  },
  {
    id: 14,
    act: 'ACT 4｜實證',
    timeRange: '5:45 – 6:02',
    durationLabel: '17 秒',
    title: '93.3%',
    accent: CLAY,
    builds: 3,
    speakerNotes: '標準件算準率 93.3%：224 筆裡有 209 筆一毛不差。放寬到 5% 誤差內是 93.8%。',
  },
  {
    id: 15,
    act: 'ACT 4｜實證',
    timeRange: '6:02 – 6:20',
    durationLabel: '18 秒',
    title: '100%',
    accent: CLAY,
    builds: 3,
    speakerNotes:
      '最關鍵的一個：636 筆盲測的受理資格全數判對，26 筆缺件 100% 攔截。零漏放——這是金融客戶唯一在意的指標。',
  },
  {
    id: 16,
    act: 'ACT 4｜實證',
    timeRange: '6:20 – 6:52',
    durationLabel: '32 秒',
    title: '抽換知識庫，即複製到下一個產業',
    accent: CLAY,
    builds: 3,
    speakerNotes:
      '所有「收單據、對規章、算錢撥款」的部門，本質上在做同一件事。底層引擎不動，換掉條款、規則與歷史資料就能複製。護城河不是模型，是這套治理架構。',
  },
  {
    id: 17,
    act: 'ACT 4｜實證',
    timeRange: '6:52 – 7:30',
    durationLabel: '38 秒',
    title: '高毛利合規 SaaS',
    accent: CLAY,
    builds: 4,
    speakerNotes:
      'LoRA 微調開源小模型壓低推論成本，地端部署打消金融與政府客戶的資安顧慮。以年案量 15 萬件的客戶估算，一年釋放 45,500 小時，等於不增員就多出 23.7 名全職審核戰力。',
  },
  {
    id: 18,
    act: 'ACT 4｜實證',
    timeRange: '7:30 – 8:00',
    durationLabel: '30 秒',
    title: '缺工不缺效率',
    accent: SLATE,
    builds: 3,
    speakerNotes:
      '少子化缺工不可逆，但我們可以用查得到依據、不越權的白盒系統，讓 AI 接手重複，讓人專注判斷。謝謝聆聽。',
  },
];
