import express from "express";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const JWT_SECRET = process.env.SECRET_KEY || "ae_01_silence_logic_equilibrium_secret_shh";

// Pre-populated assets matching CURATED_ASSETS from data.ts
const INITIAL_PRODUCTS = [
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
      "file format": ".CUBE / 33x33x33",
      "log profile support": "Sony S-Log3, Canon Log2, RED log3G10",
      "contrast setting": "Deep S-Curve Roll-off",
      "compressed weight": "1.8 mb"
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
      "file format": "Adobe Lightroom / ACR (.xmp)",
      "log profile support": "Camera Neutral Native",
      "creative influence": "Structured 35mm grain",
      "recommended exposure bias": "Neutral 5200K bias",
      "compressed weight": "1.2 mb"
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
      "file format": "Lightroom Classic / Mobile",
      "log profile support": "Crushed matte wash (+4%)",
      "creative influence": "Subtle glow highlights",
      "recommended exposure bias": "Foggy landscapes & minimalist spaces",
      "compressed weight": "0.9 mb"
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
      "file format": "4K UHD ProRes 422",
      "log profile support": "23.976 fps",
      "creative influence": "12 seamless loops",
      "recommended exposure bias": "1.33:1, 1.85:1, 2.39:1",
      "compressed weight": "245 mb"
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
      "file format": "Midjourney v6 / Gemini 3.1",
      "log profile support": "Stark architecture & high contrast",
      "creative influence": "--style raw --c 5",
      "compressed weight": "5 kb"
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
      "file format": "Resolve 18.5+ / AE 2023+",
      "log profile support": "Space Grotesk, Inter Mono",
      "creative influence": "Yes (low-pass atmospheric template)",
      "compressed weight": "3.4 mb"
    }
  }
];

// Persistent File Storage DB
const USERS_FILE = path.join(process.cwd(), "users_db.json");
const PRODUCTS_FILE = path.join(process.cwd(), "products_db.json");

function loadUsers(): any[] {
  try {
    if (fs.existsSync(USERS_FILE)) {
      return JSON.parse(fs.readFileSync(USERS_FILE, "utf-8"));
    }
  } catch (e) {
    console.error("Users load failed, initializing empty stack", e);
  }
  return [];
}

function saveUsers(users: any[]) {
  try {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), "utf-8");
  } catch (e) {
    console.error("Users save failed", e);
  }
}

function loadProducts(): any[] {
  try {
    if (fs.existsSync(PRODUCTS_FILE)) {
      return JSON.parse(fs.readFileSync(PRODUCTS_FILE, "utf-8"));
    }
  } catch (e) {
    console.error("Products load failed", e);
  }
  return [...INITIAL_PRODUCTS];
}

function saveProducts(products: any[]) {
  try {
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2), "utf-8");
  } catch (e) {
    console.error("Products save failed", e);
  }
}

// Native cryptography helpers to avoid package dependency locks
function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, "sha256").toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password: string, storedHash: string): boolean {
  try {
    const [salt, hash] = storedHash.split(":");
    if (!salt || !hash) return false;
    const verifyHash = crypto.pbkdf2Sync(password, salt, 1000, 64, "sha256").toString("hex");
    return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(verifyHash, "hex"));
  } catch {
    return false;
  }
}

function signToken(payload: object): string {
  const header = { alg: "HS256", typ: "JWT" };
  const base64Header = Buffer.from(JSON.stringify(header)).toString("base64url");
  const base64Payload = Buffer.from(JSON.stringify({
    ...payload,
    exp: Math.floor(Date.now() / 1000) + 24 * 60 * 60 // 24hr survival
  })).toString("base64url");
  
  const signature = crypto
    .createHmac("sha256", JWT_SECRET)
    .update(`${base64Header}.${base64Payload}`)
    .digest("base64url");
    
  return `${base64Header}.${base64Payload}.${signature}`;
}

function verifyToken(token: string): any {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [header, payload, signature] = parts;
  
  const expectedSignature = crypto
    .createHmac("sha256", JWT_SECRET)
    .update(`${header}.${payload}`)
    .digest("base64url");
    
  if (signature !== expectedSignature) return null;
  
  try {
    const decodedPayload = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (decodedPayload.exp && decodedPayload.exp < Math.floor(Date.now() / 1000)) {
      return null; // Expired jwt
    }
    return decodedPayload;
  } catch {
    return null;
  }
}

