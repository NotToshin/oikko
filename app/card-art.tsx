import Image from "next/image";
import {
  Activity,
  ArrowUpDown,
  BookOpen,
  Building2,
  CalendarDays,
  ChartPie,
  ClipboardCheck,
  Clock,
  Combine,
  Compass,
  Eye,
  Factory,
  FileChartColumn,
  FilePenLine,
  HandHeart,
  IdCard,
  Laptop,
  Lightbulb,
  LockOpen,
  LogOut,
  Mail,
  MapPin,
  Percent,
  Phone,
  Scale,
  Search,
  ShieldCheck,
  Sprout,
  Tag,
  TriangleAlert,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";
import styles from "./card-art.module.css";

// One optimized image per page. Positions are zero-based, left to right.
const sheets = {
  investments: { columns: 3, rows: 2, width: 1536, height: 1024 },
  values: { columns: 3, rows: 2, width: 1536, height: 1024 },
  steps: { columns: 2, rows: 4, width: 1254, height: 1254 },
  resources: { columns: 2, rows: 4, width: 1254, height: 1254 },
  contact: { columns: 2, rows: 2, width: 1254, height: 1254 },
};

type Artwork = [keyof typeof sheets, number, LucideIcon];
const artwork: Record<string, Artwork> = {
  "Integrity": ["values", 0, ShieldCheck],
  "Transparency": ["values", 1, Eye],
  "Ethical Investment": ["values", 2, HandHeart],
  "Collective Strength": ["values", 3, Users],
  "Fairness": ["values", 4, Scale],
  "Sustainable Growth": ["values", 5, Sprout],
  "Own Brand Development": ["investments", 0, Tag],
  "Manufacturing & Production": ["investments", 1, Factory],
  "Distribution Networks": ["investments", 2, Truck],
  "Digital Business Platforms": ["investments", 3, Laptop],
  "Entrepreneurial Ventures": ["investments", 4, Lightbulb],
  "Commercial Projects": ["investments", 5, Building2],
  "Submit Your Information": ["steps", 0, FilePenLine],
  "Review Requirements": ["steps", 1, ClipboardCheck],
  "Complete Verification": ["steps", 2, IdCard],
  "Account Activation": ["steps", 3, LockOpen],
  "Fair Profit Sharing": ["steps", 4, ChartPie],
  "Actual Business Performance": ["steps", 5, Activity],
  "No Fixed Interest": ["steps", 6, Percent],
  "Transparent Reporting": ["steps", 7, FileChartColumn],
  "Understanding Collective Investment": ["resources", 0, Combine],
  "Membership & Contributions": ["resources", 1, CalendarDays],
  "Shariah-Oriented Investment": ["resources", 2, BookOpen],
  "Investment Opportunities": ["resources", 3, Compass],
  "Understanding Profits & Losses": ["resources", 4, ArrowUpDown],
  "Risk Awareness": ["resources", 5, TriangleAlert],
  "Financial Transparency": ["resources", 6, Search],
  "Withdrawals & Membership Exit": ["resources", 7, LogOut],
  "Visit Our Office": ["contact", 0, MapPin],
  "Call Our Team": ["contact", 1, Phone],
  "Email Us": ["contact", 2, Mail],
  "Office Hours": ["contact", 3, Clock],
};

export function CardArt({ title }: { title: string }) {
  const entry = artwork[title];
  if (!entry) return <span className="icon" aria-hidden="true" />;
  const [sheet, index, Icon] = entry;
  const { columns, rows, width, height } = sheets[sheet];
  const column = index % columns;
  const row = Math.floor(index / columns);
  const aspect = (width * rows) / (height * columns);
  return (
    <>
      <span className="icon" aria-hidden="true">
        <Icon size={sheet === "contact" ? 24 : 30} />
      </span>
      <span className={styles.space} aria-hidden="true">
        <span className={styles.photo}>
          <Image
            alt=""
            src={`/art/cards/${sheet}.png`}
            width={width}
            height={height}
            sizes={columns === 3 ? "1200px" : "1000px"}
            style={{
              width: `max(${columns * 102}cqw, ${columns * aspect * 102}cqh)`,
              transform: `translate(${(-100 * (column + 0.5)) / columns}%, ${(-100 * (row + 0.5)) / rows}%)`,
            }}
          />
        </span>
      </span>
    </>
  );
}
