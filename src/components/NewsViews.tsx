import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight, Search } from 'lucide-react';
import { NEWS_ARTICLES } from '../data/newsArchive';
import type { NewsArticle } from '../data/catalog';
import { formatMalaysianDate, type Language } from '../data/i18n';
import { EditorialPhoto } from './EditorialPhoto';
import { ListToolbar, useListPager } from './ListLimit';

interface NewsViewsProps {
  lang: Language;
  onNavigatePage: (page: string, slug?: string, tab?: string) => void;
}

export function NewsIndexView({ lang, onNavigatePage, articles }: NewsViewsProps & { articles?: NewsArticle[] }) {
  const source = articles && articles.length > 0 ? articles : NEWS_ARTICLES;
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const article of source) {
      counts.set(article.category, (counts.get(article.category) ?? 0) + 1);
    }
    const sorted = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([cat]) => cat);
    return ['All', ...sorted];
  }, [source]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return source.filter((a) => {
      if (category !== 'All' && a.category !== category) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        (a.author ? a.author.toLowerCase().includes(q) : false)
      );
    });
  }, [source, search, category]);

  // Standard list pager (D14); the lead story stays on page one.
  const pager = useListPager(filtered, [search, category]);
  const lead = pager.page === 1 ? pager.items[0] : undefined;
  const rest = pager.page === 1 ? pager.items.slice(1) : pager.items;
  const totalArticles = source.length;

  return (
    <div className="ds-section mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      {/* Editorial Archive Search & Category Segmented Filter Bar */}
      <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label={lang === 'ms' ? 'Cari artikel berita' : 'Search news articles'}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                lang === 'ms'
                  ? `Cari ${totalArticles} laporan kampus...`
                  : `Search all ${totalArticles} institutional dispatches...`
              }
              className="ds-control w-full border border-[var(--border-strong)] bg-[var(--bg-page)] pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)]"
            />
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] tabular-nums text-[var(--text-secondary)]">
            {filtered.length} / {totalArticles} {lang === 'ms' ? 'LAPORAN' : 'DISPATCHES'}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4" role="group" aria-label="Filter archive by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`ds-control border px-3 font-mono text-[11px] uppercase tracking-[0.09em] transition-colors cursor-pointer whitespace-nowrap ${
                category === cat
                  ? 'border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-contrast)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-12 text-center">
          <p className="font-serif text-2xl text-[var(--text-primary)]">
            {lang === 'ms' ? 'Tiada laporan sepadan dengan penapis anda.' : 'No dispatches matched your archive filter.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setCategory('All');
            }}
            className="ds-control mt-5 border border-[var(--text-primary)] px-5 font-mono text-[11px] uppercase tracking-[0.12em] font-medium text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--text-inverse)] cursor-pointer transition-colors"
          >
            {lang === 'ms' ? 'Tetapkan semula arkib' : 'Reset archive filter'}
          </button>
        </div>
      ) : (
        <>
          {/* Tier 1: Editorial Lead Dispatch */}
          {lead && (
            <article className="alfa-folio-card mt-8 grid grid-cols-1 gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-7">
                <EditorialPhoto
                  src={lead.image}
                  alt={lead.imageAlt}
                  caption={lead.imageCaption}
                  ratio="16:9"
                  priority
                />
              </div>
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
                    01 · LEAD DISPATCH · {lead.category}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
                    {formatMalaysianDate(lead.date, lang)}
                    {lead.readTime ? ` · ${lead.readTime}` : ''}
                  </p>
                  <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-normal leading-[1.12] text-[var(--text-primary)] [text-wrap:balance]">
                    <button
                      type="button"
                      onClick={() => onNavigatePage('article', lead.slug)}
                      className="text-left hover:text-[var(--accent)] transition-colors cursor-pointer"
                    >
                      {lead.title}
                    </button>
                  </h2>
                  <p className="mt-3.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {lead.excerpt}
                  </p>
                </div>
                <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                  <button
                    type="button"
                    onClick={() => onNavigatePage('article', lead.slug)}
                    className="ds-control inline-flex items-center gap-2 bg-[var(--accent-solid)] px-4 font-mono text-[11px] uppercase tracking-[0.12em] font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-solid-hover)] cursor-pointer transition-colors"
                  >
                    <span>{lang === 'ms' ? 'Baca laporan penuh' : 'Read full dispatch'}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Tier 2/3: Numbered Archival Index Ledger */}
          <div
            id="news-results"
            className="mt-8 divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
          >
            {rest.map((article, idx) => {
              const offset = pager.page === 1 ? 1 : 0;
              const num = String(pager.from + idx + offset).padStart(2, '0');
              return (
                <article
                  key={article.slug}
                  className="grid grid-cols-1 gap-2 px-5 py-4 hover:bg-[var(--bg-surface-alt)] transition-colors sm:grid-cols-12 sm:items-baseline"
                >
                  <div className="flex items-baseline gap-3 text-xs text-[var(--text-secondary)] sm:col-span-3">
                    <span className="font-mono text-[11px] tabular-nums text-[var(--accent)]">{num}</span>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-primary)]">
                        {article.category}
                      </span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span className="font-mono text-[11px] tabular-nums">
                        {formatMalaysianDate(article.date, lang)}
                      </span>
                    </div>
                  </div>
                  <div className="sm:col-span-7">
                    <h3 className="font-serif text-lg sm:text-xl font-normal text-[var(--text-primary)]">
                      <button
                        type="button"
                        onClick={() => onNavigatePage('article', article.slug)}
                        className="text-left hover:text-[var(--accent)] transition-colors cursor-pointer"
                      >
                        {article.title}
                      </button>
                    </h3>
                    <p className="mt-1 text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="sm:col-span-2 sm:text-right">
                    <button
                      type="button"
                      onClick={() => onNavigatePage('article', article.slug)}
                      className="ds-control inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em] font-medium text-[var(--text-primary)] hover:text-[var(--accent)] cursor-pointer"
                    >
                      <span>{lang === 'ms' ? 'Baca' : 'Read'}</span>
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {filtered.length > 0 && (
            <ListToolbar
              lang={lang}
              scrollTargetId="news-results"
              from={pager.from}
              to={pager.to}
              total={pager.total}
              page={pager.page}
              totalPages={pager.totalPages}
              pageSize={pager.pageSize}
              onPageSizeChange={pager.setPageSize}
              onPrev={pager.prev}
              onNext={pager.next}
            />
          )}
        </>
      )}
    </div>
  );
}

export function ArticleDetailView({
  slug,
  lang,
  onNavigatePage,
  article: articleOverride,
}: NewsViewsProps & { slug: string; article?: NewsArticle | null }) {
  const article = articleOverride ?? NEWS_ARTICLES.find((a) => a.slug === slug) ?? NEWS_ARTICLES[0];
  const related = useMemo(
    () => NEWS_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3),
    [article.slug]
  );

  return (
    <div className="ds-section mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[780px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10">
        <button
          type="button"
          onClick={() => onNavigatePage('news')}
          className="ds-control inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {lang === 'ms'
              ? `Kembali ke ${NEWS_ARTICLES.length} Laporan`
              : `Back to ${NEWS_ARTICLES.length} Dispatches`}
          </span>
        </button>

        <header className="mt-5 border-b border-[var(--border-subtle)] pb-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
            {article.category} · {formatMalaysianDate(article.date, lang)}
            {article.readTime ? ` · ${article.readTime}` : ''}
          </p>
          <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal leading-[1.08] tracking-[-0.02em] text-[var(--text-primary)] [text-wrap:balance]">
            {article.title}
          </h1>
          {article.author && (
            <p className="mt-3 font-mono text-xs text-[var(--text-secondary)]">
              BY {article.author.toUpperCase()}
            </p>
          )}
        </header>

        <div className="mt-7">
          <EditorialPhoto
            src={article.image}
            alt={article.imageAlt}
            caption={article.imageCaption}
            ratio="16:9"
            priority
          />
        </div>

        <div className="mt-8 space-y-5 text-[16px] leading-[1.8] text-[var(--text-primary)]">
          {article.body.map((para, idx) => (
            <p key={idx} className={idx === 0 ? 'alfa-dropcap' : undefined}>
              {para}
            </p>
          ))}
        </div>
      </div>

      {/* Related Archive Dispatches */}
      <section className="mx-auto mt-10 max-w-[1280px] border-t border-[var(--border-subtle)] pt-8">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
            {lang === 'ms' ? 'ARKIB BERKAITAN · USJ 1' : 'MORE FROM THE USJ 1 ARCHIVE'}
          </p>
          <button
            type="button"
            onClick={() => onNavigatePage('news')}
            className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
          >
            {lang === 'ms' ? 'Lihat semua →' : 'View full archive →'}
          </button>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {related.map((item, idx) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => onNavigatePage('article', item.slug)}
              className="alfa-folio-card flex flex-col justify-between p-5 text-left cursor-pointer"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent)]">
                  0{idx + 1} · {item.category} · {formatMalaysianDate(item.date, lang)}
                </p>
                <h2 className="mt-2 font-serif text-lg leading-snug text-[var(--text-primary)]">
                  {item.title}
                </h2>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                {lang === 'ms' ? 'Baca →' : 'Read dispatch →'}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}