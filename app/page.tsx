'use client';

import { useState, useMemo } from 'react';
import { data, Highlight } from '@/lib/data';
import { formatDuration, formatDate, timeAgo } from '@/lib/utils';
import StatusBadge from '@/lib/components/StatusBadge';
import SourceIcon from '@/lib/components/SourceIcon';

type SortDir = 'asc' | 'desc';
type SortKey = keyof Highlight;

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [gameFilter, setGameFilter] = useState<string>('all');
  const [sortKey, setSortKey] = useState<SortKey>('timestamp');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [page, setPage] = useState(1);
  const perPage = 10;

  const handleSort = (key: SortKey) => {
    if (key === sortKey) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const filtered = useMemo(() => {
    let items = data.highlights;

    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(h =>
        h.title.toLowerCase().includes(q) ||
        h.game.toLowerCase().includes(q) ||
        h.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    if (statusFilter !== 'all') {
      items = items.filter(h => h.status === statusFilter);
    }

    if (gameFilter !== 'all') {
      items = items.filter(h => h.game === gameFilter);
    }

    items.sort((a, b) => {
      let aVal = a[sortKey];
      let bVal = b[sortKey];
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
      }
      // fallback for arrays (tags) or other
      return 0;
    });

    return items;
  }, [search, statusFilter, gameFilter, sortKey, sortDir]);

  const totalPages = Math.ceil(filtered.length / perPage);
  const currentPage = Math.min(page, totalPages || 1);
  const pageItems = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

  const thClass = "px-3 py-2 text-xs font-mono uppercase tracking-wider text-gray-300 cursor-pointer select-none hover:text-white transition-colors";
  const sortIndicator = (key: SortKey) => {
    if (key !== sortKey) return '';
    return sortDir === 'asc' ? ' ▲' : ' ▼';
  };

  return (
    <main className="min-h-screen bg-black text-gray-200 font-mono p-4 md:p-6">
      {/* Header */}
      <header className="mb-4 border-b border-gray-800 pb-3">
        <div className="flex items-baseline justify-between">
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">
              🎮 Gaming Highlights Tracker
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              {data.totalCount} highlights · last updated {timeAgo(data.lastUpdated)}
            </p>
          </div>
          <div className="text-xs text-gray-500">
            {data.lastUpdated && formatDate(data.lastUpdated)}
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4 items-center">
        <input
          type="text"
          placeholder="Search title, game, tags…"
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
          className="bg-gray-900 border border-gray-700 px-3 py-1.5 text-sm font-mono text-gray-200 placeholder-gray-500 rounded focus:outline-none focus:border-blue-500 w-64"
        />
        <select
          value={statusFilter}
          onChange={e => { setStatusFilter(e.target.value); setPage(1); }}
          className="bg-gray-900 border border-gray-700 px-3 py-1.5 text-sm font-mono text-gray-200 rounded focus:outline-none focus:border-blue-500"
        >
          <option value="all">All statuses</option>
          {data.statuses.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select
          value={gameFilter}
          onChange={e => { setGameFilter(e.target.value); setPage(1); }}
          className="bg-gray-900 border border-gray-700 px-3 py-1.5 text-sm font-mono text-gray-200 rounded focus:outline-none focus:border-blue-500"
        >
          <option value="all">All games</option>
          {data.games.map(g => <option key={g} value={g}>{g}</option>)}
        </select>
        <span className="text-xs text-gray-600 ml-auto">
          {filtered.length} results
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-gray-800 rounded">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-900 border-b border-gray-700">
            <tr>
              <th className={thClass} onClick={() => handleSort('title')}>
                Title{sortIndicator('title')}
              </th>
              <th className={thClass} onClick={() => handleSort('game')}>
                Game{sortIndicator('game')}
              </th>
              <th className={thClass} onClick={() => handleSort('status')}>
                Status{sortIndicator('status')}
              </th>
              <th className={thClass} onClick={() => handleSort('timestamp')}>
                Date{sortIndicator('timestamp')}
              </th>
              <th className={thClass} onClick={() => handleSort('source')}>
                Source{sortIndicator('source')}
              </th>
              <th className={thClass} onClick={() => handleSort('duration')}>
                Duration{sortIndicator('duration')}
              </th>
              <th className={thClass} onClick={() => handleSort('likes')}>
                Likes{sortIndicator('likes')}
              </th>
            </tr>
          </thead>
          <tbody>
            {pageItems.map(h => (
              <tr key={h.id} className="border-b border-gray-800 hover:bg-gray-900 transition-colors even:bg-gray-850">
                <td className="px-3 py-2 text-xs">
                  <div className="font-medium text-white truncate max-w-[200px]" title={h.title}>
                    {h.title}
                  </div>
                </td>
                <td className="px-3 py-2 text-xs text-gray-400">{h.game}</td>
                <td className="px-3 py-2"><StatusBadge status={h.status} /></td>
                <td className="px-3 py-2 text-xs text-gray-400 whitespace-nowrap">{formatDate(h.timestamp)}</td>
                <td className="px-3 py-2 text-xs"><SourceIcon source={h.source} /></td>
                <td className="px-3 py-2 text-xs text-gray-400">{formatDuration(h.duration)}</td>
                <td className="px-3 py-2 text-xs text-gray-400">{h.likes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 text-xs text-gray-500">
          <button
            disabled={currentPage === 1}
            onClick={() => setPage(p => Math.max(1, p - 1))}
            className="px-3 py-1 border border-gray-700 rounded disabled:opacity-40 hover:bg-gray-800 transition"
          >
            Prev
          </button>
          <span>Page {currentPage} of {totalPages}</span>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            className="px-3 py-1 border border-gray-700 rounded disabled:opacity-40 hover:bg-gray-800 transition"
          >
            Next
          </button>
        </div>
      )}

      {/* Footer note */}
      <div className="mt-6 text-xs text-gray-600 text-center border-t border-gray-800 pt-4">
        Data sourced from Discord, Twitch, and manual tagging.
      </div>
    </main>
  );
}
// hmm
