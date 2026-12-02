import { FileText } from 'lucide-react'
import QuoteLayout from '../components/QuoteLayout'
import { IlloChecklist } from '../components/Illustrations'

const FIELDS = [
  { name: 'name', label: 'Your Name', required: true, half: true, placeholder: 'Your Name', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', required: true, half: true, placeholder: 'Email', autoComplete: 'email' },
  { name: 'website', label: 'Website / App URL', type: 'url', placeholder: 'Website / App URL' },
  { name: 'budget', label: 'Estimated Monthly Budget', type: 'select', half: true, placeholder: 'Estimated Monthly Budget', options: ['Less than $2k', '$2k - $5k', '$5k - $15k', 'Above $15k'] },
  { name: 'goals', label: 'Primary Goal (ROAS, leads, sales)', half: true, placeholder: 'Primary Goal (ROAS, leads, sales)' },
  { name: 'channels', label: 'Channels of Interest', type: 'chips', options: ['Paid Ads (Google/Meta)', 'SEO', 'CRO/Experimentation', 'Affiliate/Partnerships', 'Analytics/Attribution'] },
  { name: 'message', label: 'Message', type: 'textarea', rows: 5, placeholder: 'Tell us about your audience, product, and current marketing...' },
]

const Quote = () => (
  <QuoteLayout
    kicker={<><FileText className="h-4 w-4 text-tangerine" /> Free Quote</>}
    tone="ochre"
    title={<>Request a <span className="marker">Growth Quote</span></>}
    sub="Tell us about your digital marketing and monetisation goals. We'll send a tailored plan, timeline, and pricing."
    illo={<IlloChecklist className="mx-auto w-full max-w-sm animate-float-slow" />}
    includedHeading="What's included"
    included={['Account & analytics audit (GA4/GTM)', 'Paid & SEO opportunity sizing', 'CRO test plan with prioritisation', 'Affiliate monetisation roadmap', 'Projected KPIs & timeline']}
    fields={FIELDS}
    eventName="quote_submit"
    submitLabel="Request Quote"
    note="We respond within 24 hours. No spam."
  />
)

export default Quote
