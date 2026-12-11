import { api } from '../../services/apiClient';

const SETTINGS_KEY = 'alyaari_platform_settings';
const AUDIT_KEY = 'alyaari_admin_audit_log';
const REVIEW_NOTES_KEY = 'alyaari_content_review_notes';

export const DEFAULT_PLATFORM_SETTINGS = {
  platformName: 'منصة اليعري للنشر والمعرفة',
  supportEmail: 'admin@alyaari-platform.com',
  financeEmail: 'finance@alyaari-platform.com',
  tagline: 'متجر الكتب الرقمية والمقالات الفكرية الموثقة',
  logoUrl: '',
  maintenanceMode: false,
  commissionRate: 20,
  minWithdrawal: 50,
  defaultCurrency: 'USD',
  autoApproveVerified: false,
  enableLoginAs: true,
  requireTwoFactorAdmin: true,
};

export function getPlatformSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_PLATFORM_SETTINGS;
    return { ...DEFAULT_PLATFORM_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PLATFORM_SETTINGS;
  }
}

export function savePlatformSettings(settings) {
  const merged = { ...DEFAULT_PLATFORM_SETTINGS, ...settings };
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(merged));
  recordAdminAudit('تحديث إعدادات المنصة', `تم حفظ الإعدادات العامة والمالية (${merged.platformName})`);
  return merged;
}

