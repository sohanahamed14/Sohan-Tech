// ===== SOHAN TECH — IndexedDB Database Engine =====
// Persistent offline-first client storage synced with Supabase Cloud.

const DB_NAME = 'SohanTechDB';
const DB_VERSION = 1;
let db = null;
let _dbInitPromise = null;

function localISOString(date) {
  const d = date || new Date();
  const pad = (n, len = 2) => String(n).padStart(len, '0');
  const offset = -d.getTimezoneOffset();
  const sign = offset >= 0 ? '+' : '-';
  const absOff = Math.abs(offset);
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) +
    'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()) +
    sign + pad(Math.floor(absOff / 60)) + ':' + pad(absOff % 60);
}

function openDB() {
  return new Promise((resolve, reject) => {
    if (db) return resolve(db);
    const req = indexedDB.open(DB_NAME, DB_VERSION);

    req.onupgradeneeded = (e) => {
      const database = e.target.result;

      if (!database.objectStoreNames.contains('cart')) {
        const cartStore = database.createObjectStore('cart', { keyPath: 'id' });
        cartStore.createIndex('brand', 'brand', { unique: false });
        cartStore.createIndex('category', 'category', { unique: false });
        cartStore.createIndex('addedAt', 'addedAt', { unique: false });
      }

      if (!database.objectStoreNames.contains('orders')) {
        const orderStore = database.createObjectStore('orders', { keyPath: 'orderId' });
        orderStore.createIndex('createdAt', 'createdAt', { unique: false });
        orderStore.createIndex('customerPhone', 'customer.phone', { unique: false });
      }

      if (!database.objectStoreNames.contains('customers')) {
        const custStore = database.createObjectStore('customers', { keyPath: 'phone' });
        custStore.createIndex('name', 'name', { unique: false });
        custStore.createIndex('email', 'email', { unique: false });
      }
    };

    req.onsuccess = (e) => {
      db = e.target.result;
      resolve(db);
    };

    req.onerror = (e) => {
      console.error('IndexedDB error:', e.target.error);
      reject(e.target.error);
    };
  });
}

function getStore(storeName, mode = 'readonly') {
  if (!db) throw new Error('IndexedDB not initialized — call openDB() first');
  return db.transaction(storeName, mode).objectStore(storeName);
}

function _idbRequest(req) {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function dbGetAll(storeName) {
  await openDB();
  return _idbRequest(getStore(storeName).getAll());
}

async function dbGet(storeName, key) {
  await openDB();
  return _idbRequest(getStore(storeName).get(key));
}

async function dbPut(storeName, data) {
  await openDB();
  return _idbRequest(getStore(storeName, 'readwrite').put(data));
}

async function dbDelete(storeName, key) {
  await openDB();
  return _idbRequest(getStore(storeName, 'readwrite').delete(key));
}

async function dbClear(storeName) {
  await openDB();
  return _idbRequest(getStore(storeName, 'readwrite').clear());
}

async function dbCount(storeName) {
  await openDB();
  return _idbRequest(getStore(storeName).count());
}

// ===== CART OPERATIONS =====

function findProduct(productIdOrName) {
  if (typeof PRODUCTS === 'undefined' || !productIdOrName) return null;
  for (const [category, items] of Object.entries(PRODUCTS)) {
    const found = items.find(p => p.id === productIdOrName || p.name === productIdOrName);
    if (found) return { ...found, category };
  }
  return null;
}

async function dbAddToCart(productId, name, price, emoji = '🛍️', qty = 1, syncRemote = true) {
  await openDB();
  const product = findProduct(productId) || (name && name !== productId ? findProduct(name) : null);
  const resolvedId = product ? product.id : (productId || 'item_' + Date.now());
  const existing = await dbGet('cart', resolvedId);
  const now = localISOString();
  const safeQty = Math.max(1, parseInt(qty, 10) || 1);

  let cartItem;
  if (existing) {
    existing.qty += safeQty;
    existing.updatedAt = now;
    await dbPut('cart', existing);
    cartItem = existing;
  } else {
    cartItem = product ? {
      id: product.id,
      brand: product.brand,
      name: product.name,
      desc: product.desc,
      price: product.price,
      oldPrice: product.old || null,
      qty: safeQty,
      emoji: product.emoji || emoji,
      img: product.img || null,
      bg: product.bg,
      category: product.category,
      rating: product.rating,
      reviews: product.reviews,
      badge: product.badge,
      addedAt: now,
      updatedAt: now
    } : {
      id: resolvedId,
      brand: '',
      name: name || 'Product',
      desc: '',
      price: Number(price) || 0,
      oldPrice: null,
      qty: safeQty,
      emoji,
      img: null,
      bg: 'linear-gradient(135deg,#0b1326,#0e172a)',
      category: 'general',
      rating: 0,
      reviews: 0,
      badge: '',
      addedAt: now,
      updatedAt: now
    };
    await dbPut('cart', cartItem);
  }

  // Single-point cloud sync (callers do not duplicate API.addToCart)
  if (syncRemote && typeof API !== 'undefined' && typeof API.addToCart === 'function') {
    API.addToCart(cartItem, safeQty).catch(() => {});
  }

  return cartItem;
}

async function dbRemoveFromCart(productId) {
  await dbDelete('cart', productId);
  if (typeof API !== 'undefined') {
    API.removeFromCart(productId).catch(() => {});
  }
}

async function dbUpdateCartQty(productId, newQty) {
  const item = await dbGet('cart', productId);
  if (!item) return;
  if (newQty <= 0) {
    await dbDelete('cart', productId);
    if (typeof API !== 'undefined') {
      API.removeFromCart(productId).catch(() => {});
    }
  } else {
    item.qty = newQty;
    item.updatedAt = localISOString();
    await dbPut('cart', item);
    if (typeof API !== 'undefined') {
      API.updateCartQty(productId, newQty).catch(() => {});
    }
  }
}

async function dbGetCart() {
  return await dbGetAll('cart');
}

async function dbClearCart() {
  await dbClear('cart');
  if (typeof API !== 'undefined') {
    API.clearCart().catch(() => {});
  }
}

async function dbGetCartTotal(discountInfo = null) {
  const items = await dbGetCart();
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const mrpSavings = items.reduce((sum, item) => {
    if (item.oldPrice && item.oldPrice > item.price) {
      return sum + ((item.oldPrice - item.price) * item.qty);
    }
    return sum;
  }, 0);
  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const promoDiscount = discountInfo && discountInfo.amount > 0
    ? Math.min(Math.round(discountInfo.amount), subtotal)
    : 0;
  const discountedSubtotal = Math.max(0, subtotal - promoDiscount);
  const shipping = discountedSubtotal >= 5000 || count === 0 ? 0 : 99;
  const total = discountedSubtotal + shipping;
  const savings = mrpSavings + promoDiscount;
  return { subtotal, mrpSavings, promoDiscount, discountedSubtotal, savings, count, shipping, total, items };
}

// ===== ORDER OPERATIONS =====

function _randomOrderSuffix() {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      const bytes = new Uint8Array(4);
      crypto.getRandomValues(bytes);
      return Array.from(bytes, b => b.toString(36).padStart(2, '0')).join('').slice(0, 6).toUpperCase();
    }
  } catch (e) {}
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

