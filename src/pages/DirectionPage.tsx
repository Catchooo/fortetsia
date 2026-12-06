import type { ComponentType } from 'react'
import { useParams } from 'react-router-dom'
import { BlueprintHero, ImmersiveHero, SplitHero, WarmHero } from '../components/direction/DirectionHeroes'
import {
  DirectionCTA,
  DirectionDetails,
  DirectionGallery,
  DirectionIntro,
  OtherDirections,
} from '../components/direction/DirectionSections'
import { Seo } from '../components/ui/Seo'
import { getDirection } from '../data/directions'
import type { Direction, DirectionVariant } from '../data/types'
import NotFound from './NotFound'

const heroes: Partial<Record<DirectionVariant, ComponentType<{ direction: Direction }>>> = {
  split: SplitHero,
  blueprint: BlueprintHero,
  immersive: ImmersiveHero,
  warm: WarmHero,
}

/** Шаблон сторінки напрямку: кожен варіант має власний hero та галерею, решта блоків — спільні. */
export default function DirectionPage() {
  const { slug } = useParams()
  const direction = getDirection(slug)
  const Hero = direction ? heroes[direction.variant] : undefined

  if (!direction || !Hero) return <NotFound />

  return (
    <>
      <Seo
        title={direction.name}
        description={direction.seoDescription}
        image={direction.cover.src}
        path={`/directions/${direction.slug}`}
      />
      <Hero direction={direction} />
      <DirectionIntro direction={direction} />
      <DirectionDetails direction={direction} />
      <DirectionGallery direction={direction} />
      <DirectionCTA />
      <OtherDirections current={direction.slug} />
    </>
  )
}
