import { useMemo, useState } from 'react';
import { Globe, Search } from 'lucide-react';
import { LEGACY_URL_MAP } from '../data/legacyMap';
import { ListToolbar, useListPager } from './ListLimit';

interface LegacyUrlMapViewProps {
  onNavigatePage: (page: string, slug?: string, tab?: string) => void;
}

export function LegacyUrlMapView({ onNavigatePage }: LegacyUrlMapViewProps) {
  const [filter, setFilter] = useState<'All' | '200 Page' | '301 Redirect' | '410 Gone'>('All');
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return LEGACY_URL_MAP.filter((m) => {
      if (filter !== 'All' && m.action !== filter) return false;
      if (!query) return true;
      return (
        m.legacyPath.toLowerCase().includes(query) ||
        m.canonicalPath.toLowerCase().includes(query) ||
        m.area.toLowerCase().includes(query) ||
        m.note.toLowerCase().includes(query)
      );
    });
  }, [filter, q]);

  const pager = useListPager(filtered, [filter, q]);
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const legacyColumns = [
    { id: 'index', label: '#' },
    { id: 'legacy', label: 'Legacy URL' },
    { id: 'action', label: 'HTTP Action' },
    { id: 'area', label: 'Area' },
    { id: 'note', label: 'Migration Note' },
  ];
  const columnVisible = (id: string) => !hiddenColumns.includes(id);
  const toggleColumn = (id: string) =>
    setHiddenColumns((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id]
    );

  const count200 = LEGACY_URL_MAP.filter((m) => m.action === '200 Page').length;
  const count301 = LEGACY_URL_MAP.filter((m) => m.action === '301 Redirect').length;
  const count410 = LEGACY_URL_MAP.filter((m) => m.action === '410 Gone').length;

  return (
    <div className="ds-section mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      {/* Structured Architectural Telemetry Strip */}
      <div className="grid grid-cols-2 gap-px border border-[var(--border-subtle)] bg-[var(--border-subtle)] sm:grid-cols-4">
        {[
          { num: String(LEGACY_URL_MAP.length), label: 'Total Legacy Paths' },
          { num: String(count200), label: 'Canonical 200 Pages' },
          { num: String(count301), label: '301 Permanent Redirects' },
          { num: String(count410), label: '410 Retired Notices' },
        ].map((stat) => (
          <div key={stat.label} className="bg-[var(--bg-surface)] p-5">
            <p className="font-serif text-3xl tabular-nums text-[var(--accent)]">{stat.num}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Filter & Search Bar */}
      <div className="mt-6 flex flex-col gap-3 border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Filter legacy paths"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter legacy paths (e.g. /programme/, /apply-now, /news/)..."
            className="ds-control w-full border border-[var(--border-strong)] bg-[var(--bg-page)] pl-10 pr-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)]"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['All', '200 Page', '301 Redirect', '410 Gone'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`ds-control border px-3 font-mono text-[11px] uppercase tracking-[0.09em] transition-colors cursor-pointer whitespace-nowrap ${
                filter === f
                  ? 'border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-contrast)]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:border-[var(--accent)]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div id="legacy-table" className="mt-6 border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <ul className="divide-y divide-[var(--border-subtle)] md:hidden">
          {pager.items.map((row, i) => (
            <li key={row.legacyPath} className="p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
                  {String(pager.from + i).padStart(3, '0')}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent)]">
                  {row.action}
                </span>
              </div>
              <p className="mt-2 break-all font-mono text-[11px] leading-snug text-[var(--text-primary)]">
                {row.legacyPath}
              </p>
              <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                {row.area} · {row.note}
              </p>
            </li>
          ))}
        </ul>
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="ds-row border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                {columnVisible('index') && <th className="ds-cell font-medium">#</th>}
                {columnVisible('legacy') && <th className="ds-cell font-medium">Legacy URL</th>}
                {columnVisible('action') && <th className="ds-cell font-medium">HTTP Action</th>}
                {columnVisible('area') && <th className="ds-cell font-medium">Area</th>}
                {columnVisible('note') && <th className="ds-cell font-medium">Migration Note</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {pager.items.map((row, i) => (
                <tr key={row.legacyPath} className="ds-row hover:bg-[var(--bg-surface-alt)] transition-colors">
                  {columnVisible('index') && (
                    <td className="ds-cell font-mono tabular-nums text-[var(--text-secondary)]">
                      {String(pager.from + i).padStart(3, '0')}
                    </td>
                  )}
                  {columnVisible('legacy') && (
                    <td className="ds-cell font-mono text-[var(--text-primary)]">{row.legacyPath}</td>
                  )}
                  {columnVisible('action') && (
                    <td className="ds-cell font-mono text-[11px] text-[var(--accent)]">{row.action}</td>
                  )}
                  {columnVisible('area') && (
                    <td className="ds-cell text-[var(--text-secondary)]">{row.area}</td>
                  )}
                  {columnVisible('note') && (
                    <td className="ds-cell text-[var(--text-secondary)]">{row.note}</td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ListToolbar
        scrollTargetId="legacy-table"
        showColumnsOnMobile={false}
        from={pager.from}
        to={pager.to}
        total={pager.total}
        page={pager.page}
        totalPages={pager.totalPages}
        pageSize={pager.pageSize}
        onPageSizeChange={pager.setPageSize}
        onPrev={pager.prev}
        onNext={pager.next}
        columns={legacyColumns.map((column) => ({
          ...column,
          visible: columnVisible(column.id),
          onToggle: () => toggleColumn(column.id),
        }))}
      />

      <div className="mt-6">
        <button
          type="button"
          onClick={() => onNavigatePage('home')}
          className="ds-control inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] font-medium text-[var(--accent)] hover:opacity-80 cursor-pointer"
        >
          <Globe className="h-4 w-4" aria-hidden="true" />
          <span>Return to Flagship Cover</span>
        </button>
      </div>
    </div>
  );
}