export type CharacterId = 'abdul' | 'bagas' | 'ucup' | 'tika' | 'cempluk';

export type LevelId = 'halaman' | 'gang' | 'voli' | 'pasar';

export type ItemType =
  | 'keran_deras'
  | 'karet_gelang'
  | 'sandal_jepit'
  | 'sandal_tendang'
  | 'jas_hujan'
  | 'gayung_lempar'
  | 'kantong_jumbo';

export type KartuSoreId =
  | 'air_melimpah'
  | 'kardus_mi'
  | 'angin_sore'
  | 'listrik_byarpet'
  | 'es_teh_gratis'
  | 'perang_cepat';

export type BotDifficulty = 'santai' | 'seru' | 'jago';

export type GraphicsQuality = 'auto' | 'tinggi' | 'ringan';

export type GameMode = 'versus_1p' | 'versus_2p' | 'tutorial';

export type ScreenId =
  | 'splash'
  | 'menu'
  | 'setup'
  | 'characters'
  | 'levels'
  | 'level_card'
  | 'playing'
  | 'round_end'
  | 'match_end'
  | 'stickers'
  | 'settings'
  | 'credits';

export type TileKind = 'empty' | 'wall' | 'crate' | 'puddle' | 'trigger';

export type Direction = { dx: -1 | 0 | 1; dy: -1 | 0 | 1 };

export interface CharacterDef {
  id: CharacterId;
  name: string;
  age: number;
  color: string;
  hex: number;
  accentColor: string;
  accentHex: number;
  role: string;
  trait: string;
  idleHabit: string;
  wetReaction: string;
  winPose: string;
  silhouetteTag: string;
  skinHex: number;
  hairHex: number;
  shortsHex: number;
  aiStyle: 'trapper' | 'rusher' | 'trickster' | 'cautious' | 'bold';
  lines: string[];
}

export interface LevelDef {
  id: LevelId;
  index: number;
  name: string;
  timeLabel: string;
  lesson: string;
  mood: string;
  mechanicLabel: string;
  triggerName: string;
  width: number;
  height: number;
  map: string[];
  events: { timeLeft: number; label: string }[];
  colors: {
    skyTop: number;
    skyBottom: number;
    fog: number;
    sun: number;
    sunIntensity: number;
    sunPos: [number, number, number];
    hemiSky: number;
    hemiGround: number;
    hemiIntensity: number;
    rim: number;
    rimIntensity: number;
    exposure: number;
    groundA: number;
    groundB: number;
  };
}

export interface ItemDef {
  id: ItemType;
  name: string;
  shortDesc: string;
  color: string;
  hex: number;
  chance: number;
  maxStack?: number;
}

export interface KartuSoreDef {
  id: KartuSoreId;
  name: string;
  desc: string;
  color: string;
}

export interface StickerDef {
  id: string;
  title: string;
  desc: string;
  category: 'Menang' | 'Aksi' | 'Level' | 'Karakter';
  target: number;
}

export interface CosmeticDef {
  id: string;
  name: string;
  slot: 'bag_color' | 'ring_style' | 'hat_tint';
  value: string;
  requiredStickers: number;
}

export interface GameSettings {
  volume: number;
  musicVolume: number;
  muted: boolean;
  quality: GraphicsQuality;
  vibration: boolean;
  subtitles: boolean;
  reduceShake: boolean;
  kartuSore: boolean;
  terraceThrow: boolean;
}

export interface SaveData {
  settings: GameSettings;
  stickers: Record<string, number>;
  bestTutorialTime: number | null;
  totalWins: number;
  matchesPlayed: number;
  hasSeenSplash: boolean;
  cosmetics: {
    bag_color: string;
    ring_style: string;
    hat_tint: string;
  };
}

export interface MatchConfig {
  mode: GameMode;
  levelId: LevelId;
  p1Character: CharacterId;
  p2Character: CharacterId;
  totalPlayers: 2 | 3 | 4;
  difficulty: BotDifficulty;
  winsToTakeMatch: number;
  kartuSore: boolean;
  terraceThrow: boolean;
}

