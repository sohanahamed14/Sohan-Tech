// ==========================================================
// SOHAN TECH — Frontend API Client (Supabase Cloud Backend)
// Lazy SDK loader, crypto tokens, strict query scoping & error checks
// ==========================================================

const SUPABASE_URL = 'https://jcbuqexnysxahbfwaciu.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpjYnVxZXhueXN4YWhiZndhY2l1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc3MTI5MzgsImV4cCI6MjEwMzI4ODkzOH0.oFP4j1xjCXFyw6szYyzdBDpqLJNIFtXw4jAGdbbGX7c';
const SUPABASE_SDK_URL = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';

const USER_FIELDS = 'id,name,email,phone,role,city,address,created_at';

function randomToken(prefix = '', bytes = 24) {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      const arr = new Uint8Array(bytes);
      crypto.getRandomValues(arr);
      return prefix + Array.from(arr, b => b.toString(16).padStart(2, '0')).join('');
    }
  } catch (e) {}
  let out = '';
  while (out.length < bytes * 2) {
    out += Math.random().toString(36).slice(2);
  }
  return prefix + out.slice(0, bytes * 2) + Date.now().toString(36);
}

const API = (function () {
  let _client = null;
  let _clientPromise = null;
  let _sdkLoadPromise = null;

  function loadSupabaseSDK(timeoutMs = 5000) {
    if (typeof window === 'undefined') return Promise.resolve(false);
    if (window.supabase?.createClient) return Promise.resolve(true);
    if (_sdkLoadPromise) return _sdkLoadPromise;

    _sdkLoadPromise = new Promise((resolve) => {
      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (!ok) _sdkLoadPromise = null;
        resolve(ok);
      };

      const timer = setTimeout(() => done(false), timeoutMs);

      const existing = document.querySelector(`script[src="${SUPABASE_SDK_URL}"]`);
      if (existing) {
        if (window.supabase?.createClient) return done(true);
        existing.addEventListener('load', () => done(!!window.supabase?.createClient), { once: true });
        existing.addEventListener('error', () => done(false), { once: true });
        return;
      }

      const script = document.createElement('script');
      script.src = SUPABASE_SDK_URL;
      script.async = true;
      script.crossOrigin = 'anonymous';
      script.onload = () => done(!!window.supabase?.createClient);
      script.onerror = () => done(false);
      document.head.appendChild(script);
    });

    return _sdkLoadPromise;
  }

  async function getClient(timeoutMs = 5000) {
    if (_client) return _client;
    if (_clientPromise) return _clientPromise;

    _clientPromise = (async () => {
      const loaded = await loadSupabaseSDK(timeoutMs);
      if (!loaded || typeof window === 'undefined' || !window.supabase?.createClient) {
        _clientPromise = null;
        return null;
      }
      try {
        _client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        return _client;
      } catch (e) {
        _clientPromise = null;
        return null;
      }
    })();

    return _clientPromise;
  }

  async function requireClient() {
    const sb = await getClient();
    if (!sb) throw new Error('Offline mode — saved locally');
    return sb;
  }

  // Cryptographic session ID for guest cart tracking
  let sessionId = localStorage.getItem('st_session_id');
  if (!sessionId) {
    sessionId = randomToken('sess_', 16);
    localStorage.setItem('st_session_id', sessionId);
  }

  function getToken() {
    return localStorage.getItem('st_token') || '';
  }
  function setToken(token) {
    if (token) localStorage.setItem('st_token', token);
    else localStorage.removeItem('st_token');
  }
  function getUser() {
    try { return JSON.parse(localStorage.getItem('st_user') || 'null'); }
    catch (e) { return null; }
  }
  function setUser(user) {
    if (user) localStorage.setItem('st_user', JSON.stringify(user));
    else localStorage.removeItem('st_user');
  }
  function clearLocalAuth() {
    setToken(null);
    setUser(null);
    localStorage.removeItem('st_login_ts');
  }

  function normalizePhone(phone) {
    if (!phone) return null;
    const cleaned = String(phone).replace(/[^0-9+]/g, '');
    return cleaned || null;
  }

  function formatUser(row) {
    return {
      id: row.id,
      name: row.name,
      email: row.email,
      phone: row.phone,
      role: row.role || 'user',
      city: row.city || 'Dhaka',
      address: row.address || '',
      created_at: row.created_at || null
    };
  }

  function formatOrderItem(i) {
    return {
      id: i.product_id || i.id || '',
      name: i.name || 'Product',
      brand: i.brand || '',
      price: parseFloat(i.price) || 0,
      oldPrice: i.old_price ? parseFloat(i.old_price) : null,
      qty: parseInt(i.qty, 10) || 1,
      emoji: i.emoji || '🛍️',
      img: i.image_url || null,
      category: i.category || 'general'
    };
  }

  function parseCouponFromNote(note) {
    const text = String(note || '');
    const m = text.match(/Coupon:\s*([A-Z0-9]+)\s*\(-৳([\d,]+)\)/i);
    if (!m) return { couponCode: null, discount: 0 };
    return {
      couponCode: m[1].toUpperCase(),
      discount: parseInt(m[2].replace(/,/g, ''), 10) || 0
    };
  }

  function formatOrder(o, items = []) {
    const { couponCode, discount } = parseCouponFromNote(o.customer_note);
    return {
      orderId: o.order_id,
      customer: {
        name: o.customer_name || '',
        phone: o.customer_phone || '',
        email: o.customer_email || '',
        address: o.customer_address || '',
        city: o.customer_city || 'Dhaka',
        note: o.customer_note || ''
      },
      couponCode,
      discount,
      subtotal: parseFloat(o.subtotal) || 0,
      shipping: parseFloat(o.shipping) || 0,
      savings: parseFloat(o.savings) || 0,
      total: parseFloat(o.total) || 0,
      paymentMethod: o.payment_method || 'cod',
      status: o.status || 'pending',
      createdAt: o.created_at,
      updatedAt: o.updated_at,
      items
    };
  }

  return {
    getClient,
    getSessionId: () => sessionId,
    getToken,
    getUser,

    isLoggedIn: () => {
      const token = getToken();
      const user = getUser();
      if (!token || !user) return false;
      const loginTs = parseInt(localStorage.getItem('st_login_ts') || '0', 10);
      if (loginTs && (Date.now() - loginTs) > 30 * 24 * 60 * 60 * 1000) {
        clearLocalAuth();
        return false;
      }
      return true;
    },

    async _hashPassword(password) {
      const encoder = new TextEncoder();
      const salt = 'ST_' + password.length + '_sohantech_v2_' + (password.charCodeAt(0) || 0);
      const data = encoder.encode(password + salt);
      const hashBuffer = await crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
    },

    // --- AUTH ---
    async register(name, email, phone, password, address = '', city = 'Dhaka') {
      const sb = await requireClient();
      const normEmail = String(email || '').toLowerCase().trim();
      const normPhone = normalizePhone(phone);

      const { data: existing } = await sb.from('users').select('id').eq('email', normEmail).limit(1);
      if (existing && existing.length > 0) throw new Error('An account with this email already exists.');

      if (normPhone) {
        const { data: phoneExists } = await sb.from('users').select('id').eq('phone', normPhone).limit(1);
        if (phoneExists && phoneExists.length > 0) throw new Error('An account with this phone number already exists.');
      }

      const hashedPw = await this._hashPassword(password);
      const token = randomToken('tok_', 24);

      const { data: inserted, error } = await sb.from('users').insert({
        name: String(name || '').trim(),
        email: normEmail,
        phone: normPhone,
        password: hashedPw,
        role: 'user',
        address: address ? String(address).trim() : null,
        city: city ? String(city).trim() : 'Dhaka'
      }).select(USER_FIELDS);

      if (error) throw new Error(error.message || 'Registration failed');
      if (!inserted || inserted.length === 0) throw new Error('Registration failed');

      const user = formatUser(inserted[0]);

      const { error: sessErr } = await sb.from('user_sessions').insert({
        user_id: user.id,
        token,
        expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
      });
      if (sessErr) console.warn('Session insert notice:', sessErr.message);

      setToken(token);
      setUser(user);
      localStorage.setItem('st_login_ts', String(Date.now()));
      return { success: true, data: { user, token }, message: 'Registration successful!' };
    },

    async login(identifier, password) {
      const sb = await requireClient();
      const hashedPw = await this._hashPassword(password);
      const rawId = String(identifier || '').trim();

      let query;
      if (rawId.includes('@')) {
        query = sb.from('users')
          .select(USER_FIELDS)
          .eq('email', rawId.toLowerCase())
          .eq('password', hashedPw)
          .limit(1);
      } else {
        const cleanPhone = normalizePhone(rawId);
        if (!cleanPhone) throw new Error('Invalid email/phone or password.');
        query = sb.from('users')
          .select(USER_FIELDS)
          .eq('phone', cleanPhone)
          .eq('password', hashedPw)
          .limit(1);
      }

      const { data: rows, error } = await query;
      if (error) throw new Error(error.message);
      if (!rows || rows.length === 0) throw new Error('Invalid email/phone or password.');

      const user = formatUser(rows[0]);
      const token = randomToken('tok_', 24);

      const { error: sessErr } = await sb.from('user_sessions').insert({
        user_id: user.id,
        token,
        expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
      });
      if (sessErr) console.warn('Session insert notice:', sessErr.message);

      setToken(token);
      setUser(user);
      localStorage.setItem('st_login_ts', String(Date.now()));
      return { success: true, data: { user, token }, message: 'Login successful!' };
    },

    async logout() {
      const token = getToken();
      if (token) {
        try {
          const sb = await getClient(1500);
          if (sb) await sb.from('user_sessions').delete().eq('token', token);
        } catch (e) {}
      }
      clearLocalAuth();
    },

    async getMe() {
      const token = getToken();
      if (!token) throw new Error('Not authenticated');
      const sb = await requireClient();

      const { data: sessions, error: sErr } = await sb.from('user_sessions')
        .select('user_id,expires_at')
        .eq('token', token)
        .gt('expires_at', new Date().toISOString())
        .limit(1);
      if (sErr) throw new Error(sErr.message);
      if (!sessions || sessions.length === 0) {
        clearLocalAuth();
        throw new Error('Session expired');
      }

      const { data: rows, error: uErr } = await sb.from('users')
        .select(USER_FIELDS)
        .eq('id', sessions[0].user_id)
        .limit(1);
      if (uErr) throw new Error(uErr.message);
      if (!rows || rows.length === 0) {
        clearLocalAuth();
        throw new Error('User not found');
      }

      const user = formatUser(rows[0]);
      setUser(user);

      // Lightweight live stats
      const stats = { total_orders: 0, total_spent: 0, cart_count: 0 };
      try {
        const orderQueries = [
          sb.from('orders').select('order_id,total').eq('user_id', user.id)
        ];
        if (user.phone) {
          orderQueries.push(sb.from('orders').select('order_id,total').eq('customer_phone', user.phone));
        }
        const [cartRes, ...ordResults] = await Promise.all([
          sb.from('cart_items').select('qty').eq('session_id', sessionId),
          ...orderQueries
        ]);
        const seen = new Map();
        ordResults.forEach(r => (r?.data || []).forEach(o => seen.set(o.order_id, parseFloat(o.total) || 0)));
        stats.total_orders = seen.size;
        stats.total_spent = Array.from(seen.values()).reduce((a, b) => a + b, 0);
        stats.cart_count = (cartRes?.data || []).reduce((s, r) => s + (parseInt(r.qty, 10) || 0), 0);
      } catch (e) {}

      return { user, stats };
    },

    async updateProfile(updates = {}) {
      const user = getUser();
      if (!user) throw new Error('Not logged in');
      const sb = await requireClient();

      const safeUpdates = {};
      if ('name' in updates && updates.name != null) safeUpdates.name = String(updates.name).trim();
      if ('phone' in updates) safeUpdates.phone = normalizePhone(updates.phone);
      if ('city' in updates && updates.city != null) safeUpdates.city = String(updates.city).trim();
      if ('address' in updates) safeUpdates.address = updates.address ? String(updates.address).trim() : null;

      if (updates.new_password) {
        if (!updates.old_password) throw new Error('Current password is required to set a new password.');
        if (String(updates.new_password).length < 6) throw new Error('New password must be at least 6 characters.');

        const oldHash = await this._hashPassword(updates.old_password);
        const { data: checkRows, error: chkErr } = await sb
          .from('users')
          .select('id')
          .eq('id', user.id)
          .eq('password', oldHash)
          .limit(1);
        if (chkErr) throw new Error(chkErr.message);
        if (!checkRows || checkRows.length === 0) throw new Error('Current password is incorrect.');

        safeUpdates.password = await this._hashPassword(updates.new_password);
      }

      if (Object.keys(safeUpdates).length === 0) {
        return { success: true, data: { user } };
      }

      safeUpdates.updated_at = new Date().toISOString();
      const { data, error } = await sb.from('users')
        .update(safeUpdates)
        .eq('id', user.id)
        .select(USER_FIELDS);

      if (error) throw new Error(error.message);
      if (!data || data.length === 0) throw new Error('Profile update failed');

      const updatedUser = formatUser(data[0]);
      setUser(updatedUser);
      return { success: true, data: { user: updatedUser } };
    },

    async getUsers(query = '') {
      const sb = await requireClient();
      let q = sb.from('users').select(USER_FIELDS);
      const safeQ = String(query || '').trim().replace(/[,().%*]/g, '');
      if (safeQ) {
        q = q.or(`name.ilike.%${safeQ}%,email.ilike.%${safeQ}%,phone.ilike.%${safeQ}%`);
      }
      const { data, error } = await q.order('created_at', { ascending: false }).limit(50);
      if (error) throw new Error(error.message);

      const users = (data || []).map(u => ({ ...u, total_orders: 0, total_spent: 0 }));

      // Aggregate real order counts & totals per user
      if (users.length > 0) {
        try {
          const { data: ordRows } = await sb
            .from('orders')
            .select('order_id,user_id,customer_phone,total')
            .limit(1000);
          const byId = new Map();
          const byPhone = new Map();
          users.forEach(u => {
            byId.set(u.id, u);
            if (u.phone) byPhone.set(u.phone, u);
          });
          const seenPerUser = new Map();
          (ordRows || []).forEach(o => {
            const target = (o.user_id && byId.get(o.user_id)) || (o.customer_phone && byPhone.get(o.customer_phone));
            if (!target) return;
            const key = `${target.id}:${o.order_id}`;
            if (seenPerUser.has(key)) return;
            seenPerUser.set(key, true);
            target.total_orders += 1;
            target.total_spent += parseFloat(o.total) || 0;
          });
        } catch (aggErr) {
          console.warn('User order aggregation notice:', aggErr?.message || aggErr);
        }
      }

      return { success: true, data: { users } };
    },

    // --- CART (Supabase DB) ---
    async getCart() {
      const sb = await getClient();
      if (!sb) return { success: false, data: { items: [], subtotal: 0, shipping: 0, total: 0, count: 0 } };
      const { data, error } = await sb
        .from('cart_items')
        .select('*')
        .eq('session_id', sessionId);
      if (error) return { success: false, error: error.message, data: { items: [], subtotal: 0, shipping: 0, total: 0, count: 0 } };

      const items = (data || []).map(r => ({
        id: r.product_id,
        name: r.name,
        brand: r.brand || '',
        price: parseFloat(r.price) || 0,
        oldPrice: r.old_price ? parseFloat(r.old_price) : null,
        qty: parseInt(r.qty, 10) || 1,
        emoji: r.emoji || '🛍️',
        img: r.image_url || null,
        category: r.category || 'general'
      }));
      const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
      const count = items.reduce((s, i) => s + i.qty, 0);
      const shipping = subtotal >= 5000 || count === 0 ? 0 : 99;
      const total = subtotal + shipping;
      return { success: true, data: { items, subtotal, shipping, total, count } };
    },

    async addToCart(product, qty = 1) {
      const sb = await getClient();
      if (!sb) return { success: false, error: 'Offline' };
      const userId = getUser()?.id || null;
      const { data: existing, error: selErr } = await sb
        .from('cart_items')
        .select('id,qty')
        .eq('session_id', sessionId)
        .eq('product_id', product.id)
        .limit(1);
      if (selErr) return { success: false, error: selErr.message };

      if (existing && existing.length > 0) {
        const { error } = await sb.from('cart_items')
          .update({ qty: existing[0].qty + qty, updated_at: new Date().toISOString() })
          .eq('id', existing[0].id);
        return { success: !error, error: error?.message };
      }

      const { error } = await sb.from('cart_items').insert({
        session_id: sessionId,
        user_id: userId,
        product_id: product.id,
        name: product.name,
        brand: product.brand || '',
        price: product.price,
        old_price: product.old || product.oldPrice || null,
        qty,
        emoji: product.emoji || '🛍️',
        image_url: product.img || null,
        category: product.category || 'general'
      });
      return { success: !error, error: error?.message };
    },

    async updateCartQty(productId, qty) {
      const sb = await getClient();
      if (!sb) return { success: false, error: 'Offline' };
      const { error } = await sb.from('cart_items')
        .update({ qty, updated_at: new Date().toISOString() })
        .eq('session_id', sessionId)
        .eq('product_id', productId);
      return { success: !error, error: error?.message };
    },

    async removeFromCart(productId) {
      const sb = await getClient();
      if (!sb) return { success: false, error: 'Offline' };
      const { error } = await sb.from('cart_items')
        .delete()
        .eq('session_id', sessionId)
        .eq('product_id', productId);
      return { success: !error, error: error?.message };
    },

    async clearCart() {
      const sb = await getClient();
      if (!sb) return { success: false, error: 'Offline' };
      const { error } = await sb.from('cart_items')
        .delete()
        .eq('session_id', sessionId);
      return { success: !error, error: error?.message };
    },

    async syncCart(items, replace = false) {
      const sb = await getClient();
      if (!sb) return { success: false, error: 'Offline' };
      if (replace) {
        const { error: delErr } = await sb.from('cart_items').delete().eq('session_id', sessionId);
        if (delErr) return { success: false, error: delErr.message };
      }
      if (items && items.length > 0) {
        const userId = getUser()?.id || null;
        const rows = items.map(i => ({
          session_id: sessionId,
          user_id: userId,
          product_id: i.id,
          name: i.name,
          brand: i.brand || '',
          price: i.price,
          old_price: i.oldPrice || null,
          qty: i.qty || 1,
          emoji: i.emoji || '🛍️',
          image_url: i.img || null,
          category: i.category || 'general'
        }));
        const { error } = await sb.from('cart_items').upsert(rows, { onConflict: 'session_id,product_id' });
        return { success: !error, error: error?.message };
      }
      return { success: true };
    },

    // --- ORDERS (Supabase DB) ---
    async createOrder(orderPayload) {
      const sb = await requireClient();
      const o = orderPayload;
      const orderRow = {
        order_id: o.orderId,
        user_id: getUser()?.id || null,
        customer_name: o.customer?.name || '',
        customer_phone: o.customer?.phone || '',
        customer_email: o.customer?.email || '',
        customer_address: o.customer?.address || '',
        customer_city: o.customer?.city || 'Dhaka',
        customer_note: o.customer?.note || '',
        subtotal: o.subtotal || 0,
        shipping: o.shipping || 0,
        savings: o.savings || 0,
        total: o.total || 0,
        payment_method: o.paymentMethod || 'cod'
      };
      const { error: oErr } = await sb.from('orders').insert(orderRow);
      if (oErr) throw new Error(oErr.message);

      if (o.items && o.items.length > 0) {
        const itemRows = o.items.map(i => ({
          order_id: o.orderId,
          product_id: i.id || '',
          name: i.name,
          brand: i.brand || '',
          price: i.price,
          old_price: i.oldPrice || null,
          qty: i.qty || 1,
          emoji: i.emoji || '🛍️',
          image_url: i.img || null,
          category: i.category || 'general'
        }));
        const { error: oiErr } = await sb.from('order_items').insert(itemRows);
        if (oiErr) {
          console.warn('Order items insert notice:', oiErr.message);
        }
      }

      return { success: true, data: { orderId: o.orderId } };
    },

    async getOrders(options = {}) {
      const opts = typeof options === 'string' ? { phone: options } : (options || {});
      const all = opts.all === true;
      const userId = opts.userId || null;
      const phone = opts.phone || '';
      const ids = Array.isArray(opts.ids) ? opts.ids.filter(Boolean) : [];

      // Never leak other customers' orders when no scope is supplied
      if (!all && !userId && !phone && ids.length === 0) {
        return { success: true, data: { orders: [] } };
      }

      const sb = await requireClient();
      const queries = [];
      if (all) {
        queries.push(sb.from('orders').select('*').order('created_at', { ascending: false }).limit(100));
      } else {
        if (userId) {
          queries.push(sb.from('orders').select('*').eq('user_id', userId).order('created_at', { ascending: false }).limit(100));
        }
        if (phone) {
          queries.push(sb.from('orders').select('*').eq('customer_phone', phone).order('created_at', { ascending: false }).limit(100));
        }
        if (ids.length > 0) {
          queries.push(sb.from('orders').select('*').in('order_id', ids).order('created_at', { ascending: false }).limit(100));
        }
      }

      const results = await Promise.all(queries);
      const map = new Map();
      for (const res of results) {
        if (res.error) throw new Error(res.error.message);
        (res.data || []).forEach(row => map.set(row.order_id, row));
      }

      const rows = Array.from(map.values())
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

      const orderIds = rows.map(r => r.order_id).filter(Boolean);
      const itemsByOrder = new Map();
      if (orderIds.length > 0) {
        try {
          const { data: allItems, error: itemsErr } = await sb
            .from('order_items')
            .select('*')
            .in('order_id', orderIds);
          if (itemsErr) {
            console.warn('Order items batch fetch notice:', itemsErr.message);
          } else {
            (allItems || []).forEach(it => {
              if (!itemsByOrder.has(it.order_id)) itemsByOrder.set(it.order_id, []);
              itemsByOrder.get(it.order_id).push(formatOrderItem(it));
            });
          }
        } catch (itemErr) {
          console.warn('Order items batch fetch notice:', itemErr?.message || itemErr);
        }
      }

      const orders = rows.map(o => formatOrder(o, itemsByOrder.get(o.order_id) || []));
      return { success: true, data: { orders } };
    },

    async getOrder(orderId) {
      const sb = await requireClient();
      const { data: oData, error } = await sb.from('orders').select('*').eq('order_id', orderId).limit(1);
      if (error) throw new Error(error.message);
      if (!oData || oData.length === 0) throw new Error('Order not found');
      const o = oData[0];

      const { data: items } = await sb.from('order_items').select('*').eq('order_id', orderId);
      const order = formatOrder(o, (items || []).map(formatOrderItem));
      return { success: true, data: { order } };
    },

    async updateOrder(orderId, updates = {}) {
      const sb = await requireClient();
      const allowed = ['status', 'customer_note', 'payment_method'];
      const payload = {};
      for (const key of allowed) {
        if (key in updates) payload[key] = updates[key];
      }
      if (Object.keys(payload).length === 0) throw new Error('No valid fields to update');

      const { data, error } = await sb
        .from('orders')
        .update({ ...payload, updated_at: new Date().toISOString() })
        .eq('order_id', orderId)
        .select('order_id,status,payment_method,updated_at');

      if (error) throw new Error(error.message);
      return { success: true, data: data?.[0] || {}, message: 'Order updated' };
    },

    // --- NEWSLETTER (Supabase DB) ---
    async subscribeNewsletter(email, source = 'homepage_stay_in_the_loop') {
      const sb = await requireClient();
      const { error } = await sb.from('newsletter_subscribers')
        .upsert({ email: String(email || '').toLowerCase().trim(), source }, { onConflict: 'email' });
      if (error) throw new Error(error.message);
      return { success: true, message: 'Subscribed!' };
    },

    async getNewsletterSubscribers() {
      const sb = await requireClient();
      const { data, error } = await sb.from('newsletter_subscribers').select('*').order('created_at', { ascending: false });
      if (error) throw new Error(error.message);
      return { success: true, data: { subscribers: data || [] } };
    },

    async checkHealth() {
      try {
        const sb = await getClient(2500);
        if (!sb) return { success: false, message: 'Offline (local cache active)' };
        const { error } = await sb.from('users').select('id', { count: 'exact', head: true });
        return { success: !error, message: error ? error.message : 'Supabase Cloud connected' };
      } catch (e) {
        return { success: false, message: e.message };
      }
    }
  };
})();

// Verify session lazily ONLY when user is logged in
document.addEventListener('DOMContentLoaded', () => {
  if (API.isLoggedIn()) {
    API.getMe().catch(() => {});
  }
});
