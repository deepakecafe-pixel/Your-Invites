// WeddingStories shared Supabase browser client
// Uses ONLY the public publishable key (never embed service_role / secret keys in frontend code).
(function () {
  const SUPABASE_URL = 'https://skypnwuksatydkclowce.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_ejlYXMfKP-32Q-OzLtLHuQ_Y3p79oJL';
  const STORAGE_BUCKET = 'invitation-photos';

  let _client = null;

  function getClient() {
    if (_client) return _client;
    if (typeof window !== 'undefined' && window.supabase && typeof window.supabase.createClient === 'function') {
      _client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: { persistSession: true, autoRefreshToken: true }
      });
    }
    return _client;
  }

  function cleanDate(val) {
    if (!val || typeof val !== 'string') return null;
    const m = val.trim().match(/^(\d{4}-\d{2}-\d{2})/);
    return m ? m[1] : null;
  }

  function cleanPhone(val) {
    const d = String(val || '').replace(/\D+/g, '');
    return d || null;
  }

  function makeSlug(groom, bride) {
    return ((groom || 'groom') + '-' + (bride || 'bride'))
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'our-wedding';
  }

  function dataUrlToBlob(dataUrl) {
    const parts = String(dataUrl).split(',');
    if (parts.length !== 2) return null;
    const mimeMatch = parts[0].match(/data:([^;]+);base64/);
    const mime = mimeMatch ? mimeMatch[1] : 'image/jpeg';
    const bin = atob(parts[1]);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: mime });
  }

  async function uploadDraftPhotos(photos, prefix) {
    const sb = getClient();
    if (!sb || !Array.isArray(photos) || !photos.length) return [];
    const safePrefix = String(prefix || 'draft').toLowerCase().replace(/[^a-z0-9-]+/g, '-').slice(0, 40) || 'draft';
    const urls = [];
    for (let i = 0; i < Math.min(photos.length, 9); i++) {
      const p = photos[i];
      if (typeof p !== 'string') continue;
      if (/^https?:\/\//.test(p)) {
        urls.push(p);
        continue;
      }
      if (!p.startsWith('data:image/')) continue;
      try {
        const blob = dataUrlToBlob(p);
        if (!blob || blob.size > 3 * 1024 * 1024) continue;
        const ext = blob.type === 'image/png' ? 'png' : blob.type === 'image/webp' ? 'webp' : 'jpg';
        const path = 'drafts/' + safePrefix + '-' + Date.now() + '-' + i + '.' + ext;
        const { error } = await sb.storage.from(STORAGE_BUCKET).upload(path, blob, {
          contentType: blob.type,
          upsert: false
        });
        if (!error) {
          const { data } = sb.storage.from(STORAGE_BUCKET).getPublicUrl(path);
          if (data && data.publicUrl) urls.push(data.publicUrl);
        }
      } catch (_) {}
    }
    return urls;
  }

  async function saveInquiry(payload) {
    const sb = getClient();
    if (!sb) return { ok: false, error: 'Supabase client unavailable' };
    const row = {
      name: String(payload.name || '').trim().slice(0, 120),
      phone: cleanPhone(payload.phone),
      email: (String(payload.email || '').trim().slice(0, 160)) || null,
      city: (String(payload.city || '').trim().slice(0, 120)) || null,
      event_date: cleanDate(payload.eventDate),
      template_slug: (String(payload.templateSlug || '').trim().slice(0, 80)) || null,
      message: String(payload.message || '').trim().slice(0, 2000),
      source_page: String(payload.sourcePage || location.pathname || 'index.html').slice(0, 120),
      status: 'new'
    };
    if (!row.name || !row.message) return { ok: false, error: 'Name and message are required' };
    const { error } = await sb.from('inquiries').insert([row]);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  async function saveReview(payload) {
    const sb = getClient();
    if (!sb) return { ok: false, error: 'Supabase client unavailable' };
    const rating = Math.min(5, Math.max(1, parseInt(payload.rating, 10) || 5));
    const row = {
      name: String(payload.name || '').trim().slice(0, 120),
      meta: (String(payload.meta || '').trim().slice(0, 160)) || 'Verified Customer',
      rating,
      message: String(payload.message || '').trim().slice(0, 2000),
      is_approved: false
    };
    if (!row.name || !row.message) return { ok: false, error: 'Name and feedback are required' };
    const { error } = await sb.from('reviews').insert([row]);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  async function saveInvitation(data, sourcePage) {
    const sb = getClient();
    if (!sb || !data) return { ok: false, error: 'Supabase client unavailable' };
    const groom = String(data.groom || data.groomFull || '').trim().slice(0, 120);
    const bride = String(data.bride || data.brideFull || '').trim().slice(0, 120);
    if (!groom || !bride) return { ok: false, error: 'Groom and bride names are required' };

    const slug = makeSlug(groom, bride);
    const uploadedUrls = await uploadDraftPhotos(data.photos, slug);
    const status = 'draft';

    const row = {
      client_ref: data.id ? String(data.id).slice(0, 120) : null,
      template_slug: String(data.template || 'royal-purple').slice(0, 80),
      slug,
      status,
      groom,
      bride,
      groom_full: (String(data.groomFull || '').trim().slice(0, 160)) || null,
      bride_full: (String(data.brideFull || '').trim().slice(0, 160)) || null,
      groom_father: (String(data.groomFather || '').trim().slice(0, 160)) || null,
      groom_mother: (String(data.groomMother || '').trim().slice(0, 160)) || null,
      groom_grand: (String(data.groomGrand || '').trim().slice(0, 200)) || null,
      bride_father: (String(data.brideFather || '').trim().slice(0, 160)) || null,
      bride_mother: (String(data.brideMother || '').trim().slice(0, 160)) || null,
      family_format: (String(data.familyFormat || '').trim().slice(0, 40)) || null,
      groom_parents: (String(data.groomParents || '').trim().slice(0, 240)) || null,
      bride_parents: (String(data.brideParents || '').trim().slice(0, 240)) || null,
      wedding_date: cleanDate(data.weddingDate),
      wedding_time: (String(data.weddingTime || '').trim().slice(0, 60)) || null,
      venue: (String(data.venue || '').trim().slice(0, 200)) || null,
      city: (String(data.city || '').trim().slice(0, 120)) || null,
      state: (String(data.state || '').trim().slice(0, 120)) || null,
      address: (String(data.address || '').trim().slice(0, 400)) || null,
      maps_url: (String(data.mapsUrl || '').trim().slice(0, 400)) || null,
      phone: cleanPhone(data.phone || data.rsvpWhatsapp),
      rsvp_enabled: typeof data.rsvpEnabled === 'boolean' ? data.rsvpEnabled : true,
      rsvp_contact: (String(data.rsvpContact || '').trim().slice(0, 160)) || null,
      rsvp_whatsapp: cleanPhone(data.rsvpWhatsapp || data.phone),
      rsvp_deadline: cleanDate(data.rsvpDeadline),
      rsvp_email: (String(data.rsvpEmail || '').trim().slice(0, 160)) || null,
      quote_welcome: (String(data.quoteWelcome || '').trim().slice(0, 300)) || null,
      quote_main: (String(data.quoteMain || '').trim().slice(0, 1000)) || null,
      quote_closing: (String(data.quoteClosing || '').trim().slice(0, 500)) || null,
      theme_color: (String(data.themeColor || '').trim().slice(0, 40)) || null,
      music_toggle: (String(data.musicToggle || '').trim().slice(0, 20)) || null,
      functions: Array.isArray(data.functions) ? data.functions : [],
      photos: uploadedUrls,
      plan: String(data.plan || 'Free').slice(0, 60),
      validity: data.validity ? String(data.validity).slice(0, 20) : null,
      expires_at: data.expiresAt || null,
      source_page: String(sourcePage || location.pathname || 'customize.html').slice(0, 120)
    };

    const { error } = await sb.from('invitations').insert([row]);
    if (error) return { ok: false, error: error.message };
    return { ok: true, photos: uploadedUrls, slug };
  }

  async function saveRsvp(payload) {
    const sb = getClient();
    if (!sb) return { ok: false, error: 'Supabase client unavailable' };
    const count = Math.min(50, Math.max(0, parseInt(payload.guestsCount, 10) || 1));
    const row = {
      invitation_client_ref: payload.invitationClientRef ? String(payload.invitationClientRef).slice(0, 120) : null,
      template_slug: payload.templateSlug ? String(payload.templateSlug).slice(0, 80) : null,
      couple_label: payload.coupleLabel ? String(payload.coupleLabel).slice(0, 180) : null,
      guest_name: String(payload.guestName || '').trim().slice(0, 120),
      attendance: String(payload.attendance || 'Attending').trim().slice(0, 80),
      guests_count: count,
      phone: cleanPhone(payload.phone),
      message: (String(payload.message || '').trim().slice(0, 1000)) || null
    };
    if (!row.guest_name) return { ok: false, error: 'Guest name is required' };
    const { error } = await sb.from('rsvps').insert([row]);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  async function savePaymentOrder(payload) {
    const sb = getClient();
    if (!sb) return { ok: false, error: 'Supabase client unavailable' };
    const validValidity = ['90', '365', 'forever'].includes(String(payload.validity)) ? String(payload.validity) : '90';
    const rawStatus = String(payload.status || 'demo_captured').toLowerCase();
    const status = rawStatus.includes('free') ? 'free_active' : rawStatus.includes('pending') ? 'pending_verification' : 'demo_captured';

    const row = {
      order_ref: String(payload.orderRef || ('ws_' + Date.now())).slice(0, 120),
      invitation_client_ref: payload.invitationClientRef ? String(payload.invitationClientRef).slice(0, 120) : null,
      couple: (String(payload.couple || '').trim().slice(0, 180)) || null,
      plan: String(payload.plan || 'Premium').slice(0, 80),
      validity: validValidity,
      validity_label: (String(payload.validityLabel || '').trim().slice(0, 120)) || null,
      payment_method: (String(payload.paymentMethod || '').trim().slice(0, 40)) || null,
      coupon_code: (String(payload.couponCode || '').trim().toUpperCase().slice(0, 40)) || null,
      amount_inr: Math.max(0, Math.round(Number(payload.amountInr) || 0)),
      currency: 'INR',
      status,
      expires_at: payload.expiresAt || null
    };
    const { error } = await sb.from('payment_orders').insert([row]);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  async function loadApprovedReviews() {
    const sb = getClient();
    if (!sb) return [];
    const { data, error } = await sb
      .from('reviews')
      .select('id, name, meta, rating, message, created_at')
      .eq('is_approved', true)
      .order('created_at', { ascending: false })
      .limit(12);
    return error || !Array.isArray(data) ? [] : data;
  }

  async function loadTemplates() {
    const sb = getClient();
    if (!sb) return [];
    const { data, error } = await sb
      .from('templates')
      .select('slug, name, category, tier, preview_path, cover_image, is_dynamic, is_active, sort_order')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });
    return error || !Array.isArray(data) ? [] : data;
  }

  async function getPublishedInvitation(slug) {
    const sb = getClient();
    if (!sb || !slug) return null;
    const { data, error } = await sb.rpc('get_published_invitation', { p_slug: String(slug).trim() });
    return error || !data ? null : data;
  }

  async function checkInvitationStatus(clientRef) {
    const sb = getClient();
    if (!sb || !clientRef) return { found: false, status: 'draft', is_live: false };
    const { data, error } = await sb.rpc('check_invitation_status', { p_client_ref: String(clientRef).trim() });
    return error || !data ? { found: false, status: 'draft', is_live: false } : data;
  }

  async function getOrderPublicStatus(txnid) {
    const sb = getClient();
    if (!sb || !txnid) return { found: false, status: 'unknown', is_paid: false };
    const { data, error } = await sb.rpc('get_order_public_status', { p_txnid: String(txnid).trim() });
    return error || !data ? { found: false, status: 'unknown', is_paid: false } : data;
  }

  window.WS_DB = {
    url: SUPABASE_URL,
    publishableKey: SUPABASE_PUBLISHABLE_KEY,
    getClient,
    saveInquiry,
    saveReview,
    saveInvitation,
    saveRsvp,
    savePaymentOrder,
    loadApprovedReviews,
    loadTemplates,
    getPublishedInvitation,
    checkInvitationStatus,
    getOrderPublicStatus
  };
})();
