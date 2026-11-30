import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CaseStudy from '@/components/classic/CaseStudy'
import ClassicEffects from '@/components/classic/ClassicEffects'
import Footer from '@/components/classic/Footer'
import Sidebar from '@/components/classic/Sidebar'
import { bySlug } from '@/content/projects'
import { CASE_STUDIES, getCase } from '@/lib/case-studies'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const study = getCase(slug)
  if (!study) return {}
  const image = study.images[0]
  const name = bySlug(slug)?.title ?? study.name
  const title = `${name}: ${study.title} — Oleksandr Zabolotnyi`
  return {
    title: { absolute: title },
    description: study.lead,
    alternates: { canonical: `/projects/${study.slug}/` },
    openGraph: {
      title,
      description: study.lead,
      url: `/projects/${study.slug}/`,
      images: [{ url: image.src, width: image.width, height: image.height, alt: image.caption }],
    },
  }
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params
  const study = getCase(slug)
  if (!study) notFound()
  return (
    <>
      <Sidebar home={false} />
      <main id="main-content" className="cs-page">
        <CaseStudy study={study} />
        <Footer />
      </main>
      <ClassicEffects />
    </>
  )
}
