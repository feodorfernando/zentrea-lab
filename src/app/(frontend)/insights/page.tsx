import CTA from '@/components/CTA'
import { InsightsBrowser } from '@/components/Insights'
import PageHeader from '@/components/PageHeader'
import { getInsights } from '@/lib/cms'

export const metadata = { title: 'Insights', description: 'White papers, infographics and reports from Zenovant Technologies.' }

export default async function InsightsPage() {
  const insights = await getInsights()
  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title="White Papers. Infographics. *Reports.*"
        lead="Research, guides and perspectives from our data, AI and analytics experts. Free to download, no sign-up needed."
      />
      <section className="container-x pb-28">
        {insights.length ? <InsightsBrowser insights={insights} /> : <p className="card p-10 text-center text-muted">No insights published yet.</p>}
      </section>
      <CTA title="Want to discuss these findings?" text="Our experts can walk you through what the research means for your organisation." />
    </>
  )
}