async function generateOrderId() {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, '');
  const rand = _randomOrderSuffix();
  const ts = String(now.getMilliseconds()).padStart(3, '0');
  return `ST-${date}-${rand}${ts}`;
}

async function dbCreateOrder(customerInfo, paymentMethod, discountInfo = null) {
  const cartData = await dbGetCartTotal(discountInfo);
  if (cartData.items.length === 0) throw new Error('Cart is empty');

  const promoCode = discountInfo && discountInfo.code ? String(discountInfo.code).toUpperCase() : '';
  const noteCombined = promoCode && cartData.promoDiscount > 0
    ? [customerInfo.note || '', `Coupon: ${promoCode} (-৳${cartData.promoDiscount.toLocaleString()})`].filter(Boolean).join(' | ')
    : (customerInfo.note || '');

  const orderId = await generateOrderId();
  const now = localISOString();
  const order = {
    orderId,
    items: cartData.items.map(item => ({
      id: item.id,
      brand: item.brand || '',
      name: item.name,
      desc: item.desc || '',
      price: item.price,
      oldPrice: item.oldPrice || null,
      qty: item.qty,
      emoji: item.emoji || '🛍️',
      img: item.img || null,
      category: item.category || 'general'
    })),
    customer: {
      name: customerInfo.name || 'Customer',
      phone: customerInfo.phone || '',
      email: customerInfo.email || '',
      address: customerInfo.address || '',
      city: customerInfo.city || 'Dhaka',
      note: noteCombined
    },
    couponCode: cartData.promoDiscount > 0 ? promoCode : null,
    discount: cartData.promoDiscount,
    mrpSavings: cartData.mrpSavings,
    subtotal: cartData.subtotal,
    shipping: cartData.shipping,
    savings: cartData.savings,
    total: cartData.total,
    paymentMethod: paymentMethod || 'cod',
    status: 'pending',
    createdAt: now,
    updatedAt: now
  };

  // 1. Save locally first (offline-safe)
  await dbPut('orders', order);

  // 2. Save customer info for future auto-fill
  if (customerInfo.phone) {
    try {
      await dbPut('customers', {
        phone: customerInfo.phone,
        name: customerInfo.name || '',
        email: customerInfo.email || '',
        address: customerInfo.address || '',
        city: customerInfo.city || '',
        lastOrderAt: now
      });
    } catch (err) {}
  }

  // 3. Sync to Supabase Cloud
  if (typeof API !== 'undefined') {
    try {
      const res = await API.createOrder(order);
      if (res?.data?.orderId && res.data.orderId !== order.orderId) {
        const oldId = order.orderId;
        order.orderId = res.data.orderId;
        await dbDelete('orders', oldId);
        await dbPut('orders', order);
      }
    } catch (err) {
      console.warn('Supabase order sync notice (saved locally):', err.message);
    }
  }

  // 4. Clear cart
  await dbClearCart();

  return order;
}

