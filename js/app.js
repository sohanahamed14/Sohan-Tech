// ==========================================================
// SOHAN TECH — Core Application Engine v3
// Hardened (0 bugs / XSS-safe / offline-safe) + High-Craft UX
// ==========================================================

// XSS protection — escape HTML entities in user-supplied or dynamic content
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
window.escapeHtml = escapeHtml;

// Dynamic asset and page path resolver (works for /, /mobiles, /pages/mobiles.html, and file://)
const ASSET_VER = '7';
function getAssetPath(path) {
  if (!path) return '';
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  const cleaned = path.replace(/^(\.\.\/)+/, '').replace(/^\/+/, '');
  const versioned = cleaned.includes('?') ? cleaned : `${cleaned}?v=${ASSET_VER}`;
  if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
    return '/' + versioned;
  }
  const isSub = window.location.pathname.split('/').includes('pages');
  return isSub ? '../' + versioned : versioned;
}
window.getAssetPath = getAssetPath;

function getPagePath(page) {
  const cleanPage = String(page || '').replace(/^\/?pages\//, '').replace(/^\/+/, '');
  if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
    return '/pages/' + cleanPage;
  }
  const isSub = window.location.pathname.split('/').includes('pages');
  return isSub ? cleanPage : 'pages/' + cleanPage;
}
window.getPagePath = getPagePath;

// Safe highlight helper (escapes raw text segments before wrapping matches)
function highlight(rawText, query) {
  const text = String(rawText || '');
  const q = String(query || '').trim();
  if (!q) return escapeHtml(text);
  const lowerText = text.toLowerCase();
  const lowerQ = q.toLowerCase();
  let result = '';
  let idx = 0;
  let matchIdx = lowerText.indexOf(lowerQ, idx);
  while (matchIdx !== -1) {
    result += escapeHtml(text.slice(idx, matchIdx));
    result += '<mark>' + escapeHtml(text.slice(matchIdx, matchIdx + q.length)) + '</mark>';
    idx = matchIdx + q.length;
    matchIdx = lowerText.indexOf(lowerQ, idx);
  }
  result += escapeHtml(text.slice(idx));
  return result;
}

