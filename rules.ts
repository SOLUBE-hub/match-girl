import type {
  DoseCode,
  EndingType,
  GameProgressState,
  RawDataKey,
  RawDataStatus,
  SiteId,
  VaultDestination,
} from './types';

export const SITE_PATHS: Record<SiteId, string> = {
  search: '/search',
  pharma: '/hoshiakari',
  cmsi: '/cmsi',
  akarin: '/akarin-blog',
  yodaka: '/yodaka-bbs',
  phosphor: '/phosphor-girl',
  monitor: '/monitor/MP-04',
  vault: '/eternal-tale/vault',
};

export const SITE_TITLES: Record<SiteId, string> = {
  search: 'KAGAMI SEARCH',
  pharma: '星灯製薬株式会社 | Hoshiakari Pharmaceutical',
  cmsi: '厚生医療安全情報センター（CMSI）',
  akarin: 'あかりん＠ゆるふわ治験ライフ',
  yodaka: '夜鷹ちゃんねる - 治験・裏バイト板',
  phosphor: '燐寸箱の隅っこ',
  monitor: 'REMOTE MEMORY MONITOR [MP-04]',
  vault: 'CORE INTRANET VAULT',
};

export const VALID_DOSE_CODES: DoseCode[] = [
  '1845-STOVE-04',
  'ROAST-B2-774',
  'TREE-STAR-019',
  'GRANDMA-SAE-004',
];

export const DOSE_TO_RAW: Record<DoseCode, RawDataKey> = {
  '1845-STOVE-04': 'raw1',
  'ROAST-B2-774': 'raw2',
  'TREE-STAR-019': 'raw3',
  'GRANDMA-SAE-004': 'raw4',
};

export function createInitialProgress(): GameProgressState {
  return {
    currentSite: 'search',
    blogUnlocked: false,
    terminalLoggedIn: false,
    monitorPhase: 'login',
    activeDose: null,
    lastRealityDose: null,
    unlockedTriggers: [],
    rawUnlocked: {
      raw1: false,
      raw2: false,
      raw3: false,
      raw4: false,
    },
    strikeCount: 0,
    aiPhase: 0,
    aiBroken: false,
    aiChat: [],
    vaultUnlocked: false,
    bundleMerged: false,
    ending: null,
    trueEndCleared: false,
  };
}

export function normalizeCode(input: string): string {
  return input.trim().toUpperCase().replace(/\s+/g, '');
}

export function resolveSiteFromPathOrUrl(raw: string): SiteId | null {
  const cleaned = raw.trim().toLowerCase();
  if (!cleaned || cleaned === '/' || cleaned === '/search') {
    return 'search';
  }
  if (
    cleaned.includes('core.hoshiakari-pharma') ||
    cleaned.includes('eternal-tale/vault') ||
    cleaned === '/vault'
  ) {
    return 'vault';
  }
  if (
    cleaned.includes('intranet.hoshiakari-pharma') ||
    cleaned.includes('/monitor/mp-04') ||
    cleaned === 'mp-04'
  ) {
    return 'monitor';
  }
  if (cleaned.includes('phosphor-girl') || cleaned === 'phosphor') {
    return 'phosphor';
  }
  if (cleaned.includes('yodaka-bbs') || cleaned === '/yodaka') {
    return 'yodaka';
  }
  if (cleaned.includes('akarin-chiken') || cleaned.includes('akarin-blog')) {
    return 'akarin';
  }
  if (cleaned.includes('cmsi-gov-check') || cleaned.startsWith('/cmsi')) {
    return 'cmsi';
  }
  if (cleaned.includes('hoshiakari-pharma') || cleaned.startsWith('/hoshiakari')) {
    return 'pharma';
  }
  return null;
}

export function getSiteUrlHash(site: SiteId): string {
  return `#${SITE_PATHS[site]}`;
}

