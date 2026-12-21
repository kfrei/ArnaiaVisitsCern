import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  CreditCard,
  Download,
  ExternalLink,
  FileCheck2,
  Globe,
  IdCard,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { caps } from '../utils/text';
import { useLanguage } from '../context/LanguageContext';

interface ParentsPageProps {
  onBackHome: () => void;
}

const CHECKLIST_KEY = 'arnaia-parents-checklist-v1';

const CONSENT_TEMPLATE_EL =
  'Ο/Η κάτωθι υπογεγραμμένος/η επιτρέπω στο παιδί μου [ΟΝΟΜΑΤΕΠΩΝΥΜΟ ΜΑΘΗΤΗ/ΜΑΘΗΤΡΙΑΣ] να συμμετάσχει στην εκπαιδευτική εκδρομή του σχολείου Γυμνάσιο Αρναίας στο εξωτερικό, στις χώρες Ιταλία, Γαλλία και Ελβετία, κατά το χρονικό διάστημα από 03/04/2027 έως 07/04/2027.';

const CONSENT_TEMPLATE_EN =
  'I, the undersigned, hereby grant permission for my child [STUDENT FULL NAME] to participate in the educational school trip of Arnaia High School abroad, to Italy, France, and Switzerland, from 03/04/2027 to 07/04/2027.';