// ===== CATALOG DATA (placeholder replaced with WebP catalog) =====
const PRODUCTS = {
  mobiles: [
    { id: 'm22', brand: 'Samsung', name: 'Galaxy Z Fold 7', desc: '8.0" Dynamic AMOLED 2X · Ultra-Thin 8.9mm Titanium · 200MP · Snapdragon 8 Elite', price: 234999, old: 249999, badge: 'New', emoji: '📱', img: 'images/mobiles/m22.webp', bg: 'linear-gradient(135deg,#0f172a,#1e3a8a)', rating: 4.9, reviews: 842 },
    { id: 'm23', brand: 'Google', name: 'Pixel 10 Pro XL', desc: 'Tensor G5 3nm · 50MP Pro Triple Camera · 6.8" Super Actua · Gemini Live AI', price: 129999, old: 139999, badge: 'New', emoji: '📱', img: 'images/mobiles/m23.webp', bg: 'linear-gradient(135deg,#1e293b,#334155)', rating: 4.9, reviews: 1180 },
    { id: 'm1', brand: 'Samsung', name: 'Galaxy Z Fold 6', desc: '7.6" Dynamic AMOLED 2X · Armor Aluminum · Snapdragon 8 Gen 3 · 12GB RAM', price: 219999, old: 239999, badge: 'Hot', emoji: '📱', img: 'images/mobiles/m1.webp', bg: 'linear-gradient(135deg,#0f2027,#203a43)', rating: 4.8, reviews: 1102 },
    { id: 'm2', brand: 'Apple', name: 'iPhone 17 Pro Max', desc: 'A19 Pro · 48MP Tetraprism · Cosmic Orange · Titanium · ProMotion 120Hz', price: 199999, old: null, badge: 'New', emoji: '📱', img: 'images/mobiles/m2.webp', bg: 'linear-gradient(135deg,#2c2c2c,#1a1a1a)', rating: 4.9, reviews: 4120 },
    { id: 'm3', brand: 'Apple', name: 'iPhone 17 Pro', desc: 'A19 Pro · 48MP Fusion Camera · ProMotion · Ceramic Shield · Apple AI', price: 174999, old: null, badge: 'New', emoji: '📱', img: 'images/mobiles/m3.webp', bg: 'linear-gradient(135deg,#3a3a3a,#1c1c1c)', rating: 4.9, reviews: 3450 },
    { id: 'm4', brand: 'Apple', name: 'iPhone 16 Pro Max', desc: 'A18 Pro Bionic · 48MP Pro Camera System · Titanium · Action Button', price: 169999, old: 179999, badge: 'Sale', emoji: '📱', img: 'images/mobiles/m4.webp', bg: 'linear-gradient(135deg,#434343,#000000)', rating: 4.9, reviews: 5120 },
    { id: 'm5', brand: 'Apple', name: 'iPhone 17', desc: 'A19 Chip · 48MP Camera · Dynamic Island · USB-C · Aluminum Design', price: 139999, old: null, badge: 'New', emoji: '📱', img: 'images/mobiles/m5.webp', bg: 'linear-gradient(135deg,#b0bec5,#78909c)', rating: 4.8, reviews: 2890 },
    { id: 'm6', brand: 'Samsung', name: 'Galaxy S26 Ultra', desc: '200MP ProVisual Camera · Snapdragon 8 Elite · S Pen · AI Galaxy Features', price: 134999, old: 149999, badge: 'New', emoji: '📱', img: 'images/mobiles/m6.webp', bg: 'linear-gradient(135deg,#0d0d2b,#1a1a4e)', rating: 4.9, reviews: 6230 },
    { id: 'm7', brand: 'Apple', name: 'iPhone 16', desc: 'A18 Chip · 48MP · Dynamic Island · USB-C · Action Button', price: 129999, old: 139999, badge: 'Sale', emoji: '📱', img: 'images/mobiles/m7.webp', bg: 'linear-gradient(135deg,#b0bec5,#607d8b)', rating: 4.8, reviews: 3980 },
    { id: 'm8', brand: 'Google', name: 'Pixel 9 Pro XL', desc: 'Gemini Nano Built-in · Advanced AI Night Sight · Tensor G4 Chip', price: 119999, old: null, badge: 'New', emoji: '📱', img: 'images/mobiles/m8.webp', bg: 'linear-gradient(135deg,#E0EAFC,#CFDEF3)', rating: 4.7, reviews: 1205 },
    { id: 'm9', brand: 'Samsung', name: 'Galaxy S25 Ultra', desc: '200MP Camera · AI Features · Snapdragon 8 Gen 4 · Titanium Frame', price: 109999, old: 129999, badge: 'Sale', emoji: '📱', img: 'images/mobiles/m9.webp', bg: 'linear-gradient(135deg,#1a1a2e,#16213e)', rating: 4.8, reviews: 2341 },
    { id: 'm10', brand: 'Xiaomi', name: '15 Ultra', desc: '1" Leica Summilux Quad Camera · Snapdragon 8 Elite · 120W HyperCharge', price: 99999, old: null, badge: 'New', emoji: '📱', img: 'images/mobiles/m10.webp', bg: 'linear-gradient(135deg,#ff4e50,#f9d423)', rating: 4.8, reviews: 1540 },
    { id: 'm11', brand: 'Vivo', name: 'X200 Pro', desc: '50MP Zeiss Telephoto · 6000mAh · 90W FlashCharge · Dimensity 9400', price: 89999, old: 94999, badge: 'Sale', emoji: '📱', img: 'images/mobiles/m11.webp', bg: 'linear-gradient(135deg,#1CB5E0,#000851)', rating: 4.6, reviews: 845 },
    { id: 'm12', brand: 'OPPO', name: 'Find X8 Pro', desc: 'Hasselblad Quad Camera · MediaTek Dimensity 9400 · 80W SuperVOOC', price: 79999, old: 89999, badge: 'Sale', emoji: '📱', img: 'images/mobiles/m12.webp', bg: 'linear-gradient(135deg,#a8ff78,#78ffd6)', rating: 4.6, reviews: 720 },
    { id: 'm13', brand: 'Xiaomi', name: '15', desc: 'Leica Optics · Snapdragon 8 Elite · 90W HyperCharge · 6.36" LTPO AMOLED', price: 69999, old: 74999, badge: 'Sale', emoji: '📱', img: 'images/mobiles/m13.webp', bg: 'linear-gradient(135deg,#c33764,#1d2671)', rating: 4.7, reviews: 1230 },
    { id: 'm14', brand: 'Realme', name: 'GT 7 Pro', desc: 'Sony IMX890 · 6.78" 144Hz AMOLED · 5500mAh Massive Battery', price: 54999, old: null, badge: 'Hot', emoji: '📱', img: 'images/mobiles/m14.webp', bg: 'linear-gradient(135deg,#11998e,#38ef7d)', rating: 4.5, reviews: 678 },
    { id: 'm15', brand: 'OnePlus', name: '13R 5G', desc: 'Hasselblad Camera · Snapdragon 8s Gen 3 · 100W SuperVOOC', price: 49999, old: 54999, badge: 'Sale', emoji: '📱', img: 'images/mobiles/m15.webp', bg: 'linear-gradient(135deg,#f7797d,#FBD786)', rating: 4.7, reviews: 934 },
    { id: 'm16', brand: 'Samsung', name: 'Galaxy A56 5G', desc: '50MP OIS · IP67 · 6.7" SuperAMOLED 120Hz · Exynos 1580 · 5000mAh', price: 44999, old: 49999, badge: 'Sale', emoji: '📱', img: 'images/mobiles/m16.webp', bg: 'linear-gradient(135deg,#4facfe,#00f2fe)', rating: 4.6, reviews: 2450 },
    { id: 'm17', brand: 'iQOO', name: 'Z10 Turbo Pro', desc: 'Dimensity 9300 · 144Hz AMOLED · 6000mAh · 80W FlashCharge · OIS Camera', price: 39999, old: null, badge: 'New', emoji: '📱', img: 'images/mobiles/m17.webp', bg: 'linear-gradient(135deg,#e44d26,#f16529)', rating: 4.6, reviews: 1890 },
    { id: 'm18', brand: 'Xiaomi', name: 'Redmi Note 14 Pro', desc: '108MP OIS · 120Hz AMOLED · 5000mAh · 67W Turbo Charge', price: 32999, old: null, badge: 'New', emoji: '📱', img: 'images/mobiles/m18.webp', bg: 'linear-gradient(135deg,#ff6b6b,#ee0979)', rating: 4.6, reviews: 1876 },
    { id: 'm19', brand: 'Poco', name: 'X7 Pro 5G', desc: 'Dimensity 8400 Ultra · 120Hz Flow AMOLED · 6000mAh · 90W Turbo', price: 29999, old: 34999, badge: 'Sale', emoji: '📱', img: 'images/mobiles/m19.webp', bg: 'linear-gradient(135deg,#f7971e,#ffd200)', rating: 4.5, reviews: 3450 },
    { id: 'm20', brand: 'Realme', name: 'C75 5G', desc: '50MP AI Camera · 6.72" 90Hz · 5000mAh · IP69 Rating · ArmorShell', price: 14999, old: 16999, badge: 'Sale', emoji: '📱', img: 'images/mobiles/m20.webp', bg: 'linear-gradient(135deg,#43cea2,#185a9d)', rating: 4.3, reviews: 5670 },
    { id: 'm21', brand: 'Tecno', name: 'Spark 30 Pro', desc: '108MP Triple Camera · 6.78" 120Hz · 5000mAh · 33W Fast Charge', price: 13999, old: null, badge: 'Hot', emoji: '📱', img: 'images/mobiles/m21.webp', bg: 'linear-gradient(135deg,#0575E6,#021B79)', rating: 4.2, reviews: 2340 },
  ],
  laptops: [
    { id: 'l24', brand: 'Apple', name: 'MacBook Pro 16" M5 Max', desc: 'M5 Max 16-Core · 64GB Unified Memory · 1TB SSD · Nano-Texture XDR', price: 469999, old: 499999, badge: 'New', emoji: '💻', img: 'images/laptops/l24.webp', bg: 'linear-gradient(135deg,#0b1326,#1e293b)', rating: 5.0, reviews: 690 },
    { id: 'l25', brand: 'ASUS', name: 'ROG Flow Z13 2026', desc: 'Ryzen AI Max+ 395 · 13.4" 2.5K 180Hz Nebula · 32GB · Detachable RGB KB', price: 264999, old: 284999, badge: 'New', emoji: '💻', img: 'images/laptops/l25.webp', bg: 'linear-gradient(135deg,#0f172a,#312e81)', rating: 4.9, reviews: 415 },
    { id: 'l1', brand: 'Razer', name: 'Blade 16', desc: 'RTX 4090 16GB · Mini-LED Dual-Mode · CNC Aluminum', price: 459999, old: 489999, badge: 'Sale', emoji: '💻', img: 'images/laptops/l1.webp', bg: 'linear-gradient(135deg,#11998e,#38ef7d)', rating: 4.8, reviews: 450 },
    { id: 'l2', brand: 'Apple', name: 'MacBook Pro 16" M3 Max', desc: 'M3 Max 16-core · 40-core GPU · 48GB · Liquid Retina XDR', price: 420999, old: null, badge: 'New', emoji: '💻', img: 'images/laptops/l2.webp', bg: 'linear-gradient(135deg,#232526,#414345)', rating: 5.0, reviews: 1120 },
    { id: 'l3', brand: 'MSI', name: 'Titan GT77 HX', desc: 'RTX 4090 · i9 · 64GB · 4K 144Hz', price: 379999, old: 399999, badge: 'Sale', emoji: '💻', img: 'images/laptops/l3.webp', bg: 'linear-gradient(135deg,#f7797d,#FBD786)', rating: 4.8, reviews: 310 },
    { id: 'l4', brand: 'Dell', name: 'Alienware m18', desc: 'RTX 4090 · i9 · 18" QHD+ 480Hz', price: 349999, old: 379999, badge: 'Sale', emoji: '💻', img: 'images/laptops/l4.webp', bg: 'linear-gradient(135deg,#2980B9,#6DD5FA)', rating: 4.8, reviews: 440 },
    { id: 'l5', brand: 'Acer', name: 'Predator Helios 18', desc: 'RTX 4080 · Mini-LED 250Hz · i9-14900HX · RGB', price: 319999, old: null, badge: 'Hot', emoji: '💻', img: 'images/laptops/l5.webp', bg: 'linear-gradient(135deg,#141e30,#243b55)', rating: 4.8, reviews: 215 },
    { id: 'l6', brand: 'ASUS', name: 'ROG Strix G18 2026', desc: 'RTX 5080 · i9-15900HX · 32GB DDR5 · 18" 2K 300Hz', price: 289999, old: 319999, badge: 'Sale', emoji: '💻', img: 'images/laptops/l6.webp', bg: 'linear-gradient(135deg,#200122,#6f0000)', rating: 4.8, reviews: 520 },
    { id: 'l7', brand: 'MSI', name: 'Creator Z16 HX', desc: 'RTX 4070 · i9 · 16" QHD+ · Creator Pro', price: 254999, old: null, badge: 'New', emoji: '💻', img: 'images/laptops/l7.webp', bg: 'linear-gradient(135deg,#56ab2f,#a8e063)', rating: 4.7, reviews: 290 },
    { id: 'l8', brand: 'Apple', name: 'MacBook Pro 14" M4 Pro', desc: 'M4 Pro · 24GB · 512GB · Liquid Retina XDR', price: 229999, old: 249999, badge: 'Sale', emoji: '💻', img: 'images/laptops/l8.webp', bg: 'linear-gradient(135deg,#b0bec5,#607d8b)', rating: 4.9, reviews: 2780 },
    { id: 'l9', brand: 'ASUS', name: 'ROG Zephyrus G16', desc: 'RTX 4070 · i9-14900H · 32GB · 2K 240Hz', price: 219999, old: 249999, badge: 'Sale', emoji: '💻', img: 'images/laptops/l9.webp', bg: 'linear-gradient(135deg,#0f0c29,#302b63)', rating: 4.9, reviews: 412 },
    { id: 'l10', brand: 'ASUS', name: 'Zenbook Duo', desc: 'Dual 14" 3K OLED · Intel Core Ultra 9 · Detachable KB', price: 199999, old: null, badge: 'New', emoji: '💻', img: 'images/laptops/l10.webp', bg: 'linear-gradient(135deg,#BBD2C5,#536976)', rating: 4.9, reviews: 180 },
    { id: 'l11', brand: 'Lenovo', name: 'Yoga Book 9i Gen 2', desc: 'Dual 13.3" 2.8K OLED · Intel Core Ultra 7 · 16GB', price: 179999, old: 199999, badge: 'Sale', emoji: '💻', img: 'images/laptops/l11.webp', bg: 'linear-gradient(135deg,#4e54c8,#8f94fb)', rating: 4.7, reviews: 380 },
    { id: 'l12', brand: 'Dell', name: 'XPS 15 OLED', desc: 'Intel i7-13700H · 16GB RAM · 512GB · OLED Touch', price: 174999, old: null, badge: 'New', emoji: '💻', img: 'images/laptops/l12.webp', bg: 'linear-gradient(135deg,#4facfe,#00f2fe)', rating: 4.7, reviews: 890 },
    { id: 'l13', brand: 'HP', name: 'OMEN 16', desc: 'RTX 4070 · i7 · 16GB · 165Hz · OMEN Tempest', price: 164999, old: null, badge: 'Hot', emoji: '💻', img: 'images/laptops/l13.webp', bg: 'linear-gradient(135deg,#1a1a2e,#16213e)', rating: 4.6, reviews: 760 },
    { id: 'l14', brand: 'HP', name: 'Spectre x360', desc: 'Touch · OLED · 360° Hinge · Intel Evo i7', price: 159999, old: null, badge: 'Hot', emoji: '💻', img: 'images/laptops/l14.webp', bg: 'linear-gradient(135deg,#667eea,#764ba2)', rating: 4.8, reviews: 734 },
    { id: 'l15', brand: 'Apple', name: 'MacBook Air M5', desc: 'M5 Chip · 24GB · 512GB SSD · 22hr Battery · Liquid Retina', price: 149999, old: null, badge: 'New', emoji: '💻', img: 'images/laptops/l15.webp', bg: 'linear-gradient(135deg,#c9d6ff,#e2e2e2)', rating: 4.9, reviews: 4280 },
    { id: 'l16', brand: 'Lenovo', name: 'ThinkPad X1 Carbon', desc: 'Ultra-light · 12th Gen · 14" 2K IPS · 24hr Battery', price: 149999, old: 169999, badge: 'Sale', emoji: '💻', img: 'images/laptops/l16.webp', bg: 'linear-gradient(135deg,#a18cd1,#fbc2eb)', rating: 4.6, reviews: 562 },
    { id: 'l17', brand: 'HP', name: 'Pavilion Plus 14', desc: 'Intel Core Ultra 7 · 2.8K OLED · 16GB · 512GB SSD', price: 134999, old: 149999, badge: 'Sale', emoji: '💻', img: 'images/laptops/l17.webp', bg: 'linear-gradient(135deg,#ee9ca7,#ffdde1)', rating: 4.6, reviews: 890 },
    { id: 'l18', brand: 'Lenovo', name: 'Legion 5 Pro', desc: 'RTX 4060 · Ryzen 7 · 16" 2560x1600 165Hz', price: 134999, old: 149999, badge: 'Sale', emoji: '💻', img: 'images/laptops/l18.webp', bg: 'linear-gradient(135deg,#FC5C7D,#6A3093)', rating: 4.7, reviews: 1240 },
    { id: 'l19', brand: 'Microsoft', name: 'Surface Pro 11', desc: 'Snapdragon X Elite · OLED PixelSense · Copilot+ AI', price: 129999, old: 139999, badge: 'Sale', emoji: '💻', img: 'images/laptops/l19.webp', bg: 'linear-gradient(135deg,#3A1C71,#D76D77)', rating: 4.7, reviews: 320 },
    { id: 'l20', brand: 'Apple', name: 'MacBook Air M4', desc: 'M4 Chip · 16GB RAM · 256GB SSD · 18hr Battery', price: 124999, old: null, badge: 'New', emoji: '💻', img: 'images/laptops/l20.webp', bg: 'linear-gradient(135deg,#e0e0e0,#9e9e9e)', rating: 4.9, reviews: 3120 },
    { id: 'l21', brand: 'Acer', name: 'Nitro V 15', desc: 'RTX 4060 · i7-14650HX · 16GB DDR5 · 165Hz · Wi-Fi 7', price: 119999, old: 134999, badge: 'Sale', emoji: '💻', img: 'images/laptops/l21.webp', bg: 'linear-gradient(135deg,#000428,#004e92)', rating: 4.6, reviews: 1450 },
    { id: 'l22', brand: 'ASUS', name: 'ZenBook 14 OLED', desc: 'Intel Evo · i7 · OLED 2.8K · Ultra-portable', price: 99999, old: 114999, badge: 'Sale', emoji: '💻', img: 'images/laptops/l22.webp', bg: 'linear-gradient(135deg,#11998e,#38ef7d)', rating: 4.7, reviews: 980 },
    { id: 'l23', brand: 'Lenovo', name: 'IdeaPad Slim 5', desc: 'Snapdragon X Plus · 14" 2.8K OLED · 16GB · 512GB', price: 89999, old: 99999, badge: 'Sale', emoji: '💻', img: 'images/laptops/l23.webp', bg: 'linear-gradient(135deg,#c9d6ff,#e2e2e2)', rating: 4.5, reviews: 2340 },
  ],
  chargers: [
    { id: 'c22', brand: 'Anker', name: 'Prime 300W GaN Station', desc: '6 Ports · Dual 140W PD 3.1 · Smart TFT Wattage Display · ActiveShield 3.0', price: 16999, old: 19999, badge: 'New', emoji: '⚡', img: 'images/chargers/c22.webp', bg: 'linear-gradient(135deg,#0f172a,#1e3a8a)', rating: 4.9, reviews: 920 },
    { id: 'c23', brand: 'Belkin', name: 'UltraCharge Pro Qi2 25W 3-in-1', desc: 'Qi2.2 25W CryoBoost Cooling · Magnetic Stand for Phone, Watch & Earbuds', price: 14499, old: 16499, badge: 'New', emoji: '🔋', img: 'images/chargers/c23.webp', bg: 'linear-gradient(135deg,#1e293b,#475569)', rating: 4.8, reviews: 640 },
    { id: 'c1', brand: 'UGREEN', name: 'Nexode 300W GaN Desktop', desc: '5 Ports · 300W Total · PD3.1 · Smart Display · Cooling Fan', price: 14999, old: 17999, badge: 'Sale', emoji: '⚡', img: 'images/chargers/c1.webp', bg: 'linear-gradient(135deg,#0cebeb,#20e3b2)', rating: 4.8, reviews: 1120 },
    { id: 'c2', brand: 'Belkin', name: 'BoostCharge Pro 3-in-1', desc: '15W MagSafe · Charges iPhone, Watch & AirPods Simultaneously', price: 12999, old: 14999, badge: 'Hot', emoji: '🔋', img: 'images/chargers/c2.webp', bg: 'linear-gradient(135deg,#bdc3c7,#2c3e50)', rating: 4.8, reviews: 1205 },
    { id: 'c3', brand: 'Anker', name: 'Prime 250W Desktop', desc: '6 Ports · 250W Total · AI Smart Power Distribution · LED Display', price: 11999, old: 13999, badge: 'Sale', emoji: '⚡', img: 'images/chargers/c3.webp', bg: 'linear-gradient(135deg,#ff512f,#dd2476)', rating: 4.9, reviews: 2340 },
    { id: 'c4', brand: 'Anker', name: 'Prime 200W Desktop Charger', desc: '6 Ports · 200W Total · AI Power Distribution', price: 8999, old: 10999, badge: 'Sale', emoji: '⚡', img: 'images/chargers/c4.webp', bg: 'linear-gradient(135deg,#f7797d,#FBD786)', rating: 4.9, reviews: 1890 },
    { id: 'c5', brand: 'Baseus', name: '100W USB-C Car Charger', desc: 'Dual USB-C · PD 100W + 30W · LED Display · Car Fast Charge', price: 5999, old: 7499, badge: 'Sale', emoji: '🔌', img: 'images/chargers/c5.webp', bg: 'linear-gradient(135deg,#0f2027,#203a43)', rating: 4.7, reviews: 1560 },
    { id: 'c6', brand: 'Anker', name: 'Prime 67W GaN', desc: 'Ultra-Compact · 3 Ports · ActiveShield 2.0 Temperature Control', price: 5499, old: null, badge: 'New', emoji: '🔌', img: 'images/chargers/c6.webp', bg: 'linear-gradient(135deg,#7F00FF,#E100FF)', rating: 4.7, reviews: 890 },
    { id: 'c7', brand: 'UGREEN', name: '100W USB-C Hub Charger', desc: 'PD 100W · 4-Port Hub · Data + Power', price: 5499, old: 6499, badge: 'Sale', emoji: '🔌', img: 'images/chargers/c7.webp', bg: 'linear-gradient(135deg,#11998e,#38ef7d)', rating: 4.6, reviews: 980 },
    { id: 'c8', brand: 'Anker', name: '140W USB-C GaN Charger', desc: '3 Ports · GaN III · Compact Design', price: 4999, old: 6499, badge: 'Sale', emoji: '⚡', img: 'images/chargers/c8.webp', bg: 'linear-gradient(135deg,#f59e0b,#ef4444)', rating: 4.9, reviews: 5234 },
    { id: 'c9', brand: 'Apple', name: 'MagSafe Charger 2m', desc: '15W · USB-C to MagSafe 3 · 2m Cable', price: 4499, old: null, badge: 'New', emoji: '🔌', img: 'images/chargers/c9.webp', bg: 'linear-gradient(135deg,#b0bec5,#607d8b)', rating: 4.6, reviews: 4120 },
    { id: 'c10', brand: 'Apple', name: '35W Dual USB-C Charger', desc: '35W · Dual USB-C · Compact · MFi Certified', price: 3999, old: null, badge: 'New', emoji: '🔌', img: 'images/chargers/c10.webp', bg: 'linear-gradient(135deg,#e0e0e0,#9e9e9e)', rating: 4.7, reviews: 2310 },
    { id: 'c11', brand: 'Xiaomi', name: 'HyperCharge 120W GaN', desc: 'Single USB-C · 120W Max · PD3.1 · Foldable Plug', price: 3499, old: null, badge: 'New', emoji: '⚡', img: 'images/chargers/c11.webp', bg: 'linear-gradient(135deg,#f7971e,#ffd200)', rating: 4.7, reviews: 1890 },
    { id: 'c12', brand: 'Anker', name: 'MagGo 15W Wireless Stand', desc: 'MagSafe Compatible · 15W · Adjustable Stand', price: 3499, old: 3999, badge: 'Sale', emoji: '🔋', img: 'images/chargers/c12.webp', bg: 'linear-gradient(135deg,#a18cd1,#fbc2eb)', rating: 4.8, reviews: 2670 },
    { id: 'c13', brand: 'Xiaomi', name: '67W GaN Turbo Charger', desc: 'Single USB-C · GaN Tech · PD3.0 · Xiaomi/Redmi/Poco', price: 3499, old: 3999, badge: 'Sale', emoji: '⚡', img: 'images/chargers/c13.webp', bg: 'linear-gradient(135deg,#f7971e,#ffd200)', rating: 4.6, reviews: 4560 },
    { id: 'c14', brand: 'UGREEN', name: '65W Nexode Pro', desc: '4 Ports · Fast Charge · PD3.0', price: 3299, old: null, badge: 'New', emoji: '🔌', img: 'images/chargers/c14.webp', bg: 'linear-gradient(135deg,#10b981,#059669)', rating: 4.7, reviews: 3120 },
    { id: 'c15', brand: 'Baseus', name: '30W MagSafe Wireless', desc: 'MagSafe · Qi2 · 15W Wireless · Stand', price: 2999, old: 3999, badge: 'Sale', emoji: '🔋', img: 'images/chargers/c15.webp', bg: 'linear-gradient(135deg,#6366f1,#8b5cf6)', rating: 4.6, reviews: 2089 },
    { id: 'c16', brand: 'Samsung', name: '45W Super Fast Charger', desc: 'USB-C · PPS · Compatible with Galaxy Series', price: 2499, old: null, badge: 'Hot', emoji: '⚡', img: 'images/chargers/c16.webp', bg: 'linear-gradient(135deg,#06b6d4,#3b82f6)', rating: 4.8, reviews: 4567 },
    { id: 'c17', brand: 'Baseus', name: '65W GaN Mini Charger', desc: 'Single USB-C · GaN · Ultra-compact · PD3.0', price: 1999, old: 2499, badge: 'Sale', emoji: '⚡', img: 'images/chargers/c17.webp', bg: 'linear-gradient(135deg,#FC5C7D,#6A3093)', rating: 4.7, reviews: 3450 },
    { id: 'c18', brand: 'Apple', name: '20W USB-C Power Adapter', desc: 'Official Apple Charger · Fast Charge for iPhone & iPad', price: 1999, old: 2499, badge: 'Sale', emoji: '⚡', img: 'images/chargers/c18.webp', bg: 'linear-gradient(135deg,#E0EAFC,#CFDEF3)', rating: 4.9, reviews: 9876 },
    { id: 'c19', brand: 'Samsung', name: '15W Wireless Charger Pad', desc: 'Qi2 Wireless · LED Indicator · Anti-slip Pad', price: 1999, old: null, badge: 'Hot', emoji: '🔋', img: 'images/chargers/c19.webp', bg: 'linear-gradient(135deg,#4facfe,#00f2fe)', rating: 4.5, reviews: 6780 },
    { id: 'c20', brand: 'Realme', name: '33W SuperDart Charger', desc: 'USB-C · 33W VOOC · Compatible with Realme/OPPO Devices', price: 1499, old: 1799, badge: 'Sale', emoji: '⚡', img: 'images/chargers/c20.webp', bg: 'linear-gradient(135deg,#f7797d,#FBD786)', rating: 4.5, reviews: 3890 },
    { id: 'c21', brand: 'UGREEN', name: '25W Samsung Fast Charger', desc: '25W USB-C · AFC · Compatible Galaxy & More', price: 1499, old: 1799, badge: 'Sale', emoji: '⚡', img: 'images/chargers/c21.webp', bg: 'linear-gradient(135deg,#56ab2f,#a8e063)', rating: 4.7, reviews: 5890 },
  ],
  accessories: [
    { id: 'a22', brand: 'Apple', name: 'AirPods Max (USB-C)', desc: 'Lossless USB-C Audio · Pro-Level ANC · Spatial Audio · Midnight Aluminum', price: 68999, old: 74999, badge: 'New', emoji: '🎧', img: 'images/accessories/a22.webp', bg: 'linear-gradient(135deg,#0f172a,#334155)', rating: 4.9, reviews: 2150 },
    { id: 'a23', brand: 'DJI', name: 'Osmo Pocket 3 Creator Combo', desc: '1-Inch CMOS 4K/120fps · 3-Axis Gimbal · Rotating OLED · DJI Mic 2 Included', price: 64999, old: 69999, badge: 'Hot', emoji: '📹', img: 'images/accessories/a23.webp', bg: 'linear-gradient(135deg,#0c4a6e,#1e293b)', rating: 4.9, reviews: 1840 },
    { id: 'a1', brand: 'Apple', name: 'Vision Pro 2', desc: 'M5 Chip · Micro-OLED · Spatial Computing · EyeSight · 3D Video', price: 499999, old: null, badge: 'New', emoji: '🥽', img: 'images/accessories/a1.webp', bg: 'linear-gradient(135deg,#ece9e6,#ffffff)', rating: 4.8, reviews: 890 },
    { id: 'a2', brand: 'Apple', name: 'Apple Watch Series 10', desc: '46mm · Always-On Retina · ECG · Crash Detection', price: 49999, old: null, badge: 'New', emoji: '⌚', img: 'images/accessories/a2.webp', bg: 'linear-gradient(135deg,#b0bec5,#607d8b)', rating: 4.8, reviews: 9870 },
    { id: 'a3', brand: 'Sony', name: 'WH-1000XM6', desc: 'Industry-leading ANC · 40hr Battery · Hi-Res Audio · Multi-point', price: 34999, old: 39999, badge: 'Sale', emoji: '🎧', img: 'images/accessories/a3.webp', bg: 'linear-gradient(135deg,#1a1a2e,#16213e)', rating: 4.9, reviews: 8901 },
    { id: 'a4', brand: 'Samsung', name: 'Galaxy Ring 2', desc: 'Titanium Body · Sleep & Health Tracking · 7-Day Battery · IP68', price: 34999, old: null, badge: 'New', emoji: '💍', img: 'images/accessories/a4.webp', bg: 'linear-gradient(135deg,#c33764,#1d2671)', rating: 4.7, reviews: 1890 },
    { id: 'a5', brand: 'Samsung', name: 'Galaxy Watch 7', desc: 'Health Tracking · BioActive Sensor · 40mm Sapphire Crystal', price: 29999, old: null, badge: 'New', emoji: '⌚', img: 'images/accessories/a5.webp', bg: 'linear-gradient(135deg,#FC5C7D,#6A3093)', rating: 4.7, reviews: 3456 },
    { id: 'a6', brand: 'Apple', name: 'AirPods Pro 2', desc: 'Active ANC · H2 Chip · USB-C · 30hr Total Battery', price: 29999, old: 32999, badge: 'Sale', emoji: '🎧', img: 'images/accessories/a6.webp', bg: 'linear-gradient(135deg,#e0e0e0,#9e9e9e)', rating: 4.9, reviews: 12400 },
    { id: 'a7', brand: 'Sony', name: 'WF-1000XM5', desc: 'Truly Wireless ANC · 8hr · Hi-Res · Speak-to-Chat', price: 24999, old: 28999, badge: 'Sale', emoji: '🎵', img: 'images/accessories/a7.webp', bg: 'linear-gradient(135deg,#4facfe,#00f2fe)', rating: 4.8, reviews: 6230 },
    { id: 'a8', brand: 'Apple', name: 'Apple Watch Ultra 2', desc: '49mm Titanium · Dual-frequency GPS · 36hr Battery · S9 SiP · 100m Water', price: 89999, old: 99999, badge: 'Sale', emoji: '⌚', img: 'images/accessories/a8.webp', bg: 'linear-gradient(135deg,#f7971e,#ffd200)', rating: 4.9, reviews: 4560 },
    { id: 'a9', brand: 'Samsung', name: 'Galaxy Buds 3 Pro', desc: 'ANC · 360° Audio · IPX7 · 30hr Total Battery', price: 19999, old: 22999, badge: 'Sale', emoji: '🎧', img: 'images/accessories/a9.webp', bg: 'linear-gradient(135deg,#2980B9,#6DD5FA)', rating: 4.6, reviews: 4560 },
    { id: 'a10', brand: 'DJI', name: 'Osmo Mobile 6', desc: '3-Axis Gimbal · ActiveTrack 6.0 · Built-in Extension Rod', price: 16999, old: 18999, badge: 'Sale', emoji: '📹', img: 'images/accessories/a10.webp', bg: 'linear-gradient(135deg,#4CA1AF,#C4E0E5)', rating: 4.8, reviews: 2150 },
    { id: 'a11', brand: 'Anker', name: 'PowerCore 24K', desc: '140W Two-Way Fast Charge · 24000mAh · Smart Display', price: 14999, old: null, badge: 'Hot', emoji: '🔋', img: 'images/accessories/a11.webp', bg: 'linear-gradient(135deg,#f12711,#f5af19)', rating: 4.8, reviews: 3210 },
    { id: 'a12', brand: 'Nothing', name: 'Ear (3)', desc: 'Hi-Res ANC · ChatGPT Integration · 42dB Noise Cancellation · LHDC 5.0', price: 12999, old: 14999, badge: 'Sale', emoji: '🎧', img: 'images/accessories/a12.webp', bg: 'linear-gradient(135deg,#000000,#434343)', rating: 4.6, reviews: 3210 },
    { id: 'a13', brand: 'Logitech', name: 'MX Keys S', desc: 'Backlit · Bluetooth · Multi-device · Smart Actions', price: 12999, old: null, badge: 'New', emoji: '⌨️', img: 'images/accessories/a13.webp', bg: 'linear-gradient(135deg,#11998e,#38ef7d)', rating: 4.7, reviews: 3210 },
    { id: 'a14', brand: 'Xiaomi', name: 'Watch S4', desc: '1.43" AMOLED · SpO2 · GPS · Bluetooth Call · 15-Day Battery · 150+ Modes', price: 12999, old: 14999, badge: 'Sale', emoji: '⌚', img: 'images/accessories/a14.webp', bg: 'linear-gradient(135deg,#c33764,#1d2671)', rating: 4.6, reviews: 3450 },
    { id: 'a15', brand: 'Apple', name: 'AirTag (4 Pack)', desc: 'Precision Finding · Ultra Wideband · IP67 Water Resistant', price: 10999, old: 11999, badge: 'Hot', emoji: '🏷️', img: 'images/accessories/a15.webp', bg: 'linear-gradient(135deg,#d7d2cc,#304352)', rating: 4.9, reviews: 22300 },
    { id: 'a16', brand: 'Logitech', name: 'MX Master 3S', desc: '8K DPI · Silent Clicks · Bluetooth · Ergonomic', price: 9999, old: null, badge: 'Hot', emoji: '🖱️', img: 'images/accessories/a16.webp', bg: 'linear-gradient(135deg,#56ab2f,#a8e063)', rating: 4.8, reviews: 7123 },
    { id: 'a17', brand: 'JBL', name: 'Live Pro 2 TWS', desc: 'True ANC · 10hr · IPX5 · Smart Ambient', price: 8999, old: 12999, badge: 'Sale', emoji: '🎵', img: 'images/accessories/a17.webp', bg: 'linear-gradient(135deg,#f7797d,#FBD786)', rating: 4.6, reviews: 5670 },
    { id: 'a18', brand: 'Anker', name: 'Soundcore Q45', desc: '50mm Drivers · LDAC Hi-Res · 50hr Battery · ANC · Multi-point BT', price: 7999, old: 9999, badge: 'Sale', emoji: '🎧', img: 'images/accessories/a18.webp', bg: 'linear-gradient(135deg,#000428,#004e92)', rating: 4.7, reviews: 5670 },
    { id: 'a19', brand: 'JBL', name: 'Clip 5 Portable Speaker', desc: 'IP67 · 12hr Battery · Carabiner · Bold Sound', price: 5999, old: 6999, badge: 'Sale', emoji: '🔊', img: 'images/accessories/a19.webp', bg: 'linear-gradient(135deg,#FC5C7D,#6A3093)', rating: 4.6, reviews: 4320 },
    { id: 'a20', brand: 'Xiaomi', name: 'Smart Band 9 Pro', desc: '1.74" AMOLED · SpO2 · 21-Day Battery · GPS', price: 4999, old: 5999, badge: 'Sale', emoji: '⌚', img: 'images/accessories/a20.webp', bg: 'linear-gradient(135deg,#f953c6,#b91d73)', rating: 4.5, reviews: 8920 },
    { id: 'a21', brand: 'Xiaomi', name: 'Redmi Buds 6 Pro', desc: 'ANC 55dB · 38hr Total · LDAC · Dual Driver', price: 3999, old: 4999, badge: 'Sale', emoji: '🎵', img: 'images/accessories/a21.webp', bg: 'linear-gradient(135deg,#a18cd1,#fbc2eb)', rating: 4.5, reviews: 7890 },
  ],
  drones: [
    { id: 'd21', brand: 'DJI', name: 'Mavic 4 Pro Cine', desc: '100MP Hasselblad 6K/60fps · 360° Infinity Gimbal · 51-Min Flight · O4+', price: 289999, old: 315000, badge: 'New', emoji: '🚁', img: 'images/drones/d21.webp', bg: 'linear-gradient(135deg,#0b1326,#334155)', rating: 5.0, reviews: 530 },
    { id: 'd22', brand: 'DJI', name: 'Flip Fly More Combo', desc: 'Foldable Full-Coverage Prop Guards · 4K/60fps 1/1.3" CMOS · Palm Takeoff', price: 64999, old: 72999, badge: 'New', emoji: '🚁', img: 'images/drones/d22.webp', bg: 'linear-gradient(135deg,#1e293b,#0284c7)', rating: 4.8, reviews: 760 },
    { id: 'd1', brand: 'DJI', name: 'Mavic 3 Pro', desc: 'Triple-Camera System · 4/3 CMOS Hasselblad Camera · 43-Min Flight Time · 15km O3+ HD Video', price: 249999, old: 269999, badge: 'Sale', emoji: '🚁', img: 'images/drones/d-mavic.webp', bg: 'linear-gradient(135deg,#1f1c2c,#928dab)', rating: 4.9, reviews: 1240 },
    { id: 'd2', brand: 'DJI', name: 'Air 3S', desc: 'Dual 1" CMOS Primary Camera · 48MP HDR · 45-Min Flight · Omnidirectional Obstacle Sensing', price: 134999, old: 149999, badge: 'Sale', emoji: '🚁', img: 'images/drones/d-mavic.webp', bg: 'linear-gradient(135deg,#3a6186,#89253e)', rating: 4.8, reviews: 920 },
    { id: 'd3', brand: 'DJI', name: 'Avata 2', desc: 'FPV Drone · 1/1.3" CMOS Super-Wide 4K/60fps · 23-Min Flight · ACRO Tricks & Motion Controller', price: 119999, old: null, badge: 'Hot', emoji: '🚁', img: 'images/drones/d-fpv.webp', bg: 'linear-gradient(135deg,#2C3E50,#FD746C)', rating: 4.8, reviews: 645 },
    { id: 'd4', brand: 'DJI', name: 'Mini 4 Pro', desc: 'Under 249g Ultra-Light · Omnidirectional Sensing · 4K/60fps HDR True Vertical Shooting', price: 99999, old: null, badge: 'New', emoji: '🚁', img: 'images/drones/d-mini.webp', bg: 'linear-gradient(135deg,#FFAF7B,#D76D77)', rating: 4.8, reviews: 890 },
    { id: 'd5', brand: 'Autel', name: 'EVO Nano+', desc: '249g · 1/1.28" CMOS 50MP RYYB Color Array · PDAF+CDAF Autofocus · 28-Min Flight', price: 84999, old: 94999, badge: 'Hot', emoji: '🚁', img: 'images/drones/d-autel.webp', bg: 'linear-gradient(135deg,#eb3349,#f45c43)', rating: 4.7, reviews: 512 },
    { id: 'd6', brand: 'DJI', name: 'Inspire 3', desc: 'Full-Frame 8K Cinema Drone · ProRes RAW / CinemaDNG · RTK Centimeter-level Positioning', price: 999999, old: 1050000, badge: 'Hot', emoji: '🚁', img: 'images/drones/d-cinema.webp', bg: 'linear-gradient(135deg,#000000,#434343)', rating: 5.0, reviews: 180 },
    { id: 'd7', brand: 'Autel', name: 'EVO Lite+', desc: '6K 30fps Video · 1" CMOS Sensor · 40-Min Flight · Dynamic Track 2.1 · 12km Transmission', price: 149999, old: 164999, badge: 'Sale', emoji: '🚁', img: 'images/drones/d-autel.webp', bg: 'linear-gradient(135deg,#f857a6,#ff5858)', rating: 4.7, reviews: 340 },
    { id: 'd8', brand: 'Autel', name: 'EVO II Pro V3', desc: '6K 1" Sony Sensor · 12-bit A-Log · 360° Obstacle Avoidance · 42-Min Flight', price: 219999, old: 239999, badge: 'Sale', emoji: '🚁', img: 'images/drones/d-autel.webp', bg: 'linear-gradient(135deg,#4e54c8,#8f94fb)', rating: 4.8, reviews: 420 },
    { id: 'd9', brand: 'Skydio', name: 'Skydio 2+ Cinema Kit', desc: 'Autonomous 360° AI Tracking & Follow-Me · 4K60 HDR · KeyFrame Flight Paths', price: 189999, old: null, badge: 'Hot', emoji: '🚁', img: 'images/drones/d-consumer.webp', bg: 'linear-gradient(135deg,#0f2027,#203a43)', rating: 4.8, reviews: 290 },
    { id: 'd10', brand: 'DJI', name: 'Mini 3 Fly More Combo', desc: 'Under 249g · 4K HDR · 38-Min Battery · True Vertical Shooting · Level 5 Wind Resistance', price: 69999, old: 79999, badge: 'Sale', emoji: '🚁', img: 'images/drones/d-mini.webp', bg: 'linear-gradient(135deg,#11998e,#38ef7d)', rating: 4.7, reviews: 1450 },
    { id: 'd11', brand: 'DJI', name: 'Neo Compact Drone', desc: '135g Palm Takeoff & Landing · AI Subject Tracking · 4K Ultra-Stabilized Video', price: 27999, old: 32999, badge: 'New', emoji: '🚁', img: 'images/drones/d-mini.webp', bg: 'linear-gradient(135deg,#fc4a1a,#f7b733)', rating: 4.6, reviews: 830 },
    { id: 'd12', brand: 'Holy Stone', name: 'HS720G 2-Axis Gimbal', desc: '4K EIS Camera · 2-Axis Gimbal · Brushless Motor · GPS Auto Return · 26-Min Flight', price: 39999, old: 45999, badge: 'Sale', emoji: '🚁', img: 'images/drones/d-consumer.webp', bg: 'linear-gradient(135deg,#2980b9,#2c3e50)', rating: 4.4, reviews: 920 },
    { id: 'd13', brand: 'Holy Stone', name: 'HS175D 4K GPS Drone', desc: '4K Ultra HD Camera · GPS Assisted Flight · Optical Flow Positioning · 46-Min (2 Batteries)', price: 24999, old: 29999, badge: 'Sale', emoji: '🚁', img: 'images/drones/d-consumer.webp', bg: 'linear-gradient(135deg,#373b44,#4286f4)', rating: 4.3, reviews: 1120 },
    { id: 'd14', brand: 'Holy Stone', name: 'HS440 Foldable FPV', desc: '1080P HD Auto-Adjustable Camera · 20-Min Flight · Gravity Sensor · Voice Control', price: 14999, old: 17999, badge: 'Hot', emoji: '🚁', img: 'images/drones/d-consumer.webp', bg: 'linear-gradient(135deg,#8e2de2,#4a00e0)', rating: 4.3, reviews: 750 },
    { id: 'd15', brand: 'BetaFPV', name: 'Cetus Pro FPV Kit', desc: 'Ready to Fly FPV Drone · Includes VR02 FPV Goggles + LiteRadio 2 SE Transmitter', price: 34999, old: 39999, badge: 'Hot', emoji: '🚁', img: 'images/drones/d-fpv.webp', bg: 'linear-gradient(135deg,#ff416c,#ff4b2b)', rating: 4.7, reviews: 580 },
    { id: 'd16', brand: 'BetaFPV', name: 'Pavo20 Whoop Quadcopter', desc: 'HD Digital VTX Support · Pocket-Sized Cinematic Cinewhoop · Carbon Fiber Frame', price: 21999, old: null, badge: 'New', emoji: '🚁', img: 'images/drones/d-fpv.webp', bg: 'linear-gradient(135deg,#134e5e,#71b280)', rating: 4.6, reviews: 310 },
    { id: 'd17', brand: 'DJI', name: 'Mavic 3 Classic', desc: '4/3 CMOS Hasselblad 5.1K HD · 46-Min Flight Time · Omnidirectional Obstacle Sensing', price: 169999, old: 184999, badge: 'Sale', emoji: '🚁', img: 'images/drones/d-mavic.webp', bg: 'linear-gradient(135deg,#005aa7,#fffde4)', rating: 4.9, reviews: 840 },
    { id: 'd18', brand: 'DJI', name: 'Matrice 350 RTK', desc: 'Commercial Enterprise Grade · 55-Min Flight · IP55 Weatherproof · 2.7kg Payload Support', price: 849999, old: null, badge: 'Hot', emoji: '🚁', img: 'images/drones/d-cinema.webp', bg: 'linear-gradient(135deg,#141e30,#243b55)', rating: 5.0, reviews: 95 },
    { id: 'd19', brand: 'Autel', name: 'EVO Max 4T', desc: 'Triple Optical + Thermal + Night Vision Zoom · Autonomous Obstacle Avoidance · A-Mesh 1.0', price: 699999, old: null, badge: 'New', emoji: '🚁', img: 'images/drones/d-cinema.webp', bg: 'linear-gradient(135deg,#e65c00,#F9D423)', rating: 4.9, reviews: 110 },
    { id: 'd20', brand: 'DJI', name: 'FPV Combo 4K', desc: '140km/h High-Speed Racing Drone · 150° Super-Wide FOV 4K/60fps · Emergency Brake & Hover', price: 109999, old: 124999, badge: 'Sale', emoji: '🚁', img: 'images/drones/d-fpv.webp', bg: 'linear-gradient(135deg,#cc2b5e,#753a88)', rating: 4.7, reviews: 740 },
  ]
};

