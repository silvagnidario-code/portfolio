import type { Locale } from '@/i18n/routing'
import type { Page, Project } from '@/payload-types'

import { BioBlock } from './bio-block'
import { ClientsBlock } from './clients-block'
import { ContactFormBlock } from './contact-form'
import { Cta } from './cta'
import { Faq } from './faq'
import { Hero } from './hero'
import { LiveEmbedBlock } from './live-embed-block'
import { MediaBlock } from './media-block'
import { Model3DBlock } from './model-3d-block'
import { ProjectGrid } from './project-grid'
import { Prose } from './prose'
import { Results } from './results'
import { ServicesBlock } from './services-block'
import { Statement } from './statement'
import { TeamBlock } from './team-block'
import { TestimonialBlock } from './testimonial-block'

type LayoutBlock = NonNullable<Page['layout']>[number]
type NarrativeBlock = NonNullable<Project['execution']>[number]

/**
 * The block engine.
 *
 * One switch, one place. A block that is not in the map renders nothing rather
 * than crashing the page: content added in the admin panel before its renderer
 * exists should leave a hole, not a stack trace.
 */
function renderBlock(
  block: LayoutBlock | NarrativeBlock,
  locale: Locale,
  isPage: boolean,
  videoControls: boolean,
) {
  switch (block.blockType) {
    case 'hero':
      return <Hero block={block} />
    case 'statement':
      return <Statement block={block} showMethod={isPage} />
    case 'projectGrid':
      return <ProjectGrid block={block} locale={locale} />
    case 'media':
      return <MediaBlock block={block} videoControls={videoControls} />
    case 'liveEmbed':
      return <LiveEmbedBlock block={block} />
    case 'model3d':
      return <Model3DBlock block={block} />
    case 'bio':
      return <BioBlock block={block} />
    case 'services':
      return <ServicesBlock block={block} locale={locale} />
    case 'results':
      return <Results block={block} />
    case 'testimonial':
      return <TestimonialBlock block={block} />
    case 'clients':
      return <ClientsBlock block={block} locale={locale} />
    case 'team':
      return <TeamBlock block={block} locale={locale} />
    case 'cta':
      return <Cta block={block} locale={locale} />
    case 'faq':
      return <Faq block={block} />
    case 'prose':
      return <Prose block={block} />
    case 'contactForm':
      return <ContactFormBlock block={block} locale={locale} />
    default:
      return null
  }
}

export function RenderBlocks({
  blocks,
  locale,
  isPage = false,
  videoControls = false,
}: {
  blocks?: Array<LayoutBlock | NarrativeBlock> | null
  locale: Locale
  /** True for a page composed in the CMS, false inside a case study. */
  isPage?: boolean
  /** Show the player controls on looping videos (e.g. a reel to watch). */
  videoControls?: boolean
}) {
  if (!blocks || blocks.length === 0) return null
  return (
    <>
      {blocks.map((block, index) => (
        <div key={block.id ?? `${block.blockType}-${index}`}>
          {renderBlock(block, locale, isPage, videoControls)}
        </div>
      ))}
    </>
  )
}