export interface TileState {
  x: number;
  y: number;
  kind: TileKind;
  hasCrate: boolean;
  basePuddle: boolean;
  tempPuddleTimer: number; // from Lemparan Teras
  wetDecalTimer: number; // dries over 8s
  flooded: boolean;
  floodWarning: number; // counts down from 1.0 to 0
  triggerCooldown: number;
  item: ItemType | null;
  itemProtected: boolean; // newly revealed from crate during current tick
  itemBounce: number;
  crateVariant: number;
  wallVariant: number;
  propRotation: number;
}

export interface PlayerState {
  slot: number; // 0..3
  id: string;
  name: string;
  characterId: CharacterId;
  isHuman: boolean;
  humanIndex: 0 | 1 | -1;
  x: number; // continuous grid coords
  y: number;
  renderPrevX: number;
  renderPrevY: number;
  facingX: number;
  facingY: number;
  moving: boolean;
  alive: boolean;
  wetTimer: number; // animation timer after getting wet
  wetReason: string;
  shieldInvuln: number;
  hasShield: boolean;
  hasKick: boolean;
  hasThrow: boolean;
  hasJumbo: boolean;
  maxBags: number;
  range: number;
  speed: number;
  slipTimer: number;
  slipDirX: number;
  slipDirY: number;
  heldBagId: string | null;
  placeBufferTimer: number;
  placeCooldown: number;
  actionBufferTimer: number;
  terraceCooldown: number;
  terracePos: { side: 0 | 1 | 2 | 3; index: number };
  terraceTarget: { x: number; y: number };
  roundWins: number;
  lastNearMissAt: number;
  placeAnim: number;
  kickAnim: number;
  throwAnim: number;
  idleTime: number;
  squash: number;
  stats: {
    cratesBroken: number;
    itemsCollected: number;
    maxChain: number;
    nearMisses: number;
    eliminations: number;
    selfWet: number;
    bagsPlaced: number;
    kicks: number;
    throws: number;
    terraceThrows: number;
  };
  aiMemory: {
    reactionTimer: number;
    cachedDir: Direction;
    shouldPlace: boolean;
    shouldAction: boolean;
    wanderAngle: number;
    lastDecisionAt: number;
  };
}

export interface BagState {
  id: string;
  ownerSlot: number;
  x: number; // logical grid tile when settled
  y: number;
  fx: number; // continuous float pos for slide/throw
  fy: number;
  fz: number; // height during arc throw
  timer: number;
  fuse: number;
  range: number;
  jumbo: boolean;
  ownersInside: number[]; // slots allowed to exit once
  sliding: boolean;
  slideDirX: number;
  slideDirY: number;
  slideSpeed: number;
  thrown: boolean;
  throwFromX: number;
  throwFromY: number;
  throwToX: number;
  throwToY: number;
  throwProgress: number;
  triggeredByChain: boolean;
  chainDepth: number;
}

export interface SplashState {
  id: string;
  x: number;
  y: number;
  timer: number; // counts up to 0.55
  duration: number;
  ownerSlot: number;
  isHazard: boolean;
  chainDepth: number;
}

export interface RollingHazard {
  id: string;
  kind: 'gallon' | 'ball';
  x: number;
  y: number;
  dirX: number;
  dirY: number;
  speed: number;
  warningTimer: number; // telegraph 1.0s before rolling
  active: boolean;
  carryingBagId: string | null;
  distanceTraveled: number;
  ownerSlot: number;
}

export interface TerraceProjectile {
  id: string;
  ownerSlot: number;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  progress: number;
}

export interface FlyingItemDrop {
  item: ItemType;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  progress: number;
}

export interface SimEvent {
  type:
    | 'bag_place'
    | 'bag_stretch'
    | 'bag_pop'
    | 'bag_kick'
    | 'bag_throw'
    | 'crate_break'
    | 'item_spawn'
    | 'item_pick'
    | 'player_wet'
    | 'shield_pop'
    | 'near_miss'
    | 'kentongan'
    | 'ball_push'
    | 'thunder'
    | 'blackout_start'
    | 'blackout_end'
    | 'bakso_arrive'
    | 'wind_gust'
    | 'lights_on'
    | 'rain_start'
    | 'terrace_throw'
    | 'terrace_land'
    | 'round_end'
    | 'tutorial_step'
    | 'subtitle'
    | 'cat_startle';
  x?: number;
  y?: number;
  slot?: number;
  value?: number;
  text?: string;
  characterId?: CharacterId;
  item?: ItemType;
  chainDepth?: number;
  winnerSlot?: number | null;
  reason?: string;
}