// Fast lookup index
const PRODUCT_INDEX = new Map();
const ALL_PRODUCTS_LIST = [];
Object.entries(PRODUCTS).forEach(([cat, items]) => {
  items.forEach(p => {
    const full = { ...p, category: cat };
    PRODUCT_INDEX.set(p.id, full);
    ALL_PRODUCTS_LIST.push(full);
  });
});

function getProductById(id) {
  return PRODUCT_INDEX.get(id) || null;
}

function getAllProducts() {
  return ALL_PRODUCTS_LIST;
}

// Promo codes supported across Exchange modal, Hyperdrive, and Checkout
const PROMO_CODES = {
  EXCHANGE15: { pct: 15, label: '15% Exchange Bonus' },
  SOHAN10:    { pct: 10, label: '10% Welcome Discount' },
  HYPER20:    { pct: 20, label: '20% Secret Hyperdrive Code' }
};

let activeCoupon = (() => {
  try {
    const c = (sessionStorage.getItem('st_coupon') || '').toUpperCase();
    return PROMO_CODES[c] ? c : '';
  } catch (e) {
    return '';
  }
})();

function setActiveCoupon(code) {
  const c = String(code || '').trim().toUpperCase();
  if (!c) {
    activeCoupon = '';
    try { sessionStorage.removeItem('st_coupon'); } catch (e) {}
    return true;
  }
  if (!PROMO_CODES[c]) return false;
  activeCoupon = c;
  try { sessionStorage.setItem('st_coupon', c); } catch (e) {}
  return true;
}

function computeDiscount(subtotal) {
  if (!activeCoupon || !PROMO_CODES[activeCoupon]) return { code: '', pct: 0, amount: 0, label: '' };
  const rule = PROMO_CODES[activeCoupon];
  return {
    code: activeCoupon,
    pct: rule.pct,
    label: rule.label,
    amount: Math.round(subtotal * (rule.pct / 100))
  };
}

// ===== CART (IndexedDB-powered via db.js) =====
let cart = [];

async function loadCart() {
  try {
    cart = await dbGetCart();
  } catch (e) {
    try { cart = JSON.parse(localStorage.getItem('st_cart') || '[]'); }
    catch (err) { cart = []; }
  }
  updateCartUI();
}

// Centralized body scroll lock (prevents stuck scroll when stacking/closing overlays)
function syncBodyScrollLock() {
  const anyOpen = [
    'cmdPaletteOverlay',
    'quickViewOverlay',
    'compareModalOverlay',
    'exchangeModal',
    'checkoutOverlay',
    'catSidebar',
    'cartDrawer',
    'wishlistDrawer'
  ].some(id => document.getElementById(id)?.classList.contains('open'));
  document.body.style.overflow = anyOpen ? 'hidden' : '';
}

async function buyNowHero(productId, sourceEvent = null) {
  const p = getProductById(productId);
  if (!p) return;
  await addToCart(p.id, p.price, p.emoji || '📱', sourceEvent);
  openCart();
}

async function addToCart(nameOrId, price, emoji = '🛍️', sourceEvent = null) {
  try {
    let product = getProductById(nameOrId);
    if (!product) {
      product = ALL_PRODUCTS_LIST.find(p => p.name === nameOrId) || null;
    }
    const productId = product ? product.id : nameOrId;
    const productName = product ? product.name : nameOrId;
    const productPrice = product ? product.price : (Number(price) || 0);
    const productEmoji = product ? (product.emoji || emoji) : emoji;

    // Single-point cloud sync is handled inside dbAddToCart
    await dbAddToCart(productId, productName, productPrice, productEmoji, 1, true);

    await loadCart();
    triggerFlyToCart(sourceEvent, product);
    bounceCartBadge();
    showToast('Added to cart ✓');
  } catch (e) {
    console.error('Add to cart error:', e);
    showToast('Could not add item to cart');
  }
}

async function removeFromCart(id) {
  try {
    await dbRemoveFromCart(id);
    await loadCart();
  } catch (e) {
    console.error('Remove from cart error:', e);
  }
}

async function changeQty(id, delta) {
  try {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    await dbUpdateCartQty(id, item.qty + delta);
    await loadCart();
  } catch (e) {
    console.error('Change qty error:', e);
  }
}

function bounceCartBadge() {
  const btn = document.getElementById('cartBtn');
  if (!btn) return;
  btn.classList.remove('cart-bounce');
  void btn.offsetWidth;
  btn.classList.add('cart-bounce');
}

function updateCartUI() {
  const count = cart.reduce((s, i) => s + (i.qty || 0), 0);
  const badge = document.getElementById('cartCount');
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }
  renderCartBody();
}

function createEmptyEl() {
  const div = document.createElement('div');
  div.className = 'cart-empty';
  div.id = 'cartEmpty';
  div.innerHTML = `<div class="empty-icon">🛍️</div><p>Your cart is empty</p><a href="${escapeHtml(getPagePath('mobiles.html'))}" class="btn btn-primary" onclick="closeCart()">Start Shopping</a>`;
  return div;
}

function renderCartBody() {
  const body = document.getElementById('cartBody');
  const empty = document.getElementById('cartEmpty');
  const footer = document.getElementById('cartFooter');
  if (!body) return;

  if (cart.length === 0) {
    const el = empty || createEmptyEl();
    el.style.display = 'block';
    body.innerHTML = '';
    body.appendChild(el);
    if (footer) footer.style.display = 'none';
    return;
  }
  if (empty) empty.style.display = 'none';

  let subtotal = 0, savings = 0;
  let html = '';
  cart.forEach(item => {
    const qty = item.qty || 1;
    const itemTotal = item.price * qty;
    subtotal += itemTotal;
    if (item.oldPrice) savings += (item.oldPrice - item.price) * qty;

    const safeName = escapeHtml(item.name);
    const safeBrand = escapeHtml(item.brand || '');
    const safeDesc = escapeHtml(item.desc || '');
    const safeId = escapeHtml(item.id);
    const iconContent = item.img
      ? `<img src="${escapeHtml(getAssetPath(item.img))}" alt="${safeName}" width="56" height="56" loading="lazy" decoding="async" />`
      : escapeHtml(item.emoji || '🛍️');

    html += `<div class="cart-item">
      <div class="cart-item-icon">${iconContent}</div>
      <div class="cart-item-info">
        ${safeBrand ? `<div class="cart-item-brand">${safeBrand}</div>` : ''}
        <div class="cart-item-name">${safeName}</div>
        ${safeDesc ? `<div class="cart-item-desc">${safeDesc}</div>` : ''}
        <div class="cart-item-bottom">
          <div>
            <span class="cart-item-price">৳ ${itemTotal.toLocaleString()}</span>
            ${item.oldPrice ? `<span class="cart-item-old">৳ ${(item.oldPrice * qty).toLocaleString()}</span>` : ''}
          </div>
          <div class="cart-qty-wrap">
            <button type="button" class="cart-qty-btn" onclick="changeQty('${safeId}',-1)" aria-label="Decrease quantity">−</button>
            <span class="cart-qty-val">${qty}</span>
            <button type="button" class="cart-qty-btn" onclick="changeQty('${safeId}',1)" aria-label="Increase quantity">+</button>
          </div>
        </div>
      </div>
      <button type="button" class="cart-item-remove" onclick="removeFromCart('${safeId}')" title="Remove" aria-label="Remove item">×</button>
    </div>`;
  });

  const promo = computeDiscount(subtotal);
  const discountedSub = Math.max(0, subtotal - promo.amount);
  const FREE_SHIP_THRESHOLD = 5000;
  const shipping = discountedSub >= FREE_SHIP_THRESHOLD ? 0 : 99;
  const total = discountedSub + shipping;
  const shipPct = Math.min(100, Math.round((discountedSub / FREE_SHIP_THRESHOLD) * 100));
  const shipRemaining = Math.max(0, FREE_SHIP_THRESHOLD - discountedSub);
  const shipUnlocked = shipping === 0;

  const shippingBar = `<div class="cart-shipping-bar ${shipUnlocked ? 'unlocked' : ''}">
    <div class="cart-shipping-text">${shipUnlocked ? '🎉 FREE Express Delivery unlocked!' : `🚚 Add <strong>৳ ${shipRemaining.toLocaleString()}</strong> more for FREE delivery`}</div>
    <div class="cart-shipping-track"><div class="cart-shipping-fill" style="width:${shipPct}%"></div></div>
  </div>`;

  const summaryHtml = `<div class="cart-summary">
    <div class="cart-summary-row"><span>Subtotal</span><span>৳ ${subtotal.toLocaleString()}</span></div>
    ${promo.amount > 0 ? `<div class="cart-summary-row savings"><span>Promo (${escapeHtml(promo.code)})</span><span>−৳ ${promo.amount.toLocaleString()}</span></div>` : ''}
    <div class="cart-summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Free ✓' : '৳ ' + shipping}</span></div>
    <div class="cart-summary-row total"><span>Total</span><span>৳ ${total.toLocaleString()}</span></div>
    ${savings > 0 ? `<div class="cart-savings-note">🎉 You save ৳ ${savings.toLocaleString()} on sale prices!</div>` : ''}
  </div>`;

  body.innerHTML = shippingBar + html + summaryHtml;
  const totalEl = document.getElementById('cartTotal');
  if (totalEl) totalEl.textContent = '৳ ' + total.toLocaleString();
  if (footer) footer.style.display = 'block';
}