async function dbGetOrders(forcePhone = '') {
  await openDB();
  const localOrders = await dbGetAll('orders');
  const localMap = new Map(localOrders.map(o => [o.orderId, o]));
  const localIds = localOrders.map(o => o.orderId).filter(Boolean);

  if (typeof API !== 'undefined') {
    try {
      const user = API.getUser();
      const phone = forcePhone || user?.phone || (await dbGetLastCustomer())?.phone || '';

      let queryOptions = null;
      if (user?.role === 'admin') {
        queryOptions = { all: true };
      } else if (user?.id || phone || localIds.length > 0) {
        queryOptions = {};
        if (user?.id) queryOptions.userId = user.id;
        if (phone) queryOptions.phone = phone;
        if (localIds.length > 0) queryOptions.ids = localIds;
      }

      if (queryOptions !== null) {
        const res = await API.getOrders(queryOptions);
        if (res?.data?.orders && Array.isArray(res.data.orders)) {
          for (const ord of res.data.orders) {
            const existing = localMap.get(ord.orderId);
            if ((!ord.items || ord.items.length === 0) && existing?.items?.length > 0) {
              ord.items = existing.items;
            }
            if (existing?.couponCode && !ord.couponCode) {
              ord.couponCode = existing.couponCode;
              ord.discount = existing.discount || 0;
            }
            if (existing?.mrpSavings != null && ord.mrpSavings == null) {
              ord.mrpSavings = existing.mrpSavings;
            }
            await dbPut('orders', ord);
          }
        }
      }
    } catch (e) {
      console.warn('Supabase orders sync notice:', e.message);
    }
  }

  const updatedOrders = await dbGetAll('orders');
  return updatedOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

async function dbGetOrder(orderId) {
  await openDB();
  const localOrder = await dbGet('orders', orderId);
  if (typeof API !== 'undefined') {
    try {
      const res = await API.getOrder(orderId);
      if (res?.data?.order) {
        const ord = res.data.order;
        if ((!ord.items || ord.items.length === 0) && localOrder?.items?.length > 0) {
          ord.items = localOrder.items;
        }
        if (localOrder?.couponCode && !ord.couponCode) {
          ord.couponCode = localOrder.couponCode;
          ord.discount = localOrder.discount || 0;
        }
        await dbPut('orders', ord);
        return ord;
      }
    } catch (e) {}
  }
  return localOrder;
}

async function dbSyncOrdersWithSupabase() {
  return await dbGetOrders();
}

// ===== CUSTOMER OPERATIONS =====

async function dbGetCustomer(phone) {
  return await dbGet('customers', phone);
}

async function dbGetLastCustomer() {
  const customers = await dbGetAll('customers');
  if (customers.length === 0) return null;
  return customers.sort((a, b) => new Date(b.lastOrderAt) - new Date(a.lastOrderAt))[0];
}

// ===== MIGRATION: Import legacy localStorage cart =====
async function migrateLocalStorageCart() {
  try {
    const old = JSON.parse(localStorage.getItem('st_cart') || '[]');
    if (!Array.isArray(old) || old.length === 0) return;

    await openDB();
    for (const item of old) {
      const found = findProduct(item.id || item.name);
      if (found) {
        await dbAddToCart(found.id, found.name, found.price, found.emoji, item.qty || 1, false);
      } else {
        const fallbackId = 'legacy_' + String(item.name || 'item').toLowerCase().replace(/\s+/g, '_');
        await dbAddToCart(fallbackId, item.name, item.price, item.emoji, item.qty || 1, false);
      }
    }
    localStorage.removeItem('st_cart');
  } catch (e) {
    console.warn('Cart migration skipped:', e);
  }
}

async function syncCartWithSupabase() {
  if (typeof API === 'undefined') return;
  try {
    const localItems = await dbGetCart();
    if (localItems.length > 0) {
      await API.syncCart(localItems, false);
    }
  } catch (e) {
    console.warn('Cart sync notice:', e.message);
  }
}

// Ordered initialization (called from app.js on DOMContentLoaded after PRODUCTS exists)
async function initDBAndSync() {
  if (_dbInitPromise) return _dbInitPromise;
  _dbInitPromise = (async () => {
    try {
      await openDB();
      await migrateLocalStorageCart();
      // Only touch cloud SDK if user has items to sync or is logged in
      const localItems = await dbGetCart();
      if (localItems.length > 0) {
        syncCartWithSupabase().catch(() => {});
      }
    } catch (err) {
      console.error('DB init failed:', err);
    }
  })();
  return _dbInitPromise;
}