export type TutorialStepId =
  | 'walk_bucket'
  | 'break_crate'
  | 'dodge_safe'
  | 'take_item'
  | 'fill_target'
  | 'done';

export interface SimState {
  seed: number;
  rngState: number;
  levelId: LevelId;
  width: number;
  height: number;
  roundNumber: number;
  roundTimeLeft: number; // starts 150s
  roundDuration: number;
  elapsed: number;
  tick: number;
  tiles: TileState[][];
  players: PlayerState[];
  bags: BagState[];
  splashes: SplashState[];
  hazards: RollingHazard[];
  terraceProjectiles: TerraceProjectile[];
  flyingItems: FlyingItemDrop[];
  activeCard: KartuSoreId | null;
  cardBannerTimer: number;
  hitstopTimer: number;
  slowMoTimer: number;
  rainStarted: boolean;
  floodOrder: Array<{ x: number; y: number }>;
  floodCursor: number;
  floodTimer: number;
  blackoutActive: boolean;
  blackoutTimer: number;
  blackoutCooldown: number;
  lightsOn: boolean;
  baksoActive: boolean;
  baksoProgress: number;
  windActive: boolean;
  drizzleActive: boolean;
  lightningFlash: number;
  screenShake: number;
  roundOver: boolean;
  roundWinnerSlot: number | null;
  roundDraw: boolean;
  roundLesson: string;
  roundEndDelay: number;
  matchOver: boolean;
  matchWinnerSlot: number | null;
  events: SimEvent[];
  dangerMap: Float32Array; // earliest danger time per tile
  isTutorial: boolean;
  tutorialStep: TutorialStepId;
  tutorialStepTimer: number;
  tutorialStartCrateCount: number;
  tutorialFirstDodgeSlowDone: boolean;
  tutorialBucketVisited: boolean;
  tutorialPlacedOnce: boolean;
  pendingDeathTimers: Array<{ slot: number; reason: string; timer: number }>;
  matchTitles: Array<{ slot: number; title: string; detail: string }>;
  nextId: number;
  kartuSoreEnabled: boolean;
  terraceThrowEnabled: boolean;
  difficulty: BotDifficulty;
  winsToTakeMatch: number;
  lastSubtitleTime: number;
}

export interface InputFrame {
  dir: Direction;
  placePressed: boolean;
  actionPressed: boolean;
  terraceThrowPressed?: boolean;
  terraceMoveDir?: Direction;
}

export interface HudSnapshot {
  levelId: LevelId;
  roundNumber: number;
  roundTimeLeft: number;
  rainStarted: boolean;
  blackoutActive: boolean;
  activeCard: KartuSoreId | null;
  cardBannerTimer: number;
  tutorialStep: TutorialStepId;
  tutorialMessage: string;
  roundOver: boolean;
  roundWinnerSlot: number | null;
  roundDraw: boolean;
  roundLesson: string;
  matchOver: boolean;
  matchWinnerSlot: number | null;
  players: Array<{
    slot: number;
    name: string;
    characterId: CharacterId;
    isHuman: boolean;
    humanIndex: 0 | 1 | -1;
    alive: boolean;
    roundWins: number;
    maxBags: number;
    activeBags: number;
    range: number;
    speed: number;
    hasKick: boolean;
    hasShield: boolean;
    hasThrow: boolean;
    hasJumbo: boolean;
    carryingBag: boolean;
    terraceCooldown: number;
    wetReason: string;
    stats: PlayerState['stats'];
  }>;
  subtitle: { speaker: string; text: string; color: string } | null;
  nearMissFlash: number;
  matchTitles: Array<{ slot: number; title: string; detail: string }>;
  lastPopChain: number;
  kartuSoreText: string | null;
}
