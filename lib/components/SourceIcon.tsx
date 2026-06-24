'use client';

interface SourceIconProps {
  source: 'Discord' | 'Twitch' | 'Manual';
}

export default function SourceIcon({ source }: SourceIconProps) {
  const icon =
    source === 'Twitch' ? '📺' :
    source === 'Discord' ? '💬' :
    '📝';
  return (
    <span className="text-xs font-mono" title={source}>
      {icon} {source}
    </span>
  );
}