function openCart() {
  closeWishlist();
  document.getElementById('cartDrawer')?.classList.add('open');
  document.getElementById('cartOverlay')?.classList.add('open');
  syncBodyScrollLock();
}
function closeCart() {
  document.getElementById('cartDrawer')?.classList.remove('open');
  document.getElementById('cartOverlay')?.classList.remove('open');
  syncBodyScrollLock();
}

// ===== CHECKOUT MODAL =====
let checkoutStep = 1;
let selectedPayment = 'cod';
let checkoutCustomerData = { name: '', phone: '', email: '', address: '', city: '', note: '' };
let lastPlacedOrder = null;
let isPlacingOrder = false;

function openCheckout() {
  closeCart();
  if (cart.length === 0) { showToast('Cart is empty!'); return; }
  checkoutStep = 1;
  selectedPayment = 'cod';
  isPlacingOrder = false;
  renderCheckoutStep();
  document.getElementById('checkoutOverlay')?.classList.add('open');
  syncBodyScrollLock();
}

function closeCheckout() {
  document.getElementById('checkoutOverlay')?.classList.remove('open');
  syncBodyScrollLock();
}

function nextStep() {
  if (isPlacingOrder) return;
  if (checkoutStep === 2 && !validateCustomerForm()) return;
  if (checkoutStep === 4) { closeCheckout(); loadCart(); return; }
  if (checkoutStep === 3) { placeOrder(); return; }
  checkoutStep++;
  renderCheckoutStep();
}

function prevStep() {
  if (isPlacingOrder || checkoutStep <= 1) return;
  checkoutStep--;
  renderCheckoutStep();
}

function selectPayment(method) {
  selectedPayment = method;
  document.querySelectorAll('.payment-option').forEach(el => {
    el.classList.toggle('selected', el.dataset.method === method);
  });
  renderPaymentDetails();
}

function applyCheckoutCoupon() {
  const input = document.getElementById('checkoutCouponInput');
  const code = (input?.value || '').trim().toUpperCase();
  if (!code) {
    setActiveCoupon('');
    showToast('Coupon cleared');
    renderCheckoutStep();
    renderCartBody();
    return;
  }
  if (setActiveCoupon(code)) {
    showToast(`🎉 ${code} applied (${PROMO_CODES[code].pct}% OFF)!`);
    renderCheckoutStep();
    renderCartBody();
  } else {
    showToast('Invalid code. Try EXCHANGE15 or SOHAN10');
  }
}

function clearCheckoutCoupon() {
  setActiveCoupon('');
  renderCheckoutStep();
  renderCartBody();
}

function validateCustomerForm() {
  const name = document.getElementById('custName')?.value.trim() || '';
  const phone = document.getElementById('custPhone')?.value.trim() || '';
  const email = document.getElementById('custEmail')?.value.trim() || '';
  const address = document.getElementById('custAddress')?.value.trim() || '';
  const city = document.getElementById('custCity')?.value.trim() || '';
  const note = document.getElementById('custNote')?.value.trim() || '';

  if (!name || !phone || !address) {
    showToast('Please fill in Name, Phone & Address');
    return false;
  }
  if (phone.replace(/[^0-9]/g, '').length < 10) {
    showToast('Please enter a valid phone number');
    return false;
  }
  checkoutCustomerData = { name, phone, email, address, city, note };
  return true;
}

function renderPaymentDetails() {
  const el = document.getElementById('paymentDetailsArea');
  if (!el) return;
  const details = {
    cod: `<p>💵 Pay when your order arrives at your doorstep.</p><p style="font-size:12px;color:var(--fg2);margin-top:4px">Our delivery agent will collect the payment.</p>`,
    bkash: `<p>Send Money to Merchant / Personal Number:</p><div class="pay-number">01905-867651</div><p style="margin-top:6px;font-size:11px;color:var(--fg2)">Use your Phone Number or Name as payment reference.</p>`,
    nagad: `<p>Send Money to Merchant / Personal Number:</p><div class="pay-number">01905-867651</div><p style="margin-top:6px;font-size:11px;color:var(--fg2)">Use your Phone Number or Name as payment reference.</p>`,
    card: `<p>💳 Card payment will be processed securely.</p><p style="font-size:12px;color:var(--fg2);margin-top:4px">Visa, MasterCard, and Amex accepted. Secure gateway link sent on placement.</p>`
  };
  el.innerHTML = `<div class="payment-details">${details[selectedPayment] || ''}</div>`;
}

async function renderCheckoutStep() {
  const body = document.getElementById('checkoutBody');
  const stepLabel = document.getElementById('stepLabel');
  const stepDots = document.querySelectorAll('.step-dot');
  const backBtn = document.getElementById('checkoutBack');
  const nextBtn = document.getElementById('checkoutNext');
  if (!body) return;

  stepDots.forEach((dot, i) => {
    dot.classList.remove('active', 'done');
    if (i + 1 === checkoutStep) dot.classList.add('active');
    else if (i + 1 < checkoutStep) dot.classList.add('done');
  });

  const labels = ['Review Order', 'Your Details', 'Payment', 'Confirmed!'];
  if (stepLabel) stepLabel.textContent = labels[checkoutStep - 1];
  if (backBtn) backBtn.style.display = checkoutStep <= 1 || checkoutStep === 4 ? 'none' : 'flex';
  if (nextBtn) {
    nextBtn.disabled = false;
    nextBtn.textContent = checkoutStep === 3 ? '✓ Place Order' : checkoutStep === 4 ? 'Done' : 'Continue';
  }

  if (checkoutStep === 1) {
    let subtotal = 0, savings = 0;
    let items = '';
    cart.forEach(item => {
      const qty = item.qty || 1;
      const t = item.price * qty;
      subtotal += t;
      if (item.oldPrice) savings += (item.oldPrice - item.price) * qty;
      const iconEl = item.img
        ? `<img src="${escapeHtml(getAssetPath(item.img))}" alt="${escapeHtml(item.name)}" width="48" height="48" decoding="async" />`
        : escapeHtml(item.emoji || '🛍️');
      items += `<div class="review-item">
        <div class="review-icon">${iconEl}</div>
        <div class="review-info">
          <div class="review-brand">${escapeHtml(item.brand || '')}</div>
          <div class="review-name">${escapeHtml(item.name)}</div>
        </div>
        <div class="review-right">
          <div class="review-price">৳ ${t.toLocaleString()}</div>
          <div class="review-qty">Qty: ${qty}</div>
        </div>
      </div>`;
    });
    const promo = computeDiscount(subtotal);
    const discountedSub = Math.max(0, subtotal - promo.amount);
    const shipping = discountedSub >= 5000 ? 0 : 99;
    const grandTotal = discountedSub + shipping;

    body.innerHTML = `<div class="checkout-step active">
      ${items}
      <div class="coupon-box">
        <input type="text" id="checkoutCouponInput" placeholder="Promo code (e.g. EXCHANGE15, SOHAN10)" value="${escapeHtml(activeCoupon)}" onkeydown="if(event.key==='Enter'){event.preventDefault();applyCheckoutCoupon();}" />
        <button type="button" class="btn btn-primary btn-coupon" onclick="applyCheckoutCoupon()">Apply</button>
        ${promo.code ? `<button type="button" class="btn-coupon-clear" onclick="clearCheckoutCoupon()" title="Remove coupon">✕</button>` : ''}
      </div>
      ${promo.code ? `<div class="coupon-applied-pill">🔥 <strong>${escapeHtml(promo.code)}</strong> active — ${escapeHtml(promo.label)} (−৳ ${promo.amount.toLocaleString()})</div>` : ''}
      <div class="review-totals">
        <div class="cart-summary-row"><span>Subtotal</span><span>৳ ${subtotal.toLocaleString()}</span></div>
        ${promo.amount > 0 ? `<div class="cart-summary-row savings"><span>Promo (${escapeHtml(promo.code)})</span><span>−৳ ${promo.amount.toLocaleString()}</span></div>` : ''}
        <div class="cart-summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Free ✓' : '৳ ' + shipping}</span></div>
        <div class="cart-summary-row total"><span>Total</span><span>৳ ${grandTotal.toLocaleString()}</span></div>
        ${savings > 0 ? `<div class="cart-savings-note">🎉 Includes ৳ ${savings.toLocaleString()} saved on sale prices!</div>` : ''}
      </div>
    </div>`;
  } else if (checkoutStep === 2) {
    let customer = null;
    const loggedInUser = (typeof API !== 'undefined' && API.isLoggedIn()) ? API.getUser() : null;
    if (!checkoutCustomerData.name && !checkoutCustomerData.phone) {
      if (loggedInUser) {
        customer = {
          name: loggedInUser.name || '',
          phone: loggedInUser.phone || '',
          email: loggedInUser.email || '',
          address: loggedInUser.address || '',
          city: loggedInUser.city || 'Dhaka'
        };
      } else {
        try { customer = await dbGetLastCustomer(); } catch (e) {}
      }
    }
    const initialName = escapeHtml(checkoutCustomerData.name || customer?.name || '');
    const initialPhone = escapeHtml(checkoutCustomerData.phone || customer?.phone || '');
    const initialEmail = escapeHtml(checkoutCustomerData.email || customer?.email || '');
    const initialAddress = escapeHtml(checkoutCustomerData.address || customer?.address || '');
    const initialCity = escapeHtml(checkoutCustomerData.city || customer?.city || 'Dhaka');
    const initialNote = escapeHtml(checkoutCustomerData.note || '');

    body.innerHTML = `<div class="checkout-step active">
      <div class="form-group">
        <label>Full Name *</label>
        <input type="text" id="custName" placeholder="Your full name" value="${initialName}" required>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Phone Number *</label>
          <input type="tel" id="custPhone" placeholder="01XXXXXXXXX" value="${initialPhone}" required>
        </div>
        <div class="form-group">
          <label>Email Address</label>
          <input type="email" id="custEmail" placeholder="you@email.com" value="${initialEmail}">
        </div>
      </div>
      <div class="form-group">
        <label>Delivery Address *</label>
        <input type="text" id="custAddress" placeholder="House, Road, Area, Ward" value="${initialAddress}" required>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>City</label>
          <input type="text" id="custCity" placeholder="Dhaka" value="${initialCity}">
        </div>
        <div class="form-group">
          <label>Delivery Note</label>
          <input type="text" id="custNote" placeholder="Special delivery instructions..." value="${initialNote}">
        </div>
      </div>
      ${customer && !checkoutCustomerData.name ? '<p class="form-hint" style="color:#10b981">✓ Auto-filled from your account / previous order</p>' : ''}
    </div>`;
  } else if (checkoutStep === 3) {
    body.innerHTML = `<div class="checkout-step active">
      <div class="payment-methods">
        <div class="payment-option ${selectedPayment === 'cod' ? 'selected' : ''}" data-method="cod" onclick="selectPayment('cod')">
          <div class="payment-icon">💵</div>
          <div class="payment-label">Cash on Delivery</div>
          <div class="payment-sub">Pay at doorstep</div>
        </div>
        <div class="payment-option ${selectedPayment === 'bkash' ? 'selected' : ''}" data-method="bkash" onclick="selectPayment('bkash')">
          <div class="payment-icon">📱</div>
          <div class="payment-label">bKash</div>
          <div class="payment-sub">Send Money</div>
        </div>
        <div class="payment-option ${selectedPayment === 'nagad' ? 'selected' : ''}" data-method="nagad" onclick="selectPayment('nagad')">
          <div class="payment-icon">📲</div>
          <div class="payment-label">Nagad</div>
          <div class="payment-sub">Send Money</div>
        </div>
        <div class="payment-option ${selectedPayment === 'card' ? 'selected' : ''}" data-method="card" onclick="selectPayment('card')">
          <div class="payment-icon">💳</div>
          <div class="payment-label">Credit / Debit Card</div>
          <div class="payment-sub">Visa · Mastercard</div>
        </div>
      </div>
      <div id="paymentDetailsArea"></div>
    </div>`;
    renderPaymentDetails();
  }
}

async function placeOrder() {
  if (isPlacingOrder) return;
  isPlacingOrder = true;

  const nextBtn = document.getElementById('checkoutNext');
  if (nextBtn) {
    nextBtn.disabled = true;
    nextBtn.textContent = 'Placing Order…';
  }

  try {
    const subtotal = cart.reduce((s, i) => s + (i.price * (i.qty || 1)), 0);
    const promo = computeDiscount(subtotal);
    const order = await dbCreateOrder(
      checkoutCustomerData,
      selectedPayment,
      promo.amount > 0 ? { code: promo.code, amount: promo.amount } : null
    );

    setActiveCoupon('');
    lastPlacedOrder = order;
    checkoutStep = 4;

    const body = document.getElementById('checkoutBody');
    const stepDots = document.querySelectorAll('.step-dot');
    const stepLabel = document.getElementById('stepLabel');
    const backBtn = document.getElementById('checkoutBack');

    stepDots.forEach((dot, i) => {
      dot.classList.remove('active', 'done');
      if (i + 1 === 4) dot.classList.add('active');
      else dot.classList.add('done');
    });
    if (stepLabel) stepLabel.textContent = 'Confirmed!';
    if (backBtn) backBtn.style.display = 'none';
    if (nextBtn) {
      nextBtn.disabled = false;
      nextBtn.textContent = 'Done';
    }

    const payNames = { cod: 'Cash on Delivery', bkash: 'bKash', nagad: 'Nagad', card: 'Credit/Debit Card' };
    let itemsSummaryHtml = '';
    order.items.forEach(it => {
      itemsSummaryHtml += `
        <div class="success-item-line">
          <span>${escapeHtml(it.name)} <span style="color:var(--fg2)">× ${it.qty}</span></span>
          <strong>৳ ${(it.price * it.qty).toLocaleString()}</strong>
        </div>`;
    });

    const safeCustName = escapeHtml(order.customer.name);
    const safeCustPhone = escapeHtml(order.customer.phone);
    const safeCustAddr = escapeHtml(order.customer.address);
    const safeCustCity = escapeHtml(order.customer.city);
    const safeOrderId = escapeHtml(order.orderId);
    const safePay = escapeHtml(payNames[order.paymentMethod] || order.paymentMethod);

    if (body) {
      body.innerHTML = `
        <div class="checkout-step active">
          <div class="order-success">
            <div class="success-icon-wrap">
              <div class="success-badge-pulse"></div>
              <div class="success-icon">🎉</div>
            </div>
            <div class="success-title">Order Confirmed!</div>
            <div class="success-sub">Thank you, <strong>${safeCustName}</strong>! Your order has been saved.</div>

            <div class="order-id-box">
              <div>
                <div class="order-id-label">Order ID</div>
                <div class="order-id-value">${safeOrderId}</div>
              </div>
              <button type="button" class="copy-id-btn" onclick="copyOrderId('${safeOrderId}')" title="Copy Order ID">📋 Copy</button>
            </div>

            <div class="success-actions">
              <button type="button" class="btn-receipt" onclick="printOrderReceipt('${safeOrderId}')">🖨️ Print Invoice</button>
              <button type="button" class="btn-receipt" onclick="shareOrderReceipt('${safeOrderId}')">📤 Share Receipt</button>
              <a href="${escapeHtml(getPagePath('orders.html'))}" class="btn-receipt" style="text-decoration:none">📦 View in Orders</a>
            </div>

            <div class="success-details">
              <h4>
                <span>🧾 Order Receipt</span>
                <span style="font-size:11px;color:#10b981;font-weight:600">● Payment: ${safePay}</span>
              </h4>
              <div class="success-details-row"><span>Customer:</span><strong>${safeCustName} (${safeCustPhone})</strong></div>
              <div class="success-details-row"><span>Delivery Address:</span><strong>${safeCustAddr}${safeCustCity && !String(order.customer.address || '').toLowerCase().includes(String(order.customer.city || '').toLowerCase()) ? ', ' + safeCustCity : ''}</strong></div>
              <div class="success-details-row"><span>Payment Method:</span><strong>${safePay}</strong></div>

              <div class="success-items-list">${itemsSummaryHtml}</div>

              <div class="success-details-row"><span>Subtotal:</span><span>৳ ${order.subtotal.toLocaleString()}</span></div>
              ${Number(order.discount || 0) > 0 ? `<div class="success-details-row" style="color:#10b981"><span>Promo Discount (${escapeHtml(order.couponCode || 'PROMO')}):</span><span>−৳ ${Number(order.discount).toLocaleString()}</span></div>` : ''}
              <div class="success-details-row"><span>Shipping:</span><span>${order.shipping === 0 ? 'Free ✓' : '৳ ' + order.shipping}</span></div>
              <div class="success-details-row" style="font-size:14px;font-weight:700;color:var(--fg);margin-top:6px;padding-top:6px;border-top:1px solid var(--border-color)">
                <span>Grand Total:</span><strong style="color:var(--accent)">৳ ${order.total.toLocaleString()}</strong>
              </div>
              ${Number(order.savings || 0) > 0 ? `<div class="cart-savings-note">🎉 Total Savings (incl. product deals): ৳ ${Number(order.savings).toLocaleString()}</div>` : ''}
            </div>
          </div>
        </div>`;
    }

    await loadCart();
    showToast('🎉 Order ' + order.orderId + ' placed successfully!');
  } catch (e) {
    showToast('Error placing order: ' + e.message);
    console.error('Order error:', e);
    if (nextBtn) {
      nextBtn.disabled = false;
      nextBtn.textContent = '✓ Place Order';
    }
  } finally {
    isPlacingOrder = false;
  }
}

