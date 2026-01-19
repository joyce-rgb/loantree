
import { Step } from './types';

export const DECISION_TREE: Record<string, Step> = {
  start: {
    id: 'start',
    type: 'start',
    title: '🌳 企業貸款資格判定決策樹',
    description: '本工具根據政府青創貸款、銀行審核實務（5P原則）彙整。請依照您的現況往下走，即可確認適合的送件管道。',
    choices: [
      { label: '開始檢測', nextStepId: 'q1', value: true, style: 'primary' }
    ]
  },
  // --- START: 基本門檻 ---
  q1: {
    id: 'q1',
    type: 'question',
    title: '基本門檻檢測',
    question: 'Q1：公司是否已完成「公司登記」或「商業登記」，且有統一編號？',
    choices: [
      { label: '是', nextStepId: 'q2', value: true },
      { label: '否', nextStepId: 'fail_q1', value: false }
    ]
  },
  fail_q1: {
    id: 'fail_q1',
    type: 'result',
    status: 'warning',
    title: '🛑 目前無法直接送件',
    description: '銀行貸款對象必須為具備統編之實體。如果您尚未完成設立登記，建議先找專業會計師協助處理相關流程。',
    links: [
      { label: '💬 聯絡 雅喬會計師 (協助公司設立/諮詢)', url: 'https://lin.ee/QHK6Cfi' }
    ],
    choices: [{ label: '重新開始', nextStepId: 'start', value: false }]
  },
  q2: {
    id: 'q2',
    type: 'question',
    title: '基本門檻檢測',
    question: 'Q2：負責人是否年滿 18 ~ 45 歲且具備完全行為能力？',
    choices: [
      { label: '是', nextStepId: 'q3', value: true },
      { label: '否', nextStepId: 'fail_q2', value: false }
    ]
  },
  fail_q2: {
    id: 'fail_q2',
    type: 'result',
    status: 'error',
    title: '🛑 無法送件',
    description: '負責人需符合 18 ~ 45 歲之法定年齡門檻。建議更換負責人或確認身分資格處理。',
    choices: [{ label: '重新開始', nextStepId: 'start', value: false }]
  },
  q3: {
    id: 'q3',
    type: 'question',
    title: '信用檢測',
    question: 'Q3：負責人及配偶、公司本身，近半年是否有「退票」、「欠稅」或「強制停卡」紀錄？',
    choices: [
      { label: '是 (有紀錄)', nextStepId: 'fail_q3', value: true, style: 'danger' },
      { label: '否 (信用正常)', nextStepId: 'branch_startup', value: false }
    ]
  },
  fail_q3: {
    id: 'fail_q3',
    type: 'result',
    status: 'warning',
    title: '🛑 極難過件',
    description: '信用瑕疵是銀行的「天條」。目前建議先尋求民間融資管道，或花一段時間改善信用狀況後再試。',
    tips: ['優先繳清欠稅與卡債', '與銀行協商債務清償方案', '半年後重新查詢信用報告'],
    choices: [{ label: '重新開始', nextStepId: 'start', value: false }]
  },

  // --- BRANCH: STARTUP OR MATURE ---
  branch_startup: {
    id: 'branch_startup',
    type: 'question',
    title: '身分分流',
    question: '您是否符合「新創/青創」身分？ (負責人 18-45 歲且設立未滿 5-8 年)',
    choices: [
      { label: '符合 (進入 Path A)', nextStepId: 'q4', value: true },
      { label: '不符合 (進入 Path B)', nextStepId: 'q8', value: false }
    ]
  },

  // --- PATH A: STARTUP ---
  q4: {
    id: 'q4',
    type: 'question',
    title: 'PATH A：新創公司',
    question: 'Q4：負責人年齡是否在 18 ~ 45 歲之間？',
    choices: [
      { label: '是', nextStepId: 'q5', value: true },
      { label: '否', nextStepId: 'q8', value: false }
    ]
  },
  q5: {
    id: 'q5',
    type: 'question',
    title: 'PATH A：新創公司',
    question: 'Q5：公司設立登記是否未滿 5 年（部分規定為 8 年內）？',
    choices: [
      { label: '是', nextStepId: 'q6', value: true },
      { label: '否', nextStepId: 'q8', value: false }
    ]
  },
  q6: {
    id: 'q6',
    type: 'question',
    title: 'PATH A：新創公司',
    question: 'Q6：負責人是否已完成 20 小時政府認可的創業輔導課程？',
    links: [{ label: '點我前往：中小企業網路大學校', url: 'https://www.smelearning.org.tw/index_moeasmea.php' }],
    choices: [
      { label: '是 (有證書)', nextStepId: 'q7', value: true },
      { label: '否 (未上課)', nextStepId: 'pause_q6', value: false }
    ]
  },
  pause_q6: {
    id: 'pause_q6',
    type: 'result',
    status: 'info',
    title: '🛑 暫停送件',
    description: '您目前只缺「上課時數」。請先前往政府認可平台完成 20 小時課程。',
    links: [{ label: '點我開始上課 (免付費)', url: 'https://www.smelearning.org.tw/index_moeasmea.php' }],
    choices: [{ label: '重新開始', nextStepId: 'start', value: false }]
  },
  q7: {
    id: 'q7',
    type: 'question',
    title: 'PATH A：新創公司',
    question: 'Q7：負責人出資額是否佔公司實收資本額 20% 以上？',
    choices: [
      { label: '是', nextStepId: 'success_startup', value: true },
      { label: '否', nextStepId: 'pause_q7', value: false }
    ]
  },
  pause_q7: {
    id: 'pause_q7',
    type: 'result',
    status: 'warning',
    title: '🛑 暫停送件',
    description: '股權結構不符青創規定。建議先辦理股權變更或增資，使負責人持股達 20% 以上。',
    choices: [{ label: '重新開始', nextStepId: 'start', value: false }]
  },
  success_startup: {
    id: 'success_startup',
    type: 'result',
    status: 'success',
    title: '🎉 符合「青年創業貸款」送件資格！',
    description: '您的條件極佳。若貸款金額 100 萬以下，具備「免計畫書、免保證人」優勢。',
    checklist: [
      '近 3 年稅務報表 (401/403/405表)',
      '近 3 年會計師簽證/自編報表',
      '主要往來存摺近一年明細',
      '公司與負責人財產清單',
      '詳細應備文件請洽貸款銀行'
    ],
    tips: ['優先洽詢公股銀行(如台銀、土銀、合庫)', '負責人持股必須維持在 20% 以上'],
    choices: [{ label: '重新開始', nextStepId: 'start', value: false }]
  },

  // --- PATH B: MATURE ---
  q8: {
    id: 'q8',
    type: 'question',
    title: 'PATH B：成熟企業',
    question: 'Q8：公司成立時間是否滿 1 年？（製造業建議滿 6 個月）',
    choices: [
      { label: '是', nextStepId: 'q9', value: true },
      { label: '否', nextStepId: 'difficult_q8', value: false }
    ]
  },
  difficult_q8: {
    id: 'difficult_q8',
    type: 'result',
    status: 'warning',
    title: '⚠️ 難度高',
    description: '一般銀行通常不借給未滿一年的公司。若您的身分不符青創，建議改走替代方案。',
    choices: [{ label: '查看替代方案 (Path C)', nextStepId: 'q12', value: true }]
  },
  q9: {
    id: 'q9',
    type: 'question',
    title: 'PATH B：成熟企業',
    question: 'Q9：近一年報稅年營收（401表）是否達 100 萬元以上？',
    choices: [
      { label: '是', nextStepId: 'q10', value: true },
      { label: '否', nextStepId: 'difficult_q9', value: false }
    ]
  },
  difficult_q9: {
    id: 'difficult_q9',
    type: 'result',
    status: 'warning',
    title: '⚠️ 難度高',
    description: '營收太低會被視為「小規模營業人」，銀行承作一般企貸意願較低。',
    tips: ['建議尋求微型企貸專案', '或改以個人名義(房貸/信貸)支援'],
    choices: [{ label: '查看替代方案 (Path C)', nextStepId: 'q12', value: true }]
  },
  q10: {
    id: 'q10',
    type: 'question',
    title: 'PATH B：成熟企業',
    question: 'Q10：公司是否依規定開立發票並繳稅（有 401/403 表）？',
    choices: [
      { label: '是', nextStepId: 'q11', value: true },
      { label: '否', nextStepId: 'fail_q10', value: false }
    ]
  },
  fail_q10: {
    id: 'fail_q10',
    type: 'result',
    status: 'error',
    title: '🛑 無法送件',
    description: '無報稅營收證明，銀行無法進行 5P 審核。',
    choices: [{ label: '重新開始', nextStepId: 'start', value: false }]
  },
  q11: {
    id: 'q11',
    type: 'question',
    title: 'PATH B：成熟企業',
    question: 'Q11：實收資本額是否合理？（建議非 1~5 萬元的超低資本額）',
    choices: [
      { label: '是 (大於10萬)', nextStepId: 'success_mature', value: true },
      { label: '否 (資本過低)', nextStepId: 'warn_q11', value: false }
    ]
  },
  warn_q11: {
    id: 'warn_q11',
    type: 'result',
    status: 'warning',
    title: '⚠️ 建議先優化',
    description: '資本額過低會嚴重限制核貸金額。建議先辦理現金增資至 50-100 萬以上。',
    choices: [{ label: '符合資格,但額度可能受限 (查看結論)', nextStepId: 'success_mature', value: true }]
  },
  success_mature: {
    id: 'success_mature',
    type: 'result',
    status: 'success',
    title: '🎉 符合「一般中小企業貸款」送件資格！',
    description: '您的企業已經過成長期。',
    checklist: [
      '近 3 年稅務報表 (401/403/405表)',
      '近 3 年會計師簽證/自編報表',
      '主要往來存摺近一年明細',
      '公司與負責人財產清單',
      '詳細應備文件請洽貸款銀行'
    ],
    tips: ['優先找「薪轉戶」或「經常往來」銀行', '確認公司無負債過高之情形'],
    choices: [{ label: '查看最後檢查 (5P原則)', nextStepId: 'final_checklist', value: true }]
  },

  // --- PATH C: ALTERNATIVE ---
  q12: {
    id: 'q12',
    type: 'question',
    title: 'PATH C：替代方案',
    question: 'Q12：是否有「應收帳款」或「客戶支票」？',
    choices: [
      { label: '是 (有票/有帳)', nextStepId: 'success_ar', value: true },
      { label: '否', nextStepId: 'q13', value: false }
    ]
  },
  success_ar: {
    id: 'success_ar',
    type: 'result',
    status: 'info',
    title: '💡 可申請「應收帳款貼現」或「融資平台媒合」',
    description: '此方案看交易對手的信用，不看您的公司財報。撥款快（2-3天），但利率較高（5-12%）。',
    tips: ['適合急用資金、有穩健大客戶的企業', '尋求租賃公司(如中租、裕融)或P2P平台'],
    choices: [{ label: '重新開始', nextStepId: 'start', value: false }]
  },
  q13: {
    id: 'q13',
    type: 'question',
    title: 'PATH C：替代方案',
    question: 'Q13：是否有不動產（房/地）可提供抵押？',
    choices: [
      { label: '是', nextStepId: 'success_mortgage', value: true },
      { label: '否', nextStepId: 'final_difficult', value: false }
    ]
  },
  success_mortgage: {
    id: 'success_mortgage',
    type: 'result',
    status: 'info',
    title: '💡 可申請「企業擔保貸款」或「二胎房貸」',
    description: '有擔保品的情況下，銀行過件率極高，且額度較大。',
    tips: ['適合需要大額資金且長期周轉者', '利率通常較信貸低'],
    choices: [{ label: '重新開始', nextStepId: 'start', value: false }]
  },
  final_difficult: {
    id: 'final_difficult',
    type: 'result',
    status: 'error',
    title: '🛑 目前難以媒合',
    description: '若既無營收證明、亦無擔保品，銀行借貸機會極低。',
    tips: ['建議先累積 401 表報稅紀錄半年以上', '或找親友資助創業金'],
    choices: [{ label: '重新開始', nextStepId: 'start', value: false }]
  },
  final_checklist: {
    id: 'final_checklist',
    type: 'result',
    status: 'success',
    title: '📝 決定核貸率的 3 大關鍵 (Checklist)',
    description: '符合資格不代表一定過件。銀行 5P 審核時，請確保以下項目：',
    checklist: [
      '負債比是否過高？ (檢查資產負債表，若太高請先增資)',
      '資金用途是否明確？ (不可寫償還私人借貸或買股票)',
      '營收是否大幅衰退？ (若衰退需有合理轉型計畫解釋)',
      '近 3 年稅務報表 (401/403/405表)',
      '近 3 年會計師簽證/自編報表',
      '主要往來存摺近一年明細',
      '公司與負責人財產清單',
      '詳細應備文件請洽貸款銀行'
    ],
    choices: [{ label: '我瞭解了，重新開始', nextStepId: 'start', value: true }]
  }
};
