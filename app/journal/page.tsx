import React, { cache } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PageTitle from "@/components/checkout/PageTitle";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JournalCard, { type JournalSummary } from "@/components/content/JournalCard";
import { API_ORIGIN, INDEXING_ALLOWED } from "@/lib/site";
import { buildMetadata, notFoundMetadata, truncateAtWord } from "@/lib/seo";

export const dynamic = "force-dynamic";

interface JournalPageProps {
  searchParams: Promise<{ category?: string; page?: string }>;
}

const JOURNAL_PATH = "/journal";
const JOURNAL_TITLE = "The Saffron Journal | Stories & Craft Notes";
const JOURNAL_DESCRIPTION =
  "Stories of Rajasthani craftsmanship, styling, generational embroidery arts, and behind-the-scenes craft chronicles.";

// Self-canonical for each category and page view: /journal, /journal?category=X, /journal?page=N (N > 1).
// The page number is read the way the API reads it, so the canonical names the page that is actually shown.
function journalPath(category?: string, page?: string): string {
  const parts: string[] = [];
  const cat = typeof category === "string" ? category.trim() : "";
  if (cat) parts.push(`category=${encodeURIComponent(cat)}`);
  const n = parseInt(String(page ?? ""), 10);
  if (n > 1) parts.push(`page=${n}`);
  return parts.length ? `${JOURNAL_PATH}?${parts.join("&")}` : JOURNAL_PATH;
}

interface JournalListing {
  articles: JournalSummary[];
  categories: string[];
  totalPages: number;
  currentPage: number;
}

// One page of the journal (one call per request, shared by the metadata and the page). null when the API fails.
const loadJournal = cache(async (category: string, page: string): Promise<JournalListing | null> => {
  const query = new URLSearchParams({ limit: "9" });
  if (category) query.set("category", category);
  if (page) query.set("page", page);
  try {
    const res = await fetch(`${API_ORIGIN}/api/v1/journal?${query}`, { next: { revalidate: 300 } });
    if (!res.ok) return null;
    const body = await res.json();
    return {
      articles: body.items ?? [],
      categories: body.categories ?? [],
      totalPages: body.pagination?.totalPages || 1,
      currentPage: body.pagination?.page || 1,
    };
  } catch {
    return null;
  }
});

// The same rule as /collections: an unknown category, or a page past the last one, does not exist and answers with a
// real 404. When the API fails nothing is known, so the page is shown as usual.
function journalMissing(listing: JournalListing | null, category?: string, page?: string): boolean {
  if (listing === null) return false;
  const cat = typeof category === "string" ? category.trim().toLowerCase() : "";
  const requested = parseInt(String(page ?? ""), 10);
  const unknownCategory = cat !== "" && !listing.categories.some((c) => c.toLowerCase() === cat);
  const pastLastPage = requested > 1 && requested > listing.totalPages;
  // With no stories at all there are no categories either; that is the empty journal below, not a missing page.
  return listing.articles.length > 0 && (unknownCategory || pastLastPage);
}

export async function generateMetadata({ searchParams }: JournalPageProps): Promise<Metadata> {
  const { category, page } = await searchParams;
  const listing = await loadJournal(String(category ?? ""), String(page ?? ""));
  if (journalMissing(listing, category, page)) return notFoundMetadata();

  // Until the first story is published the journal has nothing to read, so it stays out of the index (the sitemap
  // also leaves it out until then).
  const noStories = listing !== null && listing.articles.length === 0;
  if (noStories) {
    return {
      ...buildMetadata({ title: JOURNAL_TITLE, description: JOURNAL_DESCRIPTION, path: JOURNAL_PATH }),
      robots: { index: false, follow: INDEXING_ALLOWED },
    };
  }

  // Category and page views get unique titles so search results never show several identical entries.
  const n = parseInt(String(page ?? ""), 10);
  const paged = n > 1;
  const catName = typeof category === "string" && category.trim() ? category.trim() : null;
  const catLabel = catName ? catName.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) : null;
  const baseTitle = catLabel ? `${catLabel} – The Saffron Journal` : JOURNAL_TITLE;
  const baseDesc = catLabel
    ? truncateAtWord(`${catLabel} stories, craft notes and styling from Saffron Vastra. ${JOURNAL_DESCRIPTION}`, 155)
    : JOURNAL_DESCRIPTION;
  return buildMetadata({
    title: paged ? `${baseTitle} – Page ${n}` : baseTitle,
    description: paged ? truncateAtWord(`Page ${n}. ${baseDesc}`, 155) : baseDesc,
    path: journalPath(category, page),
  });
}

// Page numbers to show: first, last, current and its neighbours, with gaps marked as null.
function pageList(current: number, total: number): (number | null)[] {
  const wanted = new Set([1, total, current - 1, current, current + 1].filter((n) => n >= 1 && n <= total));
  const sorted = [...wanted].sort((a, b) => a - b);
  const out: (number | null)[] = [];
  sorted.forEach((n, i) => {
    if (i > 0 && n - sorted[i - 1] > 1) out.push(null);
    out.push(n);
  });
  return out;
}

