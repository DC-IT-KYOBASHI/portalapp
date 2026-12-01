import type { ManualFaqItem } from '../data/manualData'

interface ManualFaqSectionProps {
  items: readonly ManualFaqItem[]
}

export default function ManualFaqSection({ items }: ManualFaqSectionProps) {
  return (
    <section
      id="manual-faq"
      aria-labelledby="manual-faq-heading"
      className="manual-deferred-section glass-panel rounded-3xl p-6 sm:p-8 border border-white/40 dark:border-white/10 space-y-4 scroll-mt-6"
    >
      <h2 id="manual-faq-heading" className="text-2xl font-black tracking-tight">
        3. 困ったとき・よくある質問（FAQ）
      </h2>

      {items.length === 0 ? (
        <p className="text-base text-muted">該当するFAQが見つかりませんでした。</p>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <details
              key={item.id}
              className="group rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 overflow-hidden"
            >
              <summary className="list-none cursor-pointer p-4 font-bold text-base flex items-center gap-2.5 select-none hover:bg-black/5 dark:hover:bg-white/5 transition-colors [&::-webkit-details-marker]:hidden">
                <span
                  aria-hidden="true"
                  className="inline-block text-sm text-blue-600 dark:text-blue-400 transition-transform motion-reduce:transition-none group-open:rotate-90 shrink-0"
                >
                  ▶
                </span>
                <span>{item.q}</span>
              </summary>
              <div className="px-4 pb-4 pl-10 text-base text-body leading-relaxed">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      )}
    </section>
  )
}
