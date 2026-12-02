import { useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Briefcase, CheckCircle, FileText } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import { DemoForm } from '../components/Form'
import { PageHero } from '../components/Section'
import { IlloChecklist } from '../components/Illustrations'

const POSITIONS = [
  'Performance Marketing Manager (Paid Media)',
  'SEO & Content Lead',
  'CRO/Analytics Specialist',
  'Affiliate Partnerships Manager',
  'MarTech Engineer (Tracking/Automation)',
]

const CareerApply = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const preselected = location.state?.role || ''

  // Config is rebuilt when a role arrives from the careers page so the select starts on it.
  const fields = useMemo(
    () => [
      { name: 'position', label: 'Position', type: 'select', required: true, half: true, placeholder: 'Select a position', options: POSITIONS, default: POSITIONS.includes(preselected) ? preselected : '' },
      { name: 'experience', label: 'Total Experience (years)', type: 'number', required: true, half: true, placeholder: 'e.g., 4.5', min: 0, step: 0.1 },
      { name: 'fullName', label: 'Full Name', required: true, half: true, placeholder: 'Your full name', autoComplete: 'name' },
      { name: 'email', label: 'Email', type: 'email', required: true, half: true, placeholder: 'you@example.com', autoComplete: 'email' },
      { name: 'phone', label: 'Phone', type: 'tel', required: true, half: true, placeholder: 'Your phone number', autoComplete: 'tel' },
      { name: 'working', label: 'Currently Working?', type: 'choice', required: true, half: true, options: ['No', 'Yes'], default: 'No' },
      { name: 'company', label: 'Current Company', required: true, placeholder: 'Company name', showIf: (v) => v.working === 'Yes' },
      { name: 'currentSalary', label: 'Current Salary (CTC)', type: 'number', required: true, half: true, placeholder: 'e.g., 8.5', min: 0, step: 0.01 },
      { name: 'expectedSalary', label: 'Expected Salary (CTC)', type: 'number', required: true, half: true, placeholder: 'e.g., 12', min: 0, step: 0.01 },
      { name: 'notice', label: 'Notice Period', placeholder: 'e.g., 30 days' },
      { name: 'resume', label: 'Resume (PDF/DOC/DOCX, max 5MB)', type: 'file', required: true, exts: ['pdf', 'doc', 'docx'], maxMB: 5 },
      { name: 'message', label: 'Cover Letter / Message', type: 'textarea', rows: 4, placeholder: 'Tell us about your relevant experience and results.' },
    ],
    [preselected],
  )

  return (
    <>
      <PageHero
        kicker={<><FileText className="h-4 w-4 text-tangerine" /> Full Application</>}
        tone="moss"
        title={<>Apply for a <span className="marker">Position</span></>}
        sub="Fill in all required fields and upload your resume."
        visual={<IlloChecklist className="mx-auto w-full max-w-xs animate-float-slow" />}
      />
      <section className="pb-16 md:pb-24">
        <div className="wrap max-w-3xl">
          <AnimatedSection>
            <DemoForm
              key={preselected}
              fields={fields}
              submitLabel="Submit Application"
              eventName="apply_full_submit"
              successTitle="Application looks complete!"
              successText="All required details and your resume passed validation."
              footnote="Front-end demo: your files and answers stay in your browser and are not uploaded or sent anywhere."
              cancelLabel="Cancel"
              onCancel={() => navigate('/career/career-openings')}
            />
            <ul className="mt-5 space-y-2 text-sm font-semibold text-ink-700">
              <li className="flex items-start gap-2.5"><Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-forest-500" /> We only use your data for recruitment and do not share it externally.</li>
              <li className="flex items-start gap-2.5"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-forest-500" /> Tip: Attach a portfolio or case studies with quantified results for faster review.</li>
            </ul>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}

export default CareerApply
