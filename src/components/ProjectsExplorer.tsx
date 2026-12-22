"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  allRegions,
  projects,
  type ProjectCategory,
  type ProjectStatus,
  type RegionName,
} from "@/data/projects";

export function ProjectsExplorer({
  region = "all",
  initialStatus = "all",
  initialCategory = "all",
  showStatusTabs = true,
}: {
  region?: RegionName | "all";
  initialStatus?: "all" | ProjectStatus;
  initialCategory?: "all" | ProjectCategory;
  showStatusTabs?: boolean;
}) {
  const [statusFilter, setStatusFilter] = useState<"all" | ProjectStatus>(
    initialStatus,
  );
  const [regionFilter, setRegionFilter] = useState<"all" | RegionName>(region);
  const [categoryFilter, setCategoryFilter] = useState<"all" | ProjectCategory>(
    initialCategory,
  );
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    return {
      all: projects.length,
      ongoing: projects.filter((p) => p.status === "ongoing").length,
      completed: projects.filter((p) => p.status === "completed").length,
      upcoming: projects.filter((p) => p.status === "upcoming").length,
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (regionFilter !== "all" && p.region !== regionFilter) return false;
      if (categoryFilter !== "all" && p.category !== categoryFilter)
        return false;
      if (q) {
        const hay =
          `${p.name} ${p.alternateName || ""} ${p.locationLabel} ${p.locality} ${p.region} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [statusFilter, regionFilter, categoryFilter, query]);

  const [preview, setPreview] = useState("");
  const [limit, show] = useState(8);
  const active = filtered.find((p) => p.slug === preview) || filtered[0];
  return (
    <>
      <div className="filters">
        {showStatusTabs && (
          <div>
            {(["all", "ongoing", "completed", "upcoming"] as const).map((s) => (
              <button
                key={s}
                aria-pressed={s === statusFilter}
                onClick={() => setStatusFilter(s)}
              >
                {s}
                <sup>{counts[s]}</sup>
              </button>
            ))}
          </div>
        )}
        <input
          type="search"
          placeholder="Search name or place"
          aria-label="Search name or place"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          aria-label="Region"
          value={regionFilter}
          onChange={(e) =>
            setRegionFilter(e.target.value as typeof regionFilter)
          }
        >
          <option value="all">All regions</option>
          {allRegions.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
        <select
          aria-label="Category"
          value={categoryFilter}
          onChange={(e) =>
            setCategoryFilter(e.target.value as typeof categoryFilter)
          }
        >
          <option value="all">All uses</option>
          <option value="residential">Residential</option>
          <option value="mixed-use">Mixed-use</option>
          <option value="institutional">Institutional</option>
        </select>
        <button
          onClick={() => {
            show(8);
            setPreview("");
            setQuery("");
            setRegionFilter("all");
            setCategoryFilter("all");
            setStatusFilter(initialStatus);
          }}
        >
          Reset
        </button>
      </div>
      <p role="status" className="eyebrow my-7">
        {filtered.length
          ? filtered.length +
            " " +
            (filtered.length === 1 ? "project" : "projects")
          : "No matches. Try another location or reset the filters."}
      </p>
      {active && (
        <div className="archive">
          <Link className="plate" href={"/projects/" + active.slug}>
            <Image
              key={active.slug}
              alt={active.imageAlt}
              width={473}
              height={550}
              src={active.image}
              sizes="40vw"
            />
            <span>
              {active.name} <ArrowUpRight />
            </span>
          </Link>
          <div>
            {filtered.map((p, i) => (
              <Link
                prefetch={false}
                key={p.slug}
                className={i >= limit ? "entry deferred" : "entry"}
                href={"/projects/" + p.slug}
                onMouseEnter={() => setPreview(p.slug)}
                onFocus={() => setPreview(p.slug)}
              >
                <Image alt="" width={85} height={99} src={p.image} />
                <span>
                  {p.name}
                  <small>
                    {p.locationLabel} · {p.status}
                  </small>
                </span>
                <ArrowUpRight strokeWidth={1} />
              </Link>
            ))}
            {limit < filtered.length && (
              <button
                className="more line-link"
                onClick={() => show((n) => n + 8)}
              >
                Show more projects ({filtered.length - limit})
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
