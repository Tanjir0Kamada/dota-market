// supabase-config.js
const SUPABASE_URL = 'https://gbjshbkideeaxgqdijbj.supabase.co';
const SUPABASE_KEY = 'sb_publishable_oMQdZh6J8zaHin7u8TaNig_4zbvjCqA';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

function publicImageUrl(bucket, path) {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;
  const { data } = supabaseClient.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
}

const staticUrl = (file) => publicImageUrl('static', file);
const itemUrl   = (file) => publicImageUrl('item-images', file);
const avatarUrl = (file) => publicImageUrl('avatars', file);

const FALLBACK_ITEM_IMAGE = staticUrl('aganim.png');        // или itemUrl('aganim.png') — как удобнее
const FALLBACK_AVATAR     = staticUrl('avatar-placeholder.png');