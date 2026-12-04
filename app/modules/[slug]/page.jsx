import { notFound } from 'next/navigation'
import ModuleDetails from '../../../components/ModuleDetails'
import { modules } from '../../../data/modules'

export const dynamicParams = false

export function generateStaticParams() {
  return modules.map((item) => ({ slug: item.slug }))
}

function findModule(slug) {
  const item = modules.find((entry) => entry.slug === slug)
  if (!item) notFound()
  return item
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const item = findModule(slug)
  return { title: item.title, description: item.description }
}

export default async function ModulePage({ params }) {
  const { slug } = await params
  return <ModuleDetails item={findModule(slug)} />
}