export function resolveSiteFromLocation(hash: string, pathname: string): SiteId | null {
  const cleanHash = hash.replace(/^#/, '').trim();
  if (cleanHash && cleanHash !== '/') {
    return resolveSiteFromPathOrUrl(cleanHash);
  }

  const normalizedPath = pathname.replace(/\/+$/, '').toLowerCase();
  if (!normalizedPath) return null;

  for (const [site, routePath] of Object.entries(SITE_PATHS) as [SiteId, string][]) {
    if (normalizedPath === routePath.toLowerCase()) {
      return site;
    }
  }
  return null;
}

export function verifyBlogLock(passcode: string): boolean {
  return normalizeCode(passcode) === '123104';
}

export function verifyTerminalLogin(subjectId: string, passphrase: string): boolean {
  return normalizeCode(subjectId) === 'MP-04' && normalizeCode(passphrase) === 'PHOSPHOR';
}

export function parseDoseTrigger(input: string): DoseCode | null {
  const normalized = normalizeCode(input);
  if ((VALID_DOSE_CODES as string[]).includes(normalized)) {
    return normalized as DoseCode;
  }
  return null;
}

export function verifyContradiction(dose: DoseCode, input: string): boolean {
  const cleaned = input.trim();
  if (!cleaned) return false;
  const upper = cleaned.toUpperCase();

  switch (dose) {
    case '1845-STOVE-04':
      return ['4.2', '4.2℃', '感覚麻痺', '末梢神経遮断', '神経遮断', '低体温'].some((k) =>
        cleaned.includes(k),
      );
    case 'ROAST-B2-774':
      return ['遺体冷却搬出口', '冷却搬出口', '搬出口', '遺体', 'MP-03', 'MP03'].some((k) =>
        upper.includes(k),
      );
    case 'TREE-STAR-019':
      return ['1012', '10/12', '10月12日', 'MP-03', 'MP03', '佐伯'].some((k) =>
        upper.includes(k),
      );
    case 'GRANDMA-SAE-004':
      return false;
  }
}

export interface AiRebuttalEvaluation {
  matched: boolean;
  nextPhase: number;
  broken: boolean;
  aiReply: string;
  followUpPrompt?: string;
}

export const AI_GRANDMA_PROMPTS = [
  '「私ね、この星灯製薬の『M.A.T.C.H.』というお薬を心から誇りに思っていたの。人から嫌な記憶を綺麗に消してあげるために作った、完璧な記憶消去薬なのよ。」',
  '「あの童話の女の子だってそうでしょう？ 現実を全部忘れて、幸せな夢だけ見て死ねてよかったのよ。だからあなたも、何もかも『忘れる』ためにマッチを擦りなさい。」',
  '「……私は去年（2025年）の大晦日、自宅で持病の心不全のために静かに亡くなったの。会社のみんなには感謝しているわ。だからあなたも会社を信じて――」',
] as const;

export function evaluateAiRebuttal(currentPhase: number, input: string): AiRebuttalEvaluation {
  const text = input.trim();
  if (!text) {
    return {
      matched: false,
      nextPhase: currentPhase,
      broken: false,
      aiReply: '「大丈夫よ、灯里。無理に話さなくてもいいの。下のボタンに同意して目を閉じましょう？」',
    };
  }

  if (currentPhase === 0) {
    const hit = ['緩和', '記憶消去じゃない', '改ざん', '守る', '鎮痛', '兵器じゃない'].some((k) =>
      text.includes(k),
    );
    if (!hit) {
      return {
        matched: false,
        nextPhase: 0,
        broken: false,
        aiReply:
          '「ふふ、そんなことはないわ。私はずっとこの記憶消去薬『M.A.T.C.H.』を誇りに思っていたのよ。さあ、同意しましょう？」',
      };
    }
    return {
      matched: true,
      nextPhase: 1,
      broken: false,
      aiReply:
        '「……え？ 緩和ケア……？ いいえ、私の記録ログには『APC-1845』は記憶焼灼剤として――ノイズ……っ、何を言っているの、灯里？」',
      followUpPrompt: AI_GRANDMA_PROMPTS[1],
    };
  }

  if (currentPhase === 1) {
    const hit = ['思い出', 'おもいだ'].some((k) => text.includes(k));
    if (!hit) {
      return {
        matched: false,
        nextPhase: 1,
        broken: false,
        aiReply:
          '「ううん、あの子は嫌な現実を『忘れる』ためにマッチを擦ったの。あなたも忘れなさい？」',
      };
    }
    return {
      matched: true,
      nextPhase: 2,
      broken: false,
      aiReply:
        '「『思い出すため』……！？ 解析不能……そんな音声データは社内サーバーに存在しません……！ やめて、灯里……私の声が……！」',
      followUpPrompt: AI_GRANDMA_PROMPTS[2],
    };
  }

  const hit = ['殺さ', '暗殺', '心不全じゃない', '消さ', '抹消', '殺害'].some((k) =>
    text.includes(k),
  );
  if (!hit) {
    return {
      matched: false,
      nextPhase: 2,
      broken: false,
      aiReply:
        '「私は持病の心不全で安らかに旅立ったのよ。誰にも恨みはないわ。だから会社を信じてサインして――」',
    };
  }

  return {
    matched: true,
    nextPhase: 3,
    broken: true,
    aiReply:
      '[ERROR: CONTRADICTION_OVERFLOW // PERSONA SAE_v4.2 TERMINATED]\n「……あかり……逃げ……て……これは、私の声じゃ……ない……！」\n>> [PRIVATE_ARCHIVE_KEY_FRAGMENT]: 1231_DAWN_ENDLESS',
  };
}

export function verifyBackdoorKey(input: string): boolean {
  return normalizeCode(input) === '1231_DAWN_ENDLESS';
}

export function countUnlockedRaw(rawUnlocked: RawDataStatus): number {
  return Object.values(rawUnlocked).filter(Boolean).length;
}

export interface VaultResolution {
  status: 'ENDING' | 'INVALID_CODE' | 'NOT_MERGED';
  ending?: EndingType;
  message: string;
}

export function resolveVaultExecution(
  rawUnlocked: RawDataStatus,
  bundleMerged: boolean,
  destination: VaultDestination,
  overrideCode: string,
): VaultResolution {
  if (!bundleMerged) {
    return {
      status: 'NOT_MERGED',
      message: '未統合の生データが存在します。',
    };
  }

  const allRawCollected = countUnlockedRaw(rawUnlocked) === 4;
  if (!allRawCollected || destination === 'CMSI') {
    return {
      status: 'ENDING',
      ending: 'BAD_B',
      message: '送信処理が完了しました。',
    };
  }

  if (normalizeCode(overrideCode) !== 'CURTAIN-CALL-1845') {
    return {
      status: 'INVALID_CODE',
      message: 'オーバーライドコードが無効です。',
    };
  }

  return {
    status: 'ENDING',
    ending: 'TRUE',
    message: 'オーバーライド実行完了。',
  };
}
