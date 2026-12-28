'use client'
import Image from 'next/image';
import { DemoHeader } from '../components/demo-header'
import { createCustomTheme, themeToStyleObject } from '@scala-sites/themes'
import { ReviewCarousel } from '@scala-sites/core/components/review-carousel'
import { WhatsAppCTA } from '@scala-sites/core/components/whatsapp-cta'
import { Footer } from '@scala-sites/core/components/footer'
import { FAQAccordion } from '@scala-sites/core/components/faq-accordion'
import { VehicleInventory } from '@scala-sites/autoos/components/vehicle-inventory'
import { FinanceCalculator } from '@scala-sites/autoos/components/finance-calculator'
import { TestDriveBooking } from '@scala-sites/autoos/components/test-drive-booking'
import type { InventoryVehicle } from '@scala-sites/autoos/components/vehicle-inventory'

// ─────────────────────────────────────────────
// JSON-LD
// ─────────────────────────────────────────────
const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AutoDealer',
  name: 'Kensington Motors',
  description: 'Premium cars, transparent pricing, expert service on Brompton Road, London.',
  url: 'https://kensingtonmotors.example.com',
  telephone: '+44 20 7946 0320',
  email: 'enquiries@kensingtonmotors.example',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '120 Brompton Road',
    addressLocality: 'London',
    postalCode: 'SW3 1JJ',
    addressCountry: 'GB',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 51.4985,
    longitude: -0.1640,
  },
  openingHours: 'Mo-Sa 09:00-18:00, Su 10:00-16:00',
  priceRange: '£££',
  foundingDate: '1985',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: 4,
    bestRating: 5,
    worstRating: 1,
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  dateModified: '2026-08-11',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What does "Certified Pre-Owned" mean at Kensington Motors?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every Certified Pre-Owned vehicle passes our 170-point inspection, comes with a minimum 12-month comprehensive warranty, full HPI check, and a fresh MOT or service where due. Only vehicles under 5 years old with fewer than 60,000 miles qualify.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I part-exchange my current vehicle?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Absolutely. We accept all makes and models as part-exchange. Simply bring your vehicle to the showroom or request an online valuation via WhatsApp. We aim to provide a formal offer within 30 minutes of inspection.',
      },
    },
    {
      '@type': 'Question',
      name: 'What finance options are available?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We offer Hire Purchase (HP), Personal Contract Purchase (PCP), and Lease Purchase through our panel of FCA-authorised lenders. Representative APR 9.9%. Subject to status — 18+ only. Use our online calculator for an instant estimate.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does a test drive last?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Standard test drives are 45 minutes. For vehicles over £40,000 or for customers travelling from outside London, we offer extended 90-minute slots — just mention this when booking.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you offer home delivery?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We deliver anywhere in mainland UK. Delivery within the M25 is complimentary. For national delivery, a flat fee of £199 applies, including full handover documentation and a video walkthrough of your vehicle.',
      },
    },
  ],
}

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────
const vehicles: InventoryVehicle[] = [
  { id: '1', make: 'BMW', model: 'M5 Competition', year: 2022, mileage: 14200, fuelType: 'Petrol', transmission: 'Automatic', bodyStyle: 'Sedan', condition: 'Certified', price: 62950, currency: 'GBP', monthlyFrom: 1434, image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80' },
  { id: '2', make: 'Tesla', model: 'Model 3 Long Range', year: 2023, mileage: 12400, fuelType: 'Electric', transmission: 'Automatic', bodyStyle: 'Sedan', condition: 'Certified', price: 31995, currency: 'GBP', monthlyFrom: 729, image: 'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800&q=80' },
  { id: '3', make: 'Hyundai', model: 'Accent', year: 2022, mileage: 28700, fuelType: 'Petrol', transmission: 'Manual', bodyStyle: 'Sedan', condition: 'Used', price: 11995, currency: 'GBP', monthlyFrom: 273, image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&q=80' },
  { id: '4', make: 'Tesla', model: 'Model 3 Rear-Wheel Drive', year: 2026, mileage: 0, fuelType: 'Electric', transmission: 'Automatic', bodyStyle: 'Sedan', condition: 'New', price: 39990, currency: 'GBP', monthlyFrom: 911, image: 'https://images.unsplash.com/photo-1561580125-028ee3bd62eb?w=800&q=80' },
  { id: '5', make: 'Mercedes-AMG', model: 'GT Coupé', year: 2021, mileage: 8200, fuelType: 'Petrol', transmission: 'Automatic', bodyStyle: 'Coupe', condition: 'Used', price: 89500, currency: 'GBP', monthlyFrom: 2039, image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&q=80' },
  { id: '6', make: 'Audi', model: 'RS 6 Avant', year: 2021, mileage: 41300, fuelType: 'Petrol', transmission: 'Automatic', bodyStyle: 'Estate', condition: 'Used', price: 58995, currency: 'GBP', monthlyFrom: 1344, image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80' },
  { id: '7', make: 'Volkswagen', model: 'Polo', year: 2023, mileage: 6900, fuelType: 'Petrol', transmission: 'Manual', bodyStyle: 'Hatchback', condition: 'Certified', price: 17495, currency: 'GBP', monthlyFrom: 399, image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&q=80' },
  { id: '8', make: 'Toyota', model: 'Corolla Hybrid Saloon', year: 2022, mileage: 19800, fuelType: 'Hybrid', transmission: 'Automatic', bodyStyle: 'Sedan', condition: 'Used', price: 18795, currency: 'GBP', monthlyFrom: 428, image: 'https://images.unsplash.com/photo-1638618164682-12b986ec2a75?w=800&q=80' },
]

const testDriveVehicles = vehicles.map(v => ({
  id: v.id,
  label: `${v.year} ${v.make} ${v.model} — ${new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 }).format(v.price)}`,
}))

const reviews = [
  { id: '1', author: 'Jonathan Ashworth', rating: 5, text: 'Purchased my BMW M5 from Kensington Motors last month. The team was professional, zero pressure, and the car was presented in immaculate condition. A genuinely premium experience.', date: '2026-07-18', source: 'Google', verified: true },
  { id: '2', author: 'Priya Nair', rating: 5, text: 'Switched from a diesel SUV to the Tesla Model 3 on the team\'s recommendation. They walked me through every option, arranged the finance in under an hour, and the handover was seamless.', date: '2026-07-02', source: 'Google', verified: true },
  { id: '3', author: 'Marcus Steinfeld', rating: 5, text: 'Traded in my old Audi and drove away in a certified Volkswagen Polo the same afternoon. The part-exchange valuation was fair and transparent. Highly recommend Kensington Motors.', date: '2026-06-14', source: 'Google', verified: true },
  { id: '4', author: 'Sophie Beaumont', rating: 5, text: 'The finance calculator on the website made it easy to plan my budget before visiting the showroom. No surprises at the desk — everything was exactly as discussed. Five stars.', date: '2026-05-29', source: 'Trustpilot', verified: true },
]

const faqs = [
  { question: 'What does "Certified Pre-Owned" mean at Kensington Motors?', answer: 'Every Certified Pre-Owned vehicle passes our 170-point inspection, comes with a minimum 12-month comprehensive warranty, full HPI check, and a fresh MOT or service where due. Only vehicles under 5 years old with fewer than 60,000 miles qualify.' },
  { question: 'Can I part-exchange my current vehicle?', answer: 'Absolutely. We accept all makes and models as part-exchange. Simply bring your vehicle to the showroom or request an online valuation via WhatsApp. We aim to provide a formal offer within 30 minutes of inspection.' },
  { question: 'What finance options are available?', answer: 'We offer Hire Purchase (HP), Personal Contract Purchase (PCP), and Lease Purchase through our panel of FCA-authorised lenders. Representative APR 9.9%. Subject to status — 18+ only. Use our online calculator for an instant estimate.' },
  { question: 'How long does a test drive last?', answer: 'Standard test drives are 45 minutes. For vehicles over £40,000 or for customers travelling from outside London, we offer extended 90-minute slots — just mention this when booking.' },
  { question: 'Do you offer home delivery?', answer: 'Yes. We deliver anywhere in mainland UK. Delivery within the M25 is complimentary. For national delivery, a flat fee of £199 applies, including full handover documentation and a video walkthrough of your vehicle.' },
]

const siteConfig = {
  name: 'Kensington Motors',
  tagline: 'Premium cars. Transparent pricing. Expert service.',
  phone: '+44 20 7946 0320',
  email: 'enquiries@kensingtonmotors.example',
  address: '120 Brompton Road, London SW3 1JJ',
  social: { instagram: '#', facebook: '#' },
}

// ─────────────────────────────────────────────
// HERO
// ─────────────────────────────────────────────
const pageCss = `
  #top [id] { scroll-margin-top: 72px; }
  .auto-hero { background: #0c0c0c; position: relative; overflow: hidden; }
  .auto-hero-media { position: relative; height: 260px; }
  .auto-hero-media img { width: 100%; height: 100%; object-fit: cover; object-position: 70% 65%; }
  .auto-hero-shade { position: absolute; inset: 0; background: linear-gradient(to top, #0c0c0c 0%, transparent 40%); }
  .auto-hero-copy { position: relative; max-width: 1280px; margin: 0 auto; padding: 24px 20px 48px; }
  .auto-hero-cta { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 12px 28px; font-size: 16px; font-weight: 700; text-decoration: none; flex: 1 1 220px; max-width: 280px; }
  @media (min-width: 768px) {
    .auto-hero { min-height: min(720px, 88vh); display: flex; align-items: center; }
    .auto-hero-media { position: absolute; inset: 0; height: auto; }
    .auto-hero-shade { background: linear-gradient(to right, #0c0c0c 0%, rgba(12,12,12,0.92) 35%, rgba(12,12,12,0.45) 55%, transparent 80%); }
    .auto-hero-copy { width: 100%; padding: 80px 48px; }
  }
  #inventory h3 ~ div:last-child { flex-wrap: wrap; }
  #inventory h3 ~ div:last-child > button { flex: 1 1 auto !important; min-height: 44px; padding: 10px 14px !important; white-space: nowrap; }
  #faq h2 { position: static !important; width: auto !important; height: auto !important; margin: 0 !important; overflow: visible !important; clip: auto !important; white-space: normal !important; text-align: center; font-size: 2rem; font-weight: 700; }
`

function AutoHero() {
  return (
    <section className="auto-hero">
      <div className="auto-hero-media">
        <Image src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1800&q=80"
          alt="Sports car in a dealership showroom" width={1800} height={1200} priority />
        <div className="auto-hero-shade" />
      </div>

      <div className="auto-hero-copy">
        <div style={{ maxWidth: '600px' }}>
          <p style={{ color: '#e8d5a3', fontSize: '14px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '16px' }}>
            Brompton Road, London &middot; Premium Showroom
          </p>
          <h1 style={{ fontSize: 'clamp(40px, 7vw, 92px)', fontWeight: 800, lineHeight: 0.95, letterSpacing: '-0.02em', textTransform: 'uppercase', marginBottom: '24px', color: '#ffffff' }}>
            <span style={{ display: 'block', color: '#e8d5a3' }}>Kensington</span>
            <span style={{ display: 'block' }}>Motors</span>
          </h1>
          <p style={{ color: '#f3f4f6', fontSize: '18px', fontWeight: 400, lineHeight: 1.6, maxWidth: '460px', marginBottom: '32px' }}>
            New, certified, and quality used cars &mdash; transparent pricing,
            flexible finance, and expert guidance on Brompton Road since 1985.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '32px' }}>
            <a href="#inventory" className="auto-hero-cta" style={{ background: '#d4af37', color: '#0c0c0c' }}>
              Browse Inventory
            </a>
            <a href="#test-drive" className="auto-hero-cta" style={{ border: '2px solid #e8d5a3', color: '#ffffff', background: 'rgba(12,12,12,0.6)' }}>
              Book a Test Drive
            </a>
          </div>
          <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 24px', color: '#f3f4f6', fontSize: '15px', borderTop: '1px solid rgba(232,213,163,0.35)', paddingTop: '20px', listStyle: 'none', paddingLeft: 0, margin: 0 }}>
            <li>&#10003; 170-point inspection</li>
            <li>&#10003; 12-month warranty</li>
            <li>&#10003; FCA-authorised finance</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// PAGE
// ─────────────────────────────────────────────
export default function AutoDemo() {
  const theme = createCustomTheme('minimal', {
    primary: '#1c1c1c',
    primaryHover: '#2d2d2d',
    accent: '#2563eb',
    background: '#ffffff',
    surface: '#f8f9fa',
    secondary: '#f1f3f5',
    text: '#1c1c1c',
    textMuted: '#6b7280',
    border: '#e5e7eb',
  })

  return (
    <div id="top" style={themeToStyleObject(theme) as React.CSSProperties}>
      <style dangerouslySetInnerHTML={{ __html: pageCss }} />
      <DemoHeader
        name="Kensington Motors"
        links={[
          { label: 'Inventory', href: '#inventory' },
          { label: 'Finance', href: '#finance' },
          { label: 'Reviews', href: '#reviews' },
          { label: 'FAQ', href: '#faq' },
        ]}
        cta={{ label: 'Book test drive', href: '#test-drive' }}
      />

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Custom Hero */}
      <AutoHero />

      <div id="inventory">
        <VehicleInventory
          vehicles={vehicles}
          locale="en"
          onViewDetails={id => console.log('View details', id)}
          onBookTestDrive={id => {
            const el = document.getElementById('test-drive')
            if (el) el.scrollIntoView({ behavior: 'smooth' })
          }}
        />
      </div>

      <div id="finance">
        <FinanceCalculator
          vehiclePrice={32000}
          currency="GBP"
          locale="en"
          defaultApr={9.9}
        />
      </div>

      <div id="test-drive">
        <TestDriveBooking
          vehicles={testDriveVehicles}
          title="Book Your Test Drive"
          subtitle="Experience any vehicle from our inventory. Slots available 7 days a week at our Brompton Road showroom."
        />
      </div>

      <div id="reviews">
        <ReviewCarousel reviews={reviews} locale="en" />
      </div>

      <div id="faq">
        <FAQAccordion items={faqs} verticalName="AutoOS" locale="en" />
      </div>

      <Footer config={siteConfig} locale="en" />

      <WhatsAppCTA
        phoneNumber="442079460320"
        message="Hi, I'm interested in a vehicle at Kensington Motors. Could you help me?"
      />
    </div>
  )
}