export function ParentsPage({ onBackHome }: ParentsPageProps) {
  const { isEn } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const SCHOOL_EMAIL = 'mail@gym-arnaias.chal.sch.gr';
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const raw = window.localStorage.getItem(CHECKLIST_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleCheck = (id: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        window.localStorage.setItem(CHECKLIST_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const checklistItems = isEn
    ? [
        { id: 'ehic', label: 'EHIC Health Card (gov.gr)', anchor: '#sec-ehic' },
        { id: 'consent', label: '2 Parental Consents (gov.gr / KEP)', anchor: '#sec-consent' },
        { id: 'travel-id', label: 'Valid Passport or New ID Card', anchor: '#sec-travel-id' },
        { id: 'gdpr', label: 'Signed GDPR Form (icore.travel)', anchor: '#sec-gdpr' },
      ]
    : [
        { id: 'ehic', label: 'Ευρωπαϊκή Κάρτα Ασφάλισης (ΕΚΑΑ)', anchor: '#sec-ehic' },
        { id: 'consent', label: '2 Υπεύθυνες Δηλώσεις (gov.gr / ΚΕΠ)', anchor: '#sec-consent' },
        { id: 'travel-id', label: 'Διαβατήριο ή Νέα Ταυτότητα Κάρτα', anchor: '#sec-travel-id' },
        { id: 'gdpr', label: 'Υπογεγραμμένη Δήλωση GDPR (icore.travel)', anchor: '#sec-gdpr' },
      ];

  const doneCount = checklistItems.filter((item) => checked[item.id]).length;

  const copyTextSafely = async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fall through to legacy textarea fallback (iOS Safari / Viber / Messenger WebViews)
    }
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  };

  const copyConsentText = async () => {
    const ok = await copyTextSafely(isEn ? CONSENT_TEMPLATE_EN : CONSENT_TEMPLATE_EL);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const copySchoolEmail = async () => {
    const ok = await copyTextSafely(SCHOOL_EMAIL);
    if (ok) {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    }
  };

  const gdprRightsEl = [
    'Πρόσβαση στα προσωπικά δεδομένα που τηρεί η ICORE TRAVEL και ενημέρωση για τον σκοπό και τους αποδέκτες τους.',
    'Διόρθωση ανακριβών προσωπικών δεδομένων.',
    'Διαγραφή ή περιορισμός επεξεργασίας των προσωπικών δεδομένων και ενημέρωση για κάθε τέτοια ενέργεια.',
    'Εναντίωση στην επεξεργασία και ανάκληση της συγκατάθεσης οποτεδήποτε.',
    'Φορητότητα (λήψη αντιγράφου σε δομημένο, αναγνώσιμο από μηχανήματα μορφότυπο και διαβίβαση σε άλλον υπεύθυνο).',
    'Υποβολή καταγγελίας στην Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα (Κηφισίας 1-3, Αθήνα).',
  ];

  const gdprRightsEn = [
    'Access to the personal data held by ICORE TRAVEL and full information on its processing purposes and recipients.',
    'Rectification of any inaccurate personal data.',
    'Erasure or restriction of processing of personal data, and notification whenever such actions occur.',
    'Right to object to processing and withdraw consent at any time.',
    'Data portability (receiving a copy in a structured, machine-readable format and transmitting it to another controller).',
    'Right to lodge a complaint with the Hellenic Data Protection Authority (1-3 Kifisias Ave., Athens).',
  ];

  return (
    <div className="min-h-screen bg-[#faf7f2]">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#062133] pb-14 pt-28 text-white sm:pb-18 sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold text-white/95 backdrop-blur-md transition hover:bg-white/20"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {isEn ? 'Back to main page' : 'Επιστροφή στην αρχική'}
          </button>

          <div className="mt-6 max-w-3xl">
            <p className="text-xs font-bold tracking-[0.22em] text-cyan-300">
              {isEn ? 'ARNAIA HIGH SCHOOL · 3 – 7 APRIL 2027' : caps('Γυμνάσιο Αρναίας · 3 – 7 Απριλίου 2027')}
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              {isEn ? 'Guide for Parents' : 'Οδηγίες για τους Γονείς'}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base sm:leading-7">
              {isEn
                ? 'Please review the four required procedures below and complete them well in advance so that departure runs smoothly without delays.'
                : 'Ενόψει της εκπαιδευτικής εκδρομής του σχολείου μας στο εξωτερικό, παρακαλούμε διαβάστε προσεκτικά τις 4 παρακάτω ενότητες και μεριμνήστε έγκαιρα για την ολοκλήρωση όλων των απαραίτητων διαδικασιών.'}
            </p>
          </div>

          {/* Interactive Parent Progress Checklist */}
          <div className="mt-8 rounded-3xl border border-white/15 bg-white/[0.06] p-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] backdrop-blur-xl sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-extrabold tracking-wider text-cyan-200">
                {isEn ? 'PREPARATION CHECKLIST' : caps('Λίστα Ελέγχου Προετοιμασίας')}
              </p>
              <span className="rounded-full bg-cyan-400/15 px-3 py-0.5 text-xs font-extrabold text-cyan-300 ring-1 ring-cyan-400/30">
                {doneCount} / {checklistItems.length}{' '}
                {isEn ? 'completed' : 'ολοκληρώθηκαν'}
              </span>
            </div>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {checklistItems.map((item) => {
                const isDone = Boolean(checked[item.id]);
                return (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 transition ${
                      isDone
                        ? 'border-cyan-400/40 bg-cyan-400/15 text-white'
                        : 'border-white/15 bg-white/[0.05] text-slate-200 hover:bg-white/[0.09]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleCheck(item.id)}
                      className="flex flex-1 items-center gap-2.5 text-left text-xs font-semibold sm:text-sm"
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-cyan-300" />
                      ) : (
                        <Circle className="h-4.5 w-4.5 shrink-0 text-slate-400" />
                      )}
                      <span className={isDone ? 'line-through opacity-80' : ''}>{item.label}</span>
                    </button>
                    <a
                      href={item.anchor}
                      aria-label={item.label}
                      className="rounded-lg px-1.5 py-0.5 text-[11px] font-bold text-cyan-300 hover:bg-white/10"
                    >
                      ↓
                    </a>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Important Submission & Verification Zone */}
          <div className="mt-4 rounded-3xl border border-cyan-300/25 bg-gradient-to-br from-cyan-400/[0.12] via-white/[0.06] to-white/[0.03] p-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22)] backdrop-blur-xl sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-extrabold tracking-wider text-cyan-200">
                {isEn
                  ? 'IMPORTANT · HOW TO SUBMIT & VERIFY DOCUMENTS'
                  : caps('Σημαντικό · Πώς παραδίδονται & επιβεβαιώνονται τα έγγραφα')}
              </p>
              <span className="rounded-full bg-white/10 px-3 py-0.5 text-[11px] font-bold text-white/90 ring-1 ring-white/15">
                {isEn ? 'School verification required' : 'Επιβεβαίωση από το σχολείο'}
              </span>
            </div>

            <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
              {/* Digital documents */}
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-4">
                <div className="flex items-center gap-2 text-xs font-extrabold tracking-wider text-cyan-300">
                  <Send className="h-4 w-4 shrink-0" />
                  {isEn ? 'DIGITAL DOCUMENTS (PDF / GOV.GR)' : caps('Ψηφιακά έγγραφα (PDF / gov.gr)')}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
                  {isEn
                    ? 'For any digital document (e.g. gov.gr Solemn Declarations, temporary EHIC certificate PDF, or scanned GDPR form), please email it directly to the school:'
                    : 'Όσα έγγραφα εκδίδονται ψηφιακά (π.χ. Υπεύθυνες Δηλώσεις από gov.gr, ψηφιακό προσωρινό πιστοποιητικό ΕΚΑΑ κ.λπ.), παρακαλούμε να αποστέλλονται από τους γονείς στο email του σχολείου:'}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${SCHOOL_EMAIL}`}
                    className="inline-flex max-w-full items-center gap-1.5 break-all rounded-full bg-cyan-400/20 px-3.5 py-1.5 text-xs font-extrabold text-cyan-200 ring-1 ring-cyan-300/35 transition hover:bg-cyan-400/30"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {SCHOOL_EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={copySchoolEmail}
                    className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-white/20"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-cyan-300" />
                        {isEn ? 'Copied' : 'Αντιγράφηκε'}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        {isEn ? 'Copy email' : 'Αντιγραφή'}
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Physical documents */}
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-4">
                <div className="flex items-center gap-2 text-xs font-extrabold tracking-wider text-amber-300">
                  <Building2 className="h-4 w-4 shrink-0" />
                  {isEn ? 'PHYSICAL / PRINTED DOCUMENTS' : caps('Φυσικά / Έντυπα έγγραφα')}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
                  {isEn
                    ? 'For physical documents (e.g. KEP-authenticated Solemn Declarations, plastic EHIC card, Passport / New ID Card, or signed paper GDPR form), please have your child bring them to school once issued so we can verify everything is ready on time.'
                    : 'Όσα έγγραφα είναι φυσικά (π.χ. Υπεύθυνη Δήλωση από ΚΕΠ, πλαστική κάρτα ΕΚΑΑ, Διαβατήριο ή Νέα Ταυτότητα, υπογεγραμμένο έντυπο GDPR), να τα φέρουν οι μαθητές και οι μαθήτριες στο σχολείο μετά την έκδοσή τους, ώστε να βεβαιωθούμε ότι έχουν εκδοθεί έγκαιρα.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: EHIC / ΕΚΑΑ */}
      <section id="sec-ehic" className="scroll-mt-24 bg-[#faf7f2] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl bg-slate-200 shadow-lg ring-1 ring-black/5">
                <img
                  src="/images/parents/ehic-card.jpg"
                  alt={
                    isEn
                      ? 'European Health Insurance Card (EHIC)'
                      : 'Ευρωπαϊκή Κάρτα Ασφάλισης Ασθενείας (ΕΚΑΑ)'
                  }
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={80}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3ece0] px-3 py-1 text-[11px] font-extrabold tracking-wider text-[#4a3f32]">
                  <CreditCard className="h-3.5 w-3.5 stroke-[1.6]" />
                  {isEn ? '01 · HEALTH INSURANCE' : '01 · ΑΣΦΑΛΙΣΗ ΥΓΕΙΑΣ'}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2.5 py-1 text-[11px] font-bold text-sky-900">
                  {isEn ? 'Physical card + Digital PDF' : 'Φυσική κάρτα + Ψηφιακό PDF'}
                </span>
              </div>

              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#062133] sm:text-3xl">
                {isEn
                  ? 'European Health Insurance Card (EHIC)'
                  : 'Ευρωπαϊκή Κάρτα Ασφάλισης Ασθενείας (ΕΚΑΑ)'}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {isEn
                  ? 'Under Greek legislation for school trips abroad (Article 25, par. 9, Gov. Gazette B’ 5237/19-08-2026), every student must hold a valid European Health Insurance Card (EHIC). The application is submitted online via gov.gr (free of charge): a digital Temporary Replacement Certificate (PDF) is issued immediately, while the physical plastic card arrives by post in ~5–10 business days.'
                  : 'Σύμφωνα με το ΦΕΚ που αφορά τις σχολικές εκδρομές στο εξωτερικό (Άρθρο 25, παρ. 9, ΦΕΚ Β’ 5237/19-08-2026), όλοι οι μαθητές και οι μαθήτριες πρέπει να διαθέτουν Ευρωπαϊκή Κάρτα Ασφάλισης Ασθενείας (ΕΚΑΑ). Η αίτηση γίνεται δωρεάν ηλεκτρονικά μέσω gov.gr: εκδίδεται άμεσα ψηφιακό Πιστοποιητικό Προσωρινής Αντικατάστασης (PDF), ενώ η φυσική πλαστική κάρτα αποστέλλεται ταχυδρομικά στη διεύθυνσή σας (5–10 εργάσιμες ημέρες).'}
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="text-xs font-extrabold tracking-wider text-[#062133]">
                    {isEn ? 'WHAT YOU NEED' : caps('Τι απαιτείται')}
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700">
                    <li>• {isEn ? 'Parent TAXISnet credentials' : 'Κωδικοί TAXISnet'}</li>
                    <li>
                      •{' '}
                      {isEn
                        ? 'Email address verification'
                        : 'Επιβεβαίωση διεύθυνσης email'}
                    </li>
                    <li>• {isEn ? "Child's AMKA number" : 'ΑΜΚΑ του παιδιού'}</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4">
                  <p className="flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-amber-900">
                    <AlertTriangle className="h-4 w-4 stroke-[1.7]" />
                    {isEn ? 'IMPORTANT NOTES' : caps('Προσοχή')}
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-amber-950/90">
                    <li>
                      •{' '}
                      {isEn
                        ? 'Must be submitted by the parent who insures the child.'
                        : 'Τη διαδικασία κάνει ο γονέας που έχει το παιδί στην ασφαλιστική του ικανότητα.'}
                    </li>
                    <li>
                      •{' '}
                      {isEn ? (
                        <>
                          In «Beneficiary», select <strong>«Indirectly Insured»</strong> (Έμμεσα
                          Ασφαλισμένος).
                        </>
                      ) : (
                        <>
                          Στο πεδίο «Δικαιούχος» επιλέγετε <strong>«Έμμεσα Ασφαλισμένος»</strong>.
                        </>
                      )}
                    </li>
                    <li>
                      •{' '}
                      {isEn
                        ? "Then enter the child's AMKA."
                        : 'Στη συνέχεια συμπληρώνετε το ΑΜΚΑ του παιδιού.'}
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-sky-200/80 bg-sky-50/70 px-4 py-3 text-xs leading-relaxed text-[#062133] sm:text-sm">
                <strong>{isEn ? 'Delivery to school: ' : 'Επιβεβαίωση στο σχολείο: '}</strong>
                {isEn ? (
                  <>
                    Send the digital temporary certificate PDF to{' '}
                    <a href={`mailto:${SCHOOL_EMAIL}`} className="font-bold underline">
                      {SCHOOL_EMAIL}
                    </a>{' '}
                    and have your child bring the plastic EHIC card to school once it arrives by post.
                  </>
                ) : (
                  <>
                    Στείλτε το ψηφιακό Πιστοποιητικό (PDF) στο{' '}
                    <a href={`mailto:${SCHOOL_EMAIL}`} className="font-bold underline">
                      {SCHOOL_EMAIL}
                    </a>{' '}
                    και, μόλις παραλάβετε την πλαστική κάρτα ταχυδρομικά, να τη φέρει το παιδί στο σχολείο για επιβεβαίωση.
                  </>
                )}
              </div>

              <div className="mt-6">
                <a
                  href="https://www.gov.gr/ipiresies/ergasia-kai-asphalise/asphalise/europaike-karta-asphalises-astheneias"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#062133] px-5 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#0b3350] sm:text-sm"
                >
                  {isEn ? 'Issue EHIC via gov.gr' : 'Έκδοση ΕΚΑΑ μέσω gov.gr'}
                  <ExternalLink className="h-4 w-4 stroke-[1.7]" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 2: PARENTAL CONSENT DECLARATIONS */}
      <section id="sec-consent" className="scroll-mt-24 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:order-2 lg:col-span-5">
              <div className="overflow-hidden rounded-3xl bg-slate-200 shadow-lg ring-1 ring-black/5">
                <img
                  src="/images/parents/gov-consent.jpg"
                  alt={
                    isEn
                      ? 'Verified digital parental consent declarations'
                      : 'Υπεύθυνες δηλώσεις συγκατάθεσης γονέων'
                  }
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal className="lg:order-1 lg:col-span-7" delay={80}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3ece0] px-3 py-1 text-[11px] font-extrabold tracking-wider text-[#4a3f32]">
                  <FileCheck2 className="h-3.5 w-3.5 stroke-[1.6]" />
                  {isEn ? '02 · PARENTAL CONSENT' : '02 · ΣΥΓΚΑΤΑΘΕΣΗ ΓΟΝΕΩΝ'}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2.5 py-1 text-[11px] font-bold text-sky-900">
                  {isEn ? 'Digital (gov.gr) or Physical (KEP)' : 'Ψηφιακό (gov.gr) ή Φυσικό (ΚΕΠ)'}
                </span>
              </div>

              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#062133] sm:text-3xl">
                {isEn
                  ? 'Solemn Declarations of Parental Consent'
                  : 'Υπεύθυνες Δηλώσεις Συγκατάθεσης Γονέων'}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {isEn
                  ? 'For every minor student participating in the trip abroad, two separate Solemn Declarations of consent are required — one from each parent, issued either online via gov.gr or in person at a KEP with signature authentication. Each student must carry BOTH declarations throughout the trip.'
                  : 'Για τη συμμετοχή κάθε ανήλικου μαθητή ή μαθήτριας απαιτούνται δύο (2) ξεχωριστές Υπεύθυνες Δηλώσεις συγκατάθεσης, μία από κάθε γονέα — είτε ηλεκτρονικά μέσω gov.gr είτε μέσω ΚΕΠ με βεβαίωση γνησίου υπογραφής. Κάθε παιδί πρέπει να έχει μαζί του ΚΑΙ τις δύο δηλώσεις κατά τη διάρκεια του ταξιδιού.'}
              </p>

              {/* Pre-filled copyable mandatory wording box */}
              <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-extrabold tracking-wider text-[#062133]">
                    {isEn
                      ? 'MANDATORY WORDING (PRE-FILLED FOR OUR TRIP)'
                      : caps('Υποχρεωτικό Κείμενο Δήλωσης (έτοιμο για αντιγραφή)')}
                  </p>
                  <button
                    type="button"
                    onClick={copyConsentText}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#062133] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#0b3350]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-cyan-300" />
                        {isEn ? 'Copied!' : 'Αντιγράφηκε!'}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        {isEn ? 'Copy text' : 'Αντιγραφή'}
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-3 rounded-xl bg-white p-3.5 text-sm font-medium leading-relaxed text-[#062133] ring-1 ring-sky-200/70">
                  «{isEn ? CONSENT_TEMPLATE_EN : CONSENT_TEMPLATE_EL}»
                </p>
              </div>

              <div className="mt-4 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 text-sm text-amber-950/90">
                <p className="flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-amber-900">
                  <AlertTriangle className="h-4 w-4 stroke-[1.7]" />
                  {isEn ? 'CRITICALLY IMPORTANT' : caps('Προσοχή — Ιδιαίτερα Σημαντικό')}
                </p>
                <ul className="mt-2 space-y-1">
                  <li>
                    •{' '}
                    {isEn
                      ? 'Two declarations are mandatory — one from each parent.'
                      : 'Απαιτούνται δύο Υπεύθυνες Δηλώσεις, μία από κάθε γονέα.'}
                  </li>
                  <li>
                    •{' '}
                    {isEn
                      ? 'An unauthenticated declaration (without gov.gr or KEP verification) is NOT valid.'
                      : 'Υπεύθυνη Δήλωση χωρίς τη νόμιμη επικύρωση (gov.gr ή ΚΕΠ) δεν θεωρείται έγκυρη.'}
                  </li>
                  <li>
                    •{' '}
                    {isEn
                      ? 'The School Principal and accompanying teachers must verify all valid declarations before departure.'
                      : 'Ο/Η Διευθυντής/ντρια και οι συνοδοί εκπαιδευτικοί ελέγχουν πριν την αναχώρηση ότι έχουν συγκεντρωθεί όλες οι έγκυρες δηλώσεις.'}
                  </li>
                </ul>
              </div>

              <div className="mt-4 rounded-2xl border border-sky-200/80 bg-sky-50/70 px-4 py-3 text-xs leading-relaxed text-[#062133] sm:text-sm">
                <strong>{isEn ? 'Delivery to school: ' : 'Επιβεβαίωση στο σχολείο: '}</strong>
                {isEn ? (
                  <>
                    If issued digitally via <strong>gov.gr</strong>, email both PDFs to{' '}
                    <a href={`mailto:${SCHOOL_EMAIL}`} className="font-bold underline">
                      {SCHOOL_EMAIL}
                    </a>
                    . If issued in person at a <strong>KEP</strong>, please have your child bring the original documents to school.
                  </>
                ) : (
                  <>
                    Αν εκδοθούν ψηφιακά από το <strong>gov.gr</strong>, αποστείλετε και τα 2 PDF στο{' '}
                    <a href={`mailto:${SCHOOL_EMAIL}`} className="font-bold underline">
                      {SCHOOL_EMAIL}
                    </a>
                    . Αν εκδοθούν από <strong>ΚΕΠ</strong>, να τα φέρει το παιδί στο σχολείο μετά την έκδοσή τους.
                  </>
                )}
              </div>

              <div className="mt-6">
                <a
                  href="https://www.gov.gr/ipiresies/polites-kai-kathemerinoteta/psephiaka-eggrapha-gov-gr/ekdose-upeuthunes-deloses"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#062133] px-5 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#0b3350] sm:text-sm"
                >
                  {isEn ? 'Issue Solemn Declaration on gov.gr' : 'Έκδοση Υπεύθυνης Δήλωσης στο gov.gr'}
                  <ExternalLink className="h-4 w-4 stroke-[1.7]" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 3: TRAVEL DOCUMENTS (NEW ID, PASSPORT, FOREIGN DOCS) */}
      <section id="sec-travel-id" className="scroll-mt-24 bg-[#faf7f2] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl bg-slate-200 shadow-lg ring-1 ring-black/5">
                <img
                  src="/images/parents/passport-id.jpg"
                  alt={
                    isEn
                      ? 'Valid passport and new card-format national ID'
                      : 'Έγκυρο διαβατήριο και νέα ταυτότητα σε μορφή κάρτας'
                  }
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={80}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3ece0] px-3 py-1 text-[11px] font-extrabold tracking-wider text-[#4a3f32]">
                  <IdCard className="h-3.5 w-3.5 stroke-[1.6]" />
                  {isEn ? '03 · TRAVEL DOCUMENTS' : '03 · ΤΑΞΙΔΙΩΤΙΚΑ ΕΓΓΡΑΦΑ'}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-900">
                  {isEn ? 'Physical document' : 'Φυσικό έγγραφο'}
                </span>
                <span className="text-xs font-semibold text-rose-700">
                  {isEn ? 'EU Reg. 2019/1157' : 'Καν. (ΕΕ) 2019/1157'}
                </span>
              </div>

              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#062133] sm:text-3xl">
                {isEn
                  ? 'New ID Cards, Passports & Foreign Travel Documents'
                  : 'Νέα Ταυτότητα, Διαβατήριο & Αλλοδαπά Έγγραφα'}
              </h2>

              <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50/80 p-4 sm:p-5">
                <p className="flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-rose-900">
                  <AlertTriangle className="h-4 w-4 stroke-[1.8]" />
                  {isEn
                    ? 'IMPORTANT NOTICE FOR OLD-TYPE GREEK ID CARDS'
                    : caps('Σημαντική Ενημέρωση για τις Παλαιού Τύπου Ταυτότητες')}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-rose-950">
                  {isEn ? (
                    <>
                      Under European Regulation (EU) 2019/1157, as of <strong>03/08/2026</strong>,
                      old-type Greek police ID cards are <strong>no longer accepted</strong> as
                      travel documents abroad. Every traveler must carry one of the following:
                    </>
                  ) : (
                    <>
                      Σύμφωνα με τον Ευρωπαϊκό Κανονισμό (ΕΕ) 2019/1157, από τις{' '}
                      <strong>03/08/2026</strong> οι παλαιού τύπου ελληνικές αστυνομικές
                      ταυτότητες <strong>δεν γίνονται πλέον δεκτές</strong> ως ταξιδιωτικά έγγραφα
                      για μετακινήσεις στο εξωτερικό. Κάθε επιβάτης πρέπει να διαθέτει έγκαιρα:
                    </>
                  )}
                </p>
                <ul className="mt-2.5 space-y-1 text-sm font-bold text-[#062133]">
                  <li>• {isEn ? 'A valid passport, OR' : 'Διαβατήριο σε ισχύ, ή'}</li>
                  <li>
                    •{' '}
                    {isEn
                      ? 'A new Greek national ID in card format.'
                      : 'Νέα ελληνική αστυνομική ταυτότητα σε μορφή κάρτας.'}
                  </li>
                </ul>
                <p className="mt-2 text-xs font-semibold text-rose-800">
                  {isEn
                    ? 'Note: Official service/employment ID cards are not valid travel documents.'
                    : 'Επισημαίνεται ότι οι υπηρεσιακές ταυτότητες δεν αποτελούν ταξιδιωτικά έγγραφα.'}
                </p>
              </div>

              <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                <p className="flex items-center gap-2 text-xs font-extrabold tracking-wider text-[#062133]">
                  <Globe className="h-4 w-4 stroke-[1.6] text-sky-700" />
                  {isEn
                    ? 'STUDENTS & ESCORTS WITH FOREIGN TRAVEL DOCUMENTS'
                    : caps('Μαθητές & Συνοδοί με Αλλοδαπά Έγγραφα Ταξιδιού')}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {isEn
                    ? 'Travelers who do not hold a valid Greek national ID or Greek passport and travel with a Greek residence permit, foreign national ID, or foreign passport must verify in advance with the competent Greek and consular authorities that all exit, transit, and entry requirements (Italy, France, Switzerland) are met. This is the personal responsibility of each traveler and must be completed prior to departure.'
                    : 'Όσοι επιβάτες δεν διαθέτουν έγκυρη ελληνική αστυνομική ταυτότητα ή έγκυρο ελληνικό διαβατήριο και ταξιδεύουν με άδεια διαμονής στην Ελλάδα, ταυτότητα αλλοδαπής χώρας ή διαβατήριο αλλοδαπής χώρας, οφείλουν να επικοινωνήσουν εγκαίρως με τις αρμόδιες ελληνικές και προξενικές αρχές για να επιβεβαιώσουν τις προϋποθέσεις εξόδου, διέλευσης και εισόδου (Ιταλία, Γαλλία, Ελβετία). Η διαδικασία αποτελεί προσωπική ευθύνη κάθε επιβάτη πριν την αναχώρηση.'}
                </p>
              </div>

              <div className="mt-4 rounded-2xl border border-sky-200/80 bg-sky-50/70 px-4 py-3 text-xs leading-relaxed text-[#062133] sm:text-sm">
                <strong>{isEn ? 'Verification at school: ' : 'Επιβεβαίωση στο σχολείο: '}</strong>
                {isEn
                  ? 'Once issued (or if already valid), please have your child bring the physical Passport or New Card-Format ID to school so we can confirm validity prior to ticketing.'
                  : 'Μετά την έκδοση (ή εφόσον υπάρχει ήδη σε ισχύ), να φέρει το παιδί το Διαβατήριο ή τη Νέα Ταυτότητα στο σχολείο ώστε να επιβεβαιωθεί έγκαιρα η εγκυρότητά τους.'}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 4: GDPR CONSENT (ICORE TRAVEL) */}
      <section id="sec-gdpr" className="scroll-mt-24 bg-[#062133] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:order-2 lg:col-span-5">
              <div className="overflow-hidden rounded-3xl bg-slate-900 shadow-2xl ring-1 ring-white/15">
                <img
                  src="/images/parents/gdpr-privacy.jpg"
                  alt={
                    isEn
                      ? 'GDPR Personal Data Consent — ICORE TRAVEL'
                      : 'Δήλωση Συγκατάθεσης Προσωπικών Δεδομένων GDPR — ICORE TRAVEL'
                  }
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal className="lg:order-1 lg:col-span-7" delay={80}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400/15 px-3 py-1 text-[11px] font-extrabold tracking-wider text-cyan-300 ring-1 ring-cyan-400/30">
                  <ShieldCheck className="h-3.5 w-3.5 stroke-[1.6]" />
                  {isEn ? '04 · DATA PRIVACY (GDPR)' : '04 · ΠΡΟΣΩΠΙΚΑ ΔΕΔΟΜΕΝΑ (GDPR)'}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white/90 ring-1 ring-white/15">
                  {isEn ? 'Printed form or Scanned PDF' : 'Έντυπο (Φυσικό) ή PDF'}
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  {isEn ? 'EU Reg. 679/2016' : 'Καν. (ΕΕ) 679/2016'}
                </span>
              </div>

              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {isEn
                  ? 'Personal Data Processing Consent (icore.travel)'
                  : 'Δήλωση Συγκατάθεσης Προσωπικών Δεδομένων'}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {isEn
                  ? 'To issue flight tickets, hotel reservations, and local transfers, TRAVEL ICORE S.A. («icore.travel») requires a signed GDPR consent form from the parent/guardian (including parent full name, student full name, and signature). Data is shared solely with essential travel partners (airlines, hotels, escorts, and public authorities where required).'
                  : 'Για την έκδοση των αεροπορικών εισιτηρίων, των κρατήσεων ξενοδοχείων και των μετακινήσεων, η εταιρεία TRAVEL ICORE Α.Ε. («ICORE TRAVEL») απαιτεί υπογεγραμμένη δήλωση συγκατάθεσης γονέα (ονοματεπώνυμο γονέα, ονοματεπώνυμο μαθητή/μαθήτριας και υπογραφή). Τα δεδομένα διαβιβάζονται αποκλειστικά σε συνεργαζόμενους φορείς του ταξιδιού (μεταφορείς, ξενοδοχεία, συνοδούς δραστηριοτήτων και αρμόδιες αρχές όπου απαιτείται).'}
              </p>

              <div className="mt-5 rounded-2xl border border-white/15 bg-white/[0.05] p-4 backdrop-blur-md sm:p-5">
                <p className="text-xs font-extrabold tracking-wider text-cyan-200">
                  {isEn ? 'YOUR RIGHTS UNDER GDPR (EU 679/2016)' : caps('Τα δικαιώματά σας βάσει GDPR')}
                </p>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {(isEn ? gdprRightsEn : gdprRightsEl).map((right) => (
                    <li key={right} className="flex gap-2">
                      <span className="text-cyan-300">•</span>
                      <span>{right}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 border-t border-white/10 pt-3 text-xs leading-relaxed text-amber-200/95">
                  <strong className="text-amber-300">
                    {isEn ? 'Important (Page 2): ' : 'Προσοχή (2η σελίδα): '}
                  </strong>
                  {isEn
                    ? 'The form requires BOTH parent signatures on page 2 — the first after the parent & student names, and the second after ticking either «Accept» or «Decline» for promotional news and offers from ICORE TRAVEL.'
                    : 'Στη 2η σελίδα του PDF χρειάζονται ΚΑΙ ΟΙ ΔΥΟ (2) υπογραφές του γονέα — η πρώτη κάτω από τα ονοματεπώνυμα γονέα & μαθητή/μαθήτριας, και η δεύτερη αφού σημειώσετε «Αποδέχομαι» ή «Δεν δέχομαι» για ενημερώσεις προσφορών της ICORE TRAVEL.'}
                </p>
              </div>

              <div className="mt-4 rounded-2xl border border-cyan-300/25 bg-cyan-400/[0.08] px-4 py-3 text-xs leading-relaxed text-cyan-100 sm:text-sm">
                <strong className="text-white">
                  {isEn ? 'Delivery to school: ' : 'Παράδοση στο σχολείο: '}
                </strong>
                {isEn ? (
                  <>
                    Please have your child hand in the signed paper form at school, or send a scanned/digitally signed PDF to{' '}
                    <a href={`mailto:${SCHOOL_EMAIL}`} className="font-bold text-cyan-300 underline">
                      {SCHOOL_EMAIL}
                    </a>
                    .
                  </>
                ) : (
                  <>
                    Το υπογεγραμμένο έντυπο παραδίδεται από το παιδί στο σχολείο, ή εναλλακτικά αποστέλλεται σκαναρισμένο/ψηφιακά υπογεγραμμένο (PDF) στο{' '}
                    <a href={`mailto:${SCHOOL_EMAIL}`} className="font-bold text-cyan-300 underline">
                      {SCHOOL_EMAIL}
                    </a>
                    .
                  </>
                )}
              </div>

              {/* Download GDPR Form PDF */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="/docs/dilosi-gdpr-icore.pdf"
                  download="Dilosi_Sygkatathesis_GDPR_ICORE.pdf"
                  className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-2.5 text-xs font-extrabold text-[#062133] shadow-sm transition hover:bg-cyan-300 sm:text-sm"
                >
                  <Download className="h-4 w-4 stroke-[2.2]" />
                  {isEn ? 'Download GDPR Form (PDF)' : 'Λήψη Εντύπου GDPR (PDF)'}
                </a>
                <a
                  href="/docs/dilosi-gdpr-icore.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/20 sm:text-sm"
                >
                  {isEn ? 'Open / Print' : 'Προβολή / Εκτύπωση'}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* ICORE TRAVEL Contact Bar */}
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5 rounded-2xl border border-white/15 bg-white/[0.07] px-4 py-3.5 text-xs text-slate-200 sm:px-5 sm:text-sm">
                <span className="font-extrabold text-white">ICORE TRAVEL</span>
                <a
                  href="tel:+302312319090"
                  className="inline-flex items-center gap-1.5 text-cyan-300 hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" />
                  231 231 9090
                </a>
                <a
                  href="mailto:info@icore.travel"
                  className="inline-flex items-center gap-1.5 text-cyan-300 hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" />
                  info@icore.travel
                </a>
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <MapPin className="h-3.5 w-3.5" />
                  {isEn ? 'Pylaia & Charilaou, Thessaloniki' : 'Πυλαία & Χαριλάου, Θεσσαλονίκη'}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
