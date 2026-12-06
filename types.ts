export type SiteId =
  | 'search'
  | 'pharma'
  | 'cmsi'
  | 'akarin'
  | 'yodaka'
  | 'phosphor'
  | 'monitor'
  | 'vault';

export type AppScreenState = 'title' | 'playing' | 'paused' | 'gameover';

export type MonitorPhase = 'login' | 'reality' | 'illusion' | 'blackout';

export type DoseCode =
  | '1845-STOVE-04'
  | 'ROAST-B2-774'
  | 'TREE-STAR-019'
  | 'GRANDMA-SAE-004';

export type RawDataKey = 'raw1' | 'raw2' | 'raw3' | 'raw4';

export type EndingType = 'TRUE' | 'BAD_A' | 'BAD_B';

export type VaultDestination = 'CMSI' | 'MEDIA';

export interface RawDataStatus {
  raw1: boolean;
  raw2: boolean;
  raw3: boolean;
  raw4: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user' | 'system';
  text: string;
}

export interface GameProgressState {
  currentSite: SiteId;
  blogUnlocked: boolean;
  terminalLoggedIn: boolean;
  monitorPhase: MonitorPhase;
  activeDose: DoseCode | null;
  lastRealityDose: DoseCode | null;
  unlockedTriggers: DoseCode[];
  rawUnlocked: RawDataStatus;
  strikeCount: number;
  aiPhase: number;
  aiBroken: boolean;
  aiChat: ChatMessage[];
  vaultUnlocked: boolean;
  bundleMerged: boolean;
  ending: EndingType | null;
  trueEndCleared: boolean;
}
