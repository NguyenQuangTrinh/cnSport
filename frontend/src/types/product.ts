export enum ProductCategory {
  BADMINTON = 'BADMINTON',
  TENNIS = 'TENNIS',
  SQUASH = 'SQUASH',
  TABLE_TENNIS = 'TABLE_TENNIS',
  PICKLEBALL = 'PICKLEBALL',
  FOOTBALL = 'FOOTBALL',
  BASKETBALL = 'BASKETBALL',
  VOLLEYBALL = 'VOLLEYBALL',
  HANDBALL = 'HANDBALL',
  RUGBY = 'RUGBY',
  RUNNING = 'RUNNING',
  HIKING = 'HIKING',
  CYCLING = 'CYCLING',
  CLIMBING = 'CLIMBING',
  CAMPING = 'CAMPING',
  YOGA = 'YOGA',
  GYM = 'GYM',
  CROSSFIT = 'CROSSFIT',
  BOXING = 'BOXING',
  SWIMMING = 'SWIMMING',
  SURFING = 'SURFING',
  KAYAKING = 'KAYAKING',
  DIVING = 'DIVING',
  FITNESS = 'FITNESS',
  OUTDOOR = 'OUTDOOR',
}

export enum ProductStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  DRAFT = 'DRAFT',
}

export enum MacroCategory {
  RACKET = 'racket',
  BALL = 'ball',
  OUTDOOR = 'outdoor',
  FITNESS = 'fitness',
  AQUATICS = 'aquatics',
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: ProductCategory;
  price: number;
  stock: number;
  maxStock: number;
  status: ProductStatus;
  has3DAsset: boolean;
  image: string;
}

// --- Create Product Form Types ---

export interface ClassificationData {
  macroCategory: MacroCategory | null;
  discipline: ProductCategory | null;
}

export interface BasicInfoData {
  name: string;
  sku: string;
  brand: string;
  shortDescription: string;
  detailedDescription: string;
  tags: string[];
}

// Racket Sports
export interface RacketSpecsData {
  frameMaterial: string;
  stringType: string;
  tensionMin: number;
  tensionMax: number;
  weightG: number | '';
  balancePointMm: number | '';
  shaftStiffness: string;
  headShape: string;
  aerodynamics: number;
  vibrationDampening: number;
  powerIndex: number;
}

// Ball Games
export interface BallSpecsData {
  size: string;
  circumferenceCm: number | '';
  pressurePsiMin: number;
  pressurePsiMax: number;
  panelMaterial: string;
  panelCount: number | '';
  surfaceTexture: string;
  approvalLevel: string;
  gripMaterial: string;
}

// Running / Outdoor Footwear
export interface RunningSpecsData {
  upperMaterial: string;
  soleType: string;
  stackHeightMm: number | '';
  dropMm: number | '';
  widthCategory: string;
  waterproofRating: string;
  terrainType: string;
  weightG: number | '';
}

// Fitness / Gym Equipment
export interface FitnessSpecsData {
  equipmentType: string;
  maxWeightCapacityKg: number | '';
  material: string;
  lengthCm: number | '';
  widthCm: number | '';
  heightCm: number | '';
  resistanceLevels: number | '';
  certifications: string[];
}

// Aquatics
export interface AquaticsSpecsData {
  materialComposition: string;
  uvResistanceLevel: string;
  chlorineRating: string;
  fitSystem: string;
  hasGoggles: boolean;
  goggleLensType: string;
  waterproofDepthM: number | '';
}

export type TechnicalSpecsData =
  | RacketSpecsData
  | BallSpecsData
  | RunningSpecsData
  | FitnessSpecsData
  | AquaticsSpecsData;

export interface MediaData {
  images: string[]; // preview URLs
  has3DAsset: boolean;
  modelUrl: string;
}

export interface InventoryData {
  price: number | '';
  comparePrice: number | '';
  stockQuantity: number | '';
  lowStockThreshold: number | '';
  sku: string;
  status: ProductStatus;
}

export interface CreateProductFormData {
  classification: ClassificationData;
  basicInfo: BasicInfoData;
  technicalSpecs: Partial<TechnicalSpecsData>;
  media: MediaData;
  inventory: InventoryData;
}
