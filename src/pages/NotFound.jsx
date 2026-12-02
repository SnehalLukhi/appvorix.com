import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import { Illo404 } from '../components/Illustrations'
import { PageHero } from '../components/Section'

// Not-found screen. The original site shows only a "404 Page Not Found" heading, or
// "Service not found" with a "Back to Services" link for unknown service slugs.
const NotFound = ({ title = '404 Page Not Found', action }) => (
  <PageHero tone="moss" title={title} visual={<Illo404 className="mx-auto w-full max-w-sm animate-float-slow" />}>
    {action ? (
      <Link to={action.to} className="btn btn-primary">{action.label}</Link>
    ) : (
      <>
        <Link to="/" className="btn btn-primary">
          <Home className="h-5 w-5" /> Home
        </Link>
        <Link to="/service" className="btn btn-white">Services</Link>
      </>
    )}
  </PageHero>
)

export default NotFound