// ===== PRINT INVOICE & RECEIPT =====
async function printOrderReceipt(orderId) {
  let order = lastPlacedOrder;
  if (!order || order.orderId !== orderId) {
    try { order = await dbGetOrder(orderId); } catch (e) {}
  }
  if (!order) { showToast('Order not found'); return; }

  const payNames = { cod: 'Cash on Delivery', bkash: 'bKash', nagad: 'Nagad', card: 'Credit/Debit Card' };
  const dateStr = new Date(order.createdAt).toLocaleString();
  const safeOrderId = escapeHtml(order.orderId);
  const safeName = escapeHtml(order.customer.name);
  const safePhone = escapeHtml(order.customer.phone);
  const safeEmail = order.customer.email ? `Email: ${escapeHtml(order.customer.email)}<br>` : '';
  const safeAddr = escapeHtml(order.customer.address) + (order.customer.city && !String(order.customer.address || '').toLowerCase().includes(String(order.customer.city).toLowerCase()) ? ', ' + escapeHtml(order.customer.city) : '');
  const safeNote = order.customer.note ? `Note: ${escapeHtml(order.customer.note)}` : '';
  const safePay = escapeHtml(payNames[order.paymentMethod] || order.paymentMethod);

  let itemRows = '';
  (order.items || []).forEach((it, i) => {
    itemRows += `
      <tr style="border-bottom:1px solid #eee;">
        <td style="padding:10px 8px;">${i + 1}</td>
        <td style="padding:10px 8px;"><strong>${escapeHtml(it.name)}</strong><br><small style="color:#666">${escapeHtml(it.brand || '')}</small></td>
        <td style="padding:10px 8px;text-align:center;">${it.qty}</td>
        <td style="padding:10px 8px;text-align:right;">৳ ${Number(it.price).toLocaleString()}</td>
        <td style="padding:10px 8px;text-align:right;">৳ ${(Number(it.price) * Number(it.qty)).toLocaleString()}</td>
      </tr>`;
  });

  const printWindow = window.open('', '_blank');
  if (!printWindow) { window.print(); return; }

  printWindow.document.write(`<!DOCTYPE html>
    <html>
    <head>
      <title>Invoice – ${safeOrderId} – SOHAN TECH</title>
      <style>
        body{font-family:'Segoe UI',sans-serif;margin:0;padding:30px;color:#222;}
        .header{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #6366f1;padding-bottom:16px;margin-bottom:24px;}
        .brand{font-size:26px;font-weight:900;color:#1d1d1f;letter-spacing:-1px;}
        .brand span{color:#6366f1;}
        .order-title{font-size:18px;font-weight:700;color:#6366f1;margin-bottom:4px;}
        .info-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:24px;font-size:14px;line-height:1.6;}
        table{width:100%;border-collapse:collapse;margin-bottom:24px;font-size:14px;}
        th{background:#f5f5f7;padding:10px 8px;text-align:left;font-weight:700;}
        .totals{width:280px;margin-left:auto;font-size:14px;line-height:1.8;}
        .totals-row{display:flex;justify-content:space-between;}
        .grand-total{font-size:17px;font-weight:800;color:#6366f1;border-top:2px solid #222;padding-top:6px;margin-top:6px;}
        .footer{text-align:center;font-size:12px;color:#888;margin-top:40px;border-top:1px solid #eee;padding-top:16px;}
      </style>
    </head>
    <body>
      <div class="header">
        <div class="brand">SOHAN <span>TECH</span></div>
        <div style="text-align:right">
          <div class="order-title">INVOICE &amp; RECEIPT</div>
          <div style="font-size:13px;color:#555">Order: <strong>${safeOrderId}</strong></div>
          <div style="font-size:12px;color:#888">${escapeHtml(dateStr)}</div>
        </div>
      </div>
      <div class="info-grid">
        <div>
          <strong>Billed &amp; Shipped To:</strong><br>
          ${safeName}<br>
          Phone: ${safePhone}<br>
          ${safeEmail}
          ${safeAddr}
        </div>
        <div style="text-align:right">
          <strong>Order Details:</strong><br>
          Payment: <strong>${safePay}</strong><br>
          ${safeNote}
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th style="width:40px;">#</th>
            <th>Item Description</th>
            <th style="text-align:center;width:60px;">Qty</th>
            <th style="text-align:right;width:100px;">Unit Price</th>
            <th style="text-align:right;width:110px;">Total</th>
          </tr>
        </thead>
        <tbody>${itemRows}</tbody>
      </table>
      <div class="totals">
        <div class="totals-row"><span>Subtotal:</span><span>৳ ${Number(order.subtotal).toLocaleString()}</span></div>
        ${Number(order.discount || 0) > 0 ? `<div class="totals-row" style="color:#10b981"><span>Promo (${escapeHtml(order.couponCode || 'PROMO')}):</span><span>−৳ ${Number(order.discount).toLocaleString()}</span></div>` : ''}
        <div class="totals-row"><span>Shipping:</span><span>${order.shipping === 0 ? 'FREE' : '৳ ' + order.shipping}</span></div>
        <div class="totals-row grand-total"><span>Grand Total:</span><span>৳ ${Number(order.total).toLocaleString()}</span></div>
        ${Number(order.savings || 0) > 0 ? `<div style="margin-top:8px;font-size:12px;color:#059669;text-align:right;font-weight:600;">Total Savings (incl. product deals): ৳ ${Number(order.savings).toLocaleString()}</div>` : ''}
      </div>
      <div class="footer">Thank you for purchasing with SOHAN TECH • sohanahamed884@gmail.com • +880 1905-867651</div>
      <script>window.onload = function() { window.print(); }<\/script>
    </body>
    </html>`);
  printWindow.document.close();
}

// ===== SHARE / COPY RECEIPT =====
async function shareOrderReceipt(orderId) {
  let order = lastPlacedOrder;
  if (!order || order.orderId !== orderId) {
    try { order = await dbGetOrder(orderId); } catch (e) {}
  }
  if (!order) { showToast('Order not found'); return; }

  const payLabel = { bkash: 'bKash', nagad: 'Nagad', card: 'Card', cod: 'Cash on Delivery' }[order.paymentMethod] || order.paymentMethod;
  const textSummary = `🛍️ SOHAN TECH Order Receipt\nOrder ID: ${order.orderId}\nCustomer: ${order.customer.name}\nTotal: ৳ ${Number(order.total).toLocaleString()}\nItems: ${(order.items || []).map(i => i.name + ' (x' + i.qty + ')').join(', ')}\nDelivery: ${order.customer.address}\nPayment: ${payLabel}`;

  if (navigator.share) {
    try {
      await navigator.share({ title: `SOHAN TECH Order ${order.orderId}`, text: textSummary });
      showToast('Receipt shared ✓');
      return;
    } catch (err) {}
  }

  navigator.clipboard?.writeText(textSummary)
    .then(() => showToast('Receipt copied to clipboard ✓'))
    .catch(() => showToast('Order ID: ' + order.orderId));
}

function copyOrderId(orderId) {
  navigator.clipboard?.writeText(orderId)
    .then(() => showToast('Order ID copied to clipboard ✓'))
    .catch(() => showToast('Order ID: ' + orderId));
}

// ===== TOAST (with timer reset so overlapping toasts never cut off early) =====
let _toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  clearTimeout(_toastTimer);
  t.textContent = msg;
  t.classList.add('show');
  _toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

// ===== WISHLIST (Single source of truth across all pages) =====
function getWishlist() {
  try { return JSON.parse(localStorage.getItem('st_wishlist') || '[]'); }
  catch (e) { return []; }
}

function saveWishlistData(list) {
  try { localStorage.setItem('st_wishlist', JSON.stringify(list)); } catch (e) {}
}

function isInWishlist(productId) {
  return getWishlist().some(w => w.id === productId);
}

function syncCardWishlistButtons(productId) {
  const active = isInWishlist(productId);
  document.querySelectorAll(`.card-wish-btn[data-id="${productId}"]`).forEach(btn => {
    btn.classList.toggle('active', active);
    btn.innerHTML = active ? '❤️' : '♡';
    btn.title = active ? 'Remove from Wishlist' : 'Add to Wishlist';
  });
  if (productId === 'm6') {
    const naBtn = document.getElementById('naWishlistBtn');
    if (naBtn) {
      naBtn.textContent = active ? '❤️ In Wishlist' : '♡ Wishlist';
      naBtn.classList.toggle('active', active);
    }
  }
}

function syncWishlistNavBadge() {
  const count = getWishlist().length;
  const badge = document.getElementById('wishlistCountBadge');
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }
}

function addToWishlist(productId) {
  const product = getProductById(productId) || ALL_PRODUCTS_LIST.find(p => p.name === productId);
  if (!product) return;
  const wishlist = getWishlist();
  if (wishlist.some(w => w.id === product.id)) {
    showToast('Already in wishlist ❤️');
    return;
  }
  wishlist.push({
    id: product.id,
    name: product.name,
    price: product.price,
    emoji: product.emoji || '🛍️',
    img: product.img || null,
    brand: product.brand || '',
    addedAt: new Date().toISOString()
  });
  saveWishlistData(wishlist);
  syncCardWishlistButtons(product.id);
  syncWishlistNavBadge();
  renderWishlistDrawer();
  if (typeof updateWishlistBadge === 'function') updateWishlistBadge();
  if (typeof addActivity === 'function') addActivity('cart', `Added ${product.name} to wishlist`);
  showToast('Added to wishlist ❤️');
}

function removeFromWishlist(productId) {
  const wishlist = getWishlist().filter(w => w.id !== productId);
  saveWishlistData(wishlist);
  syncCardWishlistButtons(productId);
  syncWishlistNavBadge();
  renderWishlistDrawer();
  if (typeof renderWishlist === 'function') renderWishlist();
  if (typeof updateWishlistBadge === 'function') updateWishlistBadge();
  showToast('Removed from wishlist');
}

// ===== GUEST-ACCESSIBLE WISHLIST DRAWER =====
function ensureWishlistDrawer() {
  let overlay = document.getElementById('wishlistOverlay');
  let drawer = document.getElementById('wishlistDrawer');
  if (overlay && drawer) return { overlay, drawer };

  overlay = document.createElement('div');
  overlay.className = 'wishlist-overlay';
  overlay.id = 'wishlistOverlay';
  overlay.addEventListener('click', closeWishlist);
  document.body.appendChild(overlay);

  drawer = document.createElement('aside');
  drawer.className = 'wishlist-drawer';
  drawer.id = 'wishlistDrawer';
  drawer.setAttribute('aria-label', 'Wishlist');
  drawer.innerHTML = `
    <div class="cart-header">
      <h3>❤️ Saved Wishlist</h3>
      <button type="button" class="cart-close" id="wishlistCloseBtn" aria-label="Close wishlist">✕</button>
    </div>
    <div class="cart-body" id="wishlistDrawerBody"></div>
    <div class="cart-footer" id="wishlistDrawerFooter" style="display:none">
      <button type="button" class="btn btn-primary full-btn" onclick="moveAllWishlistToCart()">Move All to Cart 🛒</button>
    </div>`;
  document.body.appendChild(drawer);
  document.getElementById('wishlistCloseBtn')?.addEventListener('click', closeWishlist);
  return { overlay, drawer };
}

function renderWishlistDrawer() {
  const body = document.getElementById('wishlistDrawerBody');
  const footer = document.getElementById('wishlistDrawerFooter');
  if (!body) return;
  const list = getWishlist();
  if (list.length === 0) {
    body.innerHTML = `<div class="cart-empty">
      <div class="empty-icon">❤️</div>
      <p>Your wishlist is empty</p>
      <a href="${escapeHtml(getPagePath('mobiles.html'))}" class="btn btn-primary" onclick="closeWishlist()">Explore Products</a>
    </div>`;
    if (footer) footer.style.display = 'none';
    return;
  }

  body.innerHTML = list.map(w => {
    const safeId = escapeHtml(w.id);
    const safeName = escapeHtml(w.name);
    const safeBrand = escapeHtml(w.brand || '');
    const safeEmoji = escapeHtml(w.emoji || '🛍️');
    const thumb = w.img
      ? `<img src="${escapeHtml(getAssetPath(w.img))}" alt="${safeName}" width="56" height="56" loading="lazy" decoding="async" />`
      : safeEmoji;
    return `<div class="wish-drawer-item">
      <div class="cart-item-icon" onclick="closeWishlist();openQuickView('${safeId}')" style="cursor:pointer">${thumb}</div>
      <div class="cart-item-info" onclick="closeWishlist();openQuickView('${safeId}')" style="cursor:pointer">
        ${safeBrand ? `<div class="cart-item-brand">${safeBrand}</div>` : ''}
        <div class="cart-item-name">${safeName}</div>
        <div class="cart-item-price">৳ ${Number(w.price || 0).toLocaleString()}</div>
      </div>
      <div class="wish-drawer-actions">
        <button type="button" class="add-btn" onclick="addToCart('${safeId}',${Number(w.price) || 0},'${safeEmoji}',event)" title="Add to cart" aria-label="Add ${safeName} to cart">+</button>
        <button type="button" class="cart-item-remove" onclick="removeFromWishlist('${safeId}')" title="Remove" aria-label="Remove from wishlist">×</button>
      </div>
    </div>`;
  }).join('');
  if (footer) footer.style.display = 'block';
}

function openWishlist() {
  closeCart();
  const { overlay, drawer } = ensureWishlistDrawer();
  renderWishlistDrawer();
  overlay.classList.add('open');
  drawer.classList.add('open');
  syncBodyScrollLock();
}

function closeWishlist() {
  document.getElementById('wishlistOverlay')?.classList.remove('open');
  document.getElementById('wishlistDrawer')?.classList.remove('open');
  syncBodyScrollLock();
}

async function moveAllWishlistToCart() {
  const list = getWishlist();
  if (list.length === 0) return;
  for (const w of list) {
    await dbAddToCart(w.id, w.name, w.price, w.emoji || '🛍️', 1, true);
  }
  await loadCart();
  closeWishlist();
  openCart();
  showToast(`Moved ${list.length} item(s) to cart ✓`);
}

function toggleWishlist(productId, btn) {
  if (isInWishlist(productId)) {
    removeFromWishlist(productId);
    if (btn && btn.id === 'naWishlistBtn') {
      btn.textContent = '♡ Wishlist';
      btn.classList.remove('active');
    }
  } else {
    addToWishlist(productId);
    if (btn && btn.id === 'naWishlistBtn') {
      btn.textContent = '❤️ In Wishlist';
      btn.classList.add('active');
    }
  }
}

// ===== COMPARE MATRIX (Up to 3 products, persisted in sessionStorage) =====
function getCompareList() {
  try {
    const raw = JSON.parse(sessionStorage.getItem('st_compare') || '[]');
    return Array.isArray(raw) ? raw.filter(id => PRODUCT_INDEX.has(id)).slice(0, 3) : [];
  } catch (e) {
    return [];
  }
}

function saveCompareList(list) {
  try { sessionStorage.setItem('st_compare', JSON.stringify(list.slice(0, 3))); } catch (e) {}
}

function isInCompare(productId) {
  return getCompareList().includes(productId);
}

function toggleCompare(productId) {
  const list = getCompareList();
  const idx = list.indexOf(productId);
  if (idx >= 0) {
    list.splice(idx, 1);
    showToast('Removed from compare');
  } else {
    if (list.length >= 3) {
      showToast('Max 3 products can be compared at once');
      return;
    }
    list.push(productId);
    const p = getProductById(productId);
    showToast(`Added ${p ? p.name : 'item'} to VS Compare (${list.length}/3)`);
  }
  saveCompareList(list);
  syncCompareButtons();
  renderCompareDock();
}

function clearCompare() {
  saveCompareList([]);
  syncCompareButtons();
  renderCompareDock();
  closeCompareModal();
}

function syncCompareButtons() {
  const list = getCompareList();
  document.querySelectorAll('.card-compare-btn').forEach(btn => {
    const active = list.includes(btn.dataset.id);
    btn.classList.toggle('active', active);
    btn.title = active ? 'Remove from Compare' : 'Compare product';
  });
}

function renderCompareDock() {
  let dock = document.getElementById('compareDock');
  const list = getCompareList();
  if (list.length === 0) {
    if (dock) dock.classList.remove('visible');
    return;
  }
  if (!dock) {
    dock = document.createElement('div');
    dock.id = 'compareDock';
    dock.className = 'compare-dock';
    document.body.appendChild(dock);
  }
  const thumbs = list.map(id => {
    const p = getProductById(id);
    if (!p) return '';
    return `<div class="cd-chip" title="${escapeHtml(p.name)}">
      <img src="${escapeHtml(getAssetPath(p.img))}" alt="${escapeHtml(p.name)}" width="36" height="36" decoding="async" />
      <button type="button" onclick="toggleCompare('${escapeHtml(id)}')" aria-label="Remove">×</button>
    </div>`;
  }).join('');

  dock.innerHTML = `
    <div class="cd-label">VS</div>
    <div class="cd-items">${thumbs}</div>
    <button type="button" class="btn btn-primary cd-open-btn" onclick="openCompareModal()">Compare (${list.length}/3)</button>
    <button type="button" class="cd-clear-btn" onclick="clearCompare()" title="Clear all" aria-label="Clear compare">✕</button>`;
  dock.classList.add('visible');
}

function openCompareModal() {
  const list = getCompareList();
  if (list.length === 0) { showToast('Add products using ⇄ to compare'); return; }
  const items = list.map(id => getProductById(id)).filter(Boolean);
  if (items.length === 0) return;

  let overlay = document.getElementById('compareModalOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'compareModalOverlay';
    overlay.className = 'compare-modal-overlay';
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeCompareModal(); });
    document.body.appendChild(overlay);
  }

  const minPrice = Math.min(...items.map(i => i.price));
  const maxRating = Math.max(...items.map(i => i.rating));
  const discounts = items.map(i => i.old ? Math.round((1 - i.price / i.old) * 100) : 0);
  const maxDiscount = Math.max(...discounts);

  const cols = items.map((p, idx) => {
    const specs = String(p.desc || '').split('·').map(s => s.trim()).filter(Boolean);
    const disc = discounts[idx];
    const badges = [];
    if (items.length > 1 && p.price === minPrice) badges.push('<span class="cm-crown price">👑 Best Price</span>');
    if (items.length > 1 && p.rating === maxRating) badges.push('<span class="cm-crown rating">⭐ Top Rated</span>');
    if (items.length > 1 && maxDiscount > 0 && disc === maxDiscount) badges.push(`<span class="cm-crown disc">🔥 -${disc}% Deal</span>`);

    return `<div class="cm-col">
      <button type="button" class="cm-remove" onclick="toggleCompare('${escapeHtml(p.id)}'); if(getCompareList().length>0){openCompareModal();}else{closeCompareModal();}" aria-label="Remove">×</button>
      <div class="cm-img-wrap">
        <img src="${escapeHtml(getAssetPath(p.img))}" alt="${escapeHtml(p.name)}" width="140" height="140" decoding="async" />
      </div>
      <div class="cm-brand">${escapeHtml(p.brand)}</div>
      <div class="cm-name">${escapeHtml(p.name)}</div>
      <div class="cm-crowns">${badges.join('')}</div>
      <div class="cm-price">৳ ${p.price.toLocaleString()}</div>
      ${p.old ? `<div class="cm-old">৳ ${p.old.toLocaleString()} (−${disc}%)</div>` : '<div class="cm-old">&nbsp;</div>'}
      <div class="cm-rating"><span class="stars">${renderStars(p.rating)}</span> <span>${p.rating} (${p.reviews.toLocaleString()})</span></div>
      <div class="cm-specs">
        ${specs.map(s => `<span class="spec-chip">${escapeHtml(s)}</span>`).join('')}
      </div>
      <button type="button" class="btn btn-primary full-btn" onclick="addToCart('${escapeHtml(p.id)}',${p.price},'${escapeHtml(p.emoji || '🛍️')}',event)">Add to Cart</button>
    </div>`;
  }).join('');

  overlay.innerHTML = `
    <div class="compare-modal-box">
      <div class="cm-header">
        <div>
          <h3>⚔️ VS Spec Battle Matrix</h3>
          <p>Side-by-side comparison — crowns highlight category winners</p>
        </div>
        <button type="button" class="qv-close" onclick="closeCompareModal()" aria-label="Close">×</button>
      </div>
      <div class="cm-grid cols-${items.length}">${cols}</div>
    </div>`;
  overlay.classList.add('open');
  syncBodyScrollLock();
}

