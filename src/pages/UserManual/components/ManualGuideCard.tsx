import { memo } from 'react'
import { Link } from 'react-router-dom'
import type { AppGuideSection } from '../data/manualData'
import { isSafeExternalOrBaseHref, isSafeInternalRoute } from '../../../utils/url'
import ManualScreenshot from './ManualScreenshot'
import { AppIcon } from '../../../components/AppIcon'

interface ManualGuideCardProps {
  section: AppGuideSection
}

function buildExternalHref(externalPath?: string): string {
  if (!externalPath) return ''
  const base = import.meta.env.BASE_URL || '/'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  const candidate = `${normalizedBase}${externalPath.replace(/^\/+/, '')}`
  return isSafeExternalOrBaseHref(candidate) ? candidate : ''
}

const ManualGuideCard = memo(function ManualGuideCard({ section }: ManualGuideCardProps) {
  const safeRoute = isSafeInternalRoute(section.route) ? section.route : ''
  const safeExternalHref = buildExternalHref(section.externalPath)

  return (
    <article
      id={`manual-${section.id}`}
      className="manual-deferred-section glass-panel rounded-3xl p-6 sm:p-8 border border-white/40 dark:border-white/10 space-y-5 scroll-mt-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/10 dark:border-white/10 pb-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <h3 className="text-xl font-black flex items-center gap-2.5">
            <AppIcon name={section.icon} className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <span>{section.title}</span>
          </h3>
          {section.audienceTag && (
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-orange-500/15 text-orange-700 dark:text-orange-300 border border-orange-500/20">
              {section.audienceTag}
            </span>
          )}
        </div>

        {safeRoute && section.actionLabel && (
          <Link
            to={safeRoute}
            className="inline-flex items-center gap-1.5 text-sm font-bold px-4 py-2 rounded-xl bg-blue-500/10 text-blue-700 dark:text-blue-300 hover:bg-blue-500/20 border border-blue-500/20 transition-colors w-fit shrink-0"
          >
            {section.actionLabel} →
          </Link>
        )}

        {safeExternalHref && section.actionLabel && (
          <a
            href={safeExternalHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold px-4 py-2 rounded-xl bg-orange-500/10 text-orange-700 dark:text-orange-300 hover:bg-orange-500/20 border border-orange-500/20 transition-colors w-fit shrink-0"
          >
            {section.actionLabel} ↗
          </a>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-base text-body leading-relaxed">{section.summary}</p>

          {section.steps && (
            <ol className="space-y-3 text-base">
              {section.steps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-500/15 text-blue-700 dark:text-blue-300 text-xs font-bold shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-body leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          )}

          {section.points && (
            <ul className="space-y-2.5 text-base list-disc pl-5 text-body leading-relaxed">
              {section.points.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
          )}

          {section.note && (
            <div className="p-4 rounded-2xl bg-teal-500/10 border border-teal-500/25 text-sm leading-relaxed space-y-1">
              <p className="font-bold text-teal-800 dark:text-teal-300 flex items-center gap-1.5">
                {section.note.icon && <AppIcon name={section.note.icon} className="w-4 h-4" />}
                <span>{section.note.title}</span>
              </p>
              <p className="text-body">{section.note.body}</p>
            </div>
          )}
        </div>

        <ManualScreenshot
          filename={section.screenshot}
          alt={section.screenshotAlt}
          caption={section.caption}
          priority="lazy"
          className="lg:col-span-7"
        />
      </div>
    </article>
  )
})

export default ManualGuideCard
