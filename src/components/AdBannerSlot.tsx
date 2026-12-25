import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Megaphone } from 'lucide-react';
import { ADSENSE_CONFIG } from '../config/monetization';

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

interface AdBannerSlotProps {
  slotId: string;
  format?: 'auto' | 'horizontal' | 'rectangle';
  label?: string;
  className?: string;
}

export function AdBannerSlot({
  slotId,
  format = 'auto',
  label = 'スポンサー広告',
  className = '',
}: AdBannerSlotProps) {
  const insRef = useRef<HTMLModElement | null>(null);
  const pushedSlotRef = useRef<string | null>(null);
  const [collapsed, setCollapsed] = useState(false);

  const isLive =
    ADSENSE_CONFIG.enabled &&
    Boolean(ADSENSE_CONFIG.clientId.trim()) &&
    Boolean(slotId.trim());

  useEffect(() => {
    if (!isLive || !insRef.current) return;
    if (pushedSlotRef.current === slotId) return;
    if (insRef.current.getAttribute('data-adsbygoogle-status')) return;

    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      pushedSlotRef.current = slotId;
    } catch {
      // AdSense script がブロックされている環境ではサイレントにフォールバック
    }
  }, [isLive, slotId]);

  if (!isLive && (ADSENSE_CONFIG.enabled || !ADSENSE_CONFIG.showPlaceholdersWhenDisabled)) {
    return null;
  }

  return (
    <aside
      aria-label={label}
      className={`rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 ${className}`}
    >
      <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400 dark:text-slate-500">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <Megaphone className="h-3 w-3" />
          <span>{label}</span>
          {!isLive && (
            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              配信準備中
            </span>
          )}
        </span>

        {!isLive && (
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <span>{collapsed ? '枠を表示' : '折りたたむ'}</span>
            {collapsed ? (
              <ChevronDown className="h-3 w-3" />
            ) : (
              <ChevronUp className="h-3 w-3" />
            )}
          </button>
        )}
      </div>

      {isLive ? (
        <div className="mt-2 min-h-[90px] overflow-hidden text-center">
          <ins
            ref={insRef}
            className="adsbygoogle block"
            style={{ display: 'block' }}
            data-ad-client={ADSENSE_CONFIG.clientId}
            data-ad-slot={slotId}
            data-ad-format={format}
            data-full-width-responsive="true"
          />
        </div>
      ) : (
        !collapsed && (
          <div className="mt-2 flex min-h-[76px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-3 text-center dark:border-slate-700 dark:bg-slate-950/50">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Google AdSense 広告枠（{format === 'horizontal' ? '横長バナー' : 'レスポンシブ'}）
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              <code className="rounded bg-slate-200/70 px-1 py-0.5 text-[10px] dark:bg-slate-800">
                src/config/monetization.ts
              </code>{' '}
              で <code className="text-[10px]">clientId</code>・<code className="text-[10px]">slotId</code>{' '}
              を設定し <code className="text-[10px]">enabled: true</code> にすると自動配信されます。
            </p>
          </div>
        )
      )}
    </aside>
  );
}