function closeCompareModal() {
  const overlay = document.getElementById('compareModalOverlay');
  if (overlay) overlay.classList.remove('open');
  syncBodyScrollLock();
}

// ===== 360° QUICK-VIEW MODAL + 0% EMI CALCULATOR =====
let qvCurrentProduct = null;
let qvEmiMonths = 6;

function openQuickView(productId) {
  const p = getProductById(productId);
  if (!p) return;
  qvCurrentProduct = p;
  qvEmiMonths = 6;

  let overlay = document.getElementById('quickViewOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'quickViewOverlay';
    overlay.className = 'qv-overlay';
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeQuickView(); });
    document.body.appendChild(overlay);
  }

  const specs = String(p.desc || '').split('·').map(s => s.trim()).filter(Boolean);
  const disc = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
  const wished = isInWishlist(p.id);
  const compared = isInCompare(p.id);

  overlay.innerHTML = `
    <div class="qv-box">
      <button type="button" class="qv-close" onclick="closeQuickView()" aria-label="Close">×</button>
      <div class="qv-grid">
        <div class="qv-stage" id="qvStage">
          ${p.badge ? `<span class="product-badge ${escapeHtml(p.badge.toLowerCase())}">${escapeHtml(p.badge)}</span>` : ''}
          <img src="${escapeHtml(getAssetPath(p.img))}" alt="${escapeHtml(p.name)}" id="qvImg" width="320" height="320" decoding="async" />
          <div class="qv-stage-hint">Move cursor to inspect</div>
        </div>
        <div class="qv-info">
          <div class="qv-brand">${escapeHtml(p.brand)} · ${escapeHtml(p.category)}</div>
          <h2 class="qv-name">${escapeHtml(p.name)}</h2>
          <div class="qv-rating"><span class="stars">${renderStars(p.rating)}</span> <strong>${p.rating}</strong> <span>(${p.reviews.toLocaleString()} reviews)</span></div>
          <div class="qv-price-row">
            <span class="qv-price">৳ ${p.price.toLocaleString()}</span>
            ${p.old ? `<span class="qv-old">৳ ${p.old.toLocaleString()}</span><span class="qv-disc">-${disc}%</span>` : ''}
          </div>
          <div class="qv-specs">
            ${specs.map(s => `<span class="spec-chip">${escapeHtml(s)}</span>`).join('')}
          </div>
          <div class="qv-emi-box">
            <div class="qv-emi-top">
              <span>💳 0% EMI Plan</span>
              <strong id="qvEmiMonthly">৳ ${Math.ceil(p.price / qvEmiMonths).toLocaleString()}/mo</strong>
            </div>
            <div class="qv-emi-pills">
              <button type="button" class="emi-pill" data-mo="3" onclick="setQvEmi(3)">3 Months</button>
              <button type="button" class="emi-pill active" data-mo="6" onclick="setQvEmi(6)">6 Months</button>
              <button type="button" class="emi-pill" data-mo="12" onclick="setQvEmi(12)">12 Months</button>
            </div>
          </div>
          <div class="qv-actions">
            <button type="button" class="btn btn-primary qv-add-btn" onclick="addToCart('${escapeHtml(p.id)}',${p.price},'${escapeHtml(p.emoji || '🛍️')}',event)">Add to Cart</button>
            <button type="button" class="btn qv-buy-btn" onclick="quickBuyNow('${escapeHtml(p.id)}')">Buy Now ⚡</button>
          </div>
          <div class="qv-secondary-actions">
            <button type="button" class="qv-sec-btn ${wished ? 'active' : ''}" id="qvWishBtn" onclick="toggleWishlist('${escapeHtml(p.id)}'); this.classList.toggle('active', isInWishlist('${escapeHtml(p.id)}')); this.textContent = isInWishlist('${escapeHtml(p.id)}') ? '❤️ Saved in Wishlist' : '♡ Save to Wishlist';">${wished ? '❤️ Saved in Wishlist' : '♡ Save to Wishlist'}</button>
            <button type="button" class="qv-sec-btn ${compared ? 'active' : ''}" id="qvCmpBtn" onclick="toggleCompare('${escapeHtml(p.id)}'); this.classList.toggle('active', isInCompare('${escapeHtml(p.id)}')); this.textContent = isInCompare('${escapeHtml(p.id)}') ? '⇄ Added to Compare' : '⇄ Compare VS';">${compared ? '⇄ Added to Compare' : '⇄ Compare VS'}</button>
          </div>
        </div>
      </div>
    </div>`;

  // Smooth cursor zoom on stage
  const stage = document.getElementById('qvStage');
  const img = document.getElementById('qvImg');
  if (stage && img) {
    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * 100;
      const py = ((e.clientY - r.top) / r.height) * 100;
      img.style.transformOrigin = `${px}% ${py}%`;
      img.style.transform = 'scale(1.45)';
    });
    stage.addEventListener('pointerleave', () => {
      img.style.transformOrigin = 'center center';
      img.style.transform = 'scale(1)';
    });
  }

  overlay.classList.add('open');
  syncBodyScrollLock();
}

function setQvEmi(months) {
  if (!qvCurrentProduct) return;
  qvEmiMonths = months;
  const el = document.getElementById('qvEmiMonthly');
  if (el) el.textContent = `৳ ${Math.ceil(qvCurrentProduct.price / months).toLocaleString()}/mo`;
  document.querySelectorAll('.emi-pill').forEach(b => {
    b.classList.toggle('active', parseInt(b.dataset.mo, 10) === months);
  });
}

async function quickBuyNow(productId) {
  const p = getProductById(productId);
  if (!p) return;
  await addToCart(p.id, p.price, p.emoji || '🛍️');
  closeQuickView();
  openCheckout();
}

function closeQuickView() {
  const overlay = document.getElementById('quickViewOverlay');
  if (overlay) overlay.classList.remove('open');
  syncBodyScrollLock();
}

// ===== RENDER PRODUCTS =====
function renderStars(rating) {
  const fullStars = Math.round(Number(rating) || 0);
  const clamped = Math.max(0, Math.min(5, fullStars));
  return '★'.repeat(clamped) + '☆'.repeat(5 - clamped);
}

function renderProducts(data, containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const wishlistSet = new Set(getWishlist().map(w => w.id));
  const compareSet = new Set(getCompareList());

  el.innerHTML = data.map(p => {
    const safeId = escapeHtml(p.id);
    const safeName = escapeHtml(p.name);
    const safeBrand = escapeHtml(p.brand);
    const safeDesc = escapeHtml(p.desc);
    const safeEmoji = escapeHtml(p.emoji || '🛍️');
    const safeBadge = escapeHtml(p.badge || '');
    const wished = wishlistSet.has(p.id);
    const compared = compareSet.has(p.id);
    const imgHtml = p.img
      ? `<img src="${escapeHtml(getAssetPath(p.img))}" alt="${safeName}" class="product-thumb-img" width="260" height="204" loading="lazy" decoding="async" onerror="this.onerror=null;this.style.display='none';this.nextElementSibling.style.display='flex'" /><div class="prod-icon prod-icon-fallback" style="display:none">${safeEmoji}</div>`
      : `<div class="prod-icon">${safeEmoji}</div>`;

    return `
      <div class="product-card" id="card-${safeId}" data-product-id="${safeId}" onclick="openQuickView('${safeId}')">
        <div class="product-img">
          ${safeBadge ? `<div class="product-badge ${safeBadge.toLowerCase()}">${safeBadge}</div>` : ''}
          <div class="card-quick-actions" onclick="event.stopPropagation()">
            <button type="button" class="card-qa-btn card-wish-btn ${wished ? 'active' : ''}" data-id="${safeId}" onclick="toggleWishlist('${safeId}')" title="${wished ? 'Remove from Wishlist' : 'Add to Wishlist'}" aria-label="Toggle wishlist">${wished ? '❤️' : '♡'}</button>
            <button type="button" class="card-qa-btn card-compare-btn ${compared ? 'active' : ''}" data-id="${safeId}" onclick="toggleCompare('${safeId}')" title="${compared ? 'Remove from Compare' : 'Compare product'}" aria-label="Toggle compare">⇄</button>
          </div>
          ${imgHtml}
        </div>
        <div class="product-info">
          <div class="product-brand">${safeBrand}</div>
          <div class="product-name">${safeName}</div>
          <div class="rating">
            <span class="stars">${renderStars(p.rating)}</span>
            <span class="rating-count">(${p.reviews.toLocaleString()})</span>
          </div>
          <div class="product-desc">${safeDesc}</div>
          <div class="product-footer">
            <div class="product-prices">
              <div class="product-price">৳ ${p.price.toLocaleString()}</div>
              ${p.old ? `<div class="product-old-price">৳ ${p.old.toLocaleString()}</div>` : ''}
            </div>
            <button type="button" class="add-btn" onclick="event.stopPropagation();addToCart('${safeId}',${p.price},'${safeEmoji}',event)" title="Add to cart" aria-label="Add ${safeName} to cart">+</button>
          </div>
        </div>
      </div>`;
  }).join('');
}

// ===== KINETIC FLY-TO-CART ARC =====
function triggerFlyToCart(sourceEvent, product) {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const cartBtn = document.getElementById('cartBtn');
  if (!cartBtn) return;

  let startX = window.innerWidth / 2;
  let startY = window.innerHeight / 2;
  if (sourceEvent?.currentTarget?.getBoundingClientRect) {
    const r = sourceEvent.currentTarget.getBoundingClientRect();
    startX = r.left + r.width / 2;
    startY = r.top + r.height / 2;
  } else if (sourceEvent && typeof sourceEvent.clientX === 'number') {
    startX = sourceEvent.clientX;
    startY = sourceEvent.clientY;
  }

  const target = cartBtn.getBoundingClientRect();
  const endX = target.left + target.width / 2;
  const endY = target.top + target.height / 2;

  const orb = document.createElement('div');
  orb.className = 'fly-orb';
  if (product?.img) {
    orb.innerHTML = `<img src="${escapeHtml(getAssetPath(product.img))}" alt="" width="36" height="36" decoding="async" />`;
  } else {
    orb.textContent = product?.emoji || '⚡';
  }
  orb.style.left = `${startX - 18}px`;
  orb.style.top = `${startY - 18}px`;
  document.body.appendChild(orb);

  const dx = endX - startX;
  const dy = endY - startY;
  const arcY = Math.min(-90, dy * 0.45 - 60);

  if (typeof orb.animate === 'function') {
    const anim = orb.animate([
      { transform: 'translate3d(0,0,0) scale(1)', opacity: 1 },
      { transform: `translate3d(${dx * 0.5}px, ${arcY}px, 0) scale(1.15)`, opacity: 0.95, offset: 0.45 },
      { transform: `translate3d(${dx}px, ${dy}px, 0) scale(0.22)`, opacity: 0.15 }
    ], { duration: 640, easing: 'cubic-bezier(.22,.8,.28,1)' });
    anim.onfinish = () => orb.remove();
  } else {
    setTimeout(() => orb.remove(), 50);
  }
}

// ===== 3D HOLOGRAPHIC TILT + CURSOR SPOTLIGHT (Delegated, rAF-throttled) =====
function initHoloTilt() {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  if (window.matchMedia?.('(pointer: coarse)').matches) return;

  let activeCard = null;
  let rafId = 0;
  let lastEvent = null;

  function applyTilt() {
    rafId = 0;
    if (!activeCard || !lastEvent) return;
    const rect = activeCard.getBoundingClientRect();
    const x = lastEvent.clientX - rect.left;
    const y = lastEvent.clientY - rect.top;
    const nx = (x / rect.width) - 0.5;
    const ny = (y / rect.height) - 0.5;
    activeCard.style.setProperty('--rx', `${(-ny * 8).toFixed(2)}deg`);
    activeCard.style.setProperty('--ry', `${(nx * 8).toFixed(2)}deg`);
    activeCard.style.setProperty('--mx', `${((x / rect.width) * 100).toFixed(1)}%`);
    activeCard.style.setProperty('--my', `${((y / rect.height) * 100).toFixed(1)}%`);
  }

  function clearActive() {
    if (activeCard) {
      activeCard.classList.remove('is-tilting');
      activeCard = null;
    }
  }

  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest?.('.product-card, .na-hero-card');
    if (card !== activeCard) {
      clearActive();
      activeCard = card || null;
      if (activeCard) activeCard.classList.add('is-tilting');
    }
    if (!activeCard) return;
    lastEvent = e;
    if (!rafId) rafId = requestAnimationFrame(applyTilt);
  }, { passive: true });

  document.addEventListener('pointerout', (e) => {
    if (!e.relatedTarget) clearActive();
  });
  window.addEventListener('blur', clearActive);
}

