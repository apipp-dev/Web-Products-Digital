export interface DigitalAsset {
  id: string;
  title: string;
  creator: string;
  category: "LUTs" | "Presets" | "Templates" | "Motion" | "AI Prompts" | "E-Books";
  price: string;
  isFree: boolean;
  downloads: number;
  image: string;
  beforeImage?: string; // For interactive visual slider comparison
  specs?: Record<string, string>;
  description?: string;
}

export interface Creator {
  id: string;
  name: string;
  avatar: string;
  styleTags: string[];
  totalAssets: number;
  bio?: string;
  featuredWorkUrl: string;
}

export interface SyntheticPreset {
  title: string;
  vibeDescription: string;
  cameraSettings: {
    iso: string;
    aperture: string;
    shutter: string;
    kelvin: string;
  };
  lutFormula: {
    contrast: string;
    shadowTint: string;
    highlightTint: string;
    grain: string;
  };
  midjourneyPrompt: string;
  curatorNote: string;
}
