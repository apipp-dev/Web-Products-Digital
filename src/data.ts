import { DigitalAsset, Creator } from "./types";

export const CURATED_ASSETS: DigitalAsset[] = [
  {
    id: "asset_ael_01",
    title: "AEL 16MM SILENT MONO",
    creator: "AEL",
    category: "LUTs",
    price: "Free",
    isFree: true,
    downloads: 14209,
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1200&sat=-100",
    beforeImage: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1200",
    description: "Our signature monochrome profile designed to extract maximum emotional range from flat log camera streams. Emulates high-silver orthochromatic cinema emulsions from the late 1920s.",
    specs: {
      Format: ".CUBE / 33x33x33",
      LogSupport: "Sony S-Log3, Canon Log2, RED log3G10",
      Contrast: "Deep S-Curve Roll-off",
      Halation: "Subtle silver fog simulation"
    }
  },
  {
    id: "as_02",
    title: "BRUTAL ARCHITECTURE PROFILE",
    creator: "NADA-9",
    category: "Presets",
    price: "$18.00",
    isFree: false,
    downloads: 3824,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&sat=-100&contrast=1.2",
    beforeImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200",
    description: "Designed strictly for raw geometric structures. This preset emphasizes micro-contrast and hard directional shadows, flattening midtones to create absolute structural dominance.",
    specs: {
      Software: "Adobe Lightroom / ACR (.xmp)",
      ColorTemp: "Neutral 5200K bias",
      Grain: "Structured 35mm grain",
      Profile: "Camera Neutral Native"
    }
  },
  {
    id: "as_03",
    title: "ZEN TIMELESS CURVE",
    creator: "KENSUKE",
    category: "Presets",
    price: "Free",
    isFree: true,
    downloads: 8711,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&sat=-100",
    beforeImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200",
    description: "Deep, soothing tones with high ivory soft-white highlights. Inspired by traditional Japanese ink washed landscapes (Sumi-e) and morning mist settings.",
    specs: {
      Format: "Lightroom Classic / Mobile",
      Blacks: "Crushed matte wash (+4%)",
      Softness: "Subtle glow highlights",
      IdealSubject: "Foggy landscapes & minimalist spaces"
    }
  },
  {
    id: "as_04",
    title: "SHADOW KINETIC EMBED",
    creator: "ELIA",
    category: "Motion",
    price: "$24.00",
    isFree: false,
    downloads: 1412,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&sat=-100",
    beforeImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200",
    description: "Pre-rendered kinetic textures, shadow grids, and modern aspect-ratio overlays (4:3 and 2.39:1 Academy crop templates) designed to inject suspense into silent storytelling.",
    specs: {
      Resolution: "4K UHD ProRes 422",
      Framerate: "23.976 fps",
      Length: "12 seamless loops",
      AspectRatios: "1.33:1, 1.85:1, 2.39:1"
    }
  },
  {
    id: "as_05",
    title: "KYOTO RAIN ATMOSPHERE",
    creator: "AEL",
    category: "AI Prompts",
    price: "Free",
    isFree: true,
    downloads: 9422,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&sat=-100",
    beforeImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200",
    description: "Highly semantic structural prompt formulas for text-to-image engines. Perfectly tuned to avoid neon-chaos, outputting only tranquil, rain-slicked architectural monochrome masterpieces.",
    specs: {
      Engine: "Midjourney v6 / Gemini 3.1",
      TokenBias: "Stark architecture, high-contrast, Cineon monochrome, Sumi-e tone",
      StylizeToken: "--style raw --c 5"
    }
  },
  {
    id: "as_06",
    title: "TEMPLE OF VERTIGO TEMPLATE",
    creator: "ELIA",
    category: "Templates",
    price: "$32.00",
    isFree: false,
    downloads: 911,
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1200&sat=-100",
    beforeImage: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1200",
    description: "An ultimate DaVinci Resolve & After Effects timeline architecture. Features deep vertical typographic cards, smooth cinematic timeline drift, and slow-frequency flicker transitions.",
    specs: {
      Compatible: "Resolve 18.5+ / AE 2023+",
      FontsUsed: "Space Grotesk, Inter Mono",
      AudioSynced: "Yes (low-pass atmospheric template)",
      Resolution: "Fluid Responsive Vector"
    }
  }
];

export const FEATURED_CREATORS: Creator[] = [
  {
    id: "creator_ael",
    name: "AEL",
    avatar: "/src/assets/images/ael_system_observer_main_1779266849341.png",
    styleTags: ["cinematic", "monochrome", "minimal"],
    totalAssets: 14,
    bio: "Chief visual architect at ÆTHER. Exploring the perfect quiet spot between geometric shadow-play and physical medium grain.",
    featuredWorkUrl: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1200&sat=-100"
  },
  {
    id: "creator_elia",
    name: "ELIA",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&sat=-100",
    styleTags: ["motion", "editorial", "cinematic"],
    totalAssets: 8,
    bio: "Director of sensory kinetics. Specializes in dark, slower-tempo footage that lets audiences experience the passage of time.",
    featuredWorkUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&sat=-100"
  },
  {
    id: "creator_kensuke",
    name: "Kensuke",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&sat=-100",
    styleTags: ["minimalism", "Sumi-e", "monochrome"],
    totalAssets: 19,
    bio: "Photographer based in Kyoto. Finding logic in ink shadows and silence in ancient courtyard structures.",
    featuredWorkUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&sat=-100"
  }
];

export const GENERAL_REELS = [
  {
    title: "II. SYMMETRY OF THE ABYSS",
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&sat=-100",
    desc: "A rhythmic visual analysis of modern concrete geometries under drifting cloud light."
  },
  {
    title: "IV. SILENT INTERVAL",
    src: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=600&sat=-100",
    desc: "300 seconds of unedited window shadow movements inside an empty architectural studio."
  },
  {
    title: "VI. COLLUSION OF HIGHLIGHTS",
    src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=600&sat=-100",
    desc: "Examining human-shadow integration across high-contrast brutalist concrete surfaces."
  }
];