// ===== HERO NEURAL CONSTELLATION CANVAS =====
function initCyberCanvas() {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const host = document.querySelector('#hero, .page-hero');
  if (!host) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'cyber-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  host.insertBefore(canvas, host.firstChild);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0, height = 0, dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const count = window.innerWidth < 768 ? 18 : 32;
  const particles = Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00045,
    vy: (Math.random() - 0.5) * 0.00045,
    r: 1.2 + Math.random() * 1.8
  }));

  function resize() {
    const r = host.getBoundingClientRect();
    width = Math.max(1, r.width);
    height = Math.max(1, r.height);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  let visible = true;
  let running = false;
  let lastDraw = 0;

  function draw(timestamp = 0) {
    if (!visible || document.hidden) { running = false; return; }
    running = true;
    if (timestamp - lastDraw >= 32) {
      lastDraw = timestamp;
      const hyper = document.documentElement.getAttribute('data-hyperdrive') === 'on';
      ctx.clearRect(0, 0, width, height);

      const speed = hyper ? 2.8 : 1.4;
      const lineAlpha = hyper ? 0.28 : 0.14;
      const maxDist = hyper ? 150 : 120;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx * speed;
        p.y += p.vy * speed;
        if (p.x < 0 || p.x > 1) p.vx *= -1;
        if (p.y < 0 || p.y > 1) p.vy *= -1;

        const px = p.x * width;
        const py = p.y * height;

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const qx = q.x * width;
          const qy = q.y * height;
          const d = Math.hypot(px - qx, py - qy);
          if (d < maxDist) {
            const a = (1 - d / maxDist) * lineAlpha;
            ctx.strokeStyle = i % 2 === 0 ? `rgba(56,189,248,${a.toFixed(3)})` : `rgba(99,102,241,${a.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(qx, qy);
            ctx.stroke();
          }
        }

        ctx.fillStyle = i % 2 === 0 ? 'rgba(56,189,248,0.55)' : 'rgba(129,140,248,0.55)';
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    requestAnimationFrame(draw);
  }

  function start() { if (!running && visible && !document.hidden) requestAnimationFrame(draw); }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    }, { threshold: 0.01 }).observe(host);
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) start();
  });

  // Defer startup so initial LCP paint has 0 canvas work
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(() => start(), { timeout: 600 });
  } else {
    setTimeout(start, 250);
  }
}

// ===== SCROLL PROGRESS BAR =====
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress-bar';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  let ticking = false;
  function update() {
    ticking = false;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
    bar.style.transform = `scaleX(${pct.toFixed(4)})`;
    const nav = document.getElementById('navbar');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
    const btn = document.getElementById('scrollTop');
    if (btn) btn.classList.toggle('visible', window.scrollY > 400);
  }
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

// ===== LINK HOVER PREFETCH (instant navigation) =====
const _prefetched = new Set();
function initHoverPrefetch() {
  document.addEventListener('pointerenter', (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || /^(https?:|mailto:|tel:|#|javascript:)/i.test(href)) return;
    if (!href.includes('.html') && !href.startsWith('/')) return;
    const abs = a.href;
    if (_prefetched.has(abs) || abs === window.location.href) return;
    _prefetched.add(abs);
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = abs;
    document.head.appendChild(link);
  }, { capture: true, passive: true });
}

// ===== ⌘K / CTRL+K SMART COMMAND PALETTE & TECH FINDER =====
let cmdActiveIdx = 0;
let cmdResults = [];

function ensureCommandPalette() {
  let overlay = document.getElementById('cmdPaletteOverlay');
  if (overlay) return overlay;
  overlay = document.createElement('div');
  overlay.id = 'cmdPaletteOverlay';
  overlay.className = 'cmd-overlay';
  overlay.innerHTML = `
    <div class="cmd-box" role="dialog" aria-modal="true" aria-label="Smart Command Palette">
      <div class="cmd-input-row">
        <span class="cmd-icon">⚡</span>
        <input type="text" id="cmdInput" placeholder="Type a command or search ('under 50k', 'rtx', 'm5', 'exchange')…" autocomplete="off" spellcheck="false" />
        <kbd class="cmd-esc">ESC</kbd>
      </div>
      <div class="cmd-list" id="cmdList"></div>
      <div class="cmd-footer">
        <span>↑↓ navigate</span><span>↵ open / run</span><span>Try: <code>under 50k</code> <code>rtx</code> <code>gan</code></span>
      </div>
    </div>`;
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeCommandPalette(); });
  document.body.appendChild(overlay);

  const input = document.getElementById('cmdInput');
  input?.addEventListener('input', () => renderCommandResults(input.value));
  input?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      cmdActiveIdx = Math.min(cmdActiveIdx + 1, Math.max(0, cmdResults.length - 1));
      updateCmdActive();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      cmdActiveIdx = Math.max(cmdActiveIdx - 1, 0);
      updateCmdActive();
    } else if (e.key === 'Enter' && cmdResults[cmdActiveIdx]) {
      e.preventDefault();
      runCmdItem(cmdActiveIdx);
    } else if (e.key === 'Escape') {
      closeCommandPalette();
    }
  });
  return overlay;
}

function getQuickCommands() {
  return [
    { kind: 'cmd', icon: '🌓', title: 'Toggle Dark / Light Theme', sub: 'Switch Midnight Obsidian & Crisp Light', run: () => toggleTheme() },
    { kind: 'cmd', icon: '🛒', title: 'Open Cart Drawer', sub: `${cart.reduce((s, i) => s + (i.qty || 0), 0)} item(s) in cart`, run: () => openCart() },
    { kind: 'cmd', icon: '❤️', title: 'Open Wishlist', sub: `${getWishlist().length} saved item(s)`, run: () => openWishlist() },
    { kind: 'cmd', icon: '🔄', title: 'Phone Exchange Calculator', sub: 'Get up to 15% bonus code (EXCHANGE15)', run: () => openExchangeModal() },
    { kind: 'cmd', icon: '⚔️', title: 'Open VS Compare Matrix', sub: `${getCompareList().length}/3 products queued`, run: () => openCompareModal() },
    { kind: 'cmd', icon: '📦', title: 'Track My Orders', sub: 'View order history & receipts', run: () => { window.location.href = getPagePath('orders.html'); } },
    { kind: 'cmd', icon: '👤', title: 'My Account Dashboard', sub: 'Profile, wishlist & addresses', run: () => { window.location.href = getPagePath('account.html'); } },
    { kind: 'cmd', icon: '🚀', title: 'Toggle Hyperdrive FX', sub: 'Activate neon plasma mode + secret perk', run: () => toggleHyperdrive() }
  ];
}

function renderCommandResults(rawQuery) {
  const listEl = document.getElementById('cmdList');
  if (!listEl) return;
  const q = String(rawQuery || '').trim().toLowerCase();

  // Smart price filter parser ("under 50k", "below 100000", "< 30000")
  let maxPrice = null;
  let keyword = q;
  const priceMatch = q.match(/(?:under|below|max|<)\s*৳?\s*(\d+(?:\.\d+)?)\s*(k)?/i);
  if (priceMatch) {
    maxPrice = parseFloat(priceMatch[1]) * (priceMatch[2] ? 1000 : 1);
    keyword = q.replace(priceMatch[0], '').trim();
  }

  const commands = getQuickCommands().filter(c =>
    !q || (!maxPrice && (c.title.toLowerCase().includes(q) || c.sub.toLowerCase().includes(q)))
  );

  let products = [];
  if (q || maxPrice !== null) {
    products = ALL_PRODUCTS_LIST.filter(p => {
      if (maxPrice !== null && p.price > maxPrice) return false;
      if (!keyword) return true;
      return (
        p.name.toLowerCase().includes(keyword) ||
        p.brand.toLowerCase().includes(keyword) ||
        p.desc.toLowerCase().includes(keyword) ||
        p.category.toLowerCase().includes(keyword)
      );
    }).slice(0, 8);
  } else {
    products = ALL_PRODUCTS_LIST.slice(0, 4);
  }

  cmdResults = [
    ...products.map(p => ({
      kind: 'product',
      product: p,
      run: () => openQuickView(p.id)
    })),
    ...commands
  ];
  cmdActiveIdx = 0;

  if (cmdResults.length === 0) {
    listEl.innerHTML = `<div class="cmd-empty">No matches for "${escapeHtml(rawQuery)}" — try <code>under 50k</code> or <code>m5</code>.</div>`;
    return;
  }

  let html = '';
  let idx = 0;
  if (products.length > 0) {
    html += `<div class="cmd-group-label">${maxPrice !== null ? `Tech under ৳ ${maxPrice.toLocaleString()}` : (q ? 'Matching Tech' : 'Trending Flagships')}</div>`;
    products.forEach(p => {
      html += `<button type="button" class="cmd-item ${idx === 0 ? 'active' : ''}" data-idx="${idx}" onclick="runCmdItem(${idx})">
        <div class="cmd-thumb"><img src="${escapeHtml(getAssetPath(p.img))}" alt="${escapeHtml(p.name)}" width="40" height="40" decoding="async" /></div>
        <div class="cmd-meta">
          <div class="cmd-title">${escapeHtml(p.brand)} ${escapeHtml(p.name)}</div>
          <div class="cmd-sub">${escapeHtml(p.desc)}</div>
        </div>
        <div class="cmd-price">৳ ${p.price.toLocaleString()}</div>
      </button>`;
      idx++;
    });
  }
  if (commands.length > 0) {
    html += `<div class="cmd-group-label">Quick Actions</div>`;
    commands.forEach(c => {
      html += `<button type="button" class="cmd-item ${idx === cmdActiveIdx ? 'active' : ''}" data-idx="${idx}" onclick="runCmdItem(${idx})">
        <div class="cmd-thumb emoji">${c.icon}</div>
        <div class="cmd-meta">
          <div class="cmd-title">${escapeHtml(c.title)}</div>
          <div class="cmd-sub">${escapeHtml(c.sub)}</div>
        </div>
        <div class="cmd-price">↵</div>
      </button>`;
      idx++;
    });
  }
  listEl.innerHTML = html;
}

function updateCmdActive() {
  document.querySelectorAll('.cmd-item').forEach((el, i) => {
    el.classList.toggle('active', i === cmdActiveIdx);
    if (i === cmdActiveIdx) el.scrollIntoView({ block: 'nearest' });
  });
}

function runCmdItem(idx) {
  const item = cmdResults[idx];
  if (!item) return;
  closeCommandPalette();
  item.run();
}

function openCommandPalette() {
  const overlay = ensureCommandPalette();
  overlay.classList.add('open');
  syncBodyScrollLock();
  const input = document.getElementById('cmdInput');
  if (input) {
    input.value = '';
    renderCommandResults('');
    setTimeout(() => input.focus(), 20);
  }
}

function closeCommandPalette() {
  const overlay = document.getElementById('cmdPaletteOverlay');
  if (overlay) overlay.classList.remove('open');
  syncBodyScrollLock();
}

// ===== HYPERDRIVE EASTER EGG =====
function toggleHyperdrive(forceOn = null) {
  const html = document.documentElement;
  const next = forceOn === null ? html.getAttribute('data-hyperdrive') !== 'on' : !!forceOn;
  if (next) {
    html.setAttribute('data-hyperdrive', 'on');
    localStorage.setItem('st_hyperdrive', 'on');
    showToast('⚡ HYPERDRIVE ENGAGED — Code HYPER20 gives 20% OFF at checkout!');
  } else {
    html.removeAttribute('data-hyperdrive');
    localStorage.removeItem('st_hyperdrive');
    showToast('Hyperdrive disengaged');
  }
}

function initHyperdriveEasterEgg() {
  if (localStorage.getItem('st_hyperdrive') === 'on') {
    document.documentElement.setAttribute('data-hyperdrive', 'on');
  }
  let clicks = 0, lastClick = 0;
  document.querySelectorAll('.nav-logo').forEach(logo => {
    logo.addEventListener('click', (e) => {
      const now = Date.now();
      clicks = (now - lastClick < 700) ? clicks + 1 : 1;
      lastClick = now;
      if (clicks >= 5) {
        e.preventDefault();
        clicks = 0;
        toggleHyperdrive();
      }
    });
  });
}

// ===== COUNTDOWN TIMER =====
function startTimer() {
  const TIMER_KEY = 'st_deal_end';
  const TIMER_DURATION = (5 * 3600 + 47 * 60 + 30) * 1000;

  let storedEnd = localStorage.getItem(TIMER_KEY);
  let end = storedEnd ? new Date(parseInt(storedEnd, 10)) : new Date(Date.now() + TIMER_DURATION);
  if (isNaN(end.getTime()) || end <= new Date()) {
    end = new Date(Date.now() + TIMER_DURATION);
    localStorage.setItem(TIMER_KEY, String(end.getTime()));
  }

  let timerId = null;
  function tick() {
    let diff = Math.max(0, Math.floor((end - Date.now()) / 1000));
    if (diff === 0) {
      end = new Date(Date.now() + TIMER_DURATION);
      localStorage.setItem(TIMER_KEY, String(end.getTime()));
      diff = Math.floor(TIMER_DURATION / 1000);
    }
    const h = Math.floor(diff / 3600); diff %= 3600;
    const m = Math.floor(diff / 60);
    const s = diff % 60;
    const pad = n => String(n).padStart(2, '0');
    const th = document.getElementById('th'), tm = document.getElementById('tm'), ts = document.getElementById('ts');
    if (th) th.textContent = pad(h);
    if (tm) tm.textContent = pad(m);
    if (ts) ts.textContent = pad(s);
  }

  function startTicking() {
    if (timerId) return;
    tick();
    timerId = setInterval(tick, 1000);
  }
  function stopTicking() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopTicking();
    else startTicking();
  });
  startTicking();
}

// ===== LIVE SEARCH ENGINE =====
const CATEGORY_LABELS = {
  mobiles: '📱 Mobiles',
  laptops: '💻 Laptops',
  chargers: '⚡ Chargers',
  accessories: '🎧 Accessories',
  drones: '🚁 Drones'
};

let searchActiveIdx = -1;

function getBadgeClass(badge) { return String(badge || '').toLowerCase(); }

function renderSearchResults(query) {
  const panel = document.getElementById('searchResultsPanel');
  const inner = document.getElementById('searchResultsInner');
  const clearBtn = document.getElementById('searchClear');
  if (!panel || !inner) return;

  if (clearBtn) clearBtn.style.display = query ? 'block' : 'none';

  if (!query.trim()) {
    panel.classList.remove('open');
    searchActiveIdx = -1;
    return;
  }

  const q = query.trim().toLowerCase();
  const matches = ALL_PRODUCTS_LIST.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.desc.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q)
  ).slice(0, 8);

  searchActiveIdx = -1;

  if (matches.length === 0) {
    inner.innerHTML = `
      <div class="srp-empty">
        <div class="srp-empty-icon">🔍</div>
        <h4>No results for <mark>${escapeHtml(query)}</mark></h4>
        <p>Try searching for mobiles, laptops, chargers, drones or press ⌘K for smart filters.</p>
      </div>`;
    panel.classList.add('open');
    return;
  }

  const grouped = {};
  matches.forEach(p => {
    if (!grouped[p.category]) grouped[p.category] = [];
    grouped[p.category].push(p);
  });

  let html = `<div class="srp-header"><span class="srp-count">${matches.length} result${matches.length !== 1 ? 's' : ''} for "${escapeHtml(query)}"</span><span class="srp-hint">↑↓ navigate · Enter to open · Esc to close</span></div>`;

  Object.entries(grouped).forEach(([cat, items]) => {
    html += `<div class="srp-cat-label">${CATEGORY_LABELS[cat] || escapeHtml(cat)}</div>`;
    items.forEach(p => {
      const safeId = escapeHtml(p.id);
      const safeCat = escapeHtml(cat);
      const safeName = escapeHtml(p.name);
      const safeEmoji = escapeHtml(p.emoji || '🛍️');
      const badgeClass = escapeHtml(getBadgeClass(p.badge));
      const oldPrice = p.old ? `<div class="srp-item-old">৳ ${p.old.toLocaleString()}</div>` : '';
      html += `
        <div class="srp-item" data-cat="${safeCat}" data-id="${safeId}" onclick="handleSearchClick('${safeCat}','${safeId}')">
          <div class="srp-item-icon">
            ${p.img ? `<img src="${escapeHtml(getAssetPath(p.img))}" alt="${safeName}" width="48" height="48" loading="lazy" decoding="async" />` : `<span style="font-size:18px">${safeEmoji}</span>`}
            ${p.badge ? `<span class="srp-item-badge ${badgeClass}">${escapeHtml(p.badge)}</span>` : ''}
          </div>
          <div class="srp-item-body">
            <div class="srp-item-top">
              <span class="srp-item-brand">${escapeHtml(p.brand)}</span>
              <span class="srp-item-cat">${safeCat}</span>
            </div>
            <div class="srp-item-name">${highlight(p.name, query)}</div>
            <div class="srp-item-desc">${highlight(p.desc, query)}</div>
          </div>
          <div class="srp-item-right">
            ${oldPrice}
            <div class="srp-item-price">৳ ${p.price.toLocaleString()}</div>
            <div class="srp-item-stars">${renderStars(p.rating)}</div>
          </div>
          <button type="button" class="srp-add-btn" onclick="event.stopPropagation();addToCart('${safeId}',${p.price},'${safeEmoji}',event)" title="Add to cart">+</button>
        </div>`;
    });
  });

  inner.innerHTML = html;
  panel.classList.add('open');
}

function handleSearchClick(cat, id) {
  closeSearch();
  const card = document.getElementById('card-' + id);
  if (card) {
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.classList.add('card-highlight-pulse');
    setTimeout(() => card.classList.remove('card-highlight-pulse'), 1800);
    return;
  }
  window.location.href = `${getPagePath(cat + '.html')}?highlight=${encodeURIComponent(id)}`;
}

function closeSearch() {
  document.getElementById('searchOverlay')?.classList.remove('open');
  document.getElementById('searchResultsPanel')?.classList.remove('open');
  const inp = document.getElementById('searchInput');
  if (inp) inp.value = '';
  const clr = document.getElementById('searchClear');
  if (clr) clr.style.display = 'none';
  searchActiveIdx = -1;
}

// ===== NEWSLETTER =====
async function handleNewsletter(e) {
  e.preventDefault();
  const input = document.getElementById('emailInput');
  const note = document.getElementById('nlNote');
  const email = input ? input.value.trim() : '';
  const btn = e.target?.querySelector('button[type="submit"]');
  if (!email) return;

  if (btn) { btn.disabled = true; btn.textContent = 'Subscribing...'; }
  try {
    if (typeof API !== 'undefined' && typeof API.subscribeNewsletter === 'function') {
      const res = await API.subscribeNewsletter(email, 'homepage_stay_in_the_loop');
      if (note) {
        note.textContent = res.message || '🎉 Thank you for subscribing! Check your inbox for exclusive deals.';
        note.style.color = '#10b981';
      }
      showToast('🎉 Subscribed to newsletter successfully!');
    } else if (note) {
      note.textContent = "🎉 You're subscribed! Check your inbox for exclusive deals.";
      note.style.color = '#10b981';
    }
    if (input) input.value = '';
    setTimeout(() => { if (note) note.textContent = ''; }, 6000);
  } catch (err) {
    if (note) {
      note.textContent = err.message || 'Could not subscribe. Please try again.';
      note.style.color = '#ef4444';
    }
    showToast(err.message || 'Subscription failed');
    setTimeout(() => { if (note) note.textContent = ''; }, 8000);
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = 'Subscribe'; }
  }
}

// ===== THEME MANAGER =====
function getPreferredTheme() {
  const saved = localStorage.getItem('st_theme');
  if (saved) return saved;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('st_theme', theme);
  const btn = document.getElementById('themeToggle');
  if (btn) {
    const isDark = theme === 'dark';
    btn.setAttribute('aria-label', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    btn.setAttribute('title', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  showToast(next === 'dark' ? '🌙 Midnight Obsidian mode' : '☀️ Crisp Light mode');
}

// ===== BANNER SLIDER =====
function initBannerSlider() {
  const track = document.getElementById('bannerTrack');
  const slides = document.querySelectorAll('.banner-slide');
  const prevBtn = document.getElementById('sliderPrev');
  const nextBtn = document.getElementById('sliderNext');
  const dotsContainer = document.getElementById('sliderDots');
  if (!track || slides.length === 0) return;

  let currentSlide = 0;
  const totalSlides = slides.length;
  let autoSlideTimer = null;

  function updateSlider() {
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dotsContainer?.querySelectorAll('.dot').forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentSlide);
    });
  }
  function nextSlide() { currentSlide = (currentSlide + 1) % totalSlides; updateSlider(); }
  function prevSlide() { currentSlide = (currentSlide - 1 + totalSlides) % totalSlides; updateSlider(); }
  function startAutoSlide() { stopAutoSlide(); autoSlideTimer = setInterval(nextSlide, 5500); }
  function stopAutoSlide() { if (autoSlideTimer) { clearInterval(autoSlideTimer); autoSlideTimer = null; } }

  prevBtn?.addEventListener('click', () => { prevSlide(); startAutoSlide(); });
  nextBtn?.addEventListener('click', () => { nextSlide(); startAutoSlide(); });
  dotsContainer?.querySelectorAll('.dot').forEach((dot, index) => {
    dot.addEventListener('click', () => { currentSlide = index; updateSlider(); startAutoSlide(); });
  });

  const sliderElem = document.getElementById('bannerSlider');
  if (sliderElem) {
    sliderElem.addEventListener('mouseenter', stopAutoSlide);
    sliderElem.addEventListener('mouseleave', startAutoSlide);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAutoSlide();
    else startAutoSlide();
  });
  startAutoSlide();
}

// ===== CATEGORY SIDEBAR DRAWER =====
function initCatSidebar() {
  const openBtn = document.getElementById('catMenuBtn');
  const closeBtn = document.getElementById('catSidebarClose');
  const overlay = document.getElementById('catSidebarOverlay');
  const sidebar = document.getElementById('catSidebar');

  function openSidebar() {
    sidebar?.classList.add('open');
    overlay?.classList.add('open');
    syncBodyScrollLock();
  }
  function closeSidebar() {
    sidebar?.classList.remove('open');
    overlay?.classList.remove('open');
    syncBodyScrollLock();
  }

  openBtn?.addEventListener('click', openSidebar);
  closeBtn?.addEventListener('click', closeSidebar);
  overlay?.addEventListener('click', closeSidebar);
}

// ===== LIVE RECENT PURCHASE POPUP SYSTEM =====
const LIVE_PURCHASES = [
  { name: 'Samsung Galaxy Z Fold 7', img: 'images/mobiles/m22.webp', city: 'Dhanmondi, Dhaka', time: '8 mins ago', id: 'm22', price: 234999 },
  { name: 'MacBook Pro 16" M5 Max', img: 'images/laptops/l24.webp', city: 'Gulshan, Dhaka', time: '14 mins ago', id: 'l24', price: 469999 },
  { name: 'iPhone 17 Pro Max (Cosmic Orange)', img: 'images/mobiles/m2.webp', city: 'Banani, Dhaka', time: '24 mins ago', id: 'm2', price: 199999 },
  { name: 'DJI Mavic 4 Pro Cine', img: 'images/drones/d21.webp', city: "Cox's Bazar", time: '31 mins ago', id: 'd21', price: 289999 },
  { name: 'Apple AirPods Max (USB-C)', img: 'images/accessories/a22.webp', city: 'GEC Circle, Chittagong', time: '18 mins ago', id: 'a22', price: 68999 },
  { name: 'Anker Prime 300W GaN Station', img: 'images/chargers/c22.webp', city: 'Uttara, Dhaka', time: '7 mins ago', id: 'c22', price: 16999 },
  { name: 'DJI Osmo Pocket 3 Creator Combo', img: 'images/accessories/a23.webp', city: 'Sylhet Sadar', time: '39 mins ago', id: 'a23', price: 64999 },
  { name: 'DJI Mini 4 Pro 4K HDR', img: 'images/drones/d-mini.webp', city: 'Rajshahi', time: '52 mins ago', id: 'd4', price: 99999 }
];

let liveToastIndex = 0;
let liveToastTimer = null;
function initLivePurchaseToasts() {
  if (!document.getElementById('mobileGrid')) return; // Homepage only
  try {
    if (sessionStorage.getItem('st_lpt_dismissed') === '1') return;
  } catch (e) {}

  let toastContainer = document.getElementById('livePurchaseToast');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'livePurchaseToast';
    toastContainer.className = 'live-purchase-toast';
    document.body.appendChild(toastContainer);
  }

  function showNextPurchase() {
    try {
      if (sessionStorage.getItem('st_lpt_dismissed') === '1') {
        clearInterval(liveToastTimer);
        return;
      }
    } catch (e) {}
    if (document.hidden || getCompareList().length > 0) return;
    const item = LIVE_PURCHASES[liveToastIndex];
    liveToastIndex = (liveToastIndex + 1) % LIVE_PURCHASES.length;
    toastContainer.innerHTML = `
      <div class="lpt-inner" onclick="openQuickView('${escapeHtml(item.id)}')">
        <div class="lpt-thumb">
          <img src="${escapeHtml(getAssetPath(item.img))}" alt="${escapeHtml(item.name)}" width="46" height="46" loading="lazy" decoding="async" />
        </div>
        <div class="lpt-content">
          <div class="lpt-title"><strong>Purchased</strong> – ${escapeHtml(item.name)}</div>
          <div class="lpt-meta"><span class="lpt-pulse"></span> ${escapeHtml(item.time)} · 📍 ${escapeHtml(item.city)}</div>
        </div>
        <button type="button" class="lpt-close" onclick="event.stopPropagation(); closeLiveToast()" title="Dismiss" aria-label="Dismiss">×</button>
      </div>`;
    toastContainer.classList.add('visible');
    setTimeout(() => toastContainer.classList.remove('visible'), 5200);
  }

  setTimeout(() => {
    showNextPurchase();
    liveToastTimer = setInterval(showNextPurchase, 16000);
  }, 4500);
}

function closeLiveToast() {
  try { sessionStorage.setItem('st_lpt_dismissed', '1'); } catch (e) {}
  if (liveToastTimer) {
    clearInterval(liveToastTimer);
    liveToastTimer = null;
  }
  document.getElementById('livePurchaseToast')?.classList.remove('visible');
}

// ===== PHONE EXCHANGE CALCULATOR SYSTEM =====
function openExchangeModal() {
  let modal = document.getElementById('exchangeModal');
  if (!modal) {
    createExchangeModal();
    modal = document.getElementById('exchangeModal');
  }
  modal.classList.add('open');
  syncBodyScrollLock();
}

function closeExchangeModal() {
  const modal = document.getElementById('exchangeModal');
  if (modal) modal.classList.remove('open');
  syncBodyScrollLock();
}

function createExchangeModal() {
  const div = document.createElement('div');
  div.id = 'exchangeModal';
  div.className = 'exchange-modal-overlay';
  div.onclick = (e) => { if (e.target === div) closeExchangeModal(); };
  div.innerHTML = `
    <div class="exchange-modal-box">
      <div class="exchange-modal-header">
        <div class="exchange-modal-title">
          <span class="em-icon">🔄</span>
          <div>
            <h3>Exchange &amp; Upgrade</h3>
            <p>Get up to 15% extra bonus on your old phone value!</p>
          </div>
        </div>
        <button type="button" class="exchange-modal-close" onclick="closeExchangeModal()" aria-label="Close">×</button>
      </div>
      <div class="exchange-modal-body">
        <div class="exchange-banner-preview">
          <img src="${escapeHtml(getAssetPath('images/banners/exchange-offer.webp'))}" alt="Exchange Offer Bonus" width="480" height="270" loading="lazy" decoding="async" />
        </div>
        <div class="exchange-form-grid">
          <div class="form-group">
            <label>Select Your Current Brand</label>
            <select id="exBrand" onchange="updateExchangeModels()">
              <option value="Samsung">Samsung</option>
              <option value="Apple">Apple iPhone</option>
              <option value="Xiaomi">Xiaomi / Redmi</option>
              <option value="OnePlus">OnePlus</option>
              <option value="Vivo">Vivo / iQOO</option>
              <option value="OPPO">OPPO / Realme</option>
            </select>
          </div>
          <div class="form-group">
            <label>Model &amp; Generation</label>
            <select id="exModel">
              <option value="55000">Galaxy S24 / Ultra Series</option>
              <option value="35000">Galaxy S23 / Ultra Series</option>
              <option value="25000">Galaxy S22 / S21 Series</option>
              <option value="18000">Galaxy A54 / A55</option>
              <option value="12000">Galaxy A34 / Older</option>
            </select>
          </div>
          <div class="form-group">
            <label>Phone Condition</label>
            <select id="exCondition">
              <option value="1.0">Flawless (No scratches, all original)</option>
              <option value="0.85">Good (Minor signs of normal use)</option>
              <option value="0.70">Fair (Noticeable scratches / dent)</option>
            </select>
          </div>
          <div class="form-group">
            <label>Accessories Available</label>
            <div class="ex-checkboxes">
              <label><input type="checkbox" id="exBox" checked> Original Box</label>
              <label><input type="checkbox" id="exCharger" checked> Original Charger</label>
            </div>
          </div>
        </div>
        <div class="exchange-calc-btn-wrap">
          <button type="button" class="btn btn-primary full-btn" onclick="calculateExchangeResult()">Calculate Trade-in Value</button>
        </div>
        <div class="exchange-result-box" id="exchangeResultBox" style="display:none">
          <div class="ex-res-row"><span>Base Valuation:</span><strong id="exBaseVal">৳ 0</strong></div>
          <div class="ex-res-row ex-bonus"><span>🔥 15% Exchange Bonus:</span><strong id="exBonusVal">+ ৳ 0</strong></div>
          <div class="ex-res-total"><span>Total Voucher Value:</span><span id="exTotalVal">৳ 0</span></div>
          <div class="ex-coupon-box">
            <p>Use code <strong id="exCouponCode">EXCHANGE15</strong> for 15% bonus credit at checkout!</p>
            <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
              <button type="button" class="btn btn-dark" onclick="copyExchangeCoupon()">Copy Code</button>
              <button type="button" class="btn btn-primary" onclick="applyExchangeCoupon()">Apply to Checkout ⚡</button>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  document.body.appendChild(div);
}

function updateExchangeModels() {
  const brand = document.getElementById('exBrand')?.value;
  const modelSelect = document.getElementById('exModel');
  if (!modelSelect) return;

  const map = {
    Apple: `
      <option value="85000">iPhone 15 Pro / Pro Max</option>
      <option value="65000">iPhone 15 / 15 Plus</option>
      <option value="55000">iPhone 14 Pro / Pro Max</option>
      <option value="42000">iPhone 14 / 13 Pro</option>
      <option value="32000">iPhone 13 / 12 Pro</option>
      <option value="22000">iPhone 11 / 12</option>`,
    Samsung: `
      <option value="55000">Galaxy S24 / Ultra Series</option>
      <option value="35000">Galaxy S23 / Ultra Series</option>
      <option value="25000">Galaxy S22 / S21 Series</option>
      <option value="18000">Galaxy A54 / A55</option>
      <option value="12000">Galaxy A34 / Older</option>`,
    Xiaomi: `
      <option value="35000">Xiaomi 14 / 13 Ultra</option>
      <option value="22000">Xiaomi 13T / 12T Pro</option>
      <option value="16000">Redmi Note 13 Pro / Pro+</option>
      <option value="11000">Redmi Note 12 / 11 Series</option>`,
    OnePlus: `
      <option value="42000">OnePlus 12 / 12R</option>
      <option value="28000">OnePlus 11 / 11R</option>
      <option value="19000">OnePlus 10 Pro / 10T</option>
      <option value="14000">OnePlus Nord Series</option>`
  };
  modelSelect.innerHTML = map[brand] || `
    <option value="30000">Flagship Series (X90/X100, Find X6)</option>
    <option value="20000">Upper Midrange (V30/V29, Reno 11/10)</option>
    <option value="12000">Budget Midrange</option>`;
}

function calculateExchangeResult() {
  const basePrice = parseInt(document.getElementById('exModel')?.value || '20000', 10);
  const conditionMult = parseFloat(document.getElementById('exCondition')?.value || '1.0');
  const hasBox = document.getElementById('exBox')?.checked;
  const hasCharger = document.getElementById('exCharger')?.checked;

  let baseVal = Math.round(basePrice * conditionMult);
  if (!hasBox) baseVal -= Math.round(basePrice * 0.05);
  if (!hasCharger) baseVal -= Math.round(basePrice * 0.05);

  const bonusVal = Math.round(baseVal * 0.15);
  const totalVal = baseVal + bonusVal;

  document.getElementById('exBaseVal').textContent = '৳ ' + baseVal.toLocaleString();
  document.getElementById('exBonusVal').textContent = '+ ৳ ' + bonusVal.toLocaleString();
  document.getElementById('exTotalVal').textContent = '৳ ' + totalVal.toLocaleString();
  document.getElementById('exchangeResultBox').style.display = 'block';
}

function copyExchangeCoupon() {
  navigator.clipboard?.writeText('EXCHANGE15')
    .then(() => showToast('Coupon EXCHANGE15 copied! 📋'))
    .catch(() => showToast('Coupon code: EXCHANGE15'));
}

function applyExchangeCoupon() {
  setActiveCoupon('EXCHANGE15');
  renderCartBody();
  closeExchangeModal();
  showToast('🔥 EXCHANGE15 (15% OFF) applied to your cart!');
}

// ===== UNIFIED CATEGORY PAGE CONTROLLER =====
function initCategoryPage() {
  const category = document.body?.dataset?.category;
  const gridId = document.body?.dataset?.grid;
  if (!category || !gridId || !PRODUCTS[category]) return;

  const ALL_ITEMS = PRODUCTS[category];
  let currentFilter = 'all';
  let currentTag = 'all';
  let currentPrice = 'all';
  let currentQuery = '';
  let currentSort = 'featured';

  function matchesPrice(price) {
    if (currentPrice === 'all') return true;
    if (currentPrice === '0-20000') return price <= 20000;
    if (currentPrice === '20000-50000') return price > 20000 && price <= 50000;
    if (currentPrice === '50000-150000') return price > 50000 && price <= 150000;
    if (currentPrice === '150000+') return price > 150000;
    return true;
  }

  function discountPct(p) {
    return p.old && p.old > p.price ? ((p.old - p.price) / p.old) : 0;
  }

  function getFilteredSorted() {
    const q = currentQuery.trim().toLowerCase();
    let list = ALL_ITEMS.filter(p => {
      if (currentFilter !== 'all' && p.brand.toLowerCase() !== currentFilter.toLowerCase()) return false;
      if (currentTag !== 'all' && String(p.badge || '').toLowerCase() !== currentTag) return false;
      if (!matchesPrice(p.price)) return false;
      if (q && !(
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q)
      )) return false;
      return true;
    });

    if (currentSort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (currentSort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (currentSort === 'rating') list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    else if (currentSort === 'discount') list.sort((a, b) => discountPct(b) - discountPct(a));
    return list;
  }

  function render() {
    const data = getFilteredSorted();
    const countEl = document.getElementById('countTag');
    const gridEl = document.getElementById(gridId);
    if (countEl) {
      countEl.textContent = data.length === ALL_ITEMS.length
        ? `Showing all ${data.length} products`
        : `Showing ${data.length} of ${ALL_ITEMS.length} product${ALL_ITEMS.length !== 1 ? 's' : ''}`;
    }
    if (data.length === 0 && gridEl) {
      gridEl.innerHTML = `<div class="cat-empty-state">
        <div class="cat-empty-icon">🔍</div>
        <h3>No matching products</h3>
        <p>Try adjusting your brand, price range, or search keyword.</p>
        <button type="button" class="btn btn-primary" onclick="window.__resetCategoryFilters && window.__resetCategoryFilters()">Reset All Filters</button>
      </div>`;
      return;
    }
    renderProducts(data, gridId);
  }

  function resetAllFilters() {
    currentFilter = 'all';
    currentTag = 'all';
    currentPrice = 'all';
    currentQuery = '';
    currentSort = 'featured';

    document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
    document.querySelectorAll('.tag-filter-btn').forEach(b => b.classList.toggle('active', b.dataset.tag === 'all'));
    const searchEl = document.getElementById('catSearchInput');
    if (searchEl) searchEl.value = '';
    const priceEl = document.getElementById('priceSelect');
    if (priceEl) priceEl.value = 'all';
    const sortEl = document.getElementById('sortSelect');
    if (sortEl) sortEl.value = 'featured';
    window.history.replaceState(null, '', window.location.pathname);
    render();
  }
  window.__resetCategoryFilters = resetAllFilters;

  function applyBrandFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const brandParam = params.get('brand');
    if (!brandParam) {
      currentFilter = 'all';
      return false;
    }
    const targetBtn = Array.from(document.querySelectorAll('.filter-btn')).find(
      b => b.dataset.filter && b.dataset.filter.toLowerCase() === brandParam.toLowerCase()
    );
    if (targetBtn) {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      targetBtn.classList.add('active');
      currentFilter = targetBtn.dataset.filter;
      return true;
    }
    return false;
  }

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter || 'all';
      const newUrl = currentFilter === 'all'
        ? window.location.pathname
        : window.location.pathname + '?brand=' + encodeURIComponent(currentFilter);
      window.history.replaceState(null, '', newUrl);
      render();
    });
  });

  document.querySelectorAll('.tag-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tag-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentTag = (btn.dataset.tag || 'all').toLowerCase();
      render();
    });
  });

  let catSearchTimer;
  document.getElementById('catSearchInput')?.addEventListener('input', (e) => {
    clearTimeout(catSearchTimer);
    catSearchTimer = setTimeout(() => {
      currentQuery = e.target.value || '';
      render();
    }, 100);
  });

  document.getElementById('priceSelect')?.addEventListener('change', (e) => {
    currentPrice = e.target.value;
    render();
  });

  document.getElementById('sortSelect')?.addEventListener('change', (e) => {
    currentSort = e.target.value;
    render();
  });

  document.getElementById('resetFiltersBtn')?.addEventListener('click', resetAllFilters);

  window.addEventListener('popstate', () => {
    applyBrandFromUrl();
    render();
  });

  const hasBrand = applyBrandFromUrl();
  render();

  const params = new URLSearchParams(window.location.search);
  const highlightId = params.get('highlight');
  if (highlightId) {
    setTimeout(() => {
      const card = document.getElementById('card-' + highlightId);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.add('card-highlight-pulse');
        setTimeout(() => card.classList.remove('card-highlight-pulse'), 2000);
      }
    }, 180);
  } else if (hasBrand) {
    setTimeout(() => {
      document.getElementById(gridId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
  }
}

// ===== ACTIVE NAVBAR LINK HIGHLIGHT =====
function highlightActiveNavLink() {
  const path = window.location.pathname.toLowerCase();
  const pageKeys = ['mobiles', 'laptops', 'chargers', 'accessories', 'drones', 'orders', 'support', 'account'];
  const currentKey = pageKeys.find(k => path.includes('/' + k) || path.endsWith(k + '.html')) || '';
  if (!currentKey) return;
  document.querySelectorAll('.nav-categories .cat-item > a').forEach(a => {
    const href = (a.getAttribute('href') || '').toLowerCase();
    if (href.includes(currentKey)) a.classList.add('active');
  });
}

// ===== GLOBAL KEYBOARD SHORTCUTS & EVENT WIRING =====
function initGlobalEvents() {
  highlightActiveNavLink();

  document.getElementById('searchBtn')?.addEventListener('click', () => {
    document.getElementById('searchOverlay')?.classList.add('open');
    document.getElementById('searchInput')?.focus();
  });

  document.getElementById('closeSearch')?.addEventListener('click', closeSearch);

  document.getElementById('searchClear')?.addEventListener('click', () => {
    const inp = document.getElementById('searchInput');
    if (inp) { inp.value = ''; inp.focus(); }
    renderSearchResults('');
  });

  let searchTimer;
  document.getElementById('searchInput')?.addEventListener('input', e => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => renderSearchResults(e.target.value), 120);
  });

  document.getElementById('searchInput')?.addEventListener('keydown', e => {
    const items = document.querySelectorAll('.srp-item');
    if (e.key === 'Escape') { closeSearch(); return; }
    if (!items.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      searchActiveIdx = Math.min(searchActiveIdx + 1, items.length - 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      searchActiveIdx = Math.max(searchActiveIdx - 1, 0);
    } else if (e.key === 'Enter' && searchActiveIdx >= 0) {
      e.preventDefault();
      items[searchActiveIdx]?.click();
      return;
    } else { return; }
    items.forEach((el, i) => el.classList.toggle('active', i === searchActiveIdx));
    items[searchActiveIdx]?.scrollIntoView({ block: 'nearest' });
  });

  document.addEventListener('click', e => {
    const panel = document.getElementById('searchResultsPanel');
    const overlay = document.getElementById('searchOverlay');
    const btn = document.getElementById('searchBtn');
    if (panel && overlay && !panel.contains(e.target) && !overlay.contains(e.target) && !btn?.contains(e.target)) {
      panel.classList.remove('open');
    }
  });

  document.getElementById('wishlistBtn')?.addEventListener('click', openWishlist);
  document.getElementById('cartBtn')?.addEventListener('click', openCart);
  document.getElementById('cartClose')?.addEventListener('click', closeCart);
  document.getElementById('cartOverlay')?.addEventListener('click', closeCart);
  document.getElementById('scrollTop')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
  document.getElementById('cmdPaletteBtn')?.addEventListener('click', openCommandPalette);

  // Global Cmd+K / Ctrl+K and Esc handlers
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const overlay = document.getElementById('cmdPaletteOverlay');
      if (overlay?.classList.contains('open')) closeCommandPalette();
      else openCommandPalette();
      return;
    }
    if (e.key === 'Escape') {
      closeCommandPalette();
      closeQuickView();
      closeCompareModal();
      closeExchangeModal();
      closeCheckout();
      closeCart();
      closeWishlist();
      document.getElementById('catSidebar')?.classList.remove('open');
      document.getElementById('catSidebarOverlay')?.classList.remove('open');
      syncBodyScrollLock();
    }
  });
}

