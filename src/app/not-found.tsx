import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[75svh] bg-obsidian text-inverse flex items-center pt-28 pb-20">
      <div className="container-arch">
        <div className="max-w-2xl space-y-6">
          <p className="eyebrow text-brand flex items-center gap-3">
            <span className="inline-block w-6 h-[1.5px] bg-brand" />
            <span>Error 404 — Page Not Found</span>
          </p>
          <h1 className="text-[clamp(3rem,8vw,6.5rem)] font-light leading-none tracking-[-0.03em]">
            Uncharted{" "}
            <span className="display-serif italic font-normal text-inverse/90">
              Coordinates.
            </span>
          </h1>
          <p className="text-base text-inverse-muted leading-relaxed max-w-lg">
            The address you requested may have moved or no longer exists.
            Continue exploring Bhosale Patekar Group from our homepage or
            project archive.
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-inverse text-obsidian px-6 py-3.5 text-xs uppercase tracking-[0.12em] font-medium hover:bg-brand hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return Home</span>
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 text-xs uppercase tracking-[0.12em] hover:bg-white/10 transition-colors"
            >
              <span>Browse Projects</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
