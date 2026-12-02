import { Award, BarChart3, Clock, Gamepad2, Globe, Smartphone, Target, TrendingUp, Shield, Users, Wallet } from 'lucide-react'
import QuoteLayout from '../components/QuoteLayout'
import { IlloMoney } from '../components/Illustrations'

const FIELDS = [
  { name: 'name', label: 'Full Name', required: true, half: true, placeholder: 'Enter your full name', autoComplete: 'name' },
  { name: 'email', label: 'Email Address', type: 'email', required: true, half: true, placeholder: 'Enter your email', autoComplete: 'email' },
  { name: 'company', label: 'Company Name', half: true, placeholder: 'Enter your company name', autoComplete: 'organization' },
  { name: 'website', label: 'Website/App URL', type: 'url', half: true, placeholder: 'https://yourwebsite.com or App Store link' },
  { name: 'platform', label: 'Platform Type', type: 'select', required: true, half: true, placeholder: 'Select platform', options: ['Mobile App (iOS/Android)', 'Web Application', 'Game (Mobile/Web/Console)', 'Multi-Platform', 'Other'] },
  { name: 'monthlyUsers', label: 'Monthly Active Users', type: 'select', half: true, placeholder: 'Select user count', options: ['Under 1,000', '1,000 - 10,000', '10,000 - 100,000', '100,000 - 1M', '1M - 10M', 'Over 10M'] },
  { name: 'currentRevenue', label: 'Current Monthly Revenue', type: 'select', half: true, placeholder: 'Select revenue range', options: ['Under $1,000', '$1,000 - $5,000', '$5,000 - $10,000', '$10,000 - $25,000', '$25,000 - $50,000', '$50,000 - $100,000', 'Over $100,000'] },
  { name: 'timeline', label: 'Timeline for Implementation', type: 'select', half: true, placeholder: 'Select timeline', options: ['ASAP (Within 1 week)', 'Within 1 month', '2-3 months', '3-6 months', 'Flexible timeline'] },
  { name: 'goals', label: 'What are your main monetization goals?', type: 'textarea', required: true, rows: 4, placeholder: 'Tell us about your revenue goals, target metrics (ARPDAU, RPM, LTV), and any specific monetization challenges...' },
]

const PLATFORMS = [
  {
    name: 'App Monetization',
    Icon: Smartphone,
    description: 'Transform your mobile app into a revenue powerhouse',
    features: ['AdMob, MAX, IronSource mediation setup and optimization', 'Rewarded video ads for key user actions and engagement', 'In-app purchase (IAP) strategy and pricing optimization', 'Subscription models with retention-focused onboarding', 'Hybrid monetization combining ads and premium features', 'Advanced analytics and cohort analysis for LTV optimization', 'A/B testing for ad placements and frequency capping', 'Fraud protection and brand safety implementation'],
    benefits: ['Up to 500% ARPDAU increase', 'Advanced mediation', 'Real-time optimization'],
    revenue: 'Up to $100K/month potential',
    track: ['2.8M+ apps monetized', 'Average 300% revenue increase', '99.9% uptime guarantee'],
  },
  {
    name: 'Web Monetization',
    Icon: Globe,
    description: 'Maximize website revenue with advanced ad technology',
    features: ['Header bidding setup with Prebid.js and Google Ad Manager', 'Programmatic advertising with multiple SSPs and DSPs', 'Native advertising integration and sponsored content', 'Video advertising with outstream and instream formats', 'Affiliate marketing integration and revenue sharing', 'Subscription paywalls and premium content monetization', 'Email monetization and newsletter advertising', 'Performance optimization and Core Web Vitals protection'],
    benefits: ['Up to 400% RPM increase', 'Header bidding', 'Multi-format ads'],
    revenue: 'Up to $200K/month potential',
    track: ['50M+ page views optimized', 'Average 250% RPM increase', 'Sub-100ms load times'],
  },
  {
    name: 'Game Monetization',
    Icon: Gamepad2,
    description: 'Optimize game revenue across casual and hardcore genres',
    features: ['Balanced ad and IAP monetization strategy', 'Rewarded video ads for lives, coins, and power-ups', 'Playable ads and interactive advertising formats', 'LiveOps events and limited-time offers optimization', 'Player progression and retention-focused monetization', 'Cross-platform monetization (mobile, web, console)', 'Esports and tournament monetization strategies', 'Creator economy and user-generated content monetization'],
    benefits: ['Up to 600% LTV increase', 'LiveOps expertise', 'Cross-platform'],
    revenue: 'Up to $500K/month potential',
    track: ['100M+ players monetized', 'Average 400% LTV increase', '24/7 live operations'],
  },
]