// ===== SERVICE WORKER REGISTRATION (Instant repeat loads + offline support) =====
function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if (location.protocol !== 'https:' && !isLocal) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

// Apply theme immediately
applyTheme(getPreferredTheme());

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initGlobalEvents();
  initBannerSlider();
  initCatSidebar();
  initScrollProgress();
  initHoloTilt();
  initCyberCanvas();
  initHoverPrefetch();
  initHyperdriveEasterEgg();

  // Homepage grids
  if (document.getElementById('mobileGrid')) {
    const MAX_PER_SECTION = 12;
    renderProducts(PRODUCTS.mobiles.slice(0, MAX_PER_SECTION), 'mobileGrid');
    renderProducts(PRODUCTS.laptops.slice(0, MAX_PER_SECTION), 'laptopGrid');
    renderProducts(PRODUCTS.chargers.slice(0, MAX_PER_SECTION), 'chargerGrid');
    renderProducts(PRODUCTS.accessories.slice(0, MAX_PER_SECTION), 'accessoryGrid');
    renderProducts(PRODUCTS.drones.slice(0, MAX_PER_SECTION), 'droneGrid');
    startTimer();
    initLivePurchaseToasts();
  }

  // Category page controller (mobiles / laptops / chargers / accessories / drones)
  initCategoryPage();

  // Wishlist state on New Arrivals showcase + navbar badge
  syncCardWishlistButtons('m6');
  syncWishlistNavBadge();

  // Floating VS Compare Dock
  renderCompareDock();

  // Ordered IndexedDB init + cart load (eliminates top-level race condition)
  if (typeof initDBAndSync === 'function') {
    initDBAndSync().then(() => loadCart()).catch(() => loadCart());
  } else {
    loadCart();
  }

  // Register SW
  registerServiceWorker();
});
