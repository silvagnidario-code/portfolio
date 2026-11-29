import { getTranslations } from 'next-intl/server'

import { Link } from '@/i18n/navigation'
import { MediaImage } from '@/components/media/media-image'
import type { BioBlockType } from '@/payload-types'

import { BioLinks } from './bio-links'
import { BlockSection, Eyebrow } from './block-section'
import { RichText } from './rich-text'

/**
 * The About page, laid out like the rest of the site: the name at display
 * size across the page with a mono meta line under it, then the photo and
 * the words side by side.
 *
 * The photo is a 4:5 crop with a "Fig. 01" caption, and on a wide screen it
 * stays in view (sticky) while the text scrolls past. The first paragraph of
 * the bio reads as a lead, the rest at reading size, followed by the CV and
 * LinkedIn links, a short list of facts in ruled rows and a line to write.
 *
 * Text comes first in the markup, so a screen reader meets the name and the
 * words before the picture; `imagePosition` only moves the photo to the left
 * or right column on a wide screen. On a phone the photo sits between the
 * name and the text, full width.
 */
export async function BioBlock({ block }: { block: BioBlockType }) {
  const { eyebrow, heading, body, links, photo, imagePosition, settings } = block
  const t = await getTranslations('About')

  const photoLeft = imagePosition !== 'right'
  const reveal = (kind: 'lines' | 'blur') => (settings?.animate ? kind : undefined)

  const facts = [
    [t('facts.baseLabel'), t('facts.base')],
    [t('facts.experienceLabel'), t('facts.experience')],
    [t('facts.disciplinesLabel'), t('facts.disciplines')],
    [t('facts.languagesLabel'), t('facts.languages')],
  ] as const

  return (
    <BlockSection settings={settings}>
      <header className="page-margin">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h1 className="mt-24 pb-[0.12em] text-display text-balance" data-reveal={reveal('lines')}>
          {heading}
        </h1>
        <p className="mt-32 flex flex-wrap gap-x-32 gap-y-8 border-t border-line pt-16 font-mono text-caption uppercase text-ink-muted">
          <span>{t('role')}</span>
          <span>{t('facts.base')}</span>
          <span className="text-accent">● {t('available')}</span>
        </p>
      </header>

      <div className="page-grid mt-48 items-start desktop:mt-96">
        <div
          className={`col-span-4 tablet:col-span-3 desktop:col-span-6 desktop:row-start-1 ${
            photoLeft ? 'desktop:col-start-7' : 'desktop:col-start-1'
          }`}
        >
          <div data-reveal={settings?.animate ? 'rise' : undefined}>
            <RichText data={body} className="about-body" />
            <BioLinks links={links} />
          </div>

          <dl className="mt-64 border-t border-line">
            {facts.map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-[8rem_1fr] gap-16 border-b border-line py-16 tablet:grid-cols-[10rem_1fr]"
              >
                <dt className="font-mono text-caption uppercase text-ink-muted">{label}</dt>
                <dd className="text-body text-ink">{value}</dd>
              </div>
            ))}
          </dl>

          <Link
            href="/contact"
            className="group mt-48 inline-flex items-baseline gap-12 text-h3 text-ink transition-colors duration-fast hover:text-accent"
          >
            <span className="link-underline">{t('cta')}</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-fast ease-reveal group-hover:translate-x-[0.25rem]"
            >
              →
            </span>
          </Link>
        </div>

        <figure
          className={`order-first col-span-4 mb-32 tablet:order-none tablet:col-span-3 tablet:mb-0 desktop:sticky desktop:top-[6.5rem] desktop:col-span-5 desktop:row-start-1 ${
            photoLeft ? 'desktop:col-start-1' : 'desktop:col-start-8'
          }`}
          data-reveal={reveal('blur')}
        >
          <div className="relative aspect-[4/5] overflow-hidden bg-surface-2">
            <MediaImage
              media={photo}
              sizes="(min-width: 1180px) 40vw, (min-width: 768px) 50vw, 100vw"
              className="absolute inset-0 size-full object-cover"
            />
            <span className="absolute left-0 top-0 bg-accent px-12 py-8 font-mono text-caption uppercase text-accent-ink">
              Fig. 01
            </span>
          </div>
          <figcaption className="mt-16 flex justify-between gap-16 font-mono text-caption uppercase text-ink-muted">
            <span>{heading}</span>
            <span>{t('photoCaption')}</span>
          </figcaption>
        </figure>
      </div>

      <style>{`
        .about-body p { color: var(--color-ink-2); }
        .about-body p:first-of-type {
          font-size: var(--text-h3);
          line-height: var(--text-h3--line-height);
          letter-spacing: var(--text-h3--letter-spacing);
          font-weight: var(--text-h3--font-weight);
          color: var(--color-ink);
          margin-bottom: var(--space-24);
        }
      `}</style>
    </BlockSection>
  )
}

export default BioBlock
