import { useEffect, useState, type FormEvent } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  X,
  LogOut,
  Download,
  Trash2,
  Loader2,
  CheckCircle2,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import {
  auth,
  db,
  ADMIN_EMAIL,
  signInAdmin,
  signOutAdmin,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import {
  EMPTY_SITE_SETTINGS,
  type SiteSettingsData,
} from '../lib/constants';
import {
  ENQUIRY_STATUSES,
  INSTALLATION_TYPES,
  SETTINGS_LIMITS,
  REVIEW_LIMITS,
  type EnquiryStatus,
  type InstallationType,
} from '../lib/validation';

interface EnquiryRecord {
  id: string;
  fullName: string;
  mobileNumber: string;
  cityLocation: string;
  propertyType: string;
  monthlyBill: string;
  requiredCapacity: string;
  message: string;
  source: string;
  status: EnquiryStatus;
  createdAtLabel: string;
}

interface ReviewRecord {
  id: string;
  customerName: string;
  area: string;
  installationType: InstallationType;
  reviewText: string;
}

interface AdminConsoleProps {
  open: boolean;
  initialSettings: SiteSettingsData;
  onClose: () => void;
  onSettingsUpdated: (next: SiteSettingsData) => void;
  onReviewsUpdated: () => void;
}

const STATUS_LABELS: Record<EnquiryStatus, string> = {
  new: 'New',
  contacted: 'Contacted',
  site_visit_scheduled: 'Site Visit',
  proposal_sent: 'Proposal Sent',
  closed: 'Closed',
};

export function AdminConsole({
  open,
  initialSettings,
  onClose,
  onSettingsUpdated,
  onReviewsUpdated,
}: AdminConsoleProps) {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [tab, setTab] = useState<'enquiries' | 'settings' | 'reviews'>('enquiries');

  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [reviews, setReviews] = useState<ReviewRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'all' | EnquiryStatus>('all');
  const [notice, setNotice] = useState<string | null>(null);

  const [settingsForm, setSettingsForm] = useState<SiteSettingsData>(initialSettings || EMPTY_SITE_SETTINGS);
  const [savingSettings, setSavingSettings] = useState(false);

  const [newCustomerName, setNewCustomerName] = useState('');
  const [newArea, setNewArea] = useState('Indore');
  const [newInstallType, setNewInstallType] = useState<InstallationType>('Residential');
  const [newReviewText, setNewReviewText] = useState('');
  const [savingReview, setSavingReview] = useState(false);

  useEffect(() => {
    setSettingsForm(initialSettings);
  }, [initialSettings]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const isAdmin = Boolean(user && user.emailVerified && user.email === ADMIN_EMAIL);

  const loadAdminData = async () => {
    if (!isAdmin) return;
    setLoadingData(true);
    try {
      const enqQ = query(
        collection(db, 'enquiries'),
        orderBy('createdAt', 'desc'),
        limit(100)
      );
      const enqSnap = await getDocs(enqQ);
      setEnquiries(
        enqSnap.docs.map((d) => {
          const data = d.data();
          const ts = data.createdAt?.toDate?.();
          return {
            id: d.id,
            fullName: String(data.fullName || ''),
            mobileNumber: String(data.mobileNumber || ''),
            cityLocation: String(data.cityLocation || ''),
            propertyType: String(data.propertyType || ''),
            monthlyBill: String(data.monthlyBill || ''),
            requiredCapacity: String(data.requiredCapacity || ''),
            message: String(data.message || ''),
            source: String(data.source || ''),
            status: (ENQUIRY_STATUSES.includes(data.status) ? data.status : 'new') as EnquiryStatus,
            createdAtLabel: ts
              ? ts.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
              : 'Recent',
          };
        })
      );

      const revQ = query(
        collection(db, 'reviews'),
        orderBy('createdAt', 'desc'),
        limit(50)
      );
      const revSnap = await getDocs(revQ);
      setReviews(
        revSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            customerName: String(data.customerName || ''),
            area: String(data.area || ''),
            installationType: (INSTALLATION_TYPES.includes(data.installationType)
              ? data.installationType
              : 'Residential') as InstallationType,
            reviewText: String(data.reviewText || ''),
          };
        })
      );
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.LIST, 'enquiries');
      } catch {
        setAuthError('Unable to load records. Confirm your admin account permissions.');
      }
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (open && authReady && isAdmin) {
      loadAdminData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, authReady, isAdmin]);

  if (!open) return null;

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      const cred = await signInAdmin();
      if (!cred.user.emailVerified || cred.user.email !== ADMIN_EMAIL) {
        await signOutAdmin();
        setAuthError(`Access restricted to the verified business owner account.`);
      }
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Sign-in cancelled or failed.');
    }
  };

  const handleStatusChange = async (id: string, nextStatus: EnquiryStatus) => {
    try {
      await updateDoc(doc(db, 'enquiries', id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      setEnquiries((prev) =>
        prev.map((row) => (row.id === id ? { ...row, status: nextStatus } : row))
      );
      setNotice('Lead status updated.');
      setTimeout(() => setNotice(null), 2500);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `enquiries/${id}`);
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'enquiries', id));
      setEnquiries((prev) => prev.filter((row) => row.id !== id));
      setNotice('Enquiry removed.');
      setTimeout(() => setNotice(null), 2500);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `enquiries/${id}`);
    }
  };

  const handleExportCsv = () => {
    const header = [
      'Date',
      'Name',
      'Mobile',
      'City',
      'Property',
      'Monthly Bill',
      'Capacity',
      'Status',
      'Source',
      'Message',
    ];
    const escapeCell = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const rows = enquiries.map((r) =>
      [
        r.createdAtLabel,
        r.fullName,
        r.mobileNumber,
        r.cityLocation,
        r.propertyType,
        r.monthlyBill,
        r.requiredCapacity,
        r.status,
        r.source,
        r.message,
      ]
        .map(escapeCell)
        .join(',')
    );
    const csv = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'shri-sanwariya-solar-enquiries.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    const payload: SiteSettingsData = {
      phoneNumber: settingsForm.phoneNumber.trim().slice(0, SETTINGS_LIMITS.phoneMax),
      whatsappNumber: settingsForm.whatsappNumber.trim().slice(0, SETTINGS_LIMITS.whatsappMax),
      email: settingsForm.email.trim().slice(0, SETTINGS_LIMITS.emailMax),
      officeAddress: settingsForm.officeAddress.trim().slice(0, SETTINGS_LIMITS.officeAddressMax),
      workingHours: settingsForm.workingHours.trim().slice(0, SETTINGS_LIMITS.workingHoursMax),
      gaMeasurementId: settingsForm.gaMeasurementId.trim().slice(0, SETTINGS_LIMITS.gaMeasurementIdMax),
      searchConsoleToken: settingsForm.searchConsoleToken
        .trim()
        .slice(0, SETTINGS_LIMITS.searchConsoleTokenMax),
    };
    try {
      await setDoc(doc(db, 'site_settings', 'public'), {
        ...payload,
        updatedAt: serverTimestamp(),
      });
      onSettingsUpdated(payload);
      setNotice('Verified business details saved and published.');
      setTimeout(() => setNotice(null), 3000);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'site_settings/public');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleAddReview = async (e: FormEvent) => {
    e.preventDefault();
    if (
      newCustomerName.trim().length < REVIEW_LIMITS.customerNameMin ||
      newReviewText.trim().length < REVIEW_LIMITS.reviewTextMin
    ) {
      return;
    }
    setSavingReview(true);
    const ref = doc(collection(db, 'reviews'));
    try {
      await setDoc(ref, {
        customerName: newCustomerName.trim().slice(0, REVIEW_LIMITS.customerNameMax),
        area: newArea.trim().slice(0, REVIEW_LIMITS.areaMax) || 'Indore',
        installationType: newInstallType,
        reviewText: newReviewText.trim().slice(0, REVIEW_LIMITS.reviewTextMax),
        createdAt: serverTimestamp(),
      });
      setNewCustomerName('');
      setNewArea('Indore');
      setNewReviewText('');
      onReviewsUpdated();
      await loadAdminData();
      setNotice('Verified customer review published.');
      setTimeout(() => setNotice(null), 3000);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `reviews/${ref.id}`);
    } finally {
      setSavingReview(false);
    }
  };

  const handleDeleteReview = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'reviews', id));
      setReviews((prev) => prev.filter((r) => r.id !== id));
      onReviewsUpdated();
      setNotice('Review removed.');
      setTimeout(() => setNotice(null), 2500);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `reviews/${id}`);
    }
  };

  const visibleEnquiries =
    statusFilter === 'all' ? enquiries : enquiries.filter((r) => r.status === statusFilter);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Owner Console"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-emerald-950/10 px-6 py-4 bg-[#14532D] text-white">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[#FACC15]" />
            <h2 className="font-display text-lg font-semibold">Owner Console</h2>
          </div>
          <div className="flex items-center gap-2">
            {isAdmin && (
              <button
                type="button"
                onClick={() => signOutAdmin()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/25 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Owner Console"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 text-white hover:bg-white/25 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {!authReady ? (
            <div className="flex items-center justify-center py-20 text-gray-500">
              <Loader2 className="h-6 w-6 animate-spin mr-2" />
              Checking session...
            </div>
          ) : !isAdmin ? (
            <div className="mx-auto max-w-md py-12 text-center">
              <h3 className="font-display text-xl font-bold text-[#1F2937]">
                Business Owner Sign-In
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-gray-600">
                Customer enquiries are private. Sign in with the verified business owner Google
                account to manage leads, configure verified phone/WhatsApp contact details, or
                publish verified customer reviews.
              </p>
              {authError && (
                <p className="mt-4 rounded-lg bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-800">
                  {authError}
                </p>
              )}
              <button
                type="button"
                onClick={handleSignIn}
                className="mt-6 inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#14532D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] cursor-pointer"
              >
                Sign In with Google
              </button>
            </div>
          ) : (
            <div>
              {/* Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-emerald-950/10 pb-4">
                <div className="flex items-center gap-1 rounded-lg bg-[#F0FDF4] p-1 border border-emerald-950/10">
                  {(
                    [
                      ['enquiries', `Enquiries (${enquiries.length})`],
                      ['settings', 'Contact & SEO'],
                      ['reviews', `Reviews (${reviews.length})`],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setTab(id)}
                      className={`rounded-md px-4 py-2 text-xs font-semibold cursor-pointer ${
                        tab === id
                          ? 'bg-[#14532D] text-white'
                          : 'text-[#1F2937] hover:text-[#14532D]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {notice && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D]">
                    <CheckCircle2 className="h-4 w-4 text-[#22C55E]" />
                    {notice}
                  </span>
                )}
              </div>

              {loadingData ? (
                <div className="flex items-center justify-center py-16 text-gray-500">
                  <Loader2 className="h-5 w-5 animate-spin mr-2" />
                  Loading records...
                </div>
              ) : tab === 'enquiries' ? (
                <div className="mt-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(['all', ...ENQUIRY_STATUSES] as const).map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setStatusFilter(s)}
                          className={`rounded-md px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                            statusFilter === s
                              ? 'border-[#14532D] bg-[#14532D] text-white'
                              : 'border-emerald-950/15 bg-white text-gray-700 hover:bg-[#F0FDF4]'
                          }`}
                        >
                          {s === 'all' ? 'All' : STATUS_LABELS[s]}
                        </button>
                      ))}
                    </div>

                    {enquiries.length > 0 && (
                      <button
                        type="button"
                        onClick={handleExportCsv}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-950/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#14532D] hover:bg-[#F0FDF4] cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Export CSV
                      </button>
                    )}
                  </div>

                  {visibleEnquiries.length === 0 ? (
                    <p className="py-12 text-center text-sm text-gray-500">
                      No solar enquiries found for this filter yet.
                    </p>
                  ) : (
                    <div className="overflow-x-auto rounded-xl border border-emerald-950/10">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-[#F0FDF4] text-xs font-semibold text-[#14532D]">
                          <tr>
                            <th className="px-4 py-3">Date</th>
                            <th className="px-4 py-3">Customer</th>
                            <th className="px-4 py-3">Location</th>
                            <th className="px-4 py-3">Property / Bill</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-emerald-950/8">
                          {visibleEnquiries.map((row) => (
                            <tr key={row.id} className="hover:bg-gray-50/70 align-top">
                              <td className="px-4 py-3 text-xs text-gray-500 whitespace-nowrap tabular-nums">
                                {row.createdAtLabel}
                              </td>
                              <td className="px-4 py-3">
                                <p className="font-semibold text-[#1F2937]">{row.fullName}</p>
                                <p className="text-xs text-gray-600 tabular-nums">
                                  {row.mobileNumber}
                                </p>
                                {row.message && (
                                  <p className="mt-1 text-xs text-gray-500 max-w-xs">
                                    {row.message}
                                  </p>
                                )}
                              </td>
                              <td className="px-4 py-3 text-xs text-gray-700">
                                {row.cityLocation}
                              </td>
                              <td className="px-4 py-3 text-xs text-gray-700">
                                <p className="font-medium">{row.propertyType}</p>
                                <p className="tabular-nums">Bill: ₹{row.monthlyBill}</p>
                                {row.requiredCapacity && (
                                  <p className="text-gray-500">{row.requiredCapacity}</p>
                                )}
                              </td>
                              <td className="px-4 py-3">
                                <select
                                  value={row.status}
                                  onChange={(e) =>
                                    handleStatusChange(row.id, e.target.value as EnquiryStatus)
                                  }
                                  className="rounded-md border border-emerald-950/20 bg-white px-2.5 py-1.5 text-xs font-medium text-[#1F2937]"
                                >
                                  {ENQUIRY_STATUSES.map((st) => (
                                    <option key={st} value={st}>
                                      {STATUS_LABELS[st]}
                                    </option>
                                  ))}
                                </select>
                              </td>
                              <td className="px-4 py-3 text-right">
                                <button
                                  type="button"
                                  onClick={() => handleDeleteEnquiry(row.id)}
                                  aria-label={`Delete enquiry from ${row.fullName}`}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-gray-400 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              ) : tab === 'settings' ? (
                <form onSubmit={handleSaveSettings} className="mt-6 max-w-2xl space-y-4">
                  <p className="text-sm text-gray-600">
                    Add your verified contact details below. Changes appear immediately across the
                    header, contact section, footer, click-to-call, and WhatsApp links. Leave fields
                    blank if not yet ready to publish.
                  </p>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#1F2937] mb-1">
                        Verified Phone Number
                      </label>
                      <input
                        type="text"
                        maxLength={SETTINGS_LIMITS.phoneMax}
                        value={settingsForm.phoneNumber}
                        onChange={(e) =>
                          setSettingsForm((p) => ({ ...p, phoneNumber: e.target.value }))
                        }
                        placeholder="e.g. +91 XXXXXXXXXX"
                        className="w-full min-h-[42px] rounded-lg border border-emerald-950/20 px-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1F2937] mb-1">
                        Verified WhatsApp Number (with 91)
                      </label>
                      <input
                        type="text"
                        maxLength={SETTINGS_LIMITS.whatsappMax}
                        value={settingsForm.whatsappNumber}
                        onChange={(e) =>
                          setSettingsForm((p) => ({ ...p, whatsappNumber: e.target.value }))
                        }
                        placeholder="e.g. 91XXXXXXXXXX"
                        className="w-full min-h-[42px] rounded-lg border border-emerald-950/20 px-3 text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#1F2937] mb-1">
                        Verified Business Email
                      </label>
                      <input
                        type="email"
                        maxLength={SETTINGS_LIMITS.emailMax}
                        value={settingsForm.email}
                        onChange={(e) =>
                          setSettingsForm((p) => ({ ...p, email: e.target.value }))
                        }
                        placeholder="contact@yourdomain.in"
                        className="w-full min-h-[42px] rounded-lg border border-emerald-950/20 px-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1F2937] mb-1">
                        Working Hours
                      </label>
                      <input
                        type="text"
                        maxLength={SETTINGS_LIMITS.workingHoursMax}
                        value={settingsForm.workingHours}
                        onChange={(e) =>
                          setSettingsForm((p) => ({ ...p, workingHours: e.target.value }))
                        }
                        placeholder="e.g. Mon–Sat, 9:30 AM – 7:00 PM"
                        className="w-full min-h-[42px] rounded-lg border border-emerald-950/20 px-3 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1F2937] mb-1">
                      Verified Street Address (Indore)
                    </label>
                    <input
                      type="text"
                      maxLength={SETTINGS_LIMITS.officeAddressMax}
                      value={settingsForm.officeAddress}
                      onChange={(e) =>
                        setSettingsForm((p) => ({ ...p, officeAddress: e.target.value }))
                      }
                      placeholder="Shop / Office Address, Landmark"
                      className="w-full min-h-[42px] rounded-lg border border-emerald-950/20 px-3 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2 border-t border-emerald-950/10">
                    <div>
                      <label className="block text-xs font-semibold text-[#1F2937] mb-1">
                        Google Analytics ID (Optional)
                      </label>
                      <input
                        type="text"
                        maxLength={SETTINGS_LIMITS.gaMeasurementIdMax}
                        value={settingsForm.gaMeasurementId}
                        onChange={(e) =>
                          setSettingsForm((p) => ({ ...p, gaMeasurementId: e.target.value }))
                        }
                        placeholder="G-XXXXXXXXXX"
                        className="w-full min-h-[42px] rounded-lg border border-emerald-950/20 px-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1F2937] mb-1">
                        Search Console Token (Optional)
                      </label>
                      <input
                        type="text"
                        maxLength={SETTINGS_LIMITS.searchConsoleTokenMax}
                        value={settingsForm.searchConsoleToken}
                        onChange={(e) =>
                          setSettingsForm((p) => ({ ...p, searchConsoleToken: e.target.value }))
                        }
                        placeholder="Verification meta content"
                        className="w-full min-h-[42px] rounded-lg border border-emerald-950/20 px-3 text-sm"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={savingSettings}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#14532D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] disabled:opacity-60 cursor-pointer"
                  >
                    {savingSettings ? 'Saving...' : 'Save Verified Settings'}
                  </button>
                </form>
              ) : (
                <div className="mt-6 space-y-8">
                  <form
                    onSubmit={handleAddReview}
                    className="max-w-2xl space-y-4 rounded-xl border border-emerald-950/10 bg-[#F0FDF4]/60 p-5"
                  >
                    <h3 className="font-display text-base font-semibold text-[#1F2937]">
                      Publish a Verified Customer Review
                    </h3>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <input
                        type="text"
                        required
                        maxLength={REVIEW_LIMITS.customerNameMax}
                        value={newCustomerName}
                        onChange={(e) => setNewCustomerName(e.target.value)}
                        placeholder="Customer full name"
                        className="min-h-[42px] rounded-lg border border-emerald-950/20 bg-white px-3 text-sm"
                      />
                      <input
                        type="text"
                        required
                        maxLength={REVIEW_LIMITS.areaMax}
                        value={newArea}
                        onChange={(e) => setNewArea(e.target.value)}
                        placeholder="Area, Indore"
                        className="min-h-[42px] rounded-lg border border-emerald-950/20 bg-white px-3 text-sm"
                      />
                      <select
                        value={newInstallType}
                        onChange={(e) => setNewInstallType(e.target.value as InstallationType)}
                        className="min-h-[42px] rounded-lg border border-emerald-950/20 bg-white px-3 text-sm"
                      >
                        {INSTALLATION_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                    <textarea
                      required
                      rows={3}
                      maxLength={REVIEW_LIMITS.reviewTextMax}
                      value={newReviewText}
                      onChange={(e) => setNewReviewText(e.target.value)}
                      placeholder="Authentic review shared by the customer (at least 10 characters)"
                      className="w-full rounded-lg border border-emerald-950/20 bg-white p-3 text-sm"
                    />
                    <button
                      type="submit"
                      disabled={savingReview}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#14532D] px-5 py-2 text-sm font-semibold text-white hover:bg-[#166534] cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                      {savingReview ? 'Publishing...' : 'Publish Review'}
                    </button>
                  </form>

                  <div className="space-y-3">
                    {reviews.length === 0 ? (
                      <p className="text-sm text-gray-500">No verified reviews published yet.</p>
                    ) : (
                      reviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="flex items-start justify-between gap-4 rounded-xl border border-emerald-950/10 p-4"
                        >
                          <div>
                            <p className="text-sm text-[#1F2937]">&ldquo;{rev.reviewText}&rdquo;</p>
                            <p className="mt-1.5 text-xs text-gray-500">
                              {rev.customerName} · {rev.area} · {rev.installationType}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteReview(rev.id)}
                            aria-label="Delete review"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-gray-400 hover:bg-red-50 hover:text-red-700 cursor-pointer shrink-0"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
