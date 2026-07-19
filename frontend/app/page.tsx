import Link from "next/link";
import { Newsreader, Inter, JetBrains_Mono } from "next/font/google";
import { OrgTreeVisual } from "../components/marketing/orgTreeVisual";
import { HowItWorks } from "../components/marketing/howItWorks";
import { FeatureGrid } from "../components/marketing/FeatureGrid";

const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-display" });
const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export default function HomePage() {
  return (
    <div className={`${newsreader.variable} ${inter.variable} ${mono.variable} bg-[#F4F5F1]`}>
      <header className="border-b border-[#DCDED6]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <span className="text-lg font-semibold text-[#16241D]">Eden EMS</span>
          <nav className="flex items-center gap-6">
            <Link href="/login" className="text-sm text-[#5C665F] hover:text-[#16241D]">
              Log in
            </Link>
            <Link
              href="/register"
              className="rounded-md bg-[#2F5D45] px-4 py-2 text-sm font-medium text-white hover:bg-[#284f3b]"
            >
              Register your company
            </Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto grid max-w-5xl items-center gap-12 px-6 py-20 sm:grid-cols-2">
        <div>
          <span className="mb-4 block text-sm text-[#2F5D45]">For teams starting fresh</span>
          <h1
            className="mb-5 text-4xl leading-tight text-[#16241D] sm:text-5xl"
            style={{ fontFamily: "Newsreader, serif" }}
          >
            One registration. Full control of your organization.
          </h1>
          <p className="mb-8 text-base leading-relaxed text-[#5C665F]">
            Register your company and get Super Admin access immediately. Add employees one at a
            time or import your whole roster from a CSV, then decide exactly what each person can
            see and do.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/register"
              className="rounded-md bg-[#2F5D45] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#284f3b]"
            >
              Register your company
            </Link>
            <Link href="/login" className="text-sm font-medium text-[#16241D] hover:underline">
              Log in instead
            </Link>
          </div>
        </div>

        <div className="flex justify-center sm:justify-end">
          <OrgTreeVisual />
        </div>
      </section>

      <HowItWorks />
      <FeatureGrid />

      <footer className="border-t border-[#DCDED6] py-10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 text-sm text-[#5C665F]">
          <span>© {new Date().getFullYear()} Eden EMS</span>
          <div className="flex gap-6">
            <Link href="/login" className="hover:text-[#16241D]">
              Log in
            </Link>
            <Link href="/register" className="hover:text-[#16241D]">
              Register
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}