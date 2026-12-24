import { useRef, useState } from "react";
import { Banknote, BriefcaseBusiness, Building2, ChevronDown, Clock3, Facebook, Instagram, Linkedin, MapPin, Menu, ShieldCheck, Twitter, X } from "lucide-react";
import homeFooterLogo from "@/imports/safehire/logo-dark.png";
import type { Job } from "./App";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { LanguageToggle, type Language } from "./components/LanguageToggle";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./components/ui/dialog";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "./components/ui/sheet";
import { NavShuttle, navSurface } from "./components/NavShuttle";

const asset = "/assets/loker";
const regular = "font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal";
const medium = "font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium";
const semi = "font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold";
const bold = "font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold";
const gutter = "mx-auto w-full max-w-[1552px] px-5 sm:px-8 xl:px-14";
const pink = `${semi} relative rounded-full bg-[#ff52a1] px-6 text-xs leading-4 text-[#00112d] hover:bg-[#ff7ab7] motion-safe:transition-colors`;
const cyan = `${semi} rounded-full bg-[#0db6ea] px-5 text-sm text-[#00112d] hover:bg-[#65daf4] motion-safe:transition-colors`;
const employerLink = (section: string) => `?page=employer#${section}`;
type Translate = (id: string, en: string) => string;
const nav = [
  ["Layanan", "Services", employerLink("layanan")],
  ["Proses", "Process", employerLink("proses")],
  ["Posisi", "Roles", employerLink("posisi")],
  ["Industri", "Industries", employerLink("industri")],
  ["FAQ", "FAQ", employerLink("faq")],
] as const;
const tabs = [
  ["For You", "Untuk Anda", "2b1ed53ee45df0bb.svg"],
  ["Explore", "Jelajahi", "2b9dafe4cada8c50.svg"],
  ["Bookmarked", "Tersimpan", "f3df9372e96fa004.svg"],
] as const;
const filters = [
  ["Jenis pekerjaan", "Job type", [["Full-time", "Penuh waktu"], ["Contract", "Kontrak"]]],
  ["Sistem kerja", "Work arrangement", [["On-site / Field", "Di lokasi / Lapangan"], ["Hybrid", "Hibrida"], ["Remote", "Jarak jauh"]]],
  ["Tingkat pengalaman", "Experience level", [["1–3 Years", "1–3 tahun"], ["3–5 Years", "3–5 tahun"], ["5+ Years (Lead)", "5+ tahun (Lead)"]]],
] as const;
const featured = ["SH-002", "SH-016", "SH-007", "SH-014", "SH-019", "SH-017"];
const badgeColors = ["bg-[#006394]", "bg-[#111827]", "bg-[#782d04]", "bg-[#047857]", "bg-[#044078]", "bg-[#fff240] !text-[#111827]"];
const articles = [
  {
    image: "01266f75814a8b9e.png",
    tag: "Insight Industri Sales",
    title: "Bongkar Gaji Sales di Indonesia: Realita, Skema Komisi, hingga Potensi Pendapatan Riil",
    desc: "Struktur pendapatan seorang sales sangat bervariasi—mulai dari titik pijak UMK hingga paket kompensasi ratusan juta rupiah.",
  },
  {
    image: "28356c4874c66954.png",
    tag: "Tips Karier Sales",
    title: "Karier Tech Sales vs. FMCG Sales: Mana yang Cocok untuk Kepribadian Anda?",
    desc: "Perbandingan mendalam dua jalur karier sales paling populer di Indonesia berdasarkan dinamika kerja dan kepribadian.",
  },
  {
    image: "b09273e3d4d07eb6.png",
    tag: "Tips Karier Sales",
    title: "7 Hard Skills dan Soft Skills Wajib di CV Sales agar Lolos ATS",
    desc: "Keterampilan teknis dan insani yang harus ada di CV Anda agar lolos seleksi otomatis ATS.",
  },
];
const footerNotes = [
  ["Kebijakan Privasi", "Privacy Policy", "Formulir di halaman ini adalah pratinjau. Data dan CV yang dimasukkan tidak dikirim atau disimpan.", "The forms on this page are previews. Your information and résumé are not sent or stored."],
  ["Ketentuan Layanan", "Terms of Service", "Informasi lowongan ditampilkan tanpa mengungkap identitas klien. Safe Hire tidak memungut biaya dari kandidat.", "Job listings do not disclose client identities. Safe Hire does not charge candidates any fees."],
  ["Kepercayaan & Keamanan", "Trust & Safety", "Jangan membayar biaya pendaftaran, administrasi, seragam, atau pelatihan kepada pihak yang mengatasnamakan Safe Hire.", "Do not pay registration, administration, uniform, or training fees to anyone claiming to represent Safe Hire."],
] as const;