const FRAMEWORK = [
  { title: 'Ad Revenue Optimization', description: 'Maximize ad revenue across all platforms', features: ['Advanced mediation and waterfall optimization', 'Real-time bidding and floor price management', 'Brand safety and fraud protection', 'Cross-platform ad serving'] },
  { title: 'Subscription Models', description: 'Build recurring revenue streams', features: ['Freemium to premium conversion strategies', 'Retention-focused onboarding flows', 'Pricing optimization and A/B testing', 'Churn prediction and win-back campaigns'] },
  { title: 'In-App Purchases', description: 'Optimize IAP revenue and user experience', features: ['Strategic placement and timing optimization', 'Bundle creation and limited-time offers', 'Price elasticity testing and optimization', 'Purchase flow simplification'] },
  { title: 'Affiliate & Partnerships', description: 'Diversify revenue through partnerships', features: ['Affiliate program setup and management', 'Influencer and creator partnerships', 'Brand collaboration and sponsorship deals', 'Revenue sharing and commission optimization'] },
]

const STATS = [
  { Icon: TrendingUp, value: '500%', label: 'Average Revenue Increase' },
  { Icon: Users, value: '1000+', label: 'Apps & Websites Optimized' },
  { Icon: Globe, value: '50+', label: 'Countries Served' },
  { Icon: Award, value: '99.9%', label: 'Uptime Guarantee' },
]

const WHY = [
  { Icon: Target, title: 'Platform Expertise', description: 'Deep knowledge of App, Web, and Game monetization best practices' },
  { Icon: Shield, title: 'Revenue Protection', description: 'Advanced fraud protection and brand safety across all platforms' },
  { Icon: BarChart3, title: 'Data-Driven Optimization', description: 'Real-time analytics and AI-powered optimization for maximum revenue' },
  { Icon: Clock, title: '24/7 Support', description: 'Round-the-clock monitoring and optimization for your success' },
]

const MonetisationQuote = () => (
  <QuoteLayout
    kicker={<><Wallet className="h-4 w-4 text-tangerine" /> Monetization Solutions</>}
    tone="lime"
    title={<>Maximize <span className="marker">Revenue</span> Across All Platforms</>}
    sub="Transform your App, Web, and Game properties into revenue-generating machines. Our proven strategies deliver measurable results across all monetization channels."
    illo={<IlloMoney className="mx-auto w-full max-w-sm animate-float-slow" />}
    stats={STATS}
    showcase={{
      heading: 'Platform-Specific Monetization',
      sub: 'Each platform requires unique monetization strategies. We specialize in maximizing revenue across Apps, Web, and Games.',
      featuresLabel: 'Key Features:',
      benefitsLabel: 'Key Benefits:',
      trackLabel: 'Our Track Record:',
      items: PLATFORMS,
      framework: {
        heading: 'Our Monetization Framework',
        sub: 'We use proven strategies to maximize revenue across all monetization channels',
        items: FRAMEWORK,
      },
    }}
    formHeading="Get Your Monetization Strategy"
    formSub="Tell us about your platform and goals, and we'll create a personalized monetization plan"
    fields={FIELDS}
    eventName="quote_monetisation_submit"
    submitLabel="Get My Monetization Strategy"
    note="We'll respond within 24 hours with your personalized monetization plan"
    why={{
      heading: 'Why Choose Appvorix?',
      sub: "We're not just another monetization company. We're your strategic partner in maximizing revenue across all platforms.",
      items: WHY,
    }}
    cta={{
      heading: 'Ready to Maximize Your Revenue?',
      text: "Join hundreds of developers and publishers who've increased their revenue by 500%+ with our proven monetization strategies.",
      primary: { to: '#quote-form', label: 'Get Started Now' },
      secondary: { to: '/contact', label: 'Schedule a Call' },
    }}
  />
)

export default MonetisationQuote