export default async function JournalPage({ searchParams }: JournalPageProps) {
  const { category, page } = await searchParams;
  const listing = await loadJournal(String(category ?? ""), String(page ?? ""));
  if (journalMissing(listing, category, page)) notFound();
  const loadFailed = listing === null;
  const articles: JournalSummary[] = listing?.articles ?? [];
  const categories: string[] = listing?.categories ?? [];
  const totalPages = listing?.totalPages ?? 1;
  const currentPage = listing?.currentPage ?? 1;
  const pageHref = (n: number) => {
    const p = new URLSearchParams();
    if (category) p.set("category", category);
    if (n > 1) p.set("page", String(n));
    const q = p.toString();
    return q ? `/journal?${q}` : "/journal";
  };

  const pill = (active: boolean) =>
    `inline-flex items-center min-h-11 md:min-h-10 px-4 rounded-full text-sm font-medium border transition-colors ${
      active ? "bg-primary text-on-primary border-primary" : "bg-surface border-line text-ink hover:border-ink"
    }`;
  const pageBox =
    "inline-flex items-center justify-center w-11 h-11 md:w-10 md:h-10 rounded-[5px] border text-base font-semibold transition-colors";

  return (
    <div className="bg-canvas text-ink">
      <PageTitle title="The Saffron Journal" crumbs={[{ label: "Home", href: "/" }, { label: "Journal" }]}>
        <p className="mt-3 text-sm md:text-base text-ink-secondary max-w-2xl mx-auto">
          Essays on generational textile heritage, styling notes from our Jaipur salon, and quiet reflections on intentional luxury.
        </p>
      </PageTitle>

      <section className="py-10 md:py-20">
        <div className="max-w-[1320px] mx-auto px-4 lg:px-[15px]">
          {categories.length > 0 && (
            <nav aria-label="Journal categories" className="flex flex-wrap justify-center gap-2 mb-8 md:mb-12">
              <Link href="/journal" aria-current={!category ? "page" : undefined} className={pill(!category)}>
                All
              </Link>
              {categories.map((c) => {
                const active = category?.toLowerCase() === c.toLowerCase();
                return (
                  <Link key={c} href={`/journal?category=${encodeURIComponent(c)}`} aria-current={active ? "page" : undefined} className={pill(active)}>
                    {c}
                  </Link>
                );
              })}
            </nav>
          )}

          {loadFailed && (
            <p role="alert" className="text-center text-sm text-error bg-error-bg border border-error-line rounded-lg p-4">
              The journal could not be loaded right now. Please try again in a moment.
            </p>
          )}
          {!loadFailed && articles.length === 0 && (
            <div className="text-center py-12 md:py-16 space-y-4">
              <p className="text-base text-ink-secondary">{category ? "No stories in this category yet." : "No stories yet."}</p>
              {category && (
                <Link href="/journal" className="inline-flex items-center justify-center h-12 px-7 rounded-full bg-primary text-on-primary text-sm md:text-base font-semibold hover:bg-primary-hover transition-colors">
                  View all stories
                </Link>
              )}
            </div>
          )}

          {articles.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-[15px] md:gap-x-[30px] gap-y-[30px] md:gap-y-10">
              {articles.map((article) => (
                <JournalCard key={article.id} article={article} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <nav aria-label="Journal pages" className="mt-10 md:mt-12">
              <ul className="flex flex-wrap items-center justify-center gap-2">
                {currentPage > 1 && (
                  <li>
                    <Link href={pageHref(currentPage - 1)} aria-label="Previous page" className={`${pageBox} border-line text-ink hover:border-ink`}>
                      <ChevronLeft aria-hidden="true" className="w-4 h-4" />
                    </Link>
                  </li>
                )}
                {pageList(currentPage, totalPages).map((n, i) =>
                  n === null ? (
                    <li key={`gap-${i}`} aria-hidden="true" className="px-1 text-ink-muted">
                      …
                    </li>
                  ) : (
                    <li key={n}>
                      <Link
                        href={pageHref(n)}
                        aria-label={`Page ${n}`}
                        aria-current={n === currentPage ? "page" : undefined}
                        className={`${pageBox} ${n === currentPage ? "bg-primary text-on-primary border-primary" : "border-line text-ink hover:border-ink"}`}
                      >
                        {n}
                      </Link>
                    </li>
                  )
                )}
                {currentPage < totalPages && (
                  <li>
                    <Link href={pageHref(currentPage + 1)} aria-label="Next page" className={`${pageBox} border-line text-ink hover:border-ink`}>
                      <ChevronRight aria-hidden="true" className="w-4 h-4" />
                    </Link>
                  </li>
                )}
              </ul>
              <p className="sr-only">
                Page {currentPage} of {totalPages}
              </p>
            </nav>
          )}
        </div>
      </section>
    </div>
  );
}