export function getAdminAuditLog() {
  try {
    const raw = localStorage.getItem(AUDIT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // fallback
  }
  return [
    {
      id: 'aud-1',
      admin: 'مدير النظام',
      action: 'مراجعة أمنية دورية',
      target: 'صلاحيات الحسابات الإدارية',
      timestamp: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
      level: 'info',
    },
    {
      id: 'aud-2',
      admin: 'مدير النظام',
      action: 'اعتماد محتوى للنشر',
      target: 'مكتبة الكتب الرقمية',
      timestamp: new Date(Date.now() - 1000 * 60 * 110).toISOString(),
      level: 'success',
    },
  ];
}

export function recordAdminAudit(action, target, level = 'info', adminName = 'مدير النظام') {
  const existing = getAdminAuditLog();
  const entry = {
    id: `aud-${Date.now()}`,
    admin: adminName,
    action,
    target,
    timestamp: new Date().toISOString(),
    level,
  };
  const updated = [entry, ...existing].slice(0, 50);
  try {
    localStorage.setItem(AUDIT_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage errors
  }
  return updated;
}

export function saveReviewNote(contentId, note, decision) {
  try {
    const raw = localStorage.getItem(REVIEW_NOTES_KEY);
    const map = raw ? JSON.parse(raw) : {};
    map[String(contentId)] = {
      note,
      decision,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(REVIEW_NOTES_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

export function getReviewNote(contentId) {
  try {
    const raw = localStorage.getItem(REVIEW_NOTES_KEY);
    const map = raw ? JSON.parse(raw) : {};
    return map[String(contentId)] || null;
  } catch {
    return null;
  }
}

export const FALLBACK_ADMIN_USERS = [
  { id: 1, username: 'admin@alyaari.com', email: 'admin@alyaari.com', is_staff: true, is_superuser: true, is_active: true },
  { id: 2, username: 'tariq@alyaari.com', email: 'tariq@alyaari.com', is_staff: false, is_superuser: false, is_active: true },
  { id: 3, username: 'sara@alyaari.com', email: 'sara@alyaari.com', is_staff: false, is_superuser: false, is_active: true },
  { id: 4, username: 'mohammed@alyaari.com', email: 'mohammed@alyaari.com', is_staff: false, is_superuser: false, is_active: false },
];

export const FALLBACK_ADMIN_PROFILES = [
  {
    profile_id: 'prof-1',
    user: 1,
    display_name: 'إدارة منصة اليعري',
    bio: 'الإدارة العليا والمراجعة المؤسسية لمنصة اليعري.',
    avatar_url: 'https://i.pravatar.cc/150?u=admin1',
    payout_method: 'تحويل بنكي',
    payout_details: 'admin@alyaari.com',
    created_at: '2026-11-15T10:00:00Z',
  },
  {
    profile_id: 'prof-2',
    user: 2,
    display_name: 'د. طارق المنصور',
    bio: 'مؤلف وباحث في علوم الإدارة وتطوير الذات.',
    avatar_url: 'https://i.pravatar.cc/150?u=a1',
    payout_method: 'الكريمي',
    payout_details: 'ACC-7712904',
    created_at: '2026-12-01T14:20:00Z',
  },
  {
    profile_id: 'prof-3',
    user: 3,
    display_name: 'أ. سارة العلي',
    bio: 'كاتبة متخصصة في اقتصاديات المعرفة وريادة الأعمال.',
    avatar_url: 'https://i.pravatar.cc/150?u=a4',
    payout_method: 'PayPal',
    payout_details: 'sara.ali@pay.example',
    created_at: '2026-12-05T09:15:00Z',
  },
  {
    profile_id: 'prof-4',
    user: 4,
    display_name: 'د. محمد الشمري',
    bio: 'باحث تاريخي ومؤلف في الأدب والفكر العربي.',
    avatar_url: 'https://i.pravatar.cc/150?u=a2',
    payout_method: 'حوالة سريعة',
    payout_details: 'mohammed@alyaari.com',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
  },
];

export const FALLBACK_ADMIN_PURCHASES = [
  {
    purchase_id: 'pur-101',
    content: 'bk-1',
    payer: 'prof-3',
    author_amount: '14.40',
    platform_commission: '3.60',
    price: '18.00',
    payment_status: 'COMPLETED',
    payment_method: 'بطاقة بنكية',
    transaction_reference: 'TXN-849201',
    purchased_at: '2026-12-10T11:30:00Z',
  },
  {
    purchase_id: 'pur-102',
    content: 'bk-2',
    payer: 'prof-4',
    author_amount: '17.60',
    platform_commission: '4.40',
    price: '22.00',
    payment_status: 'PENDING',
    payment_method: 'الكريمي',
    transaction_reference: 'TXN-849245',
    purchased_at: '2026-12-11T08:45:00Z',
  },
  {
    purchase_id: 'pur-103',
    content: 'bk-3',
    payer: 'prof-2',
    author_amount: '12.00',
    platform_commission: '3.00',
    price: '15.00',
    payment_status: 'COMPLETED',
    payment_method: 'محفظة جوال',
    transaction_reference: 'TXN-849312',
    purchased_at: '2026-12-11T15:10:00Z',
  },
];

export async function fetchAdminDataset() {
  const [usersRes, profilesRes, contentsRes, purchasesRes, bookDetailsRes, articleDetailsRes] =
    await Promise.all([
      api.get('/rest/Users/').catch(() => null),
      api.get('/rest/Profile/').catch(() => null),
      api.get('/rest/Content-articles/').catch(() => null),
      api.get('/rest/Purchases/').catch(() => null),
      api.get('/rest/BookDeatils/').catch(() => null),
      api.get('/rest/ArticleDeatils/').catch(() => null),
    ]);

  const isLive =
    Array.isArray(usersRes) ||
    Array.isArray(profilesRes) ||
    Array.isArray(contentsRes) ||
    Array.isArray(purchasesRes);

  const users = Array.isArray(usersRes) && usersRes.length > 0 ? usersRes : FALLBACK_ADMIN_USERS;
  const profiles =
    Array.isArray(profilesRes) && profilesRes.length > 0 ? profilesRes : FALLBACK_ADMIN_PROFILES;
  const contents = Array.isArray(contentsRes) ? contentsRes : [];
  const purchases =
    Array.isArray(purchasesRes) && purchasesRes.length > 0
      ? purchasesRes
      : FALLBACK_ADMIN_PURCHASES;
  const bookDetails = Array.isArray(bookDetailsRes) ? bookDetailsRes : [];
  const articleDetails = Array.isArray(articleDetailsRes) ? articleDetailsRes : [];

  return {
    isLive,
    users,
    profiles,
    contents,
    purchases,
    bookDetails,
    articleDetails,
  };
}

export function mergeUsersWithProfiles(users = [], profiles = [], contents = []) {
  const userMap = new Map();

  users.forEach((u) => {
    const profile = profiles.find((p) => String(p.user) === String(u.id));
    const userContents = contents.filter((c) => String(c.user) === String(u.id));
    const booksCount = userContents.filter((c) => c.content_type === 'BOOK').length;
    const articlesCount = userContents.filter((c) => c.content_type === 'ARTICLE').length;

    userMap.set(String(u.id), {
      user_id: u.id,
      username: u.username || u.email || `user_${u.id}`,
      email: u.email || u.username || '',
      is_staff: Boolean(u.is_staff),
      is_superuser: Boolean(u.is_superuser),
      is_active: u.is_active !== false,
      profile_id: profile?.profile_id || null,
      display_name: profile?.display_name || u.first_name || u.username?.split('@')[0] || `مستخدم #${u.id}`,
      bio: profile?.bio || 'لم يتم إضافة نبذة تعريفية بعد.',
      avatar_url: profile?.avatar_url || `https://i.pravatar.cc/150?u=${u.id}`,
      payout_method: profile?.payout_method || 'غير محدد',
      payout_details: profile?.payout_details || u.email || '—',
      created_at: profile?.created_at || new Date().toISOString(),
      booksCount,
      articlesCount,
      totalContents: userContents.length,
    });
  });

  // في حال وجود بروفايل لم يرتبط بمستخدم ظاهر
  profiles.forEach((p) => {
    if (!userMap.has(String(p.user))) {
      userMap.set(String(p.user), {
        user_id: p.user,
        username: p.display_name || `user_${p.user}`,
        email: p.payout_details || '',
        is_staff: false,
        is_superuser: false,
        is_active: true,
        profile_id: p.profile_id,
        display_name: p.display_name || 'عضو المنصة',
        bio: p.bio || 'لم يتم إضافة نبذة تعريفية بعد.',
        avatar_url: p.avatar_url || `https://i.pravatar.cc/150?u=${p.user}`,
        payout_method: p.payout_method || 'غير محدد',
        payout_details: p.payout_details || '—',
        created_at: p.created_at || new Date().toISOString(),
        booksCount: 0,
        articlesCount: 0,
        totalContents: 0,
      });
    }
  });

  return Array.from(userMap.values());
}