function AssetIcon({ file, className = "" }: { file: string; className?: string }) {
  return <img src={`${asset}/${file}`} alt="" aria-hidden="true" className={`block max-w-none shrink-0 ${className}`} />;
}

function Brand({ t }: { t: Translate }) {
  return <a href="?page=employer" className="inline-flex min-h-11 shrink-0 items-center" aria-label={t("Safe Hire, halaman utama", "Safe Hire, home")}>
    <ImageWithFallback src={`${asset}/e1b70c7569cc8f3a.png`} alt="Safe Hire by Safelog" className="h-10 w-[134px] object-contain" />
  </a>;
}

function LokerHeader({ language, onChange, t }: { language: Language; onChange: (value: Language) => void; t: Translate }) {
  const [menu, setMenu] = useState(false);
  const jobsLabel = t("Loker", "Jobs");
  const consult = t("Konsultasi Gratis", "Free Consultation");
  return <header className={navSurface}>
    <div className="mx-auto flex min-h-[72px] max-w-[1200px] items-center justify-between gap-3 px-5 sm:px-6">
      <Brand t={t} />
      <NavShuttle label={t("Navigasi utama", "Main navigation")} className={`${medium} hidden items-center gap-5 text-sm text-[#43516a] lg:flex xl:gap-7`}>
        {nav.map(([id, en, href]) => <a className="inline-flex min-h-11 items-center hover:text-[#00112d]" key={href} href={href}>{t(id, en)}</a>)}
        <a className={`${semi} inline-flex min-h-11 items-center hover:text-[#00112d]`} aria-current="page" href="?page=loker">{jobsLabel}</a>
      </NavShuttle>
      <div className="hidden shrink-0 items-center gap-3 lg:flex">
        <LanguageToggle language={language} onChange={onChange} compact pill />
        <a className={`${cyan} inline-flex min-h-11 items-center shadow-sm text-white!`} href={employerLink("kontak")}>{consult}</a>
      </div>
      <div className="flex items-center gap-2 lg:hidden">
        <a className={`${semi} inline-flex min-h-11 items-center px-2 text-sm aria-[current=page]:text-[#007391]`} aria-current="page" href="?page=loker">{jobsLabel}</a>
        <button type="button" className="grid size-11 place-items-center rounded-lg hover:bg-[#eff0f1]" aria-label={menu ? t("Tutup menu", "Close menu") : t("Buka menu", "Open menu")} aria-expanded={menu} aria-controls="loker-mobile-nav" onClick={() => setMenu(!menu)}>{menu ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
    </div>
    <nav id="loker-mobile-nav" aria-label={t("Navigasi seluler", "Mobile navigation")} hidden={!menu} className="border-t border-[#00112d14] px-5 pb-3 lg:hidden">
      {[...nav, ["Safelog", "Safelog", "https://safelog.ai/"], ["Saya Perusahaan", "I'm an Employer", "?page=employer"], ["Saya Kandidat", "I'm a Candidate", "?page=candidate"], ["Konsultasi Gratis", "Free Consultation", employerLink("kontak")]].map(([id, en, href]) =>
        <a key={href} className={`${medium} flex min-h-11 items-center text-sm`} href={href}>{t(id, en)}</a>,
      )}
      <LanguageToggle language={language} onChange={onChange} />
    </nav>
  </header>;
}

function experience(job: Job) {
  if (job.industry === "Garment / Apparel") return ["3–5 Years", "Min. 4 tahun"];
  if (job.industry === "Elektronik / Refrigeration") return ["3–5 Years", "Min. 3 tahun"];
  if (job.industry === "Automotive Finance") return ["1–3 Years", "Min. 1 tahun"];
  if (job.industry === "FMCG / F&B") return ["1–3 Years", "2–3 tahun"];
  return ["", ""];
}

function arrangement(job: Job) {
  return ["Garment / Apparel", "Elektronik / Refrigeration", "Manufaktur / Plastik", "FMCG / F&B"].includes(job.industry) ? "On-site / Field" : "";
}

function clientSector(job: Job) {
  return job.industry.split(" / ")[0];
}

function ClientMark({ job, large = false }: { job: Job; large?: boolean }) {
  const colorIndex = Math.max(0, featured.indexOf(job.id));
  const sector = clientSector(job);
  const initials = sector.split(" ").slice(0, 2).map((word) => word[0]).join("").toUpperCase();
  return <span aria-hidden="true" className={`grid shrink-0 place-items-center font-['Inter:Bold',sans-serif] font-bold ${large ? "size-12 rounded-xl border border-[#4fd1f9]/35 bg-[#123652] text-base text-[#a7eaff] sm:size-14" : `size-7 rounded-sm text-xs text-white ${badgeColors[colorIndex]}`}`}>{initials}</span>;
}

function LokerCard({ job, saved, t, onSave, onApply, onDetails }: { job: Job; saved: boolean; t: Translate; onSave: () => void; onApply: () => void; onDetails: (opener: HTMLButtonElement) => void }) {
  const tags = [experience(job)[1] || job.level, job.industry, job.type];
  return <article className="relative isolate flex min-w-0 flex-col gap-4 rounded-lg border border-[#e1e3e4] bg-white p-4 text-[#161719] hover:border-[#0db6ea]/50 hover:shadow-md motion-safe:transition-[border-color,box-shadow]">
    <div className="flex items-start justify-between gap-2">
      <div className="min-w-0">
        <h2 className={`${medium} text-[18px] leading-6`}><button type="button" aria-haspopup="dialog" aria-label={`${t("Lihat detail", "View details for")} ${job.title}, ${job.location}`} onClick={(event) => onDetails(event.currentTarget)} className="rounded text-left underline-offset-4 hover:underline after:absolute after:inset-0 after:cursor-pointer after:rounded-lg">{job.title}</button></h2>
        <p className={`${semi} mt-1 text-sm leading-6 text-[#007391]`}>{job.salary ?? t("Gaji belum dicantumkan", "Salary not listed")}</p>
      </div>
      <button type="button" aria-pressed={saved} aria-label={`${t("Simpan lowongan", "Save job:")} ${job.title}, ${job.location}`} className="relative z-10 -mr-2 -mt-2 grid size-11 shrink-0 place-items-center rounded-md hover:bg-[#ebf8fe]" onClick={onSave}>
        <AssetIcon file={saved ? "0f51acce33826113.svg" : "7314ce4d488767ad.svg"} />
      </button>
    </div>
    <div className="flex items-center gap-2">
      <ClientMark job={job} />
      <div>
        <p className={`${bold} flex items-center gap-1 text-sm leading-6 text-[#2b2f32]`}>{t(`Klien ${clientSector(job)}`, `${clientSector(job)} client`)} <AssetIcon file="e1061ddd72e6eb20.svg" /></p>
        <p className="text-xs leading-4 text-[#52606b]">{job.location}{arrangement(job) && ` • ${t("Di lokasi", "On-site")}`}</p>
      </div>
    </div>
    <ul className={`${medium} flex flex-wrap gap-2 text-xs leading-4`}>
      {tags.map((tag) => <li key={tag} className="rounded-sm border border-[#e1e3e4] bg-[#eff0f1] px-2 py-0.5">{tag}</li>)}
    </ul>
    <div className="mt-auto">
      <div className="h-px overflow-hidden bg-[#e1e3e4]"><AssetIcon file="62fad2fb79f49072.svg" /></div>
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pt-3">
        <span className={`${medium} inline-flex items-center gap-1 rounded-sm bg-[#ecfdf5] px-2 py-1.5 text-xs leading-4 text-[#047857]`}><AssetIcon file="09cdfed03e2adc92.svg" /> {t("Sedang Merekrut", "Actively Hiring")}</span>
        <button type="button" className={`${pink} z-10 min-h-11 text-white! sm:min-h-8 sm:after:absolute sm:after:inset-x-0 sm:after:-inset-y-1.5`} onClick={onApply} aria-label={`${t("Cari Kerja: lamar", "Apply for")} ${job.title}, ${job.location}`}>{t("Cari Kerja", "Apply")}</button>
      </div>
    </div>
  </article>;
}

function DetailList({ items }: { items: string[] }) {
  return <ul lang="id" className="list-disc space-y-2 pl-5 text-sm leading-6 text-[#43516a] marker:text-[#007391]">
    {items.map((item) => <li key={item}>{item}</li>)}
  </ul>;
}

function JobDetailSheet({ job, open, saved, language, t, onSave, onApply, onClose, onAfterClose }: {
  job: Job;
  open: boolean;
  saved: boolean;
  language: Language;
  t: Translate;
  onSave: () => void;
  onApply: () => void;
  onClose: () => void;
  onAfterClose: () => void;
}) {
  const title = useRef<HTMLHeadingElement>(null);
  const requirements = job.requirements;
  const metadata = [
    { Icon: MapPin, label: t("Lokasi", "Location"), value: job.location },
    { Icon: Building2, label: t("Industri", "Industry"), value: job.industry },
    { Icon: Clock3, label: t("Tipe pekerjaan", "Job type"), value: job.type },
    { Icon: Banknote, label: t("Gaji", "Salary"), value: job.salary ?? t("Gaji tidak ditampilkan", "Salary not listed") },
  ];

  return <Sheet open={open} onOpenChange={(next) => { if (!next) onClose(); }}>
    <SheetContent
      lang={language}
      closeLabel={t("Tutup detail lowongan", "Close job details")}
      closeClassName="top-3 right-3 grid size-11 place-items-center rounded-full border border-[#4fd1f9]/35 bg-[#123652] text-white opacity-100 data-[state=open]:bg-[#123652] hover:data-[state=open]:bg-[#22516f] focus-visible:outline-[#4fd1f9]! focus-visible:ring-[#4fd1f9] sm:top-5 sm:right-5"
      className={`${regular} h-dvh w-full gap-0 overflow-hidden border-none bg-[#f4f6f9] text-[#00112d] sm:max-w-none md:w-[85vw] md:rounded-l-2xl lg:w-[72vw] lg:max-w-[940px] motion-reduce:animate-none motion-reduce:transition-none [&_button]:focus-visible:outline-2 [&_button]:focus-visible:outline-offset-2 [&_button]:focus-visible:outline-[#006394]`}
      onOpenAutoFocus={(event) => { event.preventDefault(); title.current?.focus({ preventScroll: true }); }}
      onCloseAutoFocus={(event) => { event.preventDefault(); onAfterClose(); }}
    >
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <header className="border-b border-[#0db6ea]/30 bg-[#00112d] bg-[radial-gradient(ellipse_at_top_right,#074369,transparent_65%)] px-5 pt-6 pb-7 text-white sm:px-10 sm:pt-9 sm:pb-9 lg:px-12">
          <span className={`${semi} inline-flex max-w-[calc(100%-3rem)] items-center gap-1.5 rounded-full border border-[#4fd1f9]/30 bg-[#123652] px-3 py-1 text-xs text-[#c1f0ff]`}>
            <ShieldCheck size={15} aria-hidden="true" /> {t("Lowongan Safe Hire", "Safe Hire Job")}
          </span>
          <div className="mt-5 flex items-start gap-3.5">
            <ClientMark job={job} large />
            <div className="min-w-0">
              <SheetTitle ref={title} tabIndex={-1} className={`${bold} text-[26px] leading-tight text-white focus:outline-none sm:text-[32px]`}>{job.title}</SheetTitle>
              <SheetDescription className="mt-1.5 flex items-center gap-1.5 text-sm text-[#c3d7e9]">
                {t(`Klien ${clientSector(job)}`, `${clientSector(job)} client`)} <AssetIcon file="e1061ddd72e6eb20.svg" />
              </SheetDescription>
            </div>
          </div>
          <ul className="mt-4 flex flex-wrap gap-2 text-xs text-[#d4e7f7]">
            <li className="rounded-full bg-[#132c49] px-2.5 py-1">{t("ID lowongan", "Job ID")}: {job.id}</li>
            {experience(job)[1] && <li className="rounded-full bg-[#132c49] px-2.5 py-1">{t("Pengalaman", "Experience")}: <span lang="id">{experience(job)[1]}</span></li>}
          </ul>
          <div className="mt-5 flex flex-wrap gap-3 [&_button]:focus-visible:outline-[#4fd1f9]!">
            <button type="button" onClick={onApply} className={`${semi} min-h-12 rounded-full bg-[#0db6ea] px-6 text-sm text-white hover:bg-[#66dcf9] motion-safe:transition-colors`}>{t("Lamaran Cepat", "Quick Apply")}</button>
            <button type="button" onClick={onSave} aria-pressed={saved} className={`${semi} inline-flex min-h-12 items-center gap-2 rounded-full border border-[#bfddef] bg-[#ebf8fe] px-5 text-sm text-[#00112d] hover:bg-[#ceeefa] motion-safe:transition-colors`}>
              <AssetIcon file={saved ? "0f51acce33826113.svg" : "7314ce4d488767ad.svg"} /> {saved ? t("Tersimpan", "Saved") : t("Simpan", "Save")}
            </button>
          </div>
        </header>

        <div className="space-y-5 px-5 pt-5 pb-9 sm:px-10 sm:pt-7 lg:px-12">
        <section className="rounded-2xl border border-[#dce7f1] bg-white p-4 sm:p-6">
          <h3 className={`${bold} mb-4 text-lg`}>{t("Ringkasan lowongan", "Job overview")}</h3>
          <dl className="grid gap-3 sm:grid-cols-2">
            {metadata.map(({ Icon, label, value }) => <div key={label} className="flex min-w-0 items-start gap-3 rounded-xl bg-[#edf7fc] p-3">
              <Icon size={18} className="mt-0.5 shrink-0 text-[#006394]" aria-hidden="true" />
              <div className="min-w-0">
                <dt className={`${medium} text-sm text-[#43516a]`}>{label}</dt>
                <dd className={`${semi} break-words text-sm leading-6`}>{value}</dd>
              </div>
            </div>)}
          </dl>
        </section>

        {requirements.length > 0 && <section className="rounded-2xl border border-[#c6e6f5] bg-[#ebf8fe] p-4 sm:p-6">
          <h3 className={`${bold} flex items-center gap-2 text-lg`}><BriefcaseBusiness size={18} className="shrink-0 text-[#006394]" aria-hidden="true" /> {t("Kualifikasi utama", "Key qualifications")}</h3>
          <p lang="id" className="mt-2 text-sm leading-6 text-[#43516a]">{requirements[0]}</p>
          {requirements.length > 1 && <details className="group mt-1">
            <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-1.5 rounded text-sm font-semibold text-[#006394] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006394] [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">{t("Tampilkan semua kualifikasi", "Show all qualifications")}</span><span className="hidden group-open:inline">{t("Ringkas kualifikasi", "Show fewer qualifications")}</span>
              <ChevronDown size={16} className="group-open:rotate-180 motion-safe:transition-transform" aria-hidden="true" />
            </summary>
            <div className="pt-2"><DetailList items={requirements.slice(1)} /></div>
          </details>}
        </section>}

        <div className="space-y-5 rounded-2xl border border-[#dce7f1] bg-white p-4 sm:p-6 [&>section+section]:border-t [&>section+section]:border-[#e2eaf2] [&>section+section]:pt-5">
          <section>
            <h3 className={`${bold} mb-2 text-lg`}>{t("Deskripsi pekerjaan", "Job description")}</h3>
            <p lang="id" className="text-sm leading-6 text-[#43516a]">{job.summary}</p>
          </section>
          {job.responsibilities.length > 0 && <section>
            <h3 className={`${bold} mb-2 text-lg`}>{t("Tanggung jawab", "Responsibilities")}</h3>
            <DetailList items={job.responsibilities} />
          </section>}
          {job.benefits && job.benefits.length > 0 && <section>
            <h3 className={`${bold} mb-2 text-lg`}>{t("Benefit", "Benefits")}</h3>
            <DetailList items={job.benefits} />
          </section>}
        </div>
        <p className="flex items-start gap-2 rounded-xl bg-[#edf7fc] px-4 py-3 text-sm leading-6 text-[#274661]">
          <ShieldCheck size={19} className="mt-0.5 shrink-0 text-[#006394]" aria-hidden="true" />
          {t("Identitas klien dirahasiakan. Safe Hire tidak pernah memungut biaya dari kandidat.", "Client identities are confidential. Safe Hire never charges candidates any fees.")}
        </p>
        </div>
      </div>
    </SheetContent>
  </Sheet>;
}

export function LokerPage({ jobs, onApply, onTalent, onArticle }: { jobs: Job[]; onApply: (job: Job) => void; onTalent: () => void; onArticle: (index: number) => void }) {
  const [language, setLanguage] = useState<Language>("id");
  const t: Translate = (id, en) => language === "en" ? en : id;
  const [tab, setTab] = useState<(typeof tabs)[number][0]>("For You");
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const [search, setSearch] = useState({ query: "", city: "" });
  const [chosen, setChosen] = useState<string[]>(["Full-time"]);
  const [saved, setSaved] = useState<string[]>([]);
  const [detail, setDetail] = useState<Job | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [note, setNote] = useState<(typeof footerNotes)[number] | null>(null);
  const dialogOpener = useRef<HTMLElement | null>(null);
  const detailOpener = useRef<HTMLButtonElement | null>(null);
  const resultsRegion = useRef<HTMLElement>(null);
  const pendingApplication = useRef<Job | null>(null);
  const toggleSaved = (job: Job) => setSaved((current) => current.includes(job.id) ? current.filter((id) => id !== job.id) : [...current, job.id]);
  const matches = (group: (typeof filters)[number][2], value: string) =>
    !group.some(([option]) => chosen.includes(option)) || chosen.includes(value);
  const results = (tab === "For You"
    ? featured.flatMap((id) => jobs.filter((job) => job.id === id))
    : tab === "Bookmarked" ? jobs.filter((job) => saved.includes(job.id)) : jobs
  ).filter((job) =>
    `${job.title} ${job.industry}`.toLowerCase().includes(search.query.trim().toLowerCase()) &&
    job.location.toLowerCase().includes(search.city.trim().toLowerCase()) &&
    matches(filters[0][2], job.type === "Full-Time" ? "Full-time" : job.type) &&
    matches(filters[1][2], arrangement(job)) &&
    matches(filters[2][2], experience(job)[0]),
  );
  function reset() {
    setChosen([]);
    setQuery("");
    setCity("");
    setSearch({ query: "", city: "" });
  }

  return <div lang={language} className={`${regular} bg-[#eff0f1] text-[#00112d] [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-2 [&_a]:focus-visible:outline-[#0db6ea] [&_button]:focus-visible:outline-2 [&_button]:focus-visible:outline-offset-2 [&_button]:focus-visible:outline-[#0db6ea] [&_input]:focus-visible:outline-2 [&_input]:focus-visible:outline-[#006394]`}>
    <LokerHeader language={language} onChange={setLanguage} t={t} />
    <main>
      <section aria-labelledby="loker-title" className="bg-[#00112d] [background-image:radial-gradient(ellipse_235px_235px_at_94%_60%,#0db6ea38,transparent),radial-gradient(ellipse_235px_235px_at_79%_110%,#0db6ea4d,transparent),radial-gradient(ellipse_235px_235px_at_0%_115%,#0db6ea4d,transparent)]">
        <div className="mx-auto w-full max-w-[1552px] p-8">
          <h1 id="loker-title" className={`${bold} text-[32px] leading-10 text-[#fefefe] sm:text-[40px] sm:leading-[48px]`}>{t("Mulai Karir Sales-mu dari Sini", "Start Your Sales Career Here")}</h1>
          <p className="mt-2 text-base leading-6 text-[#a3acb8]">{t("Ribuan peluang karier sales dari perusahaan terpercaya di seluruh Indonesia. Tanpa login, langsung lamar.", "Thousands of sales career opportunities from trusted companies across Indonesia. Apply without signing in.")}</p>
          <form role="search" aria-label={t("Cari lowongan sales", "Search sales jobs")} onSubmit={(event) => { event.preventDefault(); setSearch({ query, city }); setTab("Explore"); }} className="mt-6 grid gap-2 rounded-[24px] bg-[#eff0f1] p-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,.54fr)_auto] sm:rounded-[32px]">
            <label className="flex min-h-11 min-w-0 items-center gap-2 rounded-full border border-[#e1e3e4] bg-white px-4 focus-within:ring-2 focus-within:ring-[#006394]">
              <AssetIcon file="71ed71912d048e2d.svg" />
              <input aria-label={t("Posisi sales", "Sales role")} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Account Executive" className="min-w-0 flex-1 rounded text-sm text-[#2b2f32] placeholder:text-[#53616c]" />
            </label>
            <label className="relative flex min-h-11 min-w-0 items-center justify-between rounded-full border border-[#e1e3e4] bg-white px-3 focus-within:ring-2 focus-within:ring-[#006394]">
              <AssetIcon file="edc0c2fc3ed348cc.svg" className="pointer-events-none" />
              <select aria-label={t("Kota", "City")} value={city} onChange={(event) => setCity(event.target.value)} className="absolute inset-0 w-full cursor-pointer appearance-none rounded-full bg-transparent pl-9 pr-8 text-sm text-[#2b2f32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006394] forced-colors:appearance-auto">
                <option value="">{t("Semua kota", "All cities")}</option>
                {["Bandung", "Jakarta", "Makassar", "Medan", "Semarang", "Surabaya", "Tangerang", "Yogyakarta"].map((location) => <option key={location} value={location}>{location}</option>)}
              </select>
              <ChevronDown size={16} aria-hidden="true" className="pointer-events-none text-[#43516a] forced-colors:hidden" />
            </label>
            <button type="submit" className={`${pink} min-h-11 text-white! sm:w-[clamp(104px,14vw,200px)]`}>{t("Cari Kerja", "Find Jobs")}</button>
          </form>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
            <div role="group" aria-label={t("Tampilan lowongan", "Job views")} className="flex flex-wrap gap-x-4 sm:gap-x-6">
              {tabs.map(([name, id, icon]) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={tab === name}
                  onClick={() => setTab(name)}
                  className="flex min-h-11 items-center gap-1.5 border-b-2 border-transparent text-sm leading-6 text-[#a3acb8] hover:text-white aria-pressed:border-[#ff52a1] aria-pressed:text-[#ff72b2] motion-safe:transition-colors sm:text-base"
                >
                  <span aria-hidden="true" className="size-[18px] shrink-0 bg-current mask-contain mask-center mask-no-repeat forced-color-adjust-none" style={{ maskImage: `url("${asset}/${icon}")` }} />
                  {t(id, name)}
                </button>
              ))}
            </div>
            <p aria-live="polite" className={`${medium} text-sm leading-6 text-[#a3acb8]`}>{t(`Menampilkan ${results.length} lowongan terverifikasi`, `Showing ${results.length} verified ${results.length === 1 ? "role" : "roles"}`)}</p>
          </div>
        </div>
      </section>

      <section ref={resultsRegion} tabIndex={-1} aria-label={t("Daftar lowongan", "Job listings")} className={`${gutter} grid items-start gap-6 py-8 md:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[290px_minmax(0,1fr)]`}>
        <aside className="divide-y divide-[#eff0f1] rounded-lg border border-[#e1e3e4] bg-white p-4 text-[#161719]">
          <div className="flex items-center justify-between gap-3 pb-2">
            <h2 className={`${semi} flex items-center gap-2 text-sm leading-6`}><AssetIcon file="2680c64247541231.svg" /> {t("Filter", "Filters")}</h2>
            <button className={`${medium} min-h-11 rounded text-xs text-[#007391] hover:underline`} type="button" onClick={reset}>{t("Atur Ulang", "Reset All")}</button>
          </div>
          {filters.map(([id, en, options]) => <div key={en} className="py-3 last:pb-0">
            <fieldset>
              <legend className={`${semi} mb-1 text-xs uppercase leading-4 text-[#52606b]`}>{t(id, en)}</legend>
              <div className="grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-1">
                {options.map(([option, label]) => <label key={option} className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm leading-6 md:min-h-8">
                  <input type="checkbox" checked={chosen.includes(option)} onChange={() => setChosen((current) => current.includes(option) ? current.filter((item) => item !== option) : [...current, option])} className="relative size-3.5 shrink-0 appearance-none rounded-[3px] border border-[#899097] bg-white checked:border-[#007391] checked:bg-[#0db6ea] checked:after:absolute checked:after:top-[1px] checked:after:left-[4px] checked:after:h-[7px] checked:after:w-[4px] checked:after:rotate-45 checked:after:border-r-2 checked:after:border-b-2 checked:after:border-white checked:after:content-[''] forced-colors:appearance-auto" />
                  {t(label, option)}
                </label>)}
              </div>
            </fieldset>
          </div>)}
        </aside>
        {results.length ? <div className="grid min-w-0 gap-6 min-[1100px]:grid-cols-2">{results.map((job) => <LokerCard key={job.id} job={job} saved={saved.includes(job.id)} t={t}
          onSave={() => toggleSaved(job)} onApply={() => onApply(job)} onDetails={(opener) => { detailOpener.current = opener; setDetail(job); setDetailOpen(true); }} />)}</div>
          : <div className="rounded-lg border border-[#e1e3e4] bg-white px-6 py-12 text-center">
            <h2 className={`${semi} text-lg`}>{tab === "Bookmarked" && !saved.length ? t("Belum ada lowongan tersimpan", "No saved jobs yet") : t("Tidak ada lowongan yang cocok", "No matching jobs")}</h2>
            <p className="mt-2 text-sm text-[#52606b]">{tab === "Bookmarked" && !saved.length ? t("Gunakan ikon bookmark untuk menyimpan lowongan selama sesi ini.", "Use the bookmark icon to save jobs for this session.") : t("Coba kata kunci, lokasi, atau pilihan filter lain.", "Try different keywords, locations, or filters.")}</p>
            <button type="button" className={`${cyan} mt-4 min-h-11 text-white!`} onClick={() => { reset(); setTab("Explore"); }}>{t("Lihat semua lowongan", "View all jobs")}</button>
          </div>}
      </section>

      <section id="talent-pool" className="relative isolate overflow-hidden border-t border-[#00112d0f] bg-[#00112d] px-5 py-16 text-center text-white [background-image:radial-gradient(ellipse_240px_240px_at_0%_90%,#0db6ea4d,transparent),radial-gradient(ellipse_240px_240px_at_90%_130%,#0db6ea4d,transparent),radial-gradient(ellipse_220px_200px_at_61%_-45%,#0db6ea4d,transparent)]">
        <AssetIcon file="675f0c1d9f7f3f7b.svg" className="pointer-events-none absolute top-[192px] left-[13.68%] -z-10" />
        <AssetIcon file="6d90802dc62e0f35.svg" className="pointer-events-none absolute -top-24 left-[93.82%] -z-10" />
        <div className="mx-auto w-fit max-w-full">
          <h2 className={`${semi} text-[26px] leading-9 sm:text-[32px] sm:leading-10`}>{t("Belum Menemukan Posisi yang Cocok?", "Haven’t Found the Right Role?")}</h2>
          <p className="mt-2 text-base leading-6 text-[#a3acb8]">{t("Daftarkan dirimu ke Talent Pool Sales Indonesia kami. Kami akan menghubungimu saat ada posisi yang sesuai.", "Join our Indonesian sales talent pool. We’ll contact you when a suitable role opens up.")}</p>
          <button type="button" onClick={onTalent} className={`${cyan} mt-8 min-h-12 w-full !text-base text-white!`}>{t("Gabung Talent Pool", "Join the Talent Pool")}</button>
        </div>
      </section>

      <section className="border-t border-[#00112d0f] bg-[#fefefe]">
        <div className={`${gutter} py-8`}>
          <h2 className={`${semi} mb-4 text-2xl leading-8`}>{t("Insight Sales Kami", "Sales Insights")}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, index) => (
              <article key={article.title} className="relative flex flex-col overflow-hidden rounded-[24px] border border-[#00112d14] bg-white motion-safe:transition-shadow hover:shadow-md">
                <div className="h-[240px] overflow-hidden bg-[#f4f6f9] xl:h-[280px]">
                  <ImageWithFallback lang="id" src={`${asset}/${article.image}`} alt={article.title} className={`block w-full object-cover ${["h-full", "h-[calc(100%+40px)]", "h-[calc(100%+29px)]"][index]}`} />
                </div>
                <div className="min-h-[195px] p-4">
                  <p lang="id" className={`${semi} text-xs leading-4 text-[#007391]`}>{article.tag}</p>
                  <h3 id={`loker-article-title-${index}`} lang="id" className={`${medium} mt-1 text-sm leading-6`}>{article.title}</h3>
                  <p lang="id" className="mt-2 text-xs leading-[19.5px] text-[#52606b]">{article.desc}</p>
                  <button id={`loker-article-${index}`} type="button" className={`${semi} flex min-h-11 items-center gap-1 rounded text-xs leading-[18px] text-[#007391] after:absolute after:inset-0 hover:underline`} aria-labelledby={`loker-article-${index} loker-article-title-${index}`} onClick={() => onArticle(index)}>{t("Baca artikel", "Read article")} <AssetIcon file="34ccbe6df2f87795.svg" /></button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>

    <footer id="loker-trust" className="bg-[#00112d] text-[#fefefe]">
      <div className="mx-auto max-w-[1200px] px-6 py-12">
        <div className="mb-8 grid gap-8 md:grid-cols-3">
          <div>
            <a href="?page=employer" className="mb-4 inline-flex min-h-11 items-center rounded" aria-label={t("Safe Hire, halaman utama", "Safe Hire, home")}>
              <ImageWithFallback src={homeFooterLogo} alt="Safe Hire" className="h-10 w-auto object-contain" />
            </a>
            <p className="mb-5 max-w-[260px] text-sm leading-relaxed text-slate-300">
              Safe Hire <strong className={`${bold} text-white`}>{t("tidak pernah meminta biaya apapun", "never charges fees")}</strong> {t("dari kandidat. Jika ada yang mengatasnamakan Safe Hire dan meminta biaya, segera laporkan.", "to candidates. If anyone claiming to be from Safe Hire asks you to pay, report them immediately.")}
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { Icon: Linkedin, name: "LinkedIn", href: "https://www.linkedin.com/company/safelog-ai" },
                { Icon: Instagram, name: "Instagram", href: "https://www.instagram.com/safelog.ai" },
                { Icon: Facebook, name: "Facebook", href: "https://www.facebook.com/SafelogAI/" },
                { Icon: Twitter, name: "X", href: "https://x.com/safelogAI" },
              ].map(({ Icon, name, href }) => (
                <a key={name} href={href} aria-label={name} className="flex size-11 items-center justify-center rounded-xl bg-white/10 hover:bg-[#0C2C52]">
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          {[
            { title: t("Layanan", "Services"), links: [[t("Rekrutmen Sales", "Sales Recruitment"), employerLink("layanan")], [t("Talent Pool Sales", "Sales Talent Pool"), "#talent-pool"]] },
            { title: t("Informasi", "Information"), links: [[t("Loker & Artikel", "Jobs & Articles"), "?page=loker"], ["FAQ", employerLink("faq")], [t("Laporkan", "Report a Concern"), employerLink("kontak")]] },
          ].map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="mb-3 text-sm font-bold uppercase tracking-widest text-[#4FD1F9]">{title}</h2>
              <ul>
                {links.map(([label, href]) => <li key={label}><a className="inline-flex min-h-11 items-center rounded text-sm text-slate-300 hover:text-white" href={href}>{label}</a></li>)}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-slate-300 md:flex-row">
          <p className="text-center md:text-left">© {new Date().getFullYear()} Safe Hire by SafelogAI. {t("Hak cipta dilindungi.", "All rights reserved.")}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 md:justify-end">
            {footerNotes.map((entry) => <button key={entry[0]} type="button" className="min-h-11 rounded hover:text-white" onClick={(event) => { dialogOpener.current = event.currentTarget; setNote(entry); }}>{t(entry[0], entry[1])}</button>)}
          </div>
        </div>
      </div>
    </footer>
    {detail && <JobDetailSheet
      job={detail}
      language={language}
      t={t}
      open={detailOpen}
      saved={saved.includes(detail.id)}
      onSave={() => toggleSaved(detail)}
      onClose={() => setDetailOpen(false)}
      onApply={() => { pendingApplication.current = detail; setDetailOpen(false); }}
      onAfterClose={() => {
        (detailOpener.current?.isConnected ? detailOpener.current : resultsRegion.current)?.focus({ preventScroll: true });
        const next = pendingApplication.current;
        pendingApplication.current = null;
        if (next) onApply(next);
      }}
    />}
    <Dialog open={Boolean(note)} onOpenChange={(open) => { if (!open) setNote(null); }}>
      <DialogContent lang={language} className="max-h-[85dvh] overflow-y-auto motion-reduce:animate-none" onCloseAutoFocus={(event) => {
        event.preventDefault();
        dialogOpener.current?.focus();
      }}>
        <DialogTitle className="pr-7">{note && t(note[0], note[1])}</DialogTitle>
        <DialogDescription>{note && t(note[2], note[3])}</DialogDescription>
      </DialogContent>
    </Dialog>
  </div>;
}