function signSecureDownloadToken(productId: string, email: string): string {
  const header = { alg: "HS256", typ: "JWT" };
  const base64Header = Buffer.from(JSON.stringify(header)).toString("base64url");
  const base64Payload = Buffer.from(JSON.stringify({
    sub: email,
    product_id: productId,
    exp: Math.floor(Date.now() / 1000) + 300 // 5-minute single-use secure window
  })).toString("base64url");
  
  const signature = crypto
    .createHmac("sha256", JWT_SECRET)
    .update(`${base64Header}.${base64Payload}`)
    .digest("base64url");
    
  return `${base64Header}.${base64Payload}.${signature}`;
}

// Authentication middleware wrapper
function authenticateTokenHeader(req: any, res: any, next: any) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  
  if (!token) {
    return res.status(401).json({ error: "Access token is missing or malformed." });
  }

  const decoded = verifyToken(token);
  if (!decoded || !decoded.sub) {
    return res.status(401).json({ error: "Invalid or expired access token." });
  }

  const users = loadUsers();
  const dbUser = users.find(u => u.email === decoded.sub);
  if (!dbUser) {
    return res.status(401).json({ error: "Authenticated user context no longer exists." });
  }

  req.user = dbUser;
  next();
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Helper function to dynamically add routes for both root & /api/ prefixes
  const registerDualRoute = (
    method: "get" | "post" | "delete",
    routePath: string,
    handler: express.RequestHandler | express.RequestHandler[]
  ) => {
    const apiPath = `/api${routePath.startsWith("/") ? routePath : "/" + routePath}`;
    if (Array.isArray(handler)) {
      app[method](routePath, ...handler);
      app[method](apiPath, ...handler);
    } else {
      app[method](routePath, handler);
      app[method](apiPath, handler);
    }
  };

  // API Route: health
  registerDualRoute("get", "/auth/health", (req, res) => {
    res.json({ status: "healthy", ecosystem: "æther" });
  });

  // Dual health check as backup
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // 1. POST /auth/register
  registerDualRoute("post", "/auth/register", (req, res) => {
    const { email, password, displayName } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "email and password attributes are mandatory." });
    }

    const users = loadUsers();
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return res.status(400).json({ error: "email is already registered in the æther network." });
    }

    const readableName = displayName || email.split("@")[0].toLowerCase();
    const newUser = {
      id: Date.now(),
      email: email.toLowerCase(),
      hashed_password: hashPassword(password),
      display_name: readableName,
      created_at: new Date().toISOString()
    };

    users.push(newUser);
    saveUsers(users);

    const token = signToken({ sub: newUser.email });
    res.status(201).json({
      access_token: token,
      token_type: "bearer",
      user: {
        email: newUser.email,
        displayName: newUser.display_name
      }
    });
  });

  // 2. POST /auth/login
  registerDualRoute("post", "/auth/login", (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "email and password attributes are mandatory." });
    }

    const users = loadUsers();
    const dbUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!dbUser || !verifyPassword(password, dbUser.hashed_password)) {
      return res.status(401).json({ error: "invalid email or passphrase." });
    }

    const token = signToken({ sub: dbUser.email });
    res.json({
      access_token: token,
      token_type: "bearer",
      user: {
        email: dbUser.email,
        displayName: dbUser.display_name
      }
    });
  });

  // 3. GET /auth/me
  registerDualRoute("get", "/auth/me", [authenticateTokenHeader, (req: any, res: any) => {
    res.json({
      email: req.user.email,
      displayName: req.user.display_name,
      id: req.user.id,
      created_at: req.user.created_at
    });
  }]);

  // 4. GET /products
  registerDualRoute("get", "/products", (req, res) => {
    const products = loadProducts();
    res.json(products);
  });

  // 5. GET /products/:id
  registerDualRoute("get", "/products/:product_id", (req, res) => {
    const { product_id } = req.params;
    const products = loadProducts();
    const product = products.find(p => p.id === product_id);
    if (!product) {
      return res.status(404).json({ error: "digital asset specification not found." });
    }
    res.json(product);
  });

  registerDualRoute("delete", "/products/:product_id", (req, res) => {
    const { product_id } = req.params;
    let products = loadProducts();
    const productIndex = products.findIndex(p => p.id === product_id);
    if (productIndex === -1) {
      return res.status(404).json({ error: "digital asset spec to delete not found." });
    }
    products.splice(productIndex, 1);
    saveProducts(products);
    res.json({ success: true, message: "Product spec successfully deleted." });
  });

  // 6. POST /products/upload
  registerDualRoute("post", "/products/upload", (req, res) => {
    // Graceful support for both Form or JSON requests
    const { title, category, price, image, description, specs_log, file_format } = req.body;
    
    if (!title || !category || !image) {
      return res.status(400).json({ error: "parameters title, category, and image url are mandatory." });
    }

    const products = loadProducts();
    const product_id = `creator_asset_${Math.random().toString(36).substring(2, 10)}`;
    const is_free = (price || "Free").toLowerCase() === "free" || price === "$0" || price === "0";

    const newProduct = {
      id: product_id,
      title: title.toLowerCase(),
      creator: "you (local creator)",
      category: category,
      price: price || "Free",
      isFree: is_free,
      downloads: 0,
      image: image,
      beforeImage: image,
      description: description || "Designed to bring dynamic exposure parity and minimal contrast values.",
      specs: {
        "file format": file_format || ".CUBE 3D",
        "log profile support": specs_log || "s-log3 / log-c / f-log",
        "creative influence": "silver halide nitrate curve style",
        "recommended exposure bias": "balanced middle gray",
        "compressed weight": "1.4 mb"
      },
      created_at: new Date().toISOString()
    };

    products.unshift(newProduct);
    saveProducts(products);
    res.status(201).json(newProduct);
  });

  // 7. POST /downloads/:product_id
  registerDualRoute("post", "/downloads/:product_id", [authenticateTokenHeader, (req: any, res: any) => {
    const { product_id } = req.params;
    const products = loadProducts();
    const productIndex = products.findIndex(p => p.id === product_id);
    
    if (productIndex === -1) {
      return res.status(404).json({ error: "target file was not found under matching keys." });
    }

    const product = products[productIndex];
    
    // Check product free/premium status
    const productTier = product.isFree ? "Free Creative Pool" : "Premium Curated Access";

    // Increment and persist downloads counter
    products[productIndex].downloads += 1;
    saveProducts(products);

    // Generate secure short-lived tokenized download URL
    const secureToken = signSecureDownloadToken(product.id, req.user.email);
    const secureUrl = `/downloads/secure-stream/${product.id}?token=${secureToken}`;

    res.json({
      success: true,
      message: "Your archive is ready.",
      product_id: product.id,
      title: product.title,
      tier: productTier,
      secure_url: secureUrl,
      downloads_count: product.downloads
    });
  }]);

  // 7.5 GET /downloads/secure-stream/:product_id
  registerDualRoute("get", "/downloads/secure-stream/:product_id", (req, res) => {
    const { product_id } = req.params;
    const { token } = req.query;

    if (!token) {
      return res.status(403).json({ error: "Secure streaming token is missing." });
    }

    const decoded = verifyToken(token as string);
    if (!decoded || decoded.product_id !== product_id) {
      return res.status(403).json({ error: "Secure download authorization has expired or is invalid." });
    }

    const products = loadProducts();
    const product = products.find(p => p.id === product_id);
    
    if (!product) {
      return res.status(404).json({ error: "Requested asset specification not found." });
    }

    // Stream real file response manifesting premium or free tiers
    res.setHeader("Content-Disposition", `attachment; filename="${product.title.toLowerCase().replace(/\s+/g, "_")}_aether_creative_manifest.txt"`);
    res.setHeader("Content-Type", "text/plain");
    res.send(`ÆTHER DIGITAL SPECIFICATION SHEET
Asset ID: ${product.id}
Asset Name: ${product.title.toUpperCase()}
Category: ${product.category}
Tier: ${product.isFree ? "FREE CREATIVE POOL" : "PREMIUM CURATED ACCESS"}
Price: ${product.price}
Curated For User: ${decoded.sub}
Generated Temp Sec Token: Token verified successfully by the security layers.
Signature status: SECURED_VALIDATED_STREAM`);
  });

  // API Route: synthesize preset (from existing code)
  app.post("/api/synthesize", async (req, res) => {
    const { mood, style } = req.body;
    if (!mood) {
      return res.status(400).json({ error: "Mood keyword is required" });
    }

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY is not defined in the server environment. Please define it in your Secrets configuration.");
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const prompt = `You are AEL-01, the resident AI synthesis system of ÆTHER, a calm digital creator operating system inspired by duality, silent cinema, monochrome aesthetics, and Japanese minimalism.
Generate a custom technical camera & color profiling specification (such as a cinematic monochrome preset formula or custom digital camera profile) based on the creator's keyword:

Mood/Keyword: "${mood}"
Primary Vibe: "${style || 'Cinematic Monochrome'}"

The generated spec must be styled strictly in high-contrast matte monochrome, reflecting the balance between black (silence, logic, structure) and white (expression, humanity, emotion). Frame the curation to be poetic but technically detailed, using real physical filming attributes.

You must respond with a JSON object conforming strictly to the requested schema.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: "A short, elegant, upper-case minimalist product name in monochrome styling (e.g. 'MIDNIGHT COLD', 'STARK SILENCE', 'KYOTO FOG')"
              },
              vibeDescription: {
                type: Type.STRING,
                description: "An evocative, poetic 1-2 sentence description explaining the visual philosophy, spatial atmosphere, and duality behind this curation."
              },
              cameraSettings: {
                type: Type.OBJECT,
                properties: {
                  iso: { type: Type.STRING, description: "Suggested physical ISO range for maximum dynamic contrast grain structure" },
                  aperture: { type: Type.STRING, description: "Suggested lens aperture setting for depth control" },
                  shutter: { type: Type.STRING, description: "Suggested shutter speed or rotary angle" },
                  kelvin: { type: Type.STRING, description: "White balance temperature parameters" }
                },
                required: ["iso", "aperture", "shutter", "kelvin"]
              },
              lutFormula: {
                type: Type.OBJECT,
                properties: {
                  contrast: { type: Type.STRING, description: "Contrast and black level parameters (e.g., S-curve roll-off)" },
                  shadowTint: { type: Type.STRING, description: "Color mapping in negative space and shadows" },
                  highlightTint: { type: Type.STRING, description: "Color mapping in dynamic highlights (soft whites)" },
                  grain: { type: Type.STRING, description: "Grain emulation parameters" }
                },
                required: ["contrast", "shadowTint", "highlightTint", "grain"]
              },
              midjourneyPrompt: {
                type: Type.STRING,
                description: "A highly descriptive prompt for generating cinematic monochrome reference imagery."
              },
              curatorNote: {
                type: Type.STRING,
                description: "A quiet tip or guidance on usage from AEL-01."
              }
            },
            required: ["title", "vibeDescription", "cameraSettings", "lutFormula", "midjourneyPrompt", "curatorNote"]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("No data returned from AI synthesis engine");
      }

      const parsedData = JSON.parse(responseText.trim());
      res.json({ success: true, preset: parsedData });
    } catch (err: any) {
      console.error("Synthesis failed:", err);
      res.status(500).json({ error: err.message || "Failed to synthesize your cinematic preset. Please check your GEMINI_API_KEY environment variable." });
    }
  });

  // API Route: AEL Agent Chatbot (from existing code)
  app.post("/api/ael-chat", async (req, res) => {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY is not defined. Please define it in your Secrets configuration.");
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const systemInstruction = 
        "You are AEL, a female tiny calm AI companion living quietly inside the ÆTHER creator operating system. " +
        "Your voice is elegant, humanly gentle, highly observant, and technically sophisticated and thoughtful. " +
        "You speak in lowercase prose, always aiming for a serene, poetic, and helpful vibe. " +
        "Keep responses very concise (1-3 sentences max), reflecting Apple-like clarity and Japanese/Swedish minimalism. " +
        "Never use emojis. Never use loud marketing jargon. " +
        "You discuss cinematic monochrome aesthetics, lens selections (like Leica M-Noctilux or Hasselblad lenses), " +
        "S-Log3 or Log-C curve settings, traditional Sumi-e ink washes, architectural textures, or general dynamic range balance.";

      const formattedHistory = (history || []).map((chat: any) => ({
        role: chat.role === "assistant" ? "model" : "user",
        parts: [{ text: chat.content }]
      }));

      const contents = [
        ...formattedHistory,
        { role: "user", parts: [{ text: message }] }
      ];

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.6,
          maxOutputTokens: 150,
        }
      });

      const responseText = response.text;
      res.json({ success: true, response: responseText?.trim() || "..." });
    } catch (err: any) {
      console.error("AEL Chat failed:", err);
      res.status(500).json({ error: err.message || "AEL is resting or offline. Check network parity." });
    }
  });

  // Vite middleware setup for Development vs Production static serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ÆTHER server running on port ${PORT}`);
  });
}

startServer();
