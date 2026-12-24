import React, { useState, useRef, useEffect } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { LokerPage } from "./LokerPage";
import { LanguageToggle, type Language } from "./components/LanguageToggle";
import { NavShuttle, navSurface } from "./components/NavShuttle";
import logoLight from "@/imports/20260714-131206.jpeg";
import logoDark from "@/imports/20260714-131201.jpeg";
import employerFooterLogo from "@/imports/safehire/logo-dark.png";
import employerHero from "@/imports/safehire/hero.webp";
import employerMark from "@/imports/safehire/mark.png";
import salesExecutive from "@/imports/safehire/sales-executive.png";
import accountExecutive from "@/imports/safehire/account-executive.png";
import salesSupervisor from "@/imports/safehire/sales-supervisor.png";
import moreRoles from "@/imports/safehire/more-roles.png";
import easycash from "@/imports/safehire/easycash.png";
import dapurPangeran from "@/imports/safehire/dapur-pangeran.png";
import dunkin from "@/imports/safehire/dunkin.png";
import gadaiSyariah from "@/imports/safehire/gadai-syariah.png";
import gtRadial from "@/imports/safehire/gt-radial.png";
import sip from "@/imports/safehire/sip.png";
import sodexo from "@/imports/safehire/sodexo.png";
import spil from "@/imports/safehire/spil.svg";
import staffinc from "@/imports/safehire/staffinc.png";
import sun from "@/imports/safehire/sun.png";
import moladin from "@/imports/safehire/moladin.png";
import brothersIndo from "@/imports/safehire/brothers-indo.png";
import {
  Search,
  MapPin,
  X,
  ArrowRight,
  Shield,
  CheckCircle2,
  Upload,
  ChevronDown,
  MessageCircle,
  ShoppingCart,
  Landmark,
  Code2,
  Building2,
  Truck,
  HeartPulse,
  Wifi,
  Store,
  Menu,
  AlertTriangle,
  Briefcase,
  BadgeCheck,
  Target,
  TrendingDown,
  XCircle,
  GraduationCap,
  Car,
  Hotel,
  Linkedin,
  Instagram,
  Twitter,
  Facebook,
  Users,
  UserSearch,
  ArrowLeft,
  BookOpen,
  FileText,
  Handshake,
  ListChecks,
  Star,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

type Page = "employer" | "candidate";
type Level = "Entry" | "Mid" | "Senior";

export interface Job {
  id: string;
  title: string;
  industry: string;
  location: string;
  type: string;
  level: Level;
  posted: string;
  salary?: string;
  benefits?: string[];
  summary: string;
  responsibilities: string[];
  requirements: string[];
  clientTag: string;
}

// ─── Shared Data ─────────────────────────────────────────────────────────────

const BENEFITS_SC = [
  "Tunjangan Transportasi",
  "BPJS Ketenagakerjaan",
  "BPJS Kesehatan",
  "Tunjangan Komunikasi",
  "Program Kepemilikan Laptop & Kendaraan",
];
const RESP_SC = [
  "Mencari dan mengembangkan peluang bisnis baru di industri garment, konveksi, tekstil, footwear, dan pengadaan IT.",
  "Menjalin dan menjaga hubungan baik dengan pelanggan (existing & new clients).",
  "Melakukan presentasi produk kepada calon pelanggan.",
  "Memberikan konsultasi teknis terkait kebutuhan konsumen.",
  "Menyusun penawaran harga, negosiasi, hingga closing penjualan.",
  "Mencapai target penjualan yang telah ditetapkan perusahaan.",
  "Melakukan kunjungan rutin ke pelanggan (site visit).",
  "Berkoordinasi dengan tim teknis terkait dan after-sales service.",
  "Memantau tren pasar dan aktivitas kompetitor.",
  "Membuat laporan penjualan secara berkala.",
];
const REQ_SC = [
  "Minimal pengalaman kerja 4 tahun di industri Garment, Tekstil, Footwear, atau Pengadaan IT.",
  "Tipe Sales: Hunter & Farmer, pengalaman B2B, B2C, dan B2G.",
  "Usia 28–35 tahun.",
  "Wajib memiliki mobil pribadi dan mampu berkendara.",
  "Kemampuan bahasa asing: Inggris, Mandarin, atau Korea (opsional).",
  "Target oriented, komunikatif, negosiasi, dan memiliki relasi yang luas.",
  "Menguasai Microsoft Office.",
];

const BENEFITS_AOS = [
  "BPJS Ketenagakerjaan",
  "BPJS Kesehatan",
  "Asuransi Pribadi",
  "Cuti Tahunan 14 Hari",
  "Cuti Ulang Tahun",
];
const RESP_AOS = [
  "Bertanggung jawab mencapai sales target (volume) dan account booking sesuai yang ditetapkan perusahaan.",
  "Membangun relasi dengan konsumen dan mengidentifikasi prospek revenue yang baru.",
  "Melakukan penjualan produk SME Finance kepada konsumen.",
  "Menjaga kualitas booking agar mencapai standar perusahaan.",
];
const REQ_AOS = [
  "Pengalaman minimal 1 tahun di bidang SME atau Commercial Banking (wajib).",
  "Memiliki integritas tinggi dan terbiasa bekerja dengan target penjualan.",
  "Kemampuan komunikasi, negosiasi, dan pemecahan masalah yang baik.",
  "Wajib memiliki kendaraan bermotor dan SIM C.",
  "Tidak memiliki catatan kriminalitas.",
];

const BENEFITS_PS = [
  "BPJS Ketenagakerjaan",
  "BPJS Kesehatan",
  "Tunjangan Transportasi",
];
const RESP_PS = [
  "Mencari dan mengembangkan peluang bisnis, membangun hubungan dengan klien, serta mencapai target penjualan.",
  "Melakukan riset pasar dan mengidentifikasi peluang bisnis.",
  "Mencari dan menindaklanjuti prospek penjualan.",
  "Menjalin dan menjaga hubungan baik dengan klien.",
  "Negosiasi dan penutupan kesepakatan penjualan.",
  "Menyusun laporan penjualan secara berkala.",
  "Berkolaborasi dengan tim internal untuk memastikan kepuasan pelanggan.",
];
const REQ_PS = [
  "Berpengalaman dalam penjualan B2B dan mampu mencapai target penjualan.",
  "Pengalaman wajib di industri polyolefin atau manufaktur plastik.",
  "Mahir dalam canvassing dan closing deal dengan produsen plastik.",
  "Mampu melakukan riset pasar dan mengidentifikasi peluang bisnis.",
  "Terampil dalam menyusun laporan penjualan dan menjaga hubungan baik dengan klien.",
  "Nyaman bekerja di lapangan dan bertemu klien secara langsung.",
];

const BENEFITS_ASM = [
  "BPJS Ketenagakerjaan",
  "BPJS Kesehatan",
  "Tunjangan Transportasi",
  "Jenjang karir bagi individu berprestasi",
];
const RESP_ASM = [
  "Melakukan kunjungan rutin untuk membangun & menjaga hubungan baik dengan distributor dan dealer.",
  "Membina & mengembangkan jaringan distributor dan dealer.",
  "Mencapai target penjualan dan pertumbuhan pangsa pasar bulanan/tahunan.",
  "Memantau AR dan memastikan proses penagihan berjalan sesuai termin pembayaran.",
  "Memantau pergerakan kompetitor & tren pasar.",
  "Memberikan product knowledge kepada distributor & tim promotor di lapangan.",
  "Menyusun laporan penjualan, forecast, dan analisa area secara berkala.",
  "Menjalin kerjasama yang baik dengan tim internal (after-sales, marketing, finance).",
];
const REQ_ASM = [
  "Min. 3 tahun pengalaman sebagai Sales elektronik (diutamakan freezer & showcase).",
  "Memiliki jaringan/relasi dengan distributor/dealer elektronik.",
  "Tipe Sales: Hunter, pengalaman B2B.",
  "Usia 24–35 tahun.",
  "Bersedia melakukan perjalanan dinas ke area cakupan (SIM A & C).",
  "Tahan tekanan, cepat belajar, dan mudah beradaptasi.",
  "Min. lulusan D3/S1.",
];

const BENEFITS_SE = [
  "BPJS Ketenagakerjaan",
  "BPJS Kesehatan",
  "Tunjangan Transportasi",
];
const RESP_SE = [
  "Mencapai target penjualan bulanan & kuartalan.",
  "Prospek, pendekatan, dan onboarding pelanggan baru (retailer, distributor, channel partner).",
  "Menjaga & mengembangkan akun existing melalui kunjungan, follow up order, dan after-sales service.",
  "Negosiasi terms & condition sesuai guideline perusahaan.",
  "Memastikan ketersediaan produk, listing, dan kepatuhan display di outlet.",
  "Monitoring kompetitor, harga, dan program promosi di pasar.",
  "Kolaborasi dengan tim marketing & operations terkait kampanye, stock, dan pengiriman.",
  "Kelola database pelanggan & pipeline penjualan; kirim laporan penjualan mingguan.",
];
const REQ_SE = [
  "Pendidikan minimal D3/S1 di bidang Business, Marketing, atau terkait.",
  "Pengalaman 2–3 tahun di sales, diutamakan FMCG atau food distribution.",
  "Terbukti mencapai target penjualan.",
  "Komunikatif, kemampuan negosiasi, dan presentasi yang baik.",
  "Melek data (Excel/Google Sheets & sales reports).",
  "Bahasa Indonesia & Inggris aktif (lisan & tulisan).",
  "Memiliki kendaraan & SIM aktif, siap travel harian di Jabodetabek.",
  "Berdomisili di Jakarta atau Jabodetabek.",
];

const JOBS: Job[] = [
  {
    id: "SH-001",
    title: "Sales Consultant",
    industry: "Garment / Apparel",
    location: "Semarang",
    type: "Full-Time",
    level: "Senior",
    posted: "3 hari lalu",
    salary: "Rp 8.000.000 – 10.000.000",
    benefits: BENEFITS_SC,
    summary:
      "Mencari dan mengembangkan peluang bisnis baru di industri garment, tekstil, footwear, dan pengadaan IT wilayah Semarang.",
    responsibilities: RESP_SC,
    requirements: REQ_SC,
    clientTag: "BRS-01-SC",
  },
  {
    id: "SH-002",
    title: "Sales Consultant",
    industry: "Garment / Apparel",
    location: "Jakarta",
    type: "Full-Time",
    level: "Senior",
    posted: "3 hari lalu",
    salary: "Rp 8.000.000 – 10.000.000",
    benefits: BENEFITS_SC,
    summary:
      "Mencari dan mengembangkan peluang bisnis baru di industri garment, apparel, footwear, dan pengadaan IT wilayah Jakarta.",
    responsibilities: RESP_SC,
    requirements: REQ_SC,
    clientTag: "BRS-02-SC",
  },
  {
    id: "SH-003",
    title: "Sales Consultant",
    industry: "Garment / Apparel",
    location: "Bandung",
    type: "Full-Time",
    level: "Senior",
    posted: "3 hari lalu",
    salary: "Rp 8.000.000 – 10.000.000",
    benefits: BENEFITS_SC,
    summary:
      "Mencari dan mengembangkan peluang bisnis baru di industri garment, apparel, dan pengadaan IT wilayah Bandung.",
    responsibilities: RESP_SC,
    requirements: REQ_SC,
    clientTag: "BRS-03-SC",
  },
  {
    id: "SH-004",
    title: "Sales Consultant",
    industry: "Garment / Apparel",
    location: "Cirebon",
    type: "Full-Time",
    level: "Senior",
    posted: "3 hari lalu",
    salary: "Rp 8.000.000 – 10.000.000",
    benefits: BENEFITS_SC,
    summary:
      "Mencari dan mengembangkan peluang bisnis baru di industri garment, apparel, footwear, dan pengadaan IT wilayah Cirebon.",
    responsibilities: RESP_SC,
    requirements: REQ_SC,
    clientTag: "BRS-04-SC",
  },
  {
    id: "SH-005",
    title: "Sales Consultant",
    industry: "Garment / Apparel",
    location: "Sumatera",
    type: "Full-Time",
    level: "Senior",
    posted: "3 hari lalu",
    salary: "Rp 8.000.000 – 10.000.000",
    benefits: BENEFITS_SC,
    summary:
      "Mencari dan mengembangkan peluang bisnis di industri pengadaan IT wilayah Sumatera, dengan fokus B2B.",
    responsibilities: RESP_SC,
    requirements: REQ_SC,
    clientTag: "BRS-05-SC",
  },
  {
    id: "SH-006",
    title: "Sales Consultant",
    industry: "Garment / Apparel",
    location: "Kalimantan",
    type: "Full-Time",
    level: "Senior",
    posted: "3 hari lalu",
    salary: "Rp 8.000.000 – 10.000.000",
    benefits: BENEFITS_SC,
    summary:
      "Mencari dan mengembangkan peluang bisnis di industri pengadaan IT wilayah Kalimantan.",
    responsibilities: RESP_SC,
    requirements: REQ_SC,
    clientTag: "BRS-06-SC",
  },
  {
    id: "SH-007",
    title: "Account Officer – SME",
    industry: "Automotive Finance",
    location: "Jabodetabek",
    type: "Full-Time",
    level: "Entry",
    posted: "5 hari lalu",
    salary: "UMK Setempat – Rp 9.000.000",
    benefits: BENEFITS_AOS,
    summary:
      "Bertanggung jawab mencapai target penjualan produk SME Finance dan membangun relasi konsumen di wilayah Jabodetabek.",
    responsibilities: RESP_AOS,
    requirements: REQ_AOS,
    clientTag: "MLD-01-AOS",
  },
  {
    id: "SH-008",
    title: "Account Officer – SME",
    industry: "Automotive Finance",
    location: "Bali",
    type: "Full-Time",
    level: "Entry",
    posted: "5 hari lalu",
    salary: "UMK Setempat – Rp 9.000.000",
    benefits: BENEFITS_AOS,
    summary:
      "Bertanggung jawab mencapai target penjualan produk SME Finance dan membangun relasi konsumen di wilayah Bali.",
    responsibilities: RESP_AOS,
    requirements: REQ_AOS,
    clientTag: "MLD-01-AOS",
  },
  {
    id: "SH-009",
    title: "Account Officer – SME",
    industry: "Automotive Finance",
    location: "Bandung",
    type: "Full-Time",
    level: "Entry",
    posted: "5 hari lalu",
    salary: "UMK Setempat – Rp 9.000.000",
    benefits: BENEFITS_AOS,
    summary:
      "Bertanggung jawab mencapai target penjualan produk SME Finance dan membangun relasi konsumen di wilayah Bandung.",
    responsibilities: RESP_AOS,
    requirements: REQ_AOS,
    clientTag: "MLD-01-AOS",
  },
  {
    id: "SH-010",
    title: "Account Officer – SME",
    industry: "Automotive Finance",
    location: "Makassar",
    type: "Full-Time",
    level: "Entry",
    posted: "2 hari lalu",
    salary: "UMK Setempat – Rp 9.000.000",
    benefits: BENEFITS_AOS,
    summary:
      "Bertanggung jawab mencapai target penjualan produk SME Finance dan membangun relasi konsumen di wilayah Makassar.",
    responsibilities: RESP_AOS,
    requirements: REQ_AOS,
    clientTag: "MLD-01-AOS",
  },
  {
    id: "SH-011",
    title: "Account Officer – SME",
    industry: "Automotive Finance",
    location: "Medan",
    type: "Full-Time",
    level: "Entry",
    posted: "2 hari lalu",
    salary: "UMK Setempat – Rp 9.000.000",
    benefits: BENEFITS_AOS,
    summary:
      "Bertanggung jawab mencapai target penjualan produk SME Finance dan membangun relasi konsumen di wilayah Medan.",
    responsibilities: RESP_AOS,
    requirements: REQ_AOS,
    clientTag: "MLD-01-AOS",
  },
  {
    id: "SH-012",
    title: "Account Officer – SME",
    industry: "Automotive Finance",
    location: "Yogyakarta",
    type: "Full-Time",
    level: "Entry",
    posted: "2 hari lalu",
    salary: "UMK Setempat – Rp 9.000.000",
    benefits: BENEFITS_AOS,
    summary:
      "Bertanggung jawab mencapai target penjualan produk SME Finance dan membangun relasi konsumen di wilayah Yogyakarta.",
    responsibilities: RESP_AOS,
    requirements: REQ_AOS,
    clientTag: "MLD-01-AOS",
  },
  {
    id: "SH-013",
    title: "Account Officer – SME",
    industry: "Automotive Finance",
    location: "Surabaya",
    type: "Full-Time",
    level: "Entry",
    posted: "5 hari lalu",
    salary: "UMK Setempat – Rp 9.000.000",
    benefits: BENEFITS_AOS,
    summary:
      "Bertanggung jawab mencapai target penjualan produk SME Finance dan membangun relasi konsumen di wilayah Surabaya.",
    responsibilities: RESP_AOS,
    requirements: REQ_AOS,
    clientTag: "MLD-01-AOS",
  },
  {
    id: "SH-014",
    title: "Polyolefin (PP & PE) Sales",
    industry: "Manufaktur / Plastik",
    location: "Tangerang",
    type: "Full-Time",
    level: "Mid",
    posted: "1 minggu lalu",
    salary: "Rp 9.000.000+",
    benefits: BENEFITS_PS,
    summary:
      "Mengembangkan penjualan resin/biji plastik PP dan PE kepada produsen manufaktur di wilayah Tangerang dan sekitarnya.",
    responsibilities: RESP_PS,
    requirements: REQ_PS,
    clientTag: "SPL-01-PS",
  },
  {
    id: "SH-015",
    title: "Polyolefin (PP & PE) Sales",
    industry: "Manufaktur / Plastik",
    location: "Surabaya",
    type: "Full-Time",
    level: "Mid",
    posted: "1 minggu lalu",
    salary: "Rp 7.000.000",
    benefits: BENEFITS_PS,
    summary:
      "Mengembangkan penjualan resin/biji plastik PP dan PE kepada produsen manufaktur di wilayah Surabaya dan Jawa Timur.",
    responsibilities: RESP_PS,
    requirements: REQ_PS,
    clientTag: "SPL-01-PS",
  },
  {
    id: "SH-016",
    title: "Account/Area Sales Manager",
    industry: "Elektronik / Refrigeration",
    location: "Jabodetabek",
    type: "Full-Time",
    level: "Senior",
    posted: "4 hari lalu",
    salary: "UMR – 2× UMR (Tergantung kualifikasi)",
    benefits: BENEFITS_ASM,
    summary:
      "Memimpin pengembangan jaringan distributor dan dealer produk refrigeration di wilayah Jabodetabek.",
    responsibilities: RESP_ASM,
    requirements: REQ_ASM,
    clientTag: "FRG-01-ASM",
  },
  {
    id: "SH-017",
    title: "Account/Area Sales Manager",
    industry: "Elektronik / Refrigeration",
    location: "Jawa Barat",
    type: "Full-Time",
    level: "Senior",
    posted: "2 hari lalu",
    salary: "UMR – 2× UMR (Tergantung kualifikasi)",
    benefits: BENEFITS_ASM,
    summary:
      "Memimpin pengembangan jaringan distributor dan dealer produk refrigeration di wilayah Jawa Barat.",
    responsibilities: RESP_ASM,
    requirements: REQ_ASM,
    clientTag: "FRG-01-ASM",
  },
  {
    id: "SH-018",
    title: "Account/Area Sales Manager",
    industry: "Elektronik / Refrigeration",
    location: "Jawa Tengah",
    type: "Full-Time",
    level: "Senior",
    posted: "2 hari lalu",
    salary: "UMR – 2× UMR (Tergantung kualifikasi)",
    benefits: BENEFITS_ASM,
    summary:
      "Memimpin pengembangan jaringan distributor dan dealer produk refrigeration di wilayah Jawa Tengah.",
    responsibilities: RESP_ASM,
    requirements: REQ_ASM,
    clientTag: "FRG-01-ASM",
  },
  {
    id: "SH-019",
    title: "Sales Executive",
    industry: "FMCG / F&B",
    location: "Jakarta",
    type: "Full-Time",
    level: "Mid",
    posted: "6 hari lalu",
    salary: "Rp 7.000.000 – 8.000.000",
    benefits: BENEFITS_SE,
    summary:
      "Mencapai target penjualan produk FMCG/F&B dengan mengelola dan mengembangkan akun pelanggan di Jakarta.",
    responsibilities: RESP_SE,
    requirements: REQ_SE,
    clientTag: "HYG-01-SE",
  },
];

const LOCATIONS = [
  "Jakarta",
  "Semarang",
  "Bandung",
  "Cirebon",
  "Sumatera",
  "Kalimantan",
  "Jabodetabek",
  "Tangerang",
  "Bali",
  "Surabaya",
  "Makassar",
  "Medan",
  "Yogyakarta",
  "Jawa Barat",
  "Jawa Tengah",
];
const INDUSTRIES = [
  "Garment / Apparel",
  "Automotive Finance",
  "Manufaktur / Plastik",
  "Elektronik / Refrigeration",
  "FMCG / F&B",
];
const LEVELS: Level[] = ["Entry", "Mid", "Senior"];

const levelBadge: Record<Level, string> = {
  Entry: "bg-emerald-50 text-emerald-700",
  Mid: "bg-blue-50 text-blue-700",
  Senior: "bg-violet-50 text-violet-700",
};

const clientAbout: Record<string, string> = {
  "Garment / Apparel":
    "Klien kami merupakan penyedia solusi terintegrasi untuk industri apparel, footwear, dan industri di Indonesia, dengan menghadirkan berbagai brand global terpercaya serta mendukung kebutuhan bisnis melalui mesin, spare parts, material, dan aksesori.",
  "Automotive Finance":
    "Klien kami adalah platform pembiayaan dan marketplace otomotif terkemuka di Indonesia yang memberdayakan agen dan micro-dealer melalui teknologi. Dengan solusi yang terintegrasi, klien kami menyederhanakan proses transaksi sekaligus menghadirkan pengalaman pelanggan yang lebih baik.",
  "Manufaktur / Plastik":
    "Klien kami adalah distributor dan importir resin/biji plastik PP dan PE yang telah melayani kebutuhan industri manufaktur sejak 2002. Dengan jaringan luas dan layanan yang responsif, klien kami telah dipercaya oleh 600+ pabrik di Indonesia.",
  "Elektronik / Refrigeration":
    "Klien kami adalah brand refrigeration asal Indonesia yang menghadirkan solusi pendingin yang andal dan praktis untuk mendukung bisnis yang terus berkembang. Dengan produk yang efisien, tahan lama, dan didukung layanan purna jual terpercaya, klien kami membantu bisnis berjalan lebih optimal.",
  "FMCG / F&B":
    "Klien kami adalah merek makanan dan minuman performa asal Bali yang berfokus pada kesehatan, nutrisi, dan kebugaran. Klien kami menghadirkan produk yang dirancang untuk mendukung performa dan gaya hidup aktif.",
};

// ─── PageSwitcher ─────────────────────────────────────────────────────────────

function PageSwitcher({
  page,
  onSwitch,
}: {
  page: Page;
  onSwitch: () => void;
}) {
  return (
    <button
      onClick={onSwitch}
      className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[#00112D]/15 bg-white text-[#00112D] text-[12px] font-semibold hover:border-[#0DB6EA]/40 hover:text-[#0DB6EA] hover:bg-[#EBF8FE] transition-all shadow-sm"
    >
      {page === "employer" ? (
        <>
          <UserSearch className="w-3.5 h-3.5 text-[#0DB6EA]" />
          <span>I'm a Candidate</span>
        </>
      ) : (
        <>
          <Users className="w-3.5 h-3.5 text-[#0DB6EA]" />
          <span>I'm an Employer</span>
        </>
      )}
    </button>
  );
}

// ─── ApplicationFormModal ─────────────────────────────────────────────────────

function ApplicationFormModal({
  job,
  onClose,
  preview = false,
  talentPool = false,
}: {
  job: Job;
  onClose: () => void;
  preview?: boolean;
  talentPool?: boolean;
}) {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [city, setCity] = useState("");
  const [cvFileName, setCvFileName] = useState("");
  const [status, setStatus] = useState("");
  const [experience, setExperience] = useState("");
  const [desiredPosition, setDesiredPosition] = useState(
    job.title,
  );
  const [workArea, setWorkArea] = useState("");
  const [openToContact, setOpenToContact] =
    useState<string>("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const cvRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  const title = talentPool ? "Daftar Talent Pool Sales" : job.title;

  const StepDot = ({ n }: { n: number }) => (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className={`w-9 h-9 rounded-full flex items-center justify-center text-[13px] font-bold border-2 transition-all ${
          step > n
            ? "bg-[#0DB6EA] border-[#0DB6EA] text-white"
            : step === n
              ? "bg-[#0DB6EA] border-[#0DB6EA] text-white"
              : "bg-white border-[#00112D]/20 text-[#00112D]/35"
        }`}
      >
        {step > n ? <CheckCircle2 className="w-4 h-4" /> : n}
      </div>
      <span className="text-[10px] text-[#00112D]/35 font-medium">
        Step {n}
      </span>
    </div>
  );

  const content = (
      <div className={`relative w-full max-w-[620px] bg-white rounded-2xl shadow-2xl ${preview ? "" : "my-4"}`}>
        <button
          onClick={onClose}
          aria-label="Tutup formulir"
          className="absolute top-4 right-4 p-2 rounded-xl bg-[#F4F6F9] text-[#00112D]/40 hover:bg-[#EBF8FE] hover:text-[#0DB6EA] transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="p-10 text-center">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-green-500" />
            </div>
            <h3 className="text-[20px] font-extrabold text-[#00112D] mb-2">
              {preview ? "Simulasi selesai" : "Lamaran Terkirim!"}
            </h3>
            <p className="text-[14px] text-[#00112D]/50 max-w-[300px] mx-auto">
              {preview ? "Data dan CV tidak dikirim atau disimpan." : "Tim Safe Hire akan me-review profilmu dan menghubungi dalam 1–3 hari kerja."}
            </p>
            <button
              onClick={onClose}
              className="mt-6 px-7 py-3 bg-[#0DB6EA] text-white font-semibold text-[14px] rounded-xl hover:bg-[#0aa3d4] transition-colors"
            >
              Tutup
            </button>
          </div>
        ) : (
          <>
            {/* Job header */}
            <div className="px-8 pt-7 pb-5 border-b border-[#00112D]/8">
              <h2 className="text-[22px] font-extrabold text-[#00112D] leading-tight mb-2 pr-8">
                {title}
              </h2>
              {preview && <p className="mb-2 text-sm text-[#43536b]">Pratinjau formulir. Data dan CV tidak dikirim atau disimpan.</p>}
              {!talentPool && <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5 text-[12px] text-[#00112D]/50 font-medium">
                  <MapPin className="w-3.5 h-3.5" />{" "}
                  {job.location}
                </span>
                <span className="flex items-center gap-1.5 text-[11px] font-bold text-[#0DB6EA] bg-[#EBF8FE] px-2.5 py-1 rounded-lg">
                  <Briefcase className="w-3 h-3" /> {job.type}
                </span>
              </div>}
            </div>

            {/* Step indicator */}
            <div className="px-8 py-5 border-b border-[#00112D]/6">
              <div className="flex items-start">
                {[1, 2, 3].map((n, i) => (
                  <div
                    key={n}
                    className="flex items-center flex-1 last:flex-none"
                  >
                    <StepDot n={n} />
                    {i < 2 && (
                      <div
                        className={`flex-1 h-0.5 mx-3 mb-6 transition-all ${step > n ? "bg-[#0DB6EA]" : "bg-[#00112D]/10"}`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="px-8 py-6">
              {/* ── Step 1: Email ── */}
              {step === 1 && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setStep(2);
                  }}
                >
                  <p className="text-[14px] text-[#00112D]/60 mb-5">
                    Masukkan alamat email Anda untuk
                    melanjutkan.
                  </p>
                  <input
                    type="email"
                    aria-label="Alamat email"
                    placeholder="Email@gmail.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full max-w-[320px] px-4 py-3 border border-[#00112D]/15 rounded-xl text-[14px] text-[#00112D] placeholder-[#00112D]/30 focus:outline-none focus:border-[#0DB6EA] focus:ring-2 focus:ring-[#0DB6EA]/12 mb-6"
                  />
                  <button
                    type="submit"
                    className="px-7 py-2.5 bg-[#0DB6EA] text-white font-semibold text-[14px] rounded-xl hover:bg-[#0aa3d4] transition-colors"
                  >
                    Lanjut
                  </button>
                </form>
              )}

              {/* ── Step 2: Informasi Pribadi ── */}
              {step === 2 && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setStep(3);
                  }}
                  className="space-y-5"
                >
                  <div>
                    <h3 className="text-[18px] font-extrabold text-[#00112D] mb-1">
                      Informasi Pribadi
                    </h3>
                    <p className="text-[13px] text-[#00112D]/50 leading-relaxed">
                      Untuk memastikan kami dapat menghubungi
                      Anda ketika terdapat lowongan atau peluang
                      kerja yang sesuai, silakan lengkapi
                      informasi berikut.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[12px] font-semibold text-[#00112D]/60 mb-1.5">
                        Nama Depan
                      </label>
                      <input
                        type="text"
                        placeholder="Nama Depan"
                        required
                        value={firstName}
                        onChange={(e) =>
                          setFirstName(e.target.value)
                        }
                        className="w-full px-4 py-3 border border-[#00112D]/15 rounded-xl text-[13px] text-[#00112D] placeholder-[#00112D]/25 focus:outline-none focus:border-[#0DB6EA] focus:ring-2 focus:ring-[#0DB6EA]/10"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-[#00112D]/60 mb-1.5">
                        Nama Belakang
                      </label>
                      <input
                        type="text"
                        placeholder="Nama Belakang"
                        value={lastName}
                        onChange={(e) =>
                          setLastName(e.target.value)
                        }
                        className="w-full px-4 py-3 border border-[#00112D]/15 rounded-xl text-[13px] text-[#00112D] placeholder-[#00112D]/25 focus:outline-none focus:border-[#0DB6EA] focus:ring-2 focus:ring-[#0DB6EA]/10"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-[#00112D]/60 mb-1.5">
                        Nomor WhatsApp
                      </label>
                      <input
                        type="tel"
                        placeholder="+62 8xx-xxxx-xxxx"
                        required
                        value={whatsapp}
                        onChange={(e) =>
                          setWhatsapp(e.target.value)
                        }
                        className="w-full px-4 py-3 border border-[#00112D]/15 rounded-xl text-[13px] text-[#00112D] placeholder-[#00112D]/25 focus:outline-none focus:border-[#0DB6EA] focus:ring-2 focus:ring-[#0DB6EA]/10"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-[#00112D]/60 mb-1.5">
                        Kota Tempat Tinggal
                      </label>
                      <input
                        type="text"
                        placeholder="Kota"
                        required
                        value={city}
                        onChange={(e) =>
                          setCity(e.target.value)
                        }
                        className="w-full px-4 py-3 border border-[#00112D]/15 rounded-xl text-[13px] text-[#00112D] placeholder-[#00112D]/25 focus:outline-none focus:border-[#0DB6EA] focus:ring-2 focus:ring-[#0DB6EA]/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[12px] font-semibold text-[#00112D]/60 mb-1.5">
                      Upload CV
                    </label>
                    <input
                      type="file"
                      ref={cvRef}
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) setCvFileName(f.name);
                      }}
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => cvRef.current?.click()}
                      className={`w-full flex items-center justify-center gap-2 px-4 py-3 border rounded-xl text-[13px] transition-all ${cvFileName ? "border-[#0DB6EA]/40 bg-[#EBF8FE]/50 text-[#0DB6EA] font-semibold" : "border-[#00112D]/15 text-[#00112D]/40 hover:border-[#0DB6EA]/30 hover:bg-[#EBF8FE]/20"}`}
                    >
                      <Upload className="w-4 h-4" />
                      {cvFileName || "Upload CV"}
                    </button>
                  </div>

                  <div className="flex gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-5 py-2.5 bg-[#F4F6F9] text-[#00112D]/60 font-semibold text-[13px] rounded-xl hover:bg-[#EBF8FE] transition-colors"
                    >
                      Kembali
                    </button>
                    <button
                      type="submit"
                      className="px-7 py-2.5 bg-[#0DB6EA] text-white font-semibold text-[13px] rounded-xl hover:bg-[#0aa3d4] transition-colors"
                    >
                      Lanjut
                    </button>
                  </div>
                </form>
              )}

              {/* ── Step 3: Informasi Pekerjaan ── */}
              {step === 3 && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-5"
                >
                  <div>
                    <h3 className="text-[18px] font-extrabold text-[#00112D] mb-1">
                      Informasi Pekerjaan
                    </h3>
                    <p className="text-[13px] text-[#00112D]/50 leading-relaxed">
                      Bantu kami menemukan pekerjaan yang sesuai
                      denganmu dengan memberikan informasi
                      mengenai pengalaman dan preferensi
                      pekerjaanmu.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[12px] font-semibold text-[#00112D]/60 mb-1.5">
                        Status Saat Ini
                      </label>
                      <div className="relative">
                        <select
                          required
                          value={status}
                          onChange={(e) =>
                            setStatus(e.target.value)
                          }
                          className="w-full px-4 py-3 border border-[#00112D]/15 rounded-xl text-[13px] text-[#00112D] appearance-none focus:outline-none focus:border-[#0DB6EA] focus:ring-2 focus:ring-[#0DB6EA]/10 pr-9 bg-white"
                        >
                          <option value="">Pilih</option>
                          <option>Sedang bekerja</option>
                          <option>Sedang mencari kerja</option>
                          <option>Freelance</option>
                          <option>Lainnya</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#00112D]/30 pointer-events-none" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-[#00112D]/60 mb-1.5">
                        Berapa lama pengalamanmu di bidang
                        Sales?
                      </label>
                      <div className="relative">
                        <select
                          required
                          value={experience}
                          onChange={(e) =>
                            setExperience(e.target.value)
                          }
                          className="w-full px-4 py-3 border border-[#00112D]/15 rounded-xl text-[13px] text-[#00112D] appearance-none focus:outline-none focus:border-[#0DB6EA] focus:ring-2 focus:ring-[#0DB6EA]/10 pr-9 bg-white"
                        >
                          <option value="">Pilih</option>
                          <option>
                            Belum punya pengalaman
                          </option>
                          <option>&lt; 1 tahun</option>
                          <option>1–2 tahun</option>
                          <option>3–5 tahun</option>
                          <option>&gt; 5 tahun</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#00112D]/30 pointer-events-none" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-[#00112D]/60 mb-1.5">
                        Posisi Sales yang kamu minati?
                      </label>
                      <input
                        type="text"
                        placeholder="Contoh: Sales Executive"
                        value={desiredPosition}
                        onChange={(e) =>
                          setDesiredPosition(e.target.value)
                        }
                        className="w-full px-4 py-3 border border-[#00112D]/15 rounded-xl text-[13px] text-[#00112D] placeholder-[#00112D]/25 focus:outline-none focus:border-[#0DB6EA] focus:ring-2 focus:ring-[#0DB6EA]/10"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-[#00112D]/60 mb-1.5">
                        Area kerja yang kamu inginkan
                      </label>
                      <div className="relative">
                        <select
                          value={workArea}
                          onChange={(e) =>
                            setWorkArea(e.target.value)
                          }
                          className="w-full px-4 py-3 border border-[#00112D]/15 rounded-xl text-[13px] text-[#00112D] appearance-none focus:outline-none focus:border-[#0DB6EA] focus:ring-2 focus:ring-[#0DB6EA]/10 pr-9 bg-white"
                        >
                          <option value="">Pilih</option>
                          <option>Jakarta / Jabodetabek</option>
                          <option>Bandung</option>
                          <option>Surabaya</option>
                          <option>Bali</option>
                          <option>
                            Kota lain di Indonesia
                          </option>
                          <option>Remote</option>
                          <option>
                            Terbuka untuk relokasi
                          </option>
                          <option>
                            Terbuka untuk semua lokasi
                          </option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#00112D]/30 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-[12px] font-semibold text-[#00112D]/60 mb-1">
                      Bersedia dihubungi untuk Sales Opportunity
                    </p>
                    <p className="text-[12px] text-[#00112D]/40 mb-3 leading-relaxed">
                      Apakah kamu bersedia dihubungi apabila
                      terdapat peluang Sales yang sesuai dengan
                      profil dan preferensimu?
                    </p>
                    <div className="space-y-2">
                      {[
                        "Ya, saya bersedia dihubungi",
                        "Tidak",
                      ].map((opt) => (
                        <label
                          key={opt}
                          className="flex items-center gap-2.5 cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="openToContact"
                            value={opt}
                            checked={openToContact === opt}
                            onChange={() =>
                              setOpenToContact(opt)
                            }
                            className="w-4 h-4 accent-[#0DB6EA]"
                          />
                          <span className="text-[13px] text-[#00112D]/65">
                            {opt}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(e) =>
                        setConsent(e.target.checked)
                      }
                      className="mt-0.5 w-4 h-4 rounded accent-[#0DB6EA] flex-shrink-0"
                    />
                    <span className="text-[12px] text-[#00112D]/45 leading-relaxed">
                      Saya menyetujui penggunaan data dan CV
                      yang saya berikan untuk keperluan Talent
                      Pool dan pencocokan dengan peluang kerja
                      yang sesuai.
                    </span>
                  </label>

                  <div className="flex gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-5 py-2.5 bg-[#F4F6F9] text-[#00112D]/60 font-semibold text-[13px] rounded-xl hover:bg-[#EBF8FE] transition-colors"
                    >
                      Kembali
                    </button>
                    <button
                      type="submit"
                      className="px-7 py-2.5 bg-[#0DB6EA] text-white font-semibold text-[13px] rounded-xl hover:bg-[#0aa3d4] transition-colors"
                    >
                      {talentPool ? "Daftar Talent Pool" : "Lamar Sekarang"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </>
        )}
      </div>
  );

  return preview ? (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[620px] overflow-y-auto rounded-2xl text-[#00112D] backdrop:bg-black/60 [&_button]:focus-visible:outline-2 [&_button]:focus-visible:outline-offset-2 [&_button]:focus-visible:outline-[#006394]"
    >
      {content}
    </dialog>
  ) : (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto">
      {content}
    </div>
  );
}

// ─── EMPLOYER PAGE ────────────────────────────────────────────────────────────

type EmployerTranslate = (id: string, en: string) => string;

const employerNav = [
  ["Layanan", "Services", "#layanan"], ["Proses", "Process", "#proses"], ["Posisi", "Roles", "#posisi"],
  ["Industri", "Industries", "#industri"], ["FAQ", "FAQ", "#faq"], ["Loker", "Jobs", "?page=loker"],
];

const employerClients = [
  ["EasyCash", easycash], ["Dapur Pangeran", dapurPangeran], ["Dunkin’", dunkin],
  ["Gadai Syariah", gadaiSyariah], ["GT Radial", gtRadial], ["SIP", sip],
  ["Sodexo", sodexo], ["SPIL", spil], ["Staff Inc", staffinc], ["Sun", sun],
  ["Moladin", moladin], ["Brothers Indo", brothersIndo],
];
const employerCtaBase = "inline-flex items-center justify-center gap-2 text-sm font-bold shadow-sm motion-safe:transition-colors";
const consultationCta = `${employerCtaBase} rounded-xl bg-[#006588] text-[#FDFDFD] hover:bg-[#005371]`;
const employerBadge = "mb-3 inline-block rounded-full bg-[#EBF8FE] px-3 py-1.5 text-sm font-semibold text-[#006588]";
const employerHeading = "text-2xl font-extrabold leading-tight lg:text-[32px]";
const employerWhatsApp = "https://wa.me/62881080668437";

const whyUs = [
  {
    icon: <Target className="w-6 h-6 text-[#0DB6EA]" />,
    title: "Sales Recruitment Specialist",
    desc: "Kami hanya fokus pada sales. Talent pool yang dibangun khusus untuk posisi sales membuat proses sourcing lebih cepat dan kandidat lebih relevan.",
    en: "We focus exclusively on sales. Our dedicated talent pool makes sourcing faster and brings you more relevant candidates.",
  },
  {
    icon: <BadgeCheck className="w-6 h-6 text-[#0DB6EA]" />,
    title: "Better Match, Better Hire",
    desc: "Lebih dari sekadar mencocokkan CV. Kami mengevaluasi pengalaman, performa, karakter, hingga kecocokan dengan kebutuhan bisnis.",
    en: "We go beyond matching résumés. We evaluate experience, performance, character, and fit with your business needs.",
  },
  {
    icon: <TrendingDown className="w-6 h-6 text-[#0DB6EA]" />,
    title: "Lower Risk Hiring",
    desc: "Bayar sesuai progres, bukan seluruhnya di awal. Success fee dibayarkan setelah kandidat berhasil direkrut.",
    en: "Pay as you go rather than all upfront. The success fee is due after you hire a candidate.",
  },
  {
    icon: <Shield className="w-6 h-6 text-[#0DB6EA]" />,
    title: "Trusted Screening Process",
    desc: "Screening yang dibangun dari pengalaman background check Safelog AI untuk memastikan shortlist yang lebih berkualitas.",
    en: "Our screening draws on Safelog AI’s background-check experience to deliver a stronger shortlist.",
  },
];

const steps = [
  {
    num: "1",
    icon: FileText,
    title: "Share Job Brief",
    desc: "Ceritakan posisi sales yang Anda butuhkan — tipe hunter/farmer, industri, target, lokasi, dan ekspektasi gaji.",
    enTitle: "Share Your Job Brief",
    enDesc: "Tell us about the sales role: hunter or farmer, industry, targets, location, and salary expectations.",
  },
  {
    num: "2",
    icon: Search,
    title: "Kami Sourcing & Verifikasi",
    desc: "Kami mencari kandidat aktif dan melakukan pre-screening untuk memastikan kualitas sebelum diteruskan.",
    enTitle: "We Source and Screen",
    enDesc: "We find active candidates and screen them before recommending anyone to you.",
  },
  {
    num: "3",
    icon: ListChecks,
    title: "Terima Shortlist Siap Interview",
    desc: "Dalam 5–7 hari kerja, Anda menerima 3–5 kandidat yang sudah sesuai spesifikasi — bukan ratusan CV mentah.",
    enTitle: "Get an Interview-Ready Shortlist",
    enDesc: "Within 5–7 business days, you’ll receive a shortlist of 3–5 candidates who fit the brief, not hundreds of unfiltered résumés.",
  },
  {
    num: "4",
    icon: Handshake,
    title: "Interview & Hire dengan Percaya Diri",
    desc: "Anda interview kandidat yang sudah terseleksi. Tim kami membantu follow-up sampai kandidat bergabung.",
    enTitle: "Interview and Hire with Confidence",
    enDesc: "Interview pre-screened candidates. Our team follows up until your new hire joins.",
  },
];

const comparisonData = {
  headers: [
    "Aspek",
    "Job Portal",
    "Headhunting",
    "Outsourcing",
    "Safe Hire",
  ],
  rows: [
    {
      label: "Yang Ditawarkan",
      enLabel: "What You Get",
      enValues: ["Many applicants", "Executive candidates", "Frontline workers", "A shortlist of qualified sales candidates"],
      values: [
        "Banyak pelamar",
        "Kandidat eksekutif",
        "Tenaga kerja lapangan",
        "Shortlist kandidat sales yang qualified",
      ],
    },
    {
      label: "Proses Rekrutmen",
      enLabel: "Recruitment Process",
      enValues: ["Post a job and wait for applications", "A consultant sources candidates", "A provider supplies workers", "Sales recruiters source, screen, and shortlist candidates"],
      values: [
        "Pasang lowongan dan tunggu lamaran",
        "Konsultan mencari kandidat",
        "Penyedia jasa menyediakan tenaga kerja",
        "Recruiter spesialis sales — sourcing, screening, shortlist",
      ],
    },
    {
      label: "Hasil",
      enLabel: "Outcome",
      enValues: ["Many applications, more screening", "Qualified candidates at a high cost", "Less flexibility", "A sales shortlist tailored to your needs"],
      values: [
        "Banyak pelamar, screening lebih lama",
        "Kandidat berkualitas dengan biaya sangat tinggi",
        "Fleksibilitas lebih terbatas",
        "Shortlist kandidat sales sesuai kebutuhan",
      ],
    },
    {
      label: "Harga",
      enLabel: "Pricing",
      enValues: ["Subscription or per-post fee", "Headhunting fee based on candidate salary", "Actual wages plus a management fee", "An upfront commitment fee, with the main fee tied to a successful hire"],
      values: [
        "Biaya langganan atau per pemasangan lowongan",
        "Biaya jasa headhunter berdasarkan gaji kandidat",
        "Gaji aktual ditambah biaya pengelolaan",
        "Commitment fee di awal; biaya utama mengikuti keberhasilan rekrutmen",
      ],
    },
  ],
};

function EmployerComparison({ t }: { t: EmployerTranslate }) {
  const tableRef = useRef<HTMLDivElement>(null);
  const tableInView = useInView(tableRef, { amount: 0.25 });

  return (
    <section className="bg-white px-6 py-14" aria-labelledby="comparison-heading">
      <div className="mx-auto max-w-[1152px]">
        <div className="mb-10 text-center">
          <span className={employerBadge}>{t("Perbandingan", "Comparison")}</span>
          <h2 id="comparison-heading" className={employerHeading}>{t("Perbandingan Solusi Rekrutmen Sales", "Compare Sales Recruitment Options")}</h2>
        </div>
        <div
          ref={tableRef}
          className={`relative isolate grid gap-4 rounded-2xl md:grid-cols-2 lg:grid-cols-[15.6fr_22.3fr_21fr_23.2fr_17.9fr] lg:gap-0 lg:overflow-hidden lg:border lg:border-[#00112D]/10 lg:shadow-md ${tableInView ? "motion-safe:lg:before:pointer-events-none motion-safe:lg:before:absolute motion-safe:lg:before:inset-0 motion-safe:lg:before:z-10 motion-safe:lg:before:col-start-2 motion-safe:lg:before:col-end-3 motion-safe:lg:before:row-start-1 motion-safe:lg:before:row-end-6 motion-safe:lg:before:p-0.5 motion-safe:lg:before:content-[''] motion-safe:lg:before:bg-[linear-gradient(180deg,transparent_25%,#8be7ff_42%,#fff_50%,#8be7ff_58%,transparent_75%)] motion-safe:lg:before:[background-size:100%_250%] motion-safe:lg:before:[mask-image:linear-gradient(#000,#000),linear-gradient(#000,#000)] motion-safe:lg:before:[mask-clip:content-box,border-box] motion-safe:lg:before:[mask-composite:exclude] motion-safe:lg:before:animate-[safehire-table-shuttle_4s_ease-in-out_both]" : ""}`}
        >
          {[3, 0, 1, 2].map((column) => {
            const featured = column === 3;
            return (
              <article key={column} className={`min-w-0 overflow-hidden rounded-2xl border lg:row-span-5 lg:grid lg:grid-rows-subgrid lg:gap-0 lg:rounded-none lg:border-0 ${featured ? "border-[#0DB6EA] bg-[#EBF8FE] lg:col-span-2 lg:grid-cols-subgrid lg:bg-white" : "border-[#00112D]/10 bg-white"}`}>
                <div className={`flex min-h-24 flex-col items-center justify-center gap-1.5 p-4 ${featured ? "bg-[#0DB6EA] text-[#00112D] lg:col-span-2 lg:grid lg:grid-cols-subgrid lg:content-center lg:justify-items-center lg:gap-x-0 lg:px-0 lg:bg-[linear-gradient(to_right,#00112D_41.16%,#0DB6EA_41.16%)]" : "bg-[#00112D] text-white lg:justify-end lg:border-l lg:border-white/10"}`}>
                  {featured && <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-[#006588] lg:col-start-2"><Star size={12} aria-hidden="true" /> {t("Pilihan Terbaik", "Best Choice")}</span>}
                  <h3 className={`flex items-center gap-2 ${featured ? "rounded-full border border-white/35 bg-white/25 py-1 pr-3 pl-1 text-base font-extrabold shadow-sm lg:col-start-2" : "text-sm font-bold"}`}>
                    {featured && <ImageWithFallback src={employerMark} alt="" className="size-6 rounded-full bg-white object-contain" />}
                    {comparisonData.headers[column + 1]}
                  </h3>
                </div>
                {comparisonData.rows.map((row, index) => (
                  <div key={row.label} className={`border-t border-[#00112D]/10 px-4 py-3.5 lg:p-0 ${index % 2 === 1 ? "lg:bg-[#F4F6F9]" : "lg:bg-white"} ${featured ? "lg:col-span-2 lg:grid lg:grid-cols-subgrid" : "lg:border-l"}`}>
                    <p className={`mb-1 text-sm font-bold ${featured ? "lg:mb-0 lg:flex lg:items-center lg:px-4 lg:py-3.5" : "lg:sr-only"}`}>{t(row.label, row.enLabel)}</p>
                    <p className={`flex items-start gap-2 text-sm leading-relaxed lg:px-4 lg:py-3.5 ${featured ? "font-semibold text-[#00112D] lg:border-x-2 lg:border-[#0DB6EA] lg:bg-[#EBF8FE] lg:shadow-[0_0_12px_#0DB6EA30]" : "text-[#43516a]"} ${featured && index === comparisonData.rows.length - 1 ? "lg:border-b-2" : ""}`}>
                      {featured ? <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#006588]" /> : <XCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-red-600" />}
                      {t(row.values[column], row.enValues[column])}
                    </p>
                  </div>
                ))}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "Berapa lama saya bisa mendapatkan shortlist kandidat?",
    a: "Anda sudah dapat menerima shortlist kandidat pertama dalam 5 hari kerja, tergantung kebutuhan posisi dan kompleksitas pencarian.",
    enQ: "How soon can I get a candidate shortlist?",
    enA: "You can receive your first shortlist within five business days, depending on the role and the complexity of the search.",
  },
  {
    q: "Mengapa Safe Hire fokus pada rekrutmen sales?",
    a: "Fokus kami pada posisi sales membuat proses sourcing lebih cepat dan lebih relevan. Dengan talent pool yang dibangun khusus untuk sales, kami memahami karakter kandidat yang dibutuhkan di berbagai industri.",
    enQ: "Why does Safe Hire focus on sales recruitment?",
    enA: "Specializing in sales makes sourcing faster and more relevant. With a dedicated sales talent pool, we understand what makes a strong candidate in different industries.",
  },
  {
    q: "Bagaimana Safe Hire memastikan kualitas kandidat?",
    a: "Setiap kandidat melalui proses sourcing, screening, dan kurasi sebelum masuk ke shortlist. Kami mengevaluasi pengalaman, pencapaian, industri, kemampuan komunikasi, serta kecocokan dengan kebutuhan perusahaan.\n\nProses ini juga didukung oleh pengalaman tim Safelog AI dalam layanan background checking.",
    enQ: "How does Safe Hire ensure candidate quality?",
    enA: "We screen candidates for experience, achievements, industry knowledge, communication skills, and fit with your company before shortlisting them.\n\nThe process draws on the Safelog AI team’s background-check experience.",
  },
  {
    q: "Apakah tersedia garansi replacement?",
    a: "Ya, kami menyediakan garansi replacement hingga 60 hari sesuai syarat dan ketentuan layanan.",
    enQ: "Do you offer a replacement guarantee?",
    enA: "Yes. We offer a replacement guarantee of up to 60 days, subject to the service terms.",
  },
  {
    q: "Bagaimana sistem pembayarannya?",
    a: "Model pembayaran kami dirancang agar investasi rekrutmen lebih terukur. Proses dimulai dengan commitment fee, sementara biaya utama mengikuti keberhasilan proses hiring.",
    enQ: "How does pricing work?",
    enA: "You start with a commitment fee. The main fee is tied to a successful hire so you can plan your recruitment spend.",
  },
];

const employerIndustryStats = [
  {
    pct: "42%",
    label: "Pengalaman di industri",
    sub: "FMCG & Consumer Goods",
    icon: <ShoppingCart className="w-5 h-5 text-[#0DB6EA]" />,
  },
  {
    pct: "42%",
    label: "Pengalaman di industri",
    sub: "Banking & Financial Services",
    icon: <Landmark className="w-5 h-5 text-[#0DB6EA]" />,
  },
  {
    pct: "37%",
    label: "Pengalaman di industri",
    sub: "SaaS & Software",
    icon: <Code2 className="w-5 h-5 text-[#0DB6EA]" />,
  },
  {
    pct: "32%",
    label: "Pengalaman di industri",
    sub: "E-Commerce & Marketplace",
    icon: <Store className="w-5 h-5 text-[#0DB6EA]" />,
  },
];

const employerIndustryTags = [
  {
    icon: <GraduationCap className="w-4 h-4" />,
    label: "Education & EdTech",
  },
  {
    icon: <Building2 className="w-4 h-4" />,
    label: "Property & Real Estate",
  },
  {
    icon: <HeartPulse className="w-4 h-4" />,
    label: "Healthcare & MedTech",
  },
  {
    icon: <Wifi className="w-4 h-4" />,
    label: "Telecommunication",
  },
  { icon: <Car className="w-4 h-4" />, label: "Automotive" },
  {
    icon: <Truck className="w-4 h-4" />,
    label: "Logistics & Supply Chain",
  },
  {
    icon: <Hotel className="w-4 h-4" />,
    label: "Hospitality & Tourism",
  },
  { icon: <Store className="w-4 h-4" />, label: "Retail" },
];

function EmployerPage({
  onSwitchPage,
}: {
  onSwitchPage: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [language, setLanguage] = useState<Language>("id");
  const t: EmployerTranslate = (id, en) => language === "en" ? en : id;
  const consult = t("Konsultasi Gratis", "Free Consultation");
  const reduceMotion = useReducedMotion();
  const clientLogoList = useRef<HTMLUListElement>(null);
  const featuredPositions = [
    {
      image: salesExecutive,
      title: "Sales Executive",
      desc: "Bertanggung jawab membangun prospek baru dan mencapai target penjualan.",
      en: "Build a pipeline of new prospects and meet sales targets.",
    },
    {
      image: accountExecutive,
      title: "Account Executive",
      desc: "Mengelola hubungan klien dan memperluas peluang bisnis.",
      en: "Manage client relationships and identify opportunities to grow accounts.",
    },
    {
      image: salesSupervisor,
      title: "Sales Supervisor",
      desc: "Memimpin tim sales untuk mencapai target wilayah.",
      en: "Lead a sales team to meet regional targets.",
    },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const list = clientLogoList.current;
    if (!list) return;

    let cycleWidth = 0;
    let frame = 0;
    let previousTime = 0;
    let distance = 0;
    let manualUntil = 0;

    const measure = () => {
      const first = list.children[0]?.getBoundingClientRect();
      const next = list.children[employerClients.length]?.getBoundingClientRect();
      if (!first || !next || next.left <= first.left) return;
      const width = next.left - first.left;
      if (width === cycleWidth) return;
      const position = cycleWidth ? list.scrollLeft / cycleWidth : 1;
      cycleWidth = width;
      list.scrollLeft = position * cycleWidth;
    };

    const wrap = () => {
      if (!cycleWidth) return;
      if (list.scrollLeft < cycleWidth / 2) list.scrollLeft += cycleWidth;
      else if (list.scrollLeft > cycleWidth * 1.5) list.scrollLeft -= cycleWidth;
    };

    const hold = () => { manualUntil = performance.now() + 1200; };
    const tick = (time: number) => {
      const elapsed = previousTime ? Math.min(time - previousTime, 40) : 0;
      previousTime = time;
      if (cycleWidth && time >= manualUntil && document.activeElement !== list && !list.querySelector("[data-client-logo]:hover")) {
        distance += elapsed * 0.055;
        const pixels = Math.floor(distance);
        if (pixels) {
          list.scrollLeft += pixels;
          distance -= pixels;
        }
      }
      frame = requestAnimationFrame(tick);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(list);
    measure();
    list.addEventListener("scroll", wrap, { passive: true });
    list.addEventListener("wheel", hold, { passive: true });
    list.addEventListener("pointerdown", hold, { passive: true });
    list.addEventListener("touchmove", hold, { passive: true });
    if (!reduceMotion) frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      list.removeEventListener("scroll", wrap);
      list.removeEventListener("wheel", hold);
      list.removeEventListener("pointerdown", hold);
      list.removeEventListener("touchmove", hold);
    };
  }, [reduceMotion]);

  return (
    <div lang={language} className="[&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-2 [&_a]:focus-visible:outline-[#0084af] [&_button]:focus-visible:outline-2 [&_button]:focus-visible:outline-offset-2 [&_button]:focus-visible:outline-[#0084af]">
      <header
        className={`fixed top-0 left-0 right-0 z-50 motion-safe:transition-shadow ${scrolled ? "border-b border-[#00112D]/10 bg-white/95 shadow-sm backdrop-blur-md" : "bg-white"}`}
      >
        <div className="max-w-[1200px] mx-auto px-6 h-[68px] flex items-center justify-between gap-4">
          <ImageWithFallback src="/assets/loker/e1b70c7569cc8f3a.png" alt="Safe Hire by Safelog" width={138} height={32} className="h-8 w-[138px] shrink-0 object-contain" />
          <NavShuttle label={t("Navigasi utama", "Main navigation")} className="hidden lg:flex items-center gap-5 xl:gap-7">
            {employerNav.map(([id, en, href]) => (
              <a
                key={href}
                href={href}
                className="inline-flex min-h-11 items-center rounded text-sm font-medium text-[#43516a] hover:text-[#00112d] motion-safe:transition-colors"
              >
                {t(id, en)}
              </a>
            ))}
          </NavShuttle>
          <div className="hidden lg:flex items-center gap-3">
            <LanguageToggle language={language} onChange={setLanguage} compact pill />
            <a
              href="#kontak"
              className={`${employerCtaBase} min-h-[42px] whitespace-nowrap rounded-[40px] bg-[#0DB6EA] px-6 py-2 text-white hover:bg-[#005371]`}
            >
              {consult}
            </a>
          </div>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? t("Tutup menu", "Close menu") : t("Buka menu", "Open menu")}
            aria-expanded={mobileOpen}
            aria-controls="employer-mobile-nav"
            className="lg:hidden min-h-11 min-w-11 p-2 rounded-lg text-[#00112D] focus-visible:outline-2 focus-visible:outline-[#006394]"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
        <nav id="employer-mobile-nav" aria-label={t("Navigasi utama", "Main navigation")} hidden={!mobileOpen} className={mobileOpen ? "max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-[#00112D]/10 bg-white px-6 py-3 lg:hidden" : "hidden"}>
            {employerNav.map(([id, en, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center rounded text-[15px] font-medium text-[#43516a]"
              >
                {t(id, en)}
              </a>
            ))}
            <div className="mb-2">
              <LanguageToggle language={language} onChange={setLanguage} />
            </div>
            <a
              href="#kontak"
              onClick={() => setMobileOpen(false)}
              className={`${consultationCta} mt-2 min-h-11 px-5 py-2.5`}
            >
              {t("Konsultasi Sekarang", "Consult Now")}
            </a>
        </nav>
      </header>

      <main className="[&_section[id]]:scroll-mt-[68px]">
      <div className="flex min-h-svh flex-col">
      {/* Hero */}
      <section className="relative flex flex-1 items-center overflow-hidden bg-gradient-to-br from-[#EBF8FE] via-white to-white pt-[68px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
          <img src={employerHero} alt="" className="absolute inset-0 size-full object-cover object-[80%_center] opacity-50" onError={(event) => { event.currentTarget.hidden = true; }} />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/70 to-white/10" />
        </div>
        <div className="relative mx-auto grid w-full max-w-[1200px] items-center gap-8 px-6 py-8 lg:grid-cols-2 lg:gap-12 lg:py-10">
          <div>
            <h1 className="mb-3 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#00112D] lg:text-[42px]">
              {t("Dapatkan Tim", "Hire a")} <span className="text-[#007b9f]">{t("Sales berkualitas", "Quality Sales Team")}</span> {t("sesuai kebutuhan Anda", "That Fits Your Business")}
            </h1>
            <p className="mb-5 max-w-[460px] text-[15px] leading-relaxed text-[#43516a]">
              {t("Safe Hire membantu perusahaan menemukan kandidat sales yang sesuai melalui proses rekrutmen terstruktur, sehingga Anda tidak perlu menyaring ratusan CV dan bisa mengisi posisi dengan lebih tepat.", "Safe Hire helps you find the right sales candidates through a structured recruitment process, so you can fill roles without screening hundreds of résumés.")}
            </p>
            <div className="flex h-fit flex-wrap gap-x-2 gap-y-3">
              <a
                href="#kontak"
                className={`${employerCtaBase} h-fit min-h-11 rounded-[40px] bg-[#0DB6EA] pt-0 pr-6 pb-0 pl-6 text-white hover:bg-[#005371]`}
              >
                {consult}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#proses"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#00112D]/20 pt-0 pr-6 pb-0 pl-6 text-sm font-semibold text-[#00112D] hover:bg-[#EBF8FE]"
              >
                {t("Lihat Cara Kerja", "See How It Works")}
              </a>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
              <div className="flex items-center gap-2.5">
                <span className="text-sm font-medium text-[#43516a]">
                  {t("50+ Perusahaan percaya", "Trusted by 50+ companies")}
                </span>
              </div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} aria-hidden="true" className="size-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="ml-1.5 text-sm font-medium text-[#43516a]">
                  {t("4.9/5 Kepuasan Klien", "4.9/5 client satisfaction")}
                </span>
              </div>
            </div>
          </div>
          <div className="relative flex min-h-[295px] min-w-0 select-none items-center justify-center lg:min-h-[320px]">
            <motion.div
              className="absolute left-1 top-4 z-0 w-[260px] max-w-[95%] origin-bottom-right rotate-[-4deg] rounded-2xl border border-[#00112D]/10 bg-white p-4 shadow-md lg:left-4"
              animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.6,
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#00112D] flex items-center justify-center text-white text-sm font-bold">
                  RH
                </div>
                <div>
                  <p className="text-[15px] font-bold text-[#00112D]">
                    Rian H.
                  </p>
                  <p className="text-sm text-[#43516a]">
                    Sales Executive
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <span className="rounded-lg bg-[#F4F6F9] px-2.5 py-1 text-xs font-semibold text-[#43516a]">
                  {t("Farmasi", "Pharma")}
                </span>
                <span className="rounded-lg bg-[#F4F6F9] px-2.5 py-1 text-xs font-semibold text-[#43516a]">
                  {t("4 thn", "4 yrs")}
                </span>
              </div>
            </motion.div>
            <motion.div
              className="relative z-10 w-[296px] max-w-full rounded-2xl border border-[#00112D]/10 bg-white p-4 shadow-xl sm:p-5"
              animate={reduceMotion ? undefined : { y: [0, -14, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <motion.div
                className="absolute -top-4 right-4 flex items-center gap-1.5 bg-[#00112D] text-white text-xs font-semibold px-3.5 py-2 rounded-full shadow-lg"
                animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.3,
                }}
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0DB6EA]" />{" "}
                {t("Shortlist Siap Interview", "Interview-Ready Shortlist")}
              </motion.div>
              <div className="flex items-start gap-3 mb-4 mt-2">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#0DB6EA] text-sm font-bold text-white">
                  AL
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <p className="text-base font-extrabold text-[#00112D] leading-tight">
                      Ardiansyah
                    </p>
                    <span className="flex items-center gap-1 whitespace-nowrap rounded-full bg-green-50 px-2 py-0.5 text-xs font-bold text-green-800">
                      <CheckCircle2 className="w-3 h-3" />{" "}
                      {t("Terverifikasi", "Verified")}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-[#43516a]">
                    Senior Sales Executive
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-5">
                {["B2B", t("Perbankan", "Banking"), t("7–10 thn", "7–10 yrs")].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-[#EBF8FE] px-3 py-1 text-xs font-semibold text-[#006588]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div>
                <div className="mb-2 flex justify-between gap-2 text-sm">
                  <span className="font-semibold text-[#00112D]">
                    {t("Kecocokan Requirement", "Match to Job Requirements")}
                  </span>
                  <span className="font-extrabold text-[#00112D]">
                    92%
                  </span>
                </div>
                <div className="h-2 bg-[#F4F6F9] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0DB6EA] to-[#00112D]"
                    style={{ width: "92%" }}
                  />
                </div>
              </div>
            </motion.div>
            <motion.div
              className="absolute -bottom-1 right-0 z-20 flex items-center gap-3 rounded-2xl border border-[#00112D]/10 bg-white px-4 py-2 shadow-lg"
              animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.2,
              }}
            >
              <div className="w-9 h-9 bg-green-50 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#00112D]">{t("Kandidat Sales Baru", "New Sales Candidate")}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Client logos */}
      <section className="overflow-hidden border-y border-[#00112D]/10 bg-white pr-0 pl-0 py-6" aria-label={t("Klien Safe Hire", "Safe Hire clients")}>
        <p className="mb-5 text-center text-sm font-bold uppercase tracking-[0.15em] text-[#43516a]">
          {t("50+ Perusahaan yang Mempercayai Kami", "Trusted by More Than 50 Companies")}
        </p>
        <div>
          <div className="relative overflow-hidden before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-10 before:w-8 before:bg-gradient-to-r before:from-white before:to-transparent after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-10 after:w-8 after:bg-gradient-to-l after:from-white after:to-transparent focus-within:before:hidden focus-within:after:hidden sm:before:w-16 sm:after:w-16 forced-colors:before:hidden forced-colors:after:hidden">
            <ul
              id="employer-client-logos"
              ref={clientLogoList}
              tabIndex={0}
              aria-label={t("Logo klien Safe Hire", "Safe Hire client logos")}
              aria-description={t("Gunakan panah kiri dan kanan untuk menggulir.", "Use the left and right arrow keys to scroll.")}
              onKeyDown={(event) => {
                if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                event.preventDefault();
                const width = event.currentTarget.firstElementChild?.getBoundingClientRect().width ?? 130;
                event.currentTarget.scrollLeft += event.key === "ArrowRight" ? width : -width;
              }}
              className="mr-0 ml-0 grid w-full grid-flow-col auto-cols-[max(130px,8.34vw)] overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0084af] [&::-webkit-scrollbar]:hidden"
            >
              {[...employerClients, ...employerClients, ...employerClients].map(([name, src], index) => {
                const duplicate = index < employerClients.length || index >= employerClients.length * 2;
                return (
                  <li key={`${name}-${index}`} aria-hidden={duplicate || undefined} className="min-w-0 px-1">
                    <div data-client-logo className="group/client-logo flex h-11 items-center justify-center rounded-xl bg-[#F4F6F9] p-2.5">
                      <ImageWithFallback src={src} alt={duplicate ? "" : name} className="max-h-full max-w-full object-contain grayscale group-hover/client-logo:grayscale-0" />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
      </div>

      {/* Why Us */}
      <section id="layanan" className="bg-white py-14">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-10 text-center">
            <span className={employerBadge}>
              {t("Kenapa Kami?", "Why Us?")}
            </span>
            <h2 className={employerHeading}>
              {t("Kenapa Memilih Safe", "Why Choose Safe")} <span className="text-[#007b9f]">Hire</span>?
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((w) => (
              <div
                key={w.title}
                className="rounded-2xl border border-transparent bg-[#F4F6F9] p-5 hover:border-[#0DB6EA]/25"
              >
                <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-white shadow-sm">
                  {w.icon}
                </div>
                <h3 className="text-[15px] font-bold text-[#00112D] mb-2 leading-snug">
                  {w.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#43516a]">
                  {t(w.desc, w.en)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EmployerComparison t={t} />

      {/* Process */}
      <section id="proses" className="bg-[#00112D] py-14 text-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-10 text-center">
            <span className="inline-block px-3 py-1.5 bg-white/10 text-[#0DB6EA] text-[13px] font-semibold rounded-full mb-4">
              {t("Cara Kerja", "How It Works")}
            </span>
            <h2 className={`${employerHeading} mb-3`}>
              {t("Cara Kerja Rekrutmen Sales di Safe Hire", "How Sales Recruitment Works at Safe Hire")}
            </h2>
            <p className="mx-auto max-w-[540px] text-[15px] text-slate-300">
              {t("Empat langkah yang kami jalankan di belakang layar, agar tim Anda hanya perlu fokus pada interview.", "We handle the recruitment process in four steps so your team can focus on interviewing.")}
            </p>
          </div>
          <div className="space-y-3">
            {steps.map((s, i) => (
              <div
                key={s.num}
                className="group flex items-start gap-3 sm:gap-4"
              >
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-[#0DB6EA] font-extrabold text-[#AFE] ring-4 ring-[#0DB6EA]/15">
                    {s.num}
                  </div>
                  {i < steps.length - 1 && (
                    <div className="mt-2 h-6 w-px bg-white/20" />
                  )}
                </div>
                <div className="flex min-w-0 flex-1 items-start gap-3 rounded-2xl border border-white/15 bg-[#0C2C52] p-4 group-hover:border-[#0DB6EA]/50 sm:px-5">
                  <span className="hidden size-9 shrink-0 items-center justify-center rounded-lg bg-[#0DB6EA]/15 text-[#4FD1F9] sm:flex">
                    <s.icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="mb-1 text-[15px] font-bold">{t(s.title, s.enTitle)}</h3>
                    <p className="text-sm leading-relaxed text-slate-300">{t(s.desc, s.enDesc)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Positions */}
      <section id="posisi" className="bg-white py-14">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-9 text-center">
            <span className={employerBadge}>{t("Posisi Sales", "Sales Roles")}</span>
            <h2 className={`${employerHeading} mb-3`}>
              {t("Rekrut Berbagai Posisi Sales", "Hire for a Range of Sales Roles")}
            </h2>
            <p className="mx-auto max-w-[540px] text-[15px] text-[#43516a]">
              {t("Kami membantu perusahaan merekrut berbagai posisi sales, mulai dari frontline hingga sales leadership.", "We help companies hire for sales roles at every level, from frontline staff to sales leaders.")}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredPositions.map((p) => (
              <div
                key={p.title}
                className="bg-white rounded-2xl border border-[#00112D]/8 overflow-hidden shadow-sm hover:shadow-md hover:border-[#0DB6EA]/30 transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden border-b border-[#00112D]/10 bg-[#F4F6F9]">
                  <ImageWithFallback src={p.image} alt="" loading="lazy" className="size-full object-cover" />
                </div>
                <div className="p-4">
                  <h3 className="text-[15px] font-bold text-[#00112D] mb-2">
                    {p.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#43516a]">
                    {t(p.desc, p.en)}
                  </p>
                </div>
              </div>
            ))}
            <div className="bg-white rounded-2xl border border-[#00112D]/8 overflow-hidden shadow-sm hover:shadow-md hover:border-[#0DB6EA]/30 transition-all">
              <div className="aspect-[4/3] overflow-hidden border-b border-[#00112D]/10 bg-[#F4F6F9]">
                <ImageWithFallback src={moreRoles} alt="" loading="lazy" className="size-full object-cover" />
              </div>
              <div className="p-4">
                <h3 className="text-[15px] font-bold text-[#00112D] mb-2">
                  {t("+20 Posisi Sales Lainnya", "20+ More Sales Roles")}
                </h3>
                <p className="text-sm leading-relaxed text-[#43516a]">
                  Business Development, Key Account Manager, Area Sales Manager, Medical Representative, {t("dan lainnya.", "and more.")}
                </p>
                <a
                  href="#kontak"
                  className="inline-flex min-h-11 items-center gap-1 rounded text-sm font-semibold text-[#006588] hover:underline"
                >
                  {t("Diskusikan kebutuhan Anda", "Discuss Your Hiring Needs")}
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industri" className="bg-[#00112D] py-14 text-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-9 text-center">
            <span className="inline-block px-3 py-1.5 bg-white/10 text-[#0DB6EA] text-[13px] font-semibold rounded-full mb-4">
              {t("Spesialisasi Kami", "Our Expertise")}
            </span>
            <h2 className={`${employerHeading} mb-3`}>
              {t("Talent Pool Sales Berpengalaman Terkini", "An Experienced Sales Talent Pool")}<br className="hidden md:block" /> {t("di Berbagai Industri", "Across Industries")}
            </h2>
            <p className="mx-auto max-w-[560px] text-[15px] text-slate-300">
              {t("Kami memiliki talent pool sales dengan pengalaman di berbagai industri untuk memenuhi kebutuhan bisnis Anda.", "Find sales candidates with industry experience that fits your business.")}
            </p>
          </div>
          <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {employerIndustryStats.map((s, i) => (
              <div
                key={i}
                className="rounded-2xl border border-white/15 bg-[#0C2C52] p-4 hover:border-[#0DB6EA]/50"
              >
                <div className="w-9 h-9 bg-[#0DB6EA]/15 rounded-xl flex items-center justify-center mb-4">
                  {s.icon}
                </div>
                <p className="mb-1 text-3xl font-extrabold text-[#0DB6EA]">
                  {s.pct}
                </p>
                <p className="text-sm leading-snug text-slate-300">
                  {t(s.label, "Industry experience")}
                </p>
                <p className="text-sm font-semibold leading-snug text-white">
                  {s.sub}
                </p>
              </div>
            ))}
          </div>
          <p className="mb-3 text-sm font-medium text-slate-300">
            {t("Pengalaman industri lain yang tersedia dalam talent pool kami", "Other industries represented in our talent pool")}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {employerIndustryTags.map((ind) => (
              <div
                key={ind.label}
                className="group flex min-w-0 items-center gap-2 rounded-xl border border-white/15 bg-[#0C2C52] p-2.5 hover:border-[#0DB6EA]/40 sm:px-3.5"
              >
                <span className="text-[#0DB6EA] flex-shrink-0">
                  {ind.icon}
                </span>
                <span className="text-sm font-semibold leading-tight text-slate-200 [overflow-wrap:anywhere]">
                  {ind.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-[#F4F6F9] py-14">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-10 text-center">
            <span className={employerBadge}>
              FAQ
            </span>
            <h2 className={employerHeading}>
              {t("Pertanyaan yang Sering Ditanyakan", "Frequently Asked Questions")}
            </h2>
          </div>
          <div className="max-w-[760px] mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`bg-white rounded-2xl border overflow-hidden transition-all ${faqOpen === i ? "border-[#0DB6EA]/40 shadow-sm" : "border-[#00112D]/8"}`}
              >
                <button
                  onClick={() =>
                    setFaqOpen(faqOpen === i ? null : i)
                  }
                  aria-expanded={faqOpen === i}
                  aria-controls={`employer-faq-${i}`}
                  className="flex min-h-11 w-full items-center justify-between px-5 py-4 text-left focus-visible:-outline-offset-2!"
                >
                  <span className="text-[15px] font-semibold text-[#00112D] pr-4">
                    {t(faq.q, faq.enQ)}
                  </span>
                  <ChevronDown
                    className={`size-5 shrink-0 text-[#006588] motion-safe:transition-transform ${faqOpen === i ? "rotate-180" : ""}`}
                  />
                </button>
                  <div id={`employer-faq-${i}`} hidden={faqOpen !== i} className="border-t border-[#00112D]/10 px-5 pb-4">
                    <div className="space-y-3 pt-3 text-sm leading-relaxed text-[#43516a]">
                      {t(faq.a, faq.enA).split("\n\n").map((para, pi) => (
                        <p key={pi}>{para}</p>
                      ))}
                    </div>
                  </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="kontak" className="bg-white py-14">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mx-auto max-w-[720px]">
            <div className="mx-auto mb-6 max-w-[480px] text-center">
              <span className={employerBadge}>{t("Kontak Kami", "Contact Us")}</span>
              <h2 className={`${employerHeading} mb-2`}>
                {t("Temukan Tim Sales yang Tepat Sekarang", "Find the Right Sales Team")}
              </h2>
              <p className="text-sm leading-relaxed text-[#43516a]">
                {t("Setiap hari posisi sales belum terisi adalah peluang bisnis yang terlewat. Ceritakan kebutuhan rekrutmen Anda kepada tim Safe Hire.", "Every day a sales role goes unfilled is a missed opportunity. Tell Safe Hire what you’re hiring for.")}
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 rounded-2xl border border-[#00112D]/10 bg-white p-5 shadow-lg sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#EBF8FE] text-[#006588]"><FileText size={20} aria-hidden="true" /></span>
                <div>
                  <h3 className="font-bold">{t("Form Kontak Safe Hire", "Safe Hire Contact Form")}</h3>
                  <p className="text-sm text-[#43516a]">{t("Isi kebutuhan rekrutmen Anda di formulir resmi Safe Hire.", "Tell us about your recruitment needs using the official Safe Hire form.")}</p>
                </div>
              </div>
              <a href="https://tally.so/r/XxdyzY" className={`${employerCtaBase} h-fit min-h-11 shrink-0 rounded-[40px] bg-[#0DB6EA] pt-0 pr-6 pb-0 pl-6 text-white hover:bg-[#005371]`}>{t("Buka Formulir", "Open Form")} <ArrowRight size={16} aria-hidden="true" /></a>
            </div>
            <div className="mt-6 text-center">
              <p className="mb-3 text-sm text-[#43516a]">
                {t("Masih ingin berdiskusi lebih lanjut?", "Prefer to chat with us?")}
              </p>
              <a
                href={`${employerWhatsApp}?text=${encodeURIComponent(t("Halo, saya ingin bertanya tentang safe hire", "Hi, I’d like to learn more about Safe Hire."))}`}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#00112D] text-white font-semibold text-[15px] rounded-xl hover:bg-[#001a3f] transition-colors shadow-md"
              >
                <MessageCircle className="w-5 h-5" /> {t("Konsultasi sekarang", "Chat Now")}
              </a>
            </div>
          </div>
        </div>
      </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#00112D] text-white">
        <div className="mx-auto max-w-[1200px] px-6 py-12">
          <div className="mb-8 grid gap-8 md:grid-cols-3">
            <div>
              <div className="mb-4">
                <ImageWithFallback
                  src={employerFooterLogo}
                  alt="Safe Hire"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <p className="mb-5 max-w-[260px] text-sm leading-relaxed text-slate-300">
                {t("Layanan rekrutmen sales untuk bisnis Anda. Terima shortlist kandidat yang sudah diseleksi dan siap diwawancarai.", "Sales recruitment for your business. Get a shortlist of pre-screened candidates who are ready to interview.")}
              </p>
              <div className="flex items-center gap-2.5">
                {[
                  { Icon: Linkedin, name: "LinkedIn", href: "https://www.linkedin.com/company/safelog-ai" },
                  { Icon: Instagram, name: "Instagram", href: "https://www.instagram.com/safelog.ai" },
                  { Icon: Facebook, name: "Facebook", href: "https://www.facebook.com/SafelogAI/" },
                  { Icon: Twitter, name: "X", href: "https://x.com/safelogAI" },
                ].map(({ Icon, name, href }) => (
                  <a
                    key={name}
                    href={href}
                    aria-label={name}
                    className="flex size-11 items-center justify-center rounded-xl bg-white/10 hover:bg-[#0C2C52]"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h2 className="mb-3 text-sm font-bold uppercase tracking-widest text-[#4FD1F9]">
                {t("Layanan", "Services")}
              </h2>
              <ul>
                {[
                  [t("Rekrutmen Sales", "Sales Recruitment"), "#layanan"],
                  [t("Talent Pool Sales", "Sales Talent Pool"), "#industri"],
                ].map(([l, href]) => (
                  <li key={l}>
                    <a
                      href={href}
                      className="inline-flex min-h-11 items-center rounded text-sm text-slate-300 hover:text-white"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-3 text-sm font-bold uppercase tracking-widest text-[#4FD1F9]">
                {t("Informasi", "Resources")}
              </h2>
              <ul>
                {[[t("Loker & Artikel", "Jobs & Articles"), "?page=loker"], ["FAQ", "#faq"]].map(([r, href]) => (
                  <li key={r}>
                    <a
                      href={href}
                      className="inline-flex min-h-11 items-center rounded text-sm text-slate-300 hover:text-white"
                    >
                      {r}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-sm text-slate-300">
              © {new Date().getFullYear()} Safe Hire by SafelogAI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─── ARTICLE PAGES ───────────────────────────────────────────────────────────

const ARTICLE_COVER =
  "https://images.unsplash.com/photo-1672917187338-7f81ecac3d3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080";
const ARTICLE2_COVER =
  "https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080";
const ARTICLE3_COVER =
  "https://images.unsplash.com/photo-1698047681432-006d2449c631?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080";

const SALARY_LEVELS = [
  {
    level: "Junior Sales Representative",
    exp: "0–2 Tahun",
    base: "UMK Setempat",
    total: "Rp 6.000.000 – Rp 12.000.000+",
    note: "Fokus pada prospecting dan pengenalan pasar.",
  },
  {
    level: "Account Executive",
    exp: "2–5 Tahun",
    base: "Rp 8.000.000 – Rp 15.000.000",
    total: "Rp 15.000.000 – Rp 28.000.000+",
    note: "Portofolio akun B2B yang lebih besar.",
  },
  {
    level: "Enterprise Sales Manager",
    exp: "5+ Tahun",
    base: "Rp 15.000.000 – Rp 30.000.000+",
    total: "Rp 35.000.000 – Rp 70.000.000+",
    note: "Termasuk annual kicker.",
  },
  {
    level: "Sales Manager / Head of BD",
    exp: "Manajerial",
    base: "Rp 25.000.000 – Rp 50.000.000+",
    total: "Rp 50.000.000 – Rp 90.000.000+",
    note: "Ditambah overriding commission dari tim.",
  },
  {
    level: "VP of Sales / CRO",
    exp: "Direksi",
    base: "Rp 50.000.000 – Rp 100.000.000+",
    total: "Rp 100.000.000 – Rp 250.000.000+",
    note: "Insentif eksekutif dan opsi saham.",
  },
];

const INDUSTRY_CARDS = [
  {
    num: "1",
    title: "Industri Teknologi, SaaS & Layanan Digital B2B",
    product:
      "Jasa berbasis langganan bulanan/tahunan (subscription) untuk perusahaan korporasi.",
    base: "Sedikit di atas UMK hingga Rp 7.000.000",
    commission:
      "5%–15% dari nilai closed deal (ACV). Sistem uncapped commission.",
    total:
      "Rp 8.000.000 – Rp 15.000.000+ / bulan saat target tercapai.",
  },
  {
    num: "2",
    title: "Industri Properti Komersial & Residensial",
    product:
      "Barang fisik bernilai sangat tinggi (high-ticket item) dengan siklus pembelian panjang.",
    base: "Mulai dari UMK setempat (agen in-house pengembang).",
    commission:
      "0,5%–2% dari harga jual per unit. Satu closing bisa mendatangkan komisi masif.",
    total:
      "Fluktuatif; bisa UMK di bulan sepi, hingga Rp 20.000.000+ saat closing.",
  },
  {
    num: "3",
    title: "Industri FMCG & Ritel Konvensional",
    product:
      "Kebutuhan sehari-hari dengan volume distribusi masif dan harga satuan terjangkau.",
    base: "Berada persis di kisaran UMK kota setempat.",
    commission:
      "Bonus pencapaian target distribusi bulanan dalam bentuk nominal tetap.",
    total:
      "UMK + Bonus bulanan (kisaran Rp 5.500.000 – Rp 8.000.000).",
  },
  {
    num: "4",
    title: "Industri Perbankan & Layanan Finansial / Asuransi",
    product:
      "Produk keuangan seperti KTA, KPR, kartu kredit, atau polis asuransi.",
    base: "Di kisaran UMK setempat untuk posisi direct sales/funding officer pemula.",
    commission:
      "Fee-based dari pencairan kredit atau 20%–40% premi tahun pertama (asuransi).",
    total:
      "Rp 6.000.000 – Rp 12.000.000+ / bulan tergantung keaktifan mencari nasabah.",
  },
];

const ARTICLE_RELATED = [
  {
    tag: "Tips Karier Sales",
    title:
      "Karier Tech Sales vs. FMCG Sales: Mana yang Cocok untuk Kepribadian Anda?",
    desc: "Perbandingan mendalam dua jalur karier sales paling populer di Indonesia berdasarkan dinamika kerja dan kepribadian.",
  },
  {
    tag: "Tips Karier Sales",
    title:
      "7 Hard Skills dan Soft Skills Wajib di CV Sales agar Lolos ATS",
    desc: "Keterampilan teknis dan insani yang harus ada di CV Anda agar lolos seleksi otomatis ATS.",
  },
  {
    tag: "Insight Industri Sales",
    title:
      "Bongkar Gaji Sales di Indonesia: Realita, Skema Komisi, dan Potensi Pendapatan Riil",
    desc: "Struktur pendapatan seorang sales sangat bervariasi—mulai dari UMK hingga ratusan juta rupiah.",
  },
];

function ArticleShell({
  onBack,
  onSwitchPage,
  onApply,
  tag,
  children,
}: {
  onBack: () => void;
  onSwitchPage: () => void;
  onApply: (job: Job) => void;
  tag: string;
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#00112D] text-center py-2.5 px-4 text-[12px] font-medium text-white/65">
        <span className="text-[#0DB6EA] font-bold">
          ✓ Rekrutmen Resmi Safe Hire
        </span>
        {" — "}Proses 100% gratis untuk kandidat.
      </div>
      <header className={`${navSurface} sticky top-0 z-40`}>
        <div className="max-w-[1200px] mx-auto px-6 h-[68px] flex items-center justify-between gap-4">
          <ImageWithFallback
            src={logoLight}
            alt="Safe Hire"
            className="h-8 w-auto"
          />
          <NavShuttle className="hidden md:flex items-center gap-3">
            <a href="?page=loker" className="inline-flex min-h-11 items-center rounded px-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006394]">Loker</a>
            <PageSwitcher
              page="candidate"
              onSwitch={onSwitchPage}
            />
            <button
              onClick={() => onApply(JOBS[0])}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-[#00112D] text-[13px] font-semibold rounded-xl border border-[#00112D]/15 hover:border-[#0DB6EA]/40 hover:text-[#0DB6EA] transition-colors"
            >
              Daftar Talent Pool
            </button>
          </NavShuttle>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#00112D] rounded-xl hover:bg-[#F4F6F9] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden px-6 pb-5 border-t border-[#00112D]/6 flex flex-col gap-3">
            <a href="?page=loker" className="inline-flex min-h-11 items-center rounded text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006394]">Loker</a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onSwitchPage();
              }}
              className="flex items-center gap-2 text-[14px] font-semibold text-[#00112D]/70 py-1"
            >
              <Users className="w-4 h-4 text-[#0DB6EA]" /> I'm
              an Employer →
            </button>
          </div>
        )}
      </header>
      <main className="max-w-[1200px] mx-auto px-6 py-10">
        <div className="flex items-center gap-2 text-[12px] text-[#00112D]/40 mb-8">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-[#0DB6EA] font-semibold hover:text-[#0aa3d4] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Kembali
          </button>
          <span>/</span>
          <span>Insight Sales</span>
          <span>/</span>
          <span className="text-[#00112D]/60 font-medium">
            {tag}
          </span>
        </div>
        {children}
      </main>
      <footer className="mt-14 bg-[#00112D] text-white py-10 px-6 border-t border-white/8">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ImageWithFallback
              src={logoLight}
              alt="Safe Hire"
              className="h-8 w-auto"
            />
            <span className="text-white/20 text-[11px]">
              © 2025 Safe Hire by SafelogAI
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-5 text-[12px]">
            <a
              href="#"
              className="text-white/35 hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-white/35 hover:text-white transition-colors"
            >
              Syarat & Ketentuan
            </a>
            <button
              onClick={onSwitchPage}
              className="text-white/35 hover:text-white transition-colors"
            >
              Untuk Perusahaan →
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ArticlePage2({
  onBack,
  onSwitchPage,
  onApply,
}: {
  onBack: () => void;
  onSwitchPage: () => void;
  onApply: (job: Job) => void;
}) {
  const [tocOpen, setTocOpen] = useState(false);

  const TOC_ITEMS = [
    "Tech Sales vs. FMCG Sales",
    "Tech Sales (SaaS & Digital B2B)",
    "FMCG Sales (Consumer Goods)",
    "Ringkasan Perbandingan",
    "Mana yang Harus Anda Pilih?",
  ];

  const TECH_POINTS = [
    {
      label: "Dinamika & Siklus Kerja",
      text: "Siklus penjualannya cenderung panjang (long sales cycle), bisa memakan waktu berbulan-bulan. Anda harus menghadapi banyak pengambil keputusan, melakukan presentasi teknis, hingga merancang proposal kustom.",
    },
    {
      label: "Keterampilan Utama",
      text: "Kemampuan analisis masalah bisnis (consultative selling), penguasaan produk secara mendalam, ketajaman negosiasi tingkat korporasi, dan kemampuan berbahasa Inggris yang baik.",
    },
    {
      label: "Struktur Penghasilan",
      text: "Gaji pokok kompetitif (sering kali di atas rata-rata industri lain bahkan untuk level menengah), dikombinasikan dengan komisi persentase kontrak tahunan yang biasanya uncapped (tanpa batas maksimal).",
    },
  ];

  const FMCG_POINTS = [
    {
      label: "Dinamika & Siklus Kerja",
      text: "Serba cepat (fast-paced). Siklus penjualannya harian atau mingguan. Seorang FMCG sales berurusan langsung dengan ribuan titik grosir, minimarket, hingga supermarket untuk memastikan produk tidak pernah kosong.",
    },
    {
      label: "Keterampilan Utama",
      text: "Ketahanan mental di lapangan, ketajaman manajemen logistik/distribusi, kepemimpinan tim (karena sering membawahi banyak sales promotion boy/girl atau merchandiser), dan kepekaan terhadap tren pasar konsumen ritel.",
    },
    {
      label: "Struktur Penghasilan",
      text: "Gaji pokok yang stabil sesuai standar industri, didorong oleh bonus pencapaian target volume distribusi bulanan atau kuartalan yang konsisten.",
    },
  ];

  const TECH_FIT = [
    "Menyukai teka-teki strategis dan menikmati diskusi bisnis tingkat tinggi dengan para eksekutif (C-level).",
    "Sabar menghadapi proses negosiasi yang panjang namun bernilai transaksi besar (high-ticket size).",
    "Lebih menyukai analisis berbasis data dan pendekatan konsultatif daripada sekadar mengejar volume penjualan cepat.",
  ];

  const FMCG_FIT = [
    "Energik, menyukai mobilitas tinggi, dan tidak betah duduk berlama-lama di depan meja kantor (field-oriented).",
    "Berorientasi pada target cepat, menyukai kompetisi angka yang ketat, dan memiliki ketahanan fisik serta mental yang kuat di bawah tekanan operasional lapangan.",
    "Handal dalam mengelola jaringan distribusi masif dan memimpin tim di lapangan.",
  ];

  const COMPARE_ROWS = [
    {
      param: "Fokus Produk",
      tech: "Solusi digital / Perangkat lunak B2B",
      fmcg: "Barang fisik kebutuhan sehari-hari",
    },
    {
      param: "Siklus Penjualan",
      tech: "Panjang (berminggu-minggu hingga berbulan-bulan)",
      fmcg: "Cepat & Berulang (Harian/Mingguan)",
    },
    {
      param: "Target Pasar",
      tech: "Perusahaan, Korporasi, UKM (B2B)",
      fmcg: "Toko kelontong, Grosir, Minimarket, Supermarket (B2B2C)",
    },
    {
      param: "Kunci Sukses",
      tech: "Konsultasi bisnis & pemahaman teknis produk",
      fmcg: "Kecepatan distribusi, volume, & ketahanan lapangan",
    },
    {
      param: "Gaya Kerja",
      tech: "Cenderung hybrid/desk-bound dengan meeting terstruktur",
      fmcg: "Sangat dinamis, sering turun langsung ke lapangan/distributor",
    },
  ];

  const RELATED = [
    {
      tag: "Insight Industri Sales",
      title:
        "Bongkar Gaji Sales di Indonesia: Realita, Skema Komisi, hingga Potensi Pendapatan Riil",
      desc: "Struktur pendapatan seorang sales sangat bervariasi—mulai dari UMK hingga ratusan juta rupiah.",
    },
    {
      tag: "Tips Karier Sales",
      title:
        "7 Hard Skills dan Soft Skills Wajib di CV Sales agar Lolos ATS",
      desc: "Keterampilan teknis dan insani yang harus ada di CV Anda agar lolos seleksi otomatis ATS.",
    },
    {
      tag: "Insight Industri Sales",
      title:
        "Rincian Lonjakan Pendapatan dari Level Junior hingga VP Sales",
      desc: "Bagaimana struktur komisi dan gaji pokok berubah seiring jenjang karier di dunia sales.",
    },
  ];

  return (
    <ArticleShell
      onBack={onBack}
      onSwitchPage={onSwitchPage}
      onApply={onApply}
      tag="Tips Karier Sales"
    >
      {/* Article Header */}
      <div className="max-w-[780px] mb-8">
        <span className="inline-block text-[11px] font-bold text-[#0DB6EA] uppercase tracking-widest mb-3">
          Tips Karier Sales
        </span>
        <h1 className="text-[28px] sm:text-[36px] font-extrabold text-[#00112D] leading-tight mb-4">
          Karier Tech Sales vs. FMCG Sales: Mana yang Cocok
          untuk Kepribadian Anda?
        </h1>
        <p className="text-[16px] text-[#00112D]/55 leading-relaxed mb-5">
          Bagi para pencari kerja yang melirik dunia penjualan,
          tidak semua lini sales diciptakan sama. Dua medan
          paling populer—Tech Sales dan FMCG Sales—menawarkan
          dinamika kerja, tekanan, hingga profil kepribadian
          yang bertolak belakang.
        </p>
        <div className="flex items-center gap-4 text-[12px] text-[#00112D]/40">
          <span className="font-medium">14 September 2026</span>
          <span>·</span>
          <span>7 min read</span>
        </div>
      </div>

      {/* Cover Image */}
      <div className="w-full rounded-2xl overflow-hidden mb-10 aspect-[16/7]">
        <img
          src={ARTICLE2_COVER}
          alt="Profesional dalam meeting bisnis"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Mobile TOC */}
      <div className="lg:hidden mb-6">
        <button
          onClick={() => setTocOpen(!tocOpen)}
          className="w-full flex items-center justify-between px-4 py-3 bg-[#F4F6F9] rounded-xl text-[13px] font-bold text-[#00112D]"
        >
          <span>Daftar Isi</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${tocOpen ? "rotate-180" : ""}`}
          />
        </button>
        {tocOpen && (
          <div className="mt-2 px-4 py-3 bg-[#F4F6F9] rounded-xl space-y-2">
            {TOC_ITEMS.map((item, i) => (
              <p
                key={i}
                className="text-[13px] text-[#00112D]/60"
              >
                <span className="text-[#0DB6EA] font-semibold mr-2">
                  {i + 1}.
                </span>
                {item}
              </p>
            ))}
          </div>
        )}
      </div>

      {/* Content Grid */}
      <div className="flex gap-12">
        <article className="flex-1 min-w-0 max-w-[720px] text-[15px] text-[#00112D]/70 leading-relaxed space-y-7">
          {/* Intro */}
          <p>
            Bagi para pencari kerja (jobseekers) yang melirik
            dunia penjualan, industri sales sering kali
            digambarkan sebagai ladang karier yang dinamis.
            Namun, tidak semua lini penjualan diciptakan sama.
            Menjual sebuah perangkat lunak (software)
            perkantoran bernilai miliaran rupiah kepada direktur
            perusahaan tentu menuntut pendekatan yang jauh
            berbeda dibandingkan memasarkan produk kebutuhan
            sehari-hari ke ribuan toko kelontong di penjuru
            kota.
          </p>
          <p>
            Dua medan pertempuran paling populer bagi
            profesional penjualan di Indonesia saat ini adalah
            Tech Sales (Teknologi/SaaS) dan FMCG Sales
            (Fast-Moving Consumer Goods). Keduanya menawarkan
            jenjang karier yang menjanjikan, namun memiliki
            dinamika kerja, tekanan, hingga profil kepribadian
            yang bertolak belakang.
          </p>
          <p>
            Mari kita bedah perbandingan mendalam kedua jalur
            ini untuk membantu Anda menentukan mana yang paling
            pas dengan karakter Anda.
          </p>

          {/* Section 1: Tech Sales */}
          <div>
            <h2 className="text-[22px] font-extrabold text-[#00112D] mt-10 mb-2">
              1. Tech Sales (SaaS & Solusi Digital): Pertempuran
              Strategis Jangka Panjang
            </h2>
            <p className="mb-5">
              Industri Tech Sales—khususnya yang berfokus pada
              Software-as-a-Service (SaaS) atau solusi digital
              B2B—berkembang pesat seiring masifnya transformasi
              digital perusahaan di Indonesia. Di sini, Anda
              bertugas menjual produk tak kasat mata: sistem,
              aplikasi, atau infrastruktur awan (cloud) yang
              menyelesaikan masalah operasional bisnis lain.
            </p>
            <div className="space-y-3 mb-5">
              {TECH_POINTS.map((p, i) => (
                <div
                  key={i}
                  className="p-4 border border-[#0DB6EA]/15 bg-[#EBF8FE]/30 rounded-xl"
                >
                  <p className="text-[13px] font-bold text-[#00112D] mb-1">
                    {p.label}
                  </p>
                  <p className="text-[13px] text-[#00112D]/60 leading-relaxed">
                    {p.text}
                  </p>
                </div>
              ))}
            </div>
            <div className="p-4 bg-[#F4F6F9] rounded-xl">
              <p className="text-[12px] font-bold text-[#00112D]/50 uppercase tracking-wider mb-3">
                Cocok untuk Kepribadian yang:
              </p>
              <ul className="space-y-2">
                {TECH_FIT.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-[13px] text-[#00112D]/65"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0DB6EA] flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Section 2: FMCG Sales */}
          <div>
            <h2 className="text-[22px] font-extrabold text-[#00112D] mt-10 mb-2">
              2. FMCG Sales (Consumer Goods): Medan Kecepatan,
              Volume, dan Distribusi
            </h2>
            <p className="mb-5">
              Di sisi lain, FMCG Sales adalah panggung raksasa
              bagi produk-produk fisik yang dikonsumsi
              masyarakat setiap hari—mulai dari makanan,
              minuman, sabun, hingga produk perawatan rumah
              tangga. Fokus utama di industri ini adalah
              distribusi massal dan ketersediaan produk di rak
              toko.
            </p>
            <div className="space-y-3 mb-5">
              {FMCG_POINTS.map((p, i) => (
                <div
                  key={i}
                  className="p-4 border border-[#00112D]/8 bg-[#F4F6F9] rounded-xl"
                >
                  <p className="text-[13px] font-bold text-[#00112D] mb-1">
                    {p.label}
                  </p>
                  <p className="text-[13px] text-[#00112D]/60 leading-relaxed">
                    {p.text}
                  </p>
                </div>
              ))}
            </div>
            <div className="p-4 bg-[#F4F6F9] rounded-xl">
              <p className="text-[12px] font-bold text-[#00112D]/50 uppercase tracking-wider mb-3">
                Cocok untuk Kepribadian yang:
              </p>
              <ul className="space-y-2">
                {FMCG_FIT.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-[13px] text-[#00112D]/65"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0DB6EA] flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Comparison Table */}
          <div>
            <h2 className="text-[22px] font-extrabold text-[#00112D] mt-10 mb-5">
              Ringkasan Perbandingan Langsung
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-[#00112D]/8">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="bg-[#00112D] text-white">
                    <th className="text-left px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-white/60 w-[28%]">
                      Parameter
                    </th>
                    <th className="text-left px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-[#0DB6EA]">
                      Tech Sales (SaaS/Digital)
                    </th>
                    <th className="text-left px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-white/70">
                      FMCG Sales (Consumer Goods)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_ROWS.map((row, i) => (
                    <tr
                      key={i}
                      className={
                        i % 2 === 0
                          ? "bg-white"
                          : "bg-[#F4F6F9]"
                      }
                    >
                      <td className="px-4 py-3 font-semibold text-[#00112D]">
                        {row.param}
                      </td>
                      <td className="px-4 py-3 text-[#00112D]/60 leading-snug">
                        {row.tech}
                      </td>
                      <td className="px-4 py-3 text-[#00112D]/60 leading-snug">
                        {row.fmcg}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Conclusion */}
          <div>
            <h2 className="text-[22px] font-extrabold text-[#00112D] mt-10 mb-4">
              Mana yang Harus Anda Pilih?
            </h2>
            <p className="mb-4">
              Memilih antara Tech Sales dan FMCG Sales pada
              akhirnya bermuara pada pertanyaan: lingkungan
              kerja seperti apa yang membuat Anda merasa hidup?
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-5">
              <div
                className="p-5 rounded-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, #EBF8FE 0%, #ddf3fc 100%)",
                  border: "1px solid rgba(13,182,234,0.2)",
                }}
              >
                <p className="text-[13px] font-extrabold text-[#0DB6EA] mb-2">
                  Pilih Tech Sales jika…
                </p>
                <p className="text-[13px] text-[#00112D]/65 leading-relaxed">
                  Anda adalah tipe pemikir strategis yang
                  menyukai tantangan intelektual, senang
                  memecahkan masalah operasional perusahaan
                  lewat teknologi, dan sabar merajut kesepakatan
                  besar bernilai tinggi.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#F4F6F9] border border-[#00112D]/8">
                <p className="text-[13px] font-extrabold text-[#00112D] mb-2">
                  Pilih FMCG Sales jika…
                </p>
                <p className="text-[13px] text-[#00112D]/65 leading-relaxed">
                  Darah Anda berdegup kencang melihat angka
                  penjualan harian, menyukai hiruk-pikuk
                  dinamika lapangan, dan memiliki jiwa
                  kepemimpinan operasional yang tangguh di
                  tengah ketatnya persaingan ritel.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div
            className="mt-10 rounded-2xl p-8 text-center"
            style={{
              background:
                "linear-gradient(135deg, #00112D 0%, #012d5a 100%)",
            }}
          >
            <h3 className="text-[22px] font-extrabold text-white mb-2">
              Siap Naik Level dalam Karier Sales?
            </h3>
            <p className="text-[14px] text-white/55 mb-6">
              Temukan peluang kerja yang sesuai dengan
              pengalaman dan skill sales Anda.
            </p>
            <button
              onClick={() => onApply(JOBS[0])}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0DB6EA] text-white font-bold text-[15px] rounded-xl hover:bg-[#0aa3d4] transition-colors shadow-md"
            >
              Daftar Talent Pool Sales{" "}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Related Articles */}
          <div className="mt-10 pt-8 border-t border-[#00112D]/8">
            <h3 className="text-[20px] font-extrabold text-[#00112D] mb-6">
              Insight Sales Lainnya
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {RELATED.map((a, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl border border-[#00112D]/8 overflow-hidden hover:shadow-md hover:border-[#0DB6EA]/20 transition-all group"
                >
                  <div className="w-full aspect-[4/3] bg-[#F4F6F9] flex items-center justify-center">
                    <BookOpen className="w-8 h-8 text-[#00112D]/12 group-hover:text-[#0DB6EA]/30 transition-colors" />
                  </div>
                  <div className="p-4">
                    <span className="text-[10px] font-bold text-[#0DB6EA] uppercase tracking-widest">
                      {a.tag}
                    </span>
                    <p className="text-[13px] font-semibold text-[#00112D] mt-1.5 leading-snug">
                      {a.title}
                    </p>
                    <p className="text-[12px] text-[#00112D]/45 mt-1 leading-relaxed">
                      {a.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* Desktop TOC */}
        <aside className="hidden lg:block w-[240px] flex-shrink-0">
          <div className="sticky top-[88px]">
            <div className="bg-[#F4F6F9] rounded-2xl p-5">
              <p className="text-[11px] font-bold text-[#00112D]/40 uppercase tracking-wider mb-4">
                Daftar Isi
              </p>
              <ol className="space-y-3">
                {TOC_ITEMS.map((item, i) => (
                  <li
                    key={i}
                    className="flex gap-2.5 text-[13px] text-[#00112D]/60 leading-snug"
                  >
                    <span className="text-[#0DB6EA] font-bold flex-shrink-0">
                      {i + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="mt-4 p-4 bg-[#EBF8FE] border border-[#0DB6EA]/20 rounded-2xl text-center">
              <p className="text-[12px] font-bold text-[#00112D] mb-1">
                Lowongan Sales Terbaru
              </p>
              <p className="text-[11px] text-[#00112D]/50 mb-3 leading-snug">
                19 posisi tersedia di berbagai kota
              </p>
              <button
                onClick={onBack}
                className="w-full py-2 bg-[#0DB6EA] text-white text-[12px] font-bold rounded-xl hover:bg-[#0aa3d4] transition-colors"
              >
                Lihat Lowongan →
              </button>
            </div>
          </div>
        </aside>
      </div>
    </ArticleShell>
  );
}

function ArticlePage3({
  onBack,
  onSwitchPage,
  onApply,
}: {
  onBack: () => void;
  onSwitchPage: () => void;
  onApply: (job: Job) => void;
}) {
  const [tocOpen, setTocOpen] = useState(false);

  const TOC_ITEMS = [
    "Hard Skills: Keterampilan Teknis",
    "CRM Tools",
    "Metodologi Sales & Lead Generation",
    "Literasi Angka & Metrik",
    "Soft Skills: Kecerdasan Insani",
    "Active Listening",
    "Resilience & Grit",
    "Negosiasi & Objection Handling",
    "Manajemen Waktu",
    "Tips Tambahan agar Lolos ATS",
  ];

  const HARD_SKILLS = [
    {
      num: "1",
      title:
        "Penguasaan CRM (Customer Relationship Management)",
      why: "Di era modern, tidak ada tenaga sales yang bekerja secara manual menggunakan buku catatan. Penguasaan tools seperti Salesforce, HubSpot, Zoho, atau Mekari Qontak adalah bukti bahwa Anda memahami cara mengelola pipeline penjualan secara sistematis.",
      how: '"Mengelola pipeline penjualan harian dan memperbarui data klien secara disiplin menggunakan Salesforce dan HubSpot CRM."',
    },
    {
      num: "2",
      title: "Metodologi Sales & Kemampuan Lead Generation",
      why: "Perusahaan ingin tahu apakah Anda paham cara menyaring prospek mentah menjadi klien berbayar. Kata kunci seperti B2B prospecting, cold outreach, lead qualification (BANT/MEDDPICC), atau sales funnel management adalah magnet bagi ATS.",
      how: '"Melakukan outbound cold outreach melalui LinkedIn Sales Navigator dan email untuk menghasilkan rata-rata 30+ qualified leads per bulan."',
    },
    {
      num: "3",
      title:
        "Literasi Angka & Pelacakan Metrik Kinerja (Sales Metrics)",
      why: "Sales adalah profesi berbasis angka. Jika CV Anda bersih dari angka, ATS akan menganggap Anda tidak berorientasi pada target. Keterampilan mengolah data penjualan, memahami rasio konversi (conversion rate), dan membaca quota attainment sangat krusial.",
      how: '"Mencapai rata-rata quota attainment 115% setiap kuartal dengan conversion rate penutupan kesepakatan (closed-won) sebesar 22%."',
    },
  ];

  const SOFT_SKILLS = [
    {
      num: "4",
      title: "Active Listening (Pendengar Aktif)",
      why: "Stigma lama menganggap sales yang baik adalah orang yang paling banyak bicara. Faktanya, sales top adalah pendengar ulung yang bisa memetakan masalah klien sebelum menawarkan solusi.",
      how: '"Menerapkan teknik consultative selling dan active listening untuk menggali pain points klien korporasi, sehingga berhasil menurunkan tingkat churn rate sebesar 15%."',
    },
    {
      num: "5",
      title: "Ketahanan Mental & Ketabahan (Resilience & Grit)",
      why: "Dunia sales penuh dengan penolakan (rejection). Perusahaan mencari kandidat yang tidak mudah menyerah saat menghadapi klien yang sulit atau target yang ketat.",
      how: '"Menunjukkan tingkat resilience yang tinggi dalam menghadapi siklus penjualan B2B yang panjang dan kompleks, serta konsisten membalikkan penolakan klien menjadi peluang negosiasi ulang."',
    },
    {
      num: "6",
      title:
        "Keterampilan Negosiasi & Manajemen Keberatan (Objection Handling)",
      why: "Klien selalu punya alasan untuk menolak harga atau menunda pembelian. Kemampuan meredakan ketegangan, memberikan argumen berbasis nilai (value-based pricing), dan menutup kesepakatan adalah inti dari pekerjaan ini.",
      how: '"Berpengalaman dalam objection handling terkait anggaran dan tenggat waktu, berhasil menegosiasikan kontrak kerja sama senilai ratusan juta rupiah tanpa menurunkan margin keuntungan."',
    },
    {
      num: "7",
      title:
        "Manajemen Waktu & Organisasi Tingkat Tinggi (Time Management)",
      why: "Seorang sales harus membagi waktu antara mencari prospek baru (prospecting), merawat klien lama (account management), dan membuat laporan administrasi. Tanpa manajemen waktu yang kuat, target pasti berantakan.",
      how: '"Mengelola manajemen waktu harian secara mandiri untuk menyeimbangkan target outbound calls, client meetings, dan pelaporan administratif mingguan secara tepat waktu."',
    },
  ];

  const TIPS = [
    {
      title: "Gunakan Format Bersih Tanpa Kolom Rumit",
      desc: "Hindari penggunaan tabel, grafik batang tingkat keterampilan (skill bars), atau kolom ganda yang rumit karena bisa membuat sistem ATS gagal membaca teks secara urut.",
    },
    {
      title:
        "Sertakan Hasil Nyata (Impact-Driven Bullet Points)",
      desc: 'Alih-alih menulis "Bertanggung jawab menelepon klien", ubahlah menjadi: "Melakukan 50+ cold calls harian dan berhasil meningkatkan jumlah klien aktif sebesar 25% dalam 6 bulan."',
    },
    {
      title: "Sesuaikan Kata Kunci dengan Lowongan Kerja",
      desc: "Selalu baca deskripsi pekerjaan yang dilamar, lalu pastikan istilah spesifik yang mereka gunakan (misalnya SaaS sales, pipeline management, atau key account) muncul secara natural di dalam CV Anda.",
    },
  ];

  const RELATED = [
    {
      tag: "Insight Industri Sales",
      title:
        "Bongkar Gaji Sales di Indonesia: Realita, Skema Komisi, hingga Potensi Pendapatan Riil",
      desc: "Struktur pendapatan seorang sales sangat bervariasi—mulai dari UMK hingga ratusan juta rupiah.",
    },
    {
      tag: "Tips Karier Sales",
      title:
        "Karier Tech Sales vs. FMCG Sales: Mana yang Cocok untuk Kepribadian Anda?",
      desc: "Perbandingan mendalam dua jalur karier sales paling populer di Indonesia.",
    },
    {
      tag: "Tips Karier Sales",
      title:
        "Cara Mempersiapkan Diri untuk Interview Sales: Pertanyaan Umum & Cara Menjawabnya",
      desc: "Panduan praktis menghadapi sesi wawancara untuk posisi sales profesional.",
    },
  ];

  return (
    <ArticleShell
      onBack={onBack}
      onSwitchPage={onSwitchPage}
      onApply={onApply}
      tag="Tips Karier Sales"
    >
      {/* Article Header */}
      <div className="max-w-[780px] mb-8">
        <span className="inline-block text-[11px] font-bold text-[#0DB6EA] uppercase tracking-widest mb-3">
          Tips Karier Sales
        </span>
        <h1 className="text-[28px] sm:text-[36px] font-extrabold text-[#00112D] leading-tight mb-4">
          7 Hard Skills dan Soft Skills Wajib di CV Sales agar
          Lolos ATS
        </h1>
        <p className="text-[16px] text-[#00112D]/55 leading-relaxed mb-5">
          Banyak perusahaan menggunakan Applicant Tracking
          System (ATS) untuk menyaring CV sebelum dibaca
          recruiter. Ketahui kombinasi keterampilan teknis dan
          insani yang tepat agar CV Anda tidak tersingkir di
          tahap pertama.
        </p>
        <div className="flex items-center gap-4 text-[12px] text-[#00112D]/40">
          <span className="font-medium">14 September 2026</span>
          <span>·</span>
          <span>9 min read</span>
        </div>
      </div>

      {/* Cover Image */}
      <div className="w-full rounded-2xl overflow-hidden mb-10 aspect-[16/7]">
        <img
          src={ARTICLE3_COVER}
          alt="Profesional membaca dan menulis CV"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Mobile TOC */}
      <div className="lg:hidden mb-6">
        <button
          onClick={() => setTocOpen(!tocOpen)}
          className="w-full flex items-center justify-between px-4 py-3 bg-[#F4F6F9] rounded-xl text-[13px] font-bold text-[#00112D]"
        >
          <span>Daftar Isi</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${tocOpen ? "rotate-180" : ""}`}
          />
        </button>
        {tocOpen && (
          <div className="mt-2 px-4 py-3 bg-[#F4F6F9] rounded-xl space-y-2">
            {[
              "Bagian I: Hard Skills (1–3)",
              "Bagian II: Soft Skills (4–7)",
              "Tips Tambahan agar Lolos ATS",
            ].map((item, i) => (
              <p
                key={i}
                className="text-[13px] text-[#00112D]/60"
              >
                <span className="text-[#0DB6EA] font-semibold mr-2">
                  {i + 1}.
                </span>
                {item}
              </p>
            ))}
          </div>
        )}
      </div>

      {/* Content Grid */}
      <div className="flex gap-12">
        <article className="flex-1 min-w-0 max-w-[720px] text-[15px] text-[#00112D]/70 leading-relaxed space-y-7">
          {/* Intro */}
          <p>
            Mengirimkan CV untuk posisi sales sering kali
            menjadi pengalaman yang menegangkan. Di balik layar,
            banyak perusahaan kini menggunakan sistem pelamar
            otomatis—Applicant Tracking System (ATS)—untuk
            menyaring ratusan hingga ribuan CV sebelum
            benar-benar dibaca oleh mata manusia (recruiter).
            Jika CV Anda tidak memuat kata kunci (keywords) dan
            struktur keterampilan yang tepat, dokumen Anda bisa
            langsung tereliminasi otomatis oleh mesin.
          </p>
          <p>
            Banyak pencari kerja keliru mengira bahwa CV sales
            yang baik cukup diisi dengan kalimat klise seperti
            "memiliki komunikasi yang baik". Padahal, perekrut
            modern mencari kombinasi ketajaman teknis (hard
            skills) dan kecerdasan emosional (soft skills) yang
            terukur secara nyata.
          </p>
          <p>
            Berikut adalah 7 hard skills dan soft skills wajib
            yang harus Anda cantumkan di CV agar lolos saringan
            ATS dan memikat hati HR.
          </p>

          {/* Hard Skills */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px flex-1 bg-[#00112D]/8" />
              <span className="text-[12px] font-extrabold text-[#00112D] uppercase tracking-widest px-3 py-1.5 bg-[#00112D] text-white rounded-full">
                Bagian I: Hard Skills
              </span>
              <div className="h-px flex-1 bg-[#00112D]/8" />
            </div>
            <p className="text-[14px] text-[#00112D]/55 mb-6">
              ATS sangat menyukai kata kunci yang bersifat
              spesifik, terukur, dan merujuk pada perangkat atau
              metodologi industri. Masukkan beberapa keahlian
              teknis ini ke dalam bagian Skills atau uraian
              pengalaman kerja Anda:
            </p>
            <div className="space-y-5">
              {HARD_SKILLS.map((skill) => (
                <div
                  key={skill.num}
                  className="border border-[#0DB6EA]/15 rounded-2xl overflow-hidden"
                >
                  <div className="flex items-center gap-3 px-5 py-3.5 bg-[#EBF8FE]/50">
                    <div className="w-7 h-7 bg-[#0DB6EA] text-white text-[12px] font-extrabold rounded-full flex items-center justify-center flex-shrink-0">
                      {skill.num}
                    </div>
                    <h3 className="text-[14px] font-extrabold text-[#00112D]">
                      {skill.title}
                    </h3>
                  </div>
                  <div className="px-5 py-4 space-y-3">
                    <div>
                      <p className="text-[11px] font-bold text-[#00112D]/35 uppercase tracking-wider mb-1.5">
                        Mengapa ATS & HR Mencarinya
                      </p>
                      <p className="text-[13px] text-[#00112D]/60 leading-relaxed">
                        {skill.why}
                      </p>
                    </div>
                    <div className="border-t border-[#00112D]/6 pt-3">
                      <p className="text-[11px] font-bold text-[#00112D]/35 uppercase tracking-wider mb-1.5">
                        Cara Menuliskan di CV
                      </p>
                      <p className="text-[13px] text-[#0DB6EA] font-medium italic leading-relaxed">
                        {skill.how}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div>
            <div className="flex items-center gap-3 mb-6 mt-4">
              <div className="h-px flex-1 bg-[#00112D]/8" />
              <span className="text-[12px] font-extrabold text-[#00112D] uppercase tracking-widest px-3 py-1.5 bg-[#00112D] text-white rounded-full">
                Bagian II: Soft Skills
              </span>
              <div className="h-px flex-1 bg-[#00112D]/8" />
            </div>
            <p className="text-[14px] text-[#00112D]/55 mb-6">
              Meskipun ATS dirancang untuk memindai teks,
              recruiter manusia tetap mencari bukti soft skills
              yang diterjemahkan melalui kalimat pencapaian,
              bukan sekadar daftar sifat.
            </p>
            <div className="space-y-5">
              {SOFT_SKILLS.map((skill) => (
                <div
                  key={skill.num}
                  className="border border-[#00112D]/8 rounded-2xl overflow-hidden"
                >
                  <div className="flex items-center gap-3 px-5 py-3.5 bg-[#F4F6F9]">
                    <div className="w-7 h-7 bg-[#00112D] text-white text-[12px] font-extrabold rounded-full flex items-center justify-center flex-shrink-0">
                      {skill.num}
                    </div>
                    <h3 className="text-[14px] font-extrabold text-[#00112D]">
                      {skill.title}
                    </h3>
                  </div>
                  <div className="px-5 py-4 space-y-3">
                    <div>
                      <p className="text-[11px] font-bold text-[#00112D]/35 uppercase tracking-wider mb-1.5">
                        Mengapa HR Mencarinya
                      </p>
                      <p className="text-[13px] text-[#00112D]/60 leading-relaxed">
                        {skill.why}
                      </p>
                    </div>
                    <div className="border-t border-[#00112D]/6 pt-3">
                      <p className="text-[11px] font-bold text-[#00112D]/35 uppercase tracking-wider mb-1.5">
                        Cara Menuliskan di CV
                      </p>
                      <p className="text-[13px] text-[#0DB6EA] font-medium italic leading-relaxed">
                        {skill.how}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tips Tambahan */}
          <div className="mt-2">
            <h2 className="text-[22px] font-extrabold text-[#00112D] mb-5">
              Tips Tambahan agar CV Sales Anda Benar-Benar Lolos
              ATS
            </h2>
            <div className="space-y-4">
              {TIPS.map((tip, i) => (
                <div
                  key={i}
                  className="flex gap-4 p-4 bg-[#F4F6F9] rounded-xl border border-[#00112D]/6"
                >
                  <div className="w-7 h-7 bg-[#0DB6EA]/15 text-[#0DB6EA] text-[12px] font-extrabold rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 border border-[#0DB6EA]/20">
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-[#00112D] mb-1">
                      {tip.title}
                    </p>
                    <p className="text-[13px] text-[#00112D]/60 leading-relaxed">
                      {tip.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div
            className="mt-10 rounded-2xl p-8 text-center"
            style={{
              background:
                "linear-gradient(135deg, #00112D 0%, #012d5a 100%)",
            }}
          >
            <h3 className="text-[22px] font-extrabold text-white mb-2">
              Siap Naik Level dalam Karier Sales?
            </h3>
            <p className="text-[14px] text-white/55 mb-6">
              Temukan peluang kerja yang sesuai dengan
              pengalaman dan skill sales Anda.
            </p>
            <button
              onClick={() => onApply(JOBS[0])}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0DB6EA] text-white font-bold text-[15px] rounded-xl hover:bg-[#0aa3d4] transition-colors shadow-md"
            >
              Daftar Talent Pool Sales{" "}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Related Articles */}
          <div className="mt-10 pt-8 border-t border-[#00112D]/8">
            <h3 className="text-[20px] font-extrabold text-[#00112D] mb-6">
              Insight Sales Lainnya
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {RELATED.map((a, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl border border-[#00112D]/8 overflow-hidden hover:shadow-md hover:border-[#0DB6EA]/20 transition-all group"
                >
                  <div className="w-full aspect-[4/3] bg-[#F4F6F9] flex items-center justify-center">
                    <BookOpen className="w-8 h-8 text-[#00112D]/12 group-hover:text-[#0DB6EA]/30 transition-colors" />
                  </div>
                  <div className="p-4">
                    <span className="text-[10px] font-bold text-[#0DB6EA] uppercase tracking-widest">
                      {a.tag}
                    </span>
                    <p className="text-[13px] font-semibold text-[#00112D] mt-1.5 leading-snug">
                      {a.title}
                    </p>
                    <p className="text-[12px] text-[#00112D]/45 mt-1 leading-relaxed">
                      {a.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* Desktop TOC */}
        <aside className="hidden lg:block w-[240px] flex-shrink-0">
          <div className="sticky top-[88px]">
            <div className="bg-[#F4F6F9] rounded-2xl p-5">
              <p className="text-[11px] font-bold text-[#00112D]/40 uppercase tracking-wider mb-4">
                Daftar Isi
              </p>
              <ol className="space-y-3">
                {[
                  "Bagian I: Hard Skills (1–3)",
                  "Bagian II: Soft Skills (4–7)",
                  "Tips Tambahan agar Lolos ATS",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex gap-2.5 text-[13px] text-[#00112D]/60 leading-snug"
                  >
                    <span className="text-[#0DB6EA] font-bold flex-shrink-0">
                      {i + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="mt-4 p-4 bg-[#EBF8FE] border border-[#0DB6EA]/20 rounded-2xl text-center">
              <p className="text-[12px] font-bold text-[#00112D] mb-1">
                Lowongan Sales Terbaru
              </p>
              <p className="text-[11px] text-[#00112D]/50 mb-3 leading-snug">
                19 posisi tersedia di berbagai kota
              </p>
              <button
                onClick={onBack}
                className="w-full py-2 bg-[#0DB6EA] text-white text-[12px] font-bold rounded-xl hover:bg-[#0aa3d4] transition-colors"
              >
                Lihat Lowongan →
              </button>
            </div>
          </div>
        </aside>
      </div>
    </ArticleShell>
  );
}

function ArticlePage({
  onBack,
  onSwitchPage,
  onApply,
}: {
  onBack: () => void;
  onSwitchPage: () => void;
  onApply: (job: Job) => void;
}) {
  const [tocOpen, setTocOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const TOC_ITEMS = [
    "Anatomi Pendapatan Sales",
    "Realita Gaji per Industri",
    "Lonjakan Pendapatan per Level",
    "Tips Menilai Tawaran Gaji Sales",
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Anti-scam banner */}
      <div className="bg-[#00112D] text-center py-2.5 px-4 text-[12px] font-medium text-white/65">
        <span className="text-[#0DB6EA] font-bold">
          ✓ Rekrutmen Resmi Safe Hire
        </span>
        {" — "}Proses 100% gratis untuk kandidat.
      </div>

      {/* Navbar */}
      <header className={`${navSurface} sticky top-0 z-40`}>
        <div className="max-w-[1200px] mx-auto px-6 h-[68px] flex items-center justify-between gap-4">
          <ImageWithFallback
            src={logoLight}
            alt="Safe Hire"
            className="h-8 w-auto"
          />
          <NavShuttle className="hidden md:flex items-center gap-3">
            <PageSwitcher
              page="candidate"
              onSwitch={onSwitchPage}
            />
            <button
              onClick={() => onApply(JOBS[0])}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-[#00112D] text-[13px] font-semibold rounded-xl border border-[#00112D]/15 hover:border-[#0DB6EA]/40 hover:text-[#0DB6EA] transition-colors"
            >
              Daftar Talent Pool
            </button>
          </NavShuttle>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#00112D] rounded-xl hover:bg-[#F4F6F9] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden px-6 pb-5 border-t border-[#00112D]/6 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onSwitchPage();
              }}
              className="flex items-center gap-2 text-[14px] font-semibold text-[#00112D]/70 py-1"
            >
              <Users className="w-4 h-4 text-[#0DB6EA]" /> I'm
              an Employer →
            </button>
          </div>
        )}
      </header>

      <main className="max-w-[1200px] mx-auto px-6 py-10">
        {/* Breadcrumb + Back */}
        <div className="flex items-center gap-2 text-[12px] text-[#00112D]/40 mb-8">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-[#0DB6EA] font-semibold hover:text-[#0aa3d4] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Kembali
          </button>
          <span>/</span>
          <span>Insight Sales</span>
          <span>/</span>
          <span className="text-[#00112D]/60 font-medium">
            Insight Industri Sales
          </span>
        </div>

        {/* Article Header */}
        <div className="max-w-[780px] mb-8">
          <span className="inline-block text-[11px] font-bold text-[#0DB6EA] uppercase tracking-widest mb-3">
            Insight Industri Sales
          </span>
          <h1 className="text-[28px] sm:text-[36px] font-extrabold text-[#00112D] leading-tight mb-4">
            Bongkar Gaji Sales di Indonesia: Realita, Skema
            Komisi, hingga Potensi Pendapatan Riil
          </h1>
          <p className="text-[16px] text-[#00112D]/55 leading-relaxed mb-5">
            Bagi sebagian pencari kerja, profesi di bidang sales
            sering kali diselimuti mitos. Realitas di lapangan
            jauh lebih dinamis — mulai dari titik pijak UMK
            hingga paket kompensasi ratusan juta rupiah.
          </p>
          <div className="flex items-center gap-4 text-[12px] text-[#00112D]/40">
            <span className="font-medium">
              14 September 2026
            </span>
            <span>·</span>
            <span>8 min read</span>
          </div>
        </div>

        {/* Cover Image */}
        <div className="w-full rounded-2xl overflow-hidden mb-10 aspect-[16/7]">
          <img
            src={ARTICLE_COVER}
            alt="Profesional sales meeting di kantor modern"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Mobile TOC toggle */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setTocOpen(!tocOpen)}
            className="w-full flex items-center justify-between px-4 py-3 bg-[#F4F6F9] rounded-xl text-[13px] font-bold text-[#00112D]"
          >
            <span>Daftar Isi</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${tocOpen ? "rotate-180" : ""}`}
            />
          </button>
          {tocOpen && (
            <div className="mt-2 px-4 py-3 bg-[#F4F6F9] rounded-xl space-y-2">
              {TOC_ITEMS.map((item, i) => (
                <p
                  key={i}
                  className="text-[13px] text-[#00112D]/60 leading-relaxed"
                >
                  <span className="text-[#0DB6EA] font-semibold mr-2">
                    {i + 1}.
                  </span>
                  {item}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Content grid */}
        <div className="flex gap-12">
          {/* Article body */}
          <article className="flex-1 min-w-0 max-w-[720px] text-[15px] text-[#00112D]/70 leading-relaxed space-y-7">
            {/* Intro */}
            <p>
              Bagi sebagian pencari kerja, profesi di bidang
              sales sering kali diselimuti mitos. Ada yang
              mengira pekerjaannya sekadar "menawarkan barang
              secara memaksa", ada pula yang tergiur dengan
              anggapan bahwa semua orang di bidang ini langsung
              membawa pulang puluhan juta rupiah sejak hari
              pertama.
            </p>
            <p>
              Realitas di lapangan tentu jauh lebih dinamis.
              Berdasarkan data rekrutmen, laporan pasar tenaga
              kerja dari platform seperti Glints dan Jobstreet,
              serta standar upah di kota-kota besar seperti
              Jakarta, struktur pendapatan seorang sales sangat
              bervariasi—mulai dari titik pijak Upah Minimum
              Kota (UMK) hingga level eksekutif yang menikmati
              paket kompensasi ratusan juta rupiah.
            </p>
            <p>
              Jika Anda sedang mempertimbangkan untuk meniti
              karier atau melakukan career switch ke dunia
              sales, mari kita bedah secara transparan realita
              gaji, perbedaan skema komisi berdasarkan industri,
              hingga potensi penghasilannya di Indonesia.
            </p>

            {/* Section 1 */}
            <div>
              <h2 className="text-[22px] font-extrabold text-[#00112D] mt-10 mb-4">
                Anatomi Pendapatan Sales: Mengapa Gaji Pokok
                Saja Tidak Cukup
              </h2>
              <p className="mb-5">
                Sebelum melihat angka per level, penting untuk
                memahami bahwa struktur kompensasi seorang
                tenaga penjual profesional hampir selalu
                ditopang oleh tiga pilar utama:
              </p>
              <div className="space-y-3">
                {[
                  {
                    label: "Gaji Pokok (Base Salary)",
                    desc: "Pendapatan tetap bulanan. Untuk level pemula di banyak perusahaan konvensional, ritel, atau field sales, angka ini dipatok pas di kisaran Upah Minimum Kabupaten/Kota (UMK) setempat.",
                  },
                  {
                    label: "Komisi & Insentif Performa",
                    desc: "Tambahan penghasilan berbasis pencapaian target (quota). Komponen inilah yang menjadi pembeda utama karena nilainya bisa melipatgandakan penghasilan pokok Anda.",
                  },
                  {
                    label: "Tunjangan & Fasilitas",
                    desc: "Mulai dari reimbursement operasional, tunjangan komunikasi, hingga insentif perjalanan (incentive trips) bagi top performer.",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex gap-4 p-4 bg-[#EBF8FE]/50 border border-[#0DB6EA]/15 rounded-xl"
                  >
                    <div className="w-7 h-7 bg-[#0DB6EA] text-white text-[12px] font-extrabold rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <div>
                      <p className="text-[14px] font-bold text-[#00112D] mb-0.5">
                        {item.label}
                      </p>
                      <p className="text-[13px] text-[#00112D]/60 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-5">
                Sistem inilah yang membuat karier sales unik:
                penghasilan Anda tidak dikurung oleh angka yang
                kaku, melainkan bertumbuh seiring ketajaman
                strategi dan kerja keras Anda.
              </p>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="text-[22px] font-extrabold text-[#00112D] mt-10 mb-4">
                Realita Gaji dan Skema Komisi Berdasarkan
                Industri
              </h2>
              <p className="mb-6">
                Besaran komisi dan total pendapatan sangat
                ditentukan oleh sektor industri serta jenis
                produk yang Anda jual. Berikut adalah gambaran
                nyata perbedaannya di lapangan:
              </p>
              <div className="space-y-4">
                {INDUSTRY_CARDS.map((card) => (
                  <div
                    key={card.num}
                    className="border border-[#00112D]/8 rounded-2xl overflow-hidden"
                  >
                    <div className="flex items-center gap-3 px-5 py-3.5 bg-[#F4F6F9]">
                      <span className="text-[11px] font-extrabold text-[#0DB6EA] bg-[#EBF8FE] border border-[#0DB6EA]/20 px-2.5 py-1 rounded-full">
                        {card.num}
                      </span>
                      <h3 className="text-[14px] font-extrabold text-[#00112D]">
                        {card.title}
                      </h3>
                    </div>
                    <div className="px-5 py-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <p className="text-[10px] font-bold text-[#00112D]/35 uppercase tracking-wider mb-1">
                          Karakteristik Produk
                        </p>
                        <p className="text-[13px] text-[#00112D]/60 leading-snug">
                          {card.product}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-[#00112D]/35 uppercase tracking-wider mb-1">
                          Gaji Pokok (Junior)
                        </p>
                        <p className="text-[13px] text-[#00112D]/60 leading-snug">
                          {card.base}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-[#00112D]/35 uppercase tracking-wider mb-1">
                          Skema Komisi
                        </p>
                        <p className="text-[13px] text-[#00112D]/60 leading-snug">
                          {card.commission}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-[#00112D]/35 uppercase tracking-wider mb-1">
                          Total Potensi (Junior)
                        </p>
                        <p className="text-[13px] font-bold text-[#0DB6EA] leading-snug">
                          {card.total}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="text-[22px] font-extrabold text-[#00112D] mt-10 mb-4">
                Rincian Lonjakan Pendapatan dari Level Pemula
                hingga Pucuk Pimpinan
              </h2>
              <p className="mb-6">
                Seiring bertambahnya pengalaman dan portofolio
                klien yang dipegang, struktur pendapatan seorang
                sales akan bergeser dari ketergantungan pada UMK
                menuju dominasi komisi dan bonus korporasi:
              </p>
              <div className="space-y-3">
                {SALARY_LEVELS.map((lvl, i) => (
                  <div
                    key={i}
                    className="flex gap-4 items-start p-4 border border-[#00112D]/8 rounded-xl hover:border-[#0DB6EA]/20 hover:bg-[#EBF8FE]/20 transition-all"
                  >
                    <div className="flex flex-col items-center pt-1">
                      <div className="w-2 h-2 rounded-full bg-[#0DB6EA] flex-shrink-0" />
                      {i < SALARY_LEVELS.length - 1 && (
                        <div className="w-px flex-1 bg-[#0DB6EA]/20 mt-1 min-h-[32px]" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-baseline gap-2 mb-1">
                        <span className="text-[14px] font-extrabold text-[#00112D]">
                          {lvl.level}
                        </span>
                        <span className="text-[11px] font-semibold text-[#00112D]/35 bg-[#F4F6F9] px-2 py-0.5 rounded-full">
                          {lvl.exp}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-4 text-[12px] mb-1">
                        <span className="text-[#00112D]/50">
                          Gaji Pokok:{" "}
                          <span className="font-semibold text-[#00112D]/70">
                            {lvl.base}
                          </span>
                        </span>
                        <span className="text-[#0DB6EA] font-bold">
                          Total: {lvl.total} / bulan
                        </span>
                      </div>
                      <p className="text-[12px] text-[#00112D]/40 italic">
                        {lvl.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="text-[22px] font-extrabold text-[#00112D] mt-10 mb-4">
                Tips untuk Jobseeker: Cara Menilai Tawaran Gaji
                Sales
              </h2>
              <p className="mb-4">
                Bekerja di dunia sales menawarkan kebebasan
                finansial berkat sistem komisi, namun realitas
                di lapangan membuktikan bahwa titik awal banyak
                tenaga pemula berpijak pada angka UMK.
              </p>
              <p className="mb-5">
                Bagi Anda yang sedang melamar kerja, jangan
                langsung berkecil hati jika melihat angka base
                salary yang ditawarkan setara UMK. Jadikan sesi
                wawancara sebagai ruang dialog yang kritis
                dengan menanyakan beberapa hal penting berikut:
              </p>
              <div className="space-y-3">
                {[
                  '"Bagaimana historis pencapaian target tim sales di sini? Berapa persen anggota tim yang secara konsisten berhasil mencairkan komisinya setiap bulan?"',
                  '"Apakah skema komisi di industri ini menerapkan batas maksimal (capped) atau tanpa batas (uncapped)?"',
                  '"Apa komponen utama yang dihitung dalam komisi—apakah persentase nilai kontrak, volume penjualan, atau pencapaian target laba?"',
                ].map((q, i) => (
                  <blockquote
                    key={i}
                    className="border-l-4 border-[#0DB6EA] pl-4 py-2 bg-[#EBF8FE]/30 rounded-r-xl"
                  >
                    <p className="text-[14px] text-[#00112D]/70 italic leading-relaxed">
                      {q}
                    </p>
                  </blockquote>
                ))}
              </div>
              <p className="mt-5">
                Dengan pemahaman yang realistis ini, Anda tidak
                akan terjebak pada asumsi instan, melainkan
                melihat karier sales sebagai batu loncatan yang
                kokoh—di mana fondasi UMK didorong naik secara
                drastis melalui kerja keras dan ketajaman
                strategi Anda sendiri.
              </p>
            </div>

            {/* CTA */}
            <div
              className="mt-10 rounded-2xl p-8 text-center"
              style={{
                background:
                  "linear-gradient(135deg, #00112D 0%, #012d5a 100%)",
              }}
            >
              <h3 className="text-[22px] font-extrabold text-white mb-2">
                Siap Naik Level dalam Karier Sales?
              </h3>
              <p className="text-[14px] text-white/55 mb-6">
                Temukan peluang kerja yang sesuai dengan
                pengalaman dan skill sales Anda.
              </p>
              <button
                onClick={() => onApply(JOBS[0])}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0DB6EA] text-white font-bold text-[15px] rounded-xl hover:bg-[#0aa3d4] transition-colors shadow-md"
              >
                Daftar Talent Pool Sales{" "}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>

          {/* Desktop TOC sidebar */}
          <aside className="hidden lg:block w-[240px] flex-shrink-0">
            <div className="sticky top-[88px]">
              <div className="bg-[#F4F6F9] rounded-2xl p-5">
                <p className="text-[11px] font-bold text-[#00112D]/40 uppercase tracking-wider mb-4">
                  Daftar Isi
                </p>
                <ol className="space-y-3">
                  {TOC_ITEMS.map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-2.5 text-[13px] text-[#00112D]/60 leading-snug"
                    >
                      <span className="text-[#0DB6EA] font-bold flex-shrink-0">
                        {i + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="mt-4 p-4 bg-[#EBF8FE] border border-[#0DB6EA]/20 rounded-2xl text-center">
                <p className="text-[12px] font-bold text-[#00112D] mb-1">
                  Lowongan Sales Terbaru
                </p>
                <p className="text-[11px] text-[#00112D]/50 mb-3 leading-snug">
                  19 posisi tersedia di berbagai kota
                </p>
                <button
                  onClick={onBack}
                  className="w-full py-2 bg-[#0DB6EA] text-white text-[12px] font-bold rounded-xl hover:bg-[#0aa3d4] transition-colors"
                >
                  Lihat Lowongan →
                </button>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Articles */}
        <div className="mt-14 pt-10 border-t border-[#00112D]/8">
          <h3 className="text-[20px] font-extrabold text-[#00112D] mb-6">
            Insight Sales Lainnya
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {ARTICLE_RELATED.map((a, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-[#00112D]/8 overflow-hidden hover:shadow-md hover:border-[#0DB6EA]/20 transition-all group"
              >
                <div className="w-full aspect-[4/3] bg-[#F4F6F9] flex items-center justify-center">
                  <BookOpen className="w-8 h-8 text-[#00112D]/12 group-hover:text-[#0DB6EA]/30 transition-colors" />
                </div>
                <div className="p-4">
                  <span className="text-[10px] font-bold text-[#0DB6EA] uppercase tracking-widest">
                    {a.tag}
                  </span>
                  <p className="text-[13px] font-semibold text-[#00112D] mt-1.5 leading-snug">
                    {a.title}
                  </p>
                  <p className="text-[12px] text-[#00112D]/45 mt-1 leading-relaxed">
                    {a.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-14 bg-[#00112D] text-white py-10 px-6 border-t border-white/8">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ImageWithFallback
              src={logoLight}
              alt="Safe Hire"
              className="h-8 w-auto"
            />
            <span className="text-white/20 text-[11px]">
              © 2025 Safe Hire by SafelogAI
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-5 text-[12px]">
            <a
              href="#"
              className="text-white/35 hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-white/35 hover:text-white transition-colors"
            >
              Syarat & Ketentuan
            </a>
            <button
              onClick={onSwitchPage}
              className="text-white/35 hover:text-white transition-colors"
            >
              Untuk Perusahaan →
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─── CANDIDATE PAGE ───────────────────────────────────────────────────────────

function CandidatePage({
  onSwitchPage,
}: {
  onSwitchPage: () => void;
}) {
  const [locationSearch, setLocationSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState("");
  const [areaFilter, setAreaFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [industryFilter, setIndustryFilter] = useState("");
  const [selectedJob, setSelectedJob] = useState<Job | null>(
    null,
  );
  const [applyJob, setApplyJob] = useState<Job | null>(null);
  const [mobileShowDetail, setMobileShowDetail] =
    useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [articleOpen, setArticleOpen] = useState(0);
  const detailRef = useRef<HTMLDivElement>(null);

  const closeArticle = () => {
    setArticleOpen(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (articleOpen > 0) {
    const ArticleComponents = [
      ArticlePage,
      ArticlePage2,
      ArticlePage3,
    ];
    const ActiveArticle = ArticleComponents[articleOpen - 1];
    return (
      <>
        <ActiveArticle
          onBack={closeArticle}
          onSwitchPage={onSwitchPage}
          onApply={(job) => setApplyJob(job)}
        />
        {applyJob && (
          <ApplicationFormModal
            job={applyJob}
            onClose={() => setApplyJob(null)}
          />
        )}
      </>
    );
  }

  const filteredJobs = JOBS.filter((job) => {
    if (
      locationSearch &&
      !job.location
        .toLowerCase()
        .includes(locationSearch.toLowerCase())
    )
      return false;
    if (levelFilter && job.level !== levelFilter) return false;
    if (areaFilter && !job.location.includes(areaFilter))
      return false;
    if (typeFilter && job.type !== typeFilter) return false;
    if (industryFilter && job.industry !== industryFilter)
      return false;
    return true;
  });

  const hasFilter =
    locationSearch ||
    levelFilter ||
    areaFilter ||
    typeFilter ||
    industryFilter;

  const handleSelectJob = (job: Job) => {
    setSelectedJob(job);
    setMobileShowDetail(true);
  };

  const insightArticles = [
    {
      tag: "Insight Industri Sales",
      title:
        "Bongkar Gaji Sales di Indonesia: Realita, Skema Komisi, hingga Potensi Pendapatan Riil",
      desc: "Struktur pendapatan seorang sales sangat bervariasi—mulai dari titik pijak UMK hingga paket kompensasi ratusan juta rupiah.",
      cover: ARTICLE_COVER,
    },
    {
      tag: "Tips Karier Sales",
      title:
        "Karier Tech Sales vs. FMCG Sales: Mana yang Cocok untuk Kepribadian Anda?",
      desc: "Perbandingan mendalam dua jalur karier sales paling populer di Indonesia berdasarkan dinamika kerja dan kepribadian.",
      cover: ARTICLE2_COVER,
    },
    {
      tag: "Tips Karier Sales",
      title:
        "7 Hard Skills dan Soft Skills Wajib di CV Sales agar Lolos ATS",
      desc: "Keterampilan teknis dan insani yang harus ada di CV Anda agar lolos seleksi otomatis ATS.",
      cover: ARTICLE3_COVER,
    },
  ];

  const FilterPill = ({
    label,
    value,
    onChange,
    options,
  }: {
    label: string;
    value: string;
    onChange: (v: string) => void;
    options: string[];
  }) => (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`appearance-none pl-3 pr-6 py-1.5 text-[12px] font-medium border rounded-full cursor-pointer outline-none bg-white transition-colors ${value ? "border-[#0DB6EA] text-[#0DB6EA] bg-[#EBF8FE]" : "border-[#00112D]/15 text-[#00112D]/60 hover:border-[#0DB6EA]/40"}`}
      >
        <option value="">{label}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 text-current pointer-events-none opacity-50" />
    </div>
  );

  return (
    <div>
      {/* Anti-scam banner */}
      <div className="bg-[#00112D] text-center py-2.5 px-4 text-[12px] font-medium text-white/65">
        <span className="text-[#0DB6EA] font-bold">
          ✓ Rekrutmen Resmi Safe Hire
        </span>
        {" — "}Proses 100% gratis untuk kandidat.{" "}
        <a
          href="#trust"
          className="underline underline-offset-2 text-white/45 hover:text-white/70 transition-colors"
        >
          Hindari penipuan rekrutmen →
        </a>
      </div>

      {/* Navbar */}
      <header className={`${navSurface} sticky top-0 z-40`}>
        <div className="max-w-[1200px] mx-auto px-6 h-[68px] flex items-center justify-between gap-4">
          <ImageWithFallback
            src={logoLight}
            alt="Safe Hire"
            className="h-8 w-auto"
          />
          <NavShuttle className="hidden md:flex items-center gap-3">
            <a href="?page=loker" className="inline-flex min-h-11 items-center rounded px-2 text-sm font-semibold">Loker</a>
            <PageSwitcher
              page="candidate"
              onSwitch={onSwitchPage}
            />
            <button
              onClick={() => setApplyJob(JOBS[0])}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-[#00112D] text-[13px] font-semibold rounded-xl border border-[#00112D]/15 hover:border-[#0DB6EA]/40 hover:text-[#0DB6EA] transition-colors"
            >
              Daftar Talent Pool
            </button>
          </NavShuttle>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#00112D] rounded-xl hover:bg-[#F4F6F9] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden px-6 pb-5 border-t border-[#00112D]/6 flex flex-col gap-3">
            <a href="?page=loker" className="inline-flex min-h-11 items-center rounded text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006394]">Loker</a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onSwitchPage();
              }}
              className="flex items-center gap-2 text-[14px] font-semibold text-[#00112D]/70 py-1"
            >
              <Users className="w-4 h-4 text-[#0DB6EA]" /> I'm
              an Employer →
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setApplyJob(JOBS[0]);
              }}
              className="py-3 bg-[#0DB6EA] text-white text-[14px] font-semibold rounded-xl"
            >
              Daftar Talent Pool
            </button>
          </div>
        )}
      </header>

      <main>
        {/* ── Hero / Search ── */}
        <section
          className="relative overflow-hidden min-h-[480px] flex flex-col justify-center px-6 py-16"
          style={{
            background:
              "linear-gradient(150deg, #00112D 0%, #012d5a 55%, #0891b2 100%)",
          }}
        >
          {/* Grid dot pattern overlay */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(13,182,234,0.18) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />

          {/* Glow orbs */}
          <div
            className="pointer-events-none absolute top-[-80px] right-[-80px] w-[500px] h-[500px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(13,182,234,0.22) 0%, transparent 65%)",
            }}
          />
          <div
            className="pointer-events-none absolute bottom-[-60px] left-[10%] w-[380px] h-[380px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(13,182,234,0.12) 0%, transparent 65%)",
            }}
          />
          <div
            className="pointer-events-none absolute top-[30%] left-[-60px] w-[260px] h-[260px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)",
            }}
          />

          {/* Floating job tag chips (decorative) */}

          {/* Center content */}
          <div className="relative z-10 max-w-[820px] mx-auto text-center">
            {/* Live badge */}
            <div className="flex justify-center mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 border border-white/20 rounded-full text-[12px] font-bold text-white/85 backdrop-blur-sm tracking-wide">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0DB6EA] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0DB6EA]" />
                </span>
                {JOBS.length} Lowongan Sales Aktif
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-[38px] sm:text-[52px] font-extrabold leading-[1.1] tracking-tight text-white mb-4">
              Karier Sales Terbaik-mu
              <br />
              <span className="relative inline-block">
                <span className="relative z-10 text-[#0DB6EA]">
                  Dimulai dari Sini
                </span>
                <span
                  className="absolute bottom-1 left-0 right-0 h-[6px] rounded-full opacity-30"
                  style={{
                    background:
                      "linear-gradient(90deg, #0DB6EA, transparent)",
                  }}
                />
              </span>
            </h1>

            <p className="text-white/55 text-[16px] mb-10 max-w-[520px] mx-auto leading-relaxed font-medium">
              Ribuan peluang karier sales dari perusahaan
              terpercaya di seluruh Indonesia — tanpa login,
              langsung lamar.
            </p>

            {/* Search box */}
            <div className="bg-white rounded-2xl shadow-2xl p-3 flex gap-3 max-w-[600px] mx-auto mb-4">
              <div className="flex-1 flex items-center gap-2.5 px-3">
                <MapPin className="w-5 h-5 text-[#0DB6EA] flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Cari berdasarkan kota atau wilayah..."
                  value={locationSearch}
                  onChange={(e) =>
                    setLocationSearch(e.target.value)
                  }
                  className="flex-1 text-[14px] text-[#00112D] placeholder-[#00112D]/35 outline-none bg-transparent py-2"
                />
                {locationSearch && (
                  <button
                    onClick={() => setLocationSearch("")}
                    className="text-[#00112D]/25 hover:text-[#00112D] transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <button className="flex-shrink-0 px-7 py-3 bg-[#0DB6EA] hover:bg-[#0aa3d4] text-white font-bold text-[14px] rounded-xl transition-all shadow-lg hover:scale-[1.02] active:scale-100">
                Cari Kerja
              </button>
            </div>

            {/* Filter pills */}
            <div className="flex flex-wrap justify-center gap-2 items-center">
              {[
                {
                  label: "Level",
                  value: levelFilter,
                  onChange: setLevelFilter,
                  options: LEVELS,
                },
                {
                  label: "Area",
                  value: areaFilter,
                  onChange: setAreaFilter,
                  options: LOCATIONS,
                },
                {
                  label: "Tipe",
                  value: typeFilter,
                  onChange: setTypeFilter,
                  options: ["Full-Time", "Kontrak"],
                },
                {
                  label: "Industri",
                  value: industryFilter,
                  onChange: setIndustryFilter,
                  options: INDUSTRIES,
                },
              ].map(({ label, value, onChange, options }) => (
                <div key={label} className="relative">
                  <select
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className={`appearance-none pl-3 pr-6 py-1.5 text-[12px] font-semibold border rounded-full cursor-pointer outline-none transition-all ${
                      value
                        ? "bg-[#0DB6EA] border-[#0DB6EA] text-white"
                        : "bg-white/12 border-white/25 text-white hover:bg-white/20 backdrop-blur-sm"
                    }`}
                  >
                    <option
                      value=""
                      className="text-[#00112D] bg-white"
                    >
                      {label}
                    </option>
                    {options.map((o) => (
                      <option
                        key={o}
                        value={o}
                        className="text-[#00112D] bg-white"
                      >
                        {o}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 pointer-events-none opacity-60 text-current" />
                </div>
              ))}
              {hasFilter && (
                <button
                  onClick={() => {
                    setLocationSearch("");
                    setLevelFilter("");
                    setAreaFilter("");
                    setTypeFilter("");
                    setIndustryFilter("");
                  }}
                  className="flex items-center gap-1 pl-3 pr-3 py-1.5 text-[12px] font-semibold bg-white/10 border border-white/20 text-white/70 rounded-full hover:bg-white/20 transition-colors backdrop-blur-sm"
                >
                  <X className="w-3 h-3" /> Reset
                </button>
              )}
            </div>

            {/* Stats row */}
            <div className="mt-10 flex items-center justify-center gap-8 flex-wrap">
              {[
                { val: "100%", label: "Gratis untuk Kandidat" },
              ].map((s) => (
                <div key={s.val} className="text-center">
                  <p className="text-[22px] font-extrabold text-white leading-none">
                    {s.val}
                  </p>
                  <p className="text-[11px] text-white/45 font-medium mt-1">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Job Split Layout ── */}
        <section className="px-6 py-10 bg-white">
          <div className="max-w-[1200px] mx-auto">
            <p className="text-[13px] text-[#00112D]/40 font-medium mb-4">
              {filteredJobs.length} lowongan aktif
              {hasFilter ? " — difilter" : ""}
            </p>

            <div className="border border-[#00112D]/8 rounded-2xl overflow-hidden shadow-sm flex flex-col md:flex-row min-h-[600px]">
              {/* LEFT: Job list — hidden on mobile when detail is open */}
              <div
                className={`md:w-[390px] md:flex-shrink-0 border-b md:border-b-0 md:border-r border-[#00112D]/8 overflow-y-auto md:max-h-[700px] ${mobileShowDetail ? "hidden md:block" : "block"}`}
              >
                {filteredJobs.length === 0 ? (
                  <div className="p-8 text-center">
                    <Search className="w-8 h-8 text-[#00112D]/15 mx-auto mb-3" />
                    <p className="text-[14px] font-semibold text-[#00112D]/35">
                      Tidak ada lowongan ditemukan
                    </p>
                    <p className="text-[12px] text-[#00112D]/25 mt-1">
                      Coba ubah filter pencarian
                    </p>
                  </div>
                ) : (
                  filteredJobs.map((job) => (
                    <div
                      key={job.id}
                      onClick={() => handleSelectJob(job)}
                      className={`p-5 border-b border-[#00112D]/6 cursor-pointer transition-colors last:border-0 ${
                        selectedJob?.id === job.id
                          ? "bg-[#EBF8FE]/60 border-l-[3px] border-l-[#0DB6EA]"
                          : "hover:bg-[#F4F6F9]/70"
                      }`}
                    >
                      <h3 className="text-[14px] font-bold text-[#00112D] leading-snug mb-2">
                        {job.title}
                      </h3>
                      <div className="flex items-center gap-2 mb-3 flex-wrap">
                        <span className="flex items-center gap-1 text-[11px] text-[#00112D]/45 font-medium">
                          <MapPin className="w-3 h-3" />{" "}
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1 text-[10px] font-bold text-[#0DB6EA] bg-[#EBF8FE] px-2 py-0.5 rounded-md">
                          <Briefcase className="w-3 h-3" />{" "}
                          {job.type}
                        </span>
                      </div>
                      <ul className="space-y-1 mb-4">
                        {job.responsibilities
                          .slice(0, 3)
                          .map((r, i) => (
                            <li
                              key={i}
                              className="text-[12px] text-[#00112D]/50 flex items-start gap-1.5 leading-relaxed"
                            >
                              <span className="text-[#00112D]/25 mt-0.5 flex-shrink-0">
                                •
                              </span>
                              {r}
                            </li>
                          ))}
                      </ul>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectJob(job);
                        }}
                        className="w-full py-2 text-[12px] font-semibold text-white bg-[#0DB6EA] rounded-xl hover:bg-[#0aa3d4] transition-colors"
                      >
                        Lihat Detail →
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* RIGHT: Job detail panel */}
              <div
                className={`flex-1 overflow-y-auto md:max-h-[700px] ${mobileShowDetail ? "block" : "hidden md:block"}`}
                ref={detailRef}
              >
                {!selectedJob ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-12 min-h-[400px]">
                    <div className="w-16 h-16 bg-[#F4F6F9] rounded-2xl flex items-center justify-center mb-4">
                      <ArrowLeft className="w-6 h-6 text-[#00112D]/20" />
                    </div>
                    <p className="text-[15px] font-semibold text-[#00112D]/30">
                      ← Pilih lowongan kerja
                    </p>
                    <p className="text-[13px] text-[#00112D]/20 mt-1">
                      Tampilkan detail di sini
                    </p>
                  </div>
                ) : (
                  <div className="p-8">
                    {/* Mobile back button */}
                    <button
                      onClick={() => {
                        setMobileShowDetail(false);
                        setSelectedJob(null);
                      }}
                      className="md:hidden flex items-center gap-1.5 text-[12px] font-semibold text-[#0DB6EA] mb-5 hover:text-[#0aa3d4] transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" /> Kembali
                      ke daftar
                    </button>

                    <p className="text-[12px] text-[#00112D]/30 mb-3 hidden md:block">
                      ← Pilih lowongan kerja
                    </p>

                    <h2 className="text-[22px] font-extrabold text-[#00112D] leading-tight mb-3">
                      {selectedJob.title}
                    </h2>
                    <div className="flex items-center gap-3 flex-wrap mb-6">
                      <span className="flex items-center gap-1.5 text-[12px] text-[#00112D]/50 font-medium">
                        <MapPin className="w-3.5 h-3.5" />{" "}
                        {selectedJob.location}
                      </span>
                      <span className="flex items-center gap-1.5 text-[11px] font-bold text-[#0DB6EA] bg-[#EBF8FE] px-2.5 py-1 rounded-lg">
                        <Briefcase className="w-3 h-3" />{" "}
                        {selectedJob.type}
                      </span>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h4 className="text-[13px] font-bold text-[#00112D] mb-2">
                          Tentang Klien Kami
                        </h4>
                        <p className="text-[13px] text-[#00112D]/55 leading-relaxed">
                          {clientAbout[selectedJob.industry] ||
                            "Klien kami merupakan perusahaan terkemuka yang beroperasi di berbagai wilayah Indonesia, berkomitmen menghadirkan solusi terbaik bagi mitra dan pelanggannya."}
                        </p>
                      </div>

                      {selectedJob.salary && (
                        <div className="flex flex-col gap-3">
                          <div className="flex items-center gap-3 bg-[#EBF8FE]/60 border border-[#0DB6EA]/15 rounded-xl px-4 py-3">
                            <span className="text-[11px] font-bold text-[#00112D]/40 uppercase tracking-wider flex-shrink-0">
                              Range Gaji
                            </span>
                            <span className="text-[13px] font-extrabold text-[#0DB6EA]">
                              {selectedJob.salary}
                            </span>
                          </div>
                          {selectedJob.benefits && (
                            <div>
                              <p className="text-[11px] font-bold text-[#00112D]/40 uppercase tracking-wider mb-2">
                                Benefit
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {selectedJob.benefits.map(
                                  (b) => (
                                    <span
                                      key={b}
                                      className="text-[11px] font-medium text-[#00112D]/60 bg-[#F4F6F9] border border-[#00112D]/8 px-2.5 py-1 rounded-lg"
                                    >
                                      {b}
                                    </span>
                                  ),
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      <div>
                        <h4 className="text-[13px] font-bold text-[#00112D] mb-2">
                          Deskripsi Pekerjaan
                        </h4>
                        <ul className="space-y-2">
                          {selectedJob.responsibilities.map(
                            (r, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-[13px] text-[#00112D]/55 leading-relaxed"
                              >
                                <span className="text-[#00112D]/25 mt-0.5 flex-shrink-0">
                                  •
                                </span>
                                {r}
                              </li>
                            ),
                          )}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-[13px] font-bold text-[#00112D] mb-2">
                          Kriteria Utama
                        </h4>
                        <ul className="space-y-2">
                          {selectedJob.requirements.map(
                            (r, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-[13px] text-[#00112D]/55 leading-relaxed"
                              >
                                <span className="text-[#00112D]/25 mt-0.5 flex-shrink-0">
                                  •
                                </span>
                                {r}
                              </li>
                            ),
                          )}
                        </ul>
                      </div>

                      <div className="flex items-center gap-2 py-3 border-t border-[#00112D]/6">
                        <span className="text-[11px] font-semibold text-[#00112D]/35">
                          Job Reference :
                        </span>
                        <span className="text-[11px] font-bold text-[#00112D]/50 font-mono">
                          {selectedJob.clientTag}
                        </span>
                      </div>

                      <button
                        onClick={() => setApplyJob(selectedJob)}
                        className="w-full py-4 bg-[#0DB6EA] text-white font-extrabold text-[15px] rounded-xl hover:bg-[#0aa3d4] transition-colors shadow-md tracking-wide"
                      >
                        LAMAR SEKARANG
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ── Talent Pool CTA ── */}
        <section className="py-16 px-6 bg-white border-t border-[#00112D]/6">
          <div className="max-w-[680px] mx-auto text-center">
            <h2 className="text-2xl lg:text-[30px] font-extrabold text-[#00112D] mb-3">
              Belum Menemukan Posisi yang Cocok?
            </h2>
            <p className="text-[#00112D]/50 text-[14px] mb-7 max-w-[440px] mx-auto leading-relaxed">
              Daftarkan dirimu ke Talent Pool Sales Indonesia
              kami. Kami akan menghubungimu saat ada posisi yang
              sesuai.
            </p>
            <button
              onClick={() => setApplyJob(JOBS[0])}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#0DB6EA] text-white font-bold text-[15px] rounded-xl hover:bg-[#0aa3d4] transition-colors shadow-md"
            >
              Join Talent Pool Sales
            </button>
          </div>
        </section>

        {/* ── Insight Sales ── */}
        <section className="py-14 px-6 bg-white border-t border-[#00112D]/6">
          <div className="max-w-[1200px] mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-[22px] font-extrabold text-[#00112D]">
                Insight Sales Kami
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {insightArticles.map((article, i) => (
                <div
                  key={i}
                  onClick={() => {
                    setArticleOpen(i + 1);
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    });
                  }}
                  className="bg-white rounded-xl border border-[#00112D]/8 overflow-hidden hover:shadow-md hover:border-[#0DB6EA]/20 transition-all cursor-pointer group"
                >
                  <div className="w-full aspect-[4/3] bg-[#F4F6F9] relative overflow-hidden">
                    <img
                      src={article.cover}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-[10px] font-bold text-[#0DB6EA] uppercase tracking-widest">
                      {article.tag}
                    </span>
                    <p className="text-[13px] font-semibold text-[#00112D] mt-1.5 leading-snug">
                      {article.title}
                    </p>
                    <p className="text-[12px] text-[#00112D]/45 mt-1.5 leading-relaxed">
                      {article.desc}
                    </p>
                    <span className="inline-flex items-center gap-1 mt-2.5 text-[12px] font-semibold text-[#0DB6EA]">
                      Baca artikel{" "}
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Trust / Anti-Scam ── */}
        <section id="trust" className="bg-[#00112D] py-14 px-6">
          <div className="max-w-[800px] mx-auto">
            <div className="flex items-start gap-4 bg-amber-400/10 border border-amber-400/20 rounded-2xl px-6 py-5 mb-8">
              <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-[15px] font-bold text-white mb-1">
                  Awas Penipuan Rekrutmen
                </h3>
                <p className="text-[13px] text-white/50 leading-relaxed">
                  Safe Hire{" "}
                  <strong className="text-white/75">
                    tidak pernah meminta biaya apapun
                  </strong>{" "}
                  dari kandidat — baik pendaftaran,
                  administrasi, seragam, maupun pelatihan. Jika
                  ada pihak yang mengatasnamakan Safe Hire dan
                  meminta biaya, segera laporkan.
                </p>
                <a
                  href="https://wa.me/628110000000"
                  className="inline-flex items-center gap-1.5 mt-3 text-[12px] font-semibold text-amber-400 hover:text-amber-300 transition-colors"
                >
                  Laporkan ke Tim Kami{" "}
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  icon: (
                    <CheckCircle2 className="w-5 h-5 text-[#0DB6EA]" />
                  ),
                  title: "100% Gratis",
                  desc: "Tidak ada biaya apapun untuk kandidat",
                },
                {
                  icon: (
                    <Shield className="w-5 h-5 text-[#0DB6EA]" />
                  ),
                  title: "Data Aman",
                  desc: "Hanya digunakan untuk proses rekrutmen",
                },
                {
                  icon: (
                    <BadgeCheck className="w-5 h-5 text-[#0DB6EA]" />
                  ),
                  title: "Klien Terverifikasi",
                  desc: "Semua klien adalah perusahaan resmi",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 bg-white/6 rounded-xl p-4 border border-white/10"
                >
                  <div className="w-9 h-9 bg-[#0DB6EA]/15 rounded-lg flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[13px] font-bold text-white">
                      {item.title}
                    </p>
                    <p className="text-[12px] text-white/40 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#00112D] text-white py-10 px-6 border-t border-white/8">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ImageWithFallback
              src={logoLight}
              alt="Safe Hire"
              className="h-8 w-auto"
            />
            <span className="text-white/20 text-[11px]">
              © 2025 Safe Hire by SafelogAI
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-5 text-[12px]">
            <a
              href="#"
              className="text-white/35 hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-white/35 hover:text-white transition-colors"
            >
              Syarat & Ketentuan
            </a>
            <button
              onClick={onSwitchPage}
              className="text-white/35 hover:text-white transition-colors"
            >
              Untuk Perusahaan →
            </button>
          </div>
        </div>
      </footer>

      {/* Application Form Modal */}
      {applyJob && (
        <ApplicationFormModal
          job={applyJob}
          onClose={() => setApplyJob(null)}
        />
      )}
    </div>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────

function LokerRoute() {
  const [article, setArticle] = useState<number | null>(null);
  const [application, setApplication] = useState<Job | "talent" | null>(null);
  const articleScroll = useRef(0);
  const ActiveArticle = article === null ? null : [ArticlePage, ArticlePage2, ArticlePage3][article];

  return <>
    <div hidden={article !== null}>
      <LokerPage
        jobs={JOBS}
        onApply={setApplication}
        onTalent={() => setApplication("talent")}
        onArticle={(index) => {
          articleScroll.current = window.scrollY;
          setArticle(index);
          requestAnimationFrame(() => window.scrollTo(0, 0));
        }}
      />
    </div>
    {ActiveArticle && <ActiveArticle
      onApply={setApplication}
      onSwitchPage={() => window.location.assign("?page=employer")}
      onBack={() => {
        setArticle(null);
        requestAnimationFrame(() => {
          window.scrollTo(0, articleScroll.current);
          if (article !== null) document.getElementById(`loker-article-${article}`)?.focus({ preventScroll: true });
        });
      }}
    />}
    {application && <ApplicationFormModal
      job={application === "talent" ? { ...JOBS[0], title: "" } : application}
      onClose={() => setApplication(null)}
      preview
      talentPool={application === "talent"}
    />}
  </>;
}

export default function App() {
  const route = new URLSearchParams(window.location.search).get("page");
  const [page, setPage] = useState<Page>(route === "candidate" ? "candidate" : "employer");

  useEffect(() => {
    if (route === "loker") return;
    const anchor = document.getElementById(window.location.hash.slice(1));
    if (anchor) window.scrollTo(0, Math.max(0, anchor.getBoundingClientRect().top + window.scrollY - 72));
    else window.scrollTo(0, 0);
  }, [page, route]);

  return (
    <div className="font-[Plus_Jakarta_Sans,sans-serif] bg-white text-[#00112D] antialiased">
      {route === "loker" ? <LokerRoute /> : page === "employer" ? (
        <EmployerPage
          onSwitchPage={() => setPage("candidate")}
        />
      ) : (
        <CandidatePage
          onSwitchPage={() => setPage("employer")}
        />
      )}
    </div>
  );
}
