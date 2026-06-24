'use client';

interface StatusBadgeProps {
  status: string;
}

const statusColors: Record<string, string> = {
  clutch:   'bg-amber-600/80 text-white',
  fail:     'bg-red-600/80 text-white',
  funny:    'bg-green-600/80 text-white',
  reaction: 'bg-blue-600/80 text-white',
  win:      'bg-emerald-600/80 text-white',
  epic:     'bg-purple-600/80 text-white',
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const color = statusColors[status] || 'bg-gray-600/80 text-white';
  return (
    <span className={`inline-block px-2 py-0.5 text-xs font-mono uppercase tracking-wide rounded ${color}`}>
      {status}
    </span>
  );
}
