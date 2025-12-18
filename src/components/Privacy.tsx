import React from 'react'
import AnimatedSection from './AnimatedSection'
import SectionDivider from './SectionDivider'

const Privacy: React.FC = () => {
  return (
    <section 
      id="privacy"
      className="relative bg-white"
      style={{
        paddingTop: 'clamp(4rem, 8vw, 8rem)',
        paddingBottom: 'clamp(4rem, 8vw, 8rem)',
      }}
    >
      {/* Top divider */}
      <SectionDivider color="red" position="top" />

      <div className="container-custom">
        <div 
          className="mx-auto"
          style={{
            maxWidth: 'var(--content-max, 800px)',
          }}
        >
          {/* Header */}
          <AnimatedSection animation="fade-up" delay={0} duration={500}>
            <div style={{ marginBottom: 'var(--space-12, 3rem)' }}>
              <h1 
                className="font-heading uppercase"
                style={{
                  fontSize: 'var(--text-h1, clamp(2.5rem, 6vw, 4.5rem))',
                  fontWeight: 'var(--weight-bold, 700)',
                  letterSpacing: 'var(--tracking-wide, 0.05em)',
                  lineHeight: 'var(--leading-tight, 1.1)',
                  color: 'var(--color-text-primary, #000000)',
                  marginBottom: 'var(--space-4, 1rem)',
                }}
              >
                Privacy Policy
              </h1>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-normal, 1.5)',
                  color: 'var(--color-text-primary, #000000)',
                }}
              >
                Last updated: June 17, 2023
              </p>
            </div>
          </AnimatedSection>

          {/* Introduction */}
          <AnimatedSection animation="fade-up" delay={100} duration={500}>
            <div style={{ marginBottom: 'var(--space-8, 2rem)' }}>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                }}
              >
                This Privacy Policy ("Policy") describes the policies and procedures on the collection, use, disclosure and protection of your information when you use our website located at Gastronomix.life, or the Gastronomix mobile application (collectively, "Gastronomix Platform") made available by Delectable Gourmet Private Limited ("Gastronomix", "Company", "we", "us" and "our"), a private company established under the laws of India having its registered office at C-19, Skanda Avani C99, Chikkabellandur, Carmelaram PO, Bangalore – 560035.
              </p>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                  marginTop: 'var(--space-4, 1rem)',
                }}
              >
                The terms "you" and "your" refer to the user of the Gastronomix Platform. The term "Services" refers to any services offered by Gastronomix whether on the Gastronomix Platform or otherwise.
              </p>
            </div>
          </AnimatedSection>

          {/* Your Consent */}
          <AnimatedSection animation="fade-up" delay={200} duration={500}>
            <div style={{ marginBottom: 'var(--space-8, 2rem)' }}>
              <h2 
                className="font-heading uppercase"
                style={{
                  fontSize: 'var(--text-h2, clamp(2rem, 5vw, 3.5rem))',
                  fontWeight: 'var(--weight-bold, 700)',
                  letterSpacing: 'var(--tracking-wide, 0.05em)',
                  lineHeight: 'var(--leading-tight, 1.1)',
                  color: 'var(--color-text-primary, #000000)',
                  marginBottom: 'var(--space-6, 1.5rem)',
                }}
              >
                Your Consent
              </h2>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                }}
              >
                By using the Gastronomix Platform and the Services, you agree and consent to the collection, transfer, use, storage, disclosure and sharing of your information as described and collected by us in accordance with this Policy. If you do not agree with the Policy, please do not use or access the Gastronomix Platform.
              </p>
            </div>
          </AnimatedSection>

          {/* Policy Changes */}
          <AnimatedSection animation="fade-up" delay={300} duration={500}>
            <div style={{ marginBottom: 'var(--space-8, 2rem)' }}>
              <h2 
                className="font-heading uppercase"
                style={{
                  fontSize: 'var(--text-h2, clamp(2rem, 5vw, 3.5rem))',
                  fontWeight: 'var(--weight-bold, 700)',
                  letterSpacing: 'var(--tracking-wide, 0.05em)',
                  lineHeight: 'var(--leading-tight, 1.1)',
                  color: 'var(--color-text-primary, #000000)',
                  marginBottom: 'var(--space-6, 1.5rem)',
                }}
              >
                Policy Changes
              </h2>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                }}
              >
                We may occasionally update this Policy and such changes will be posted on this page. If we make any significant changes to this Policy we will endeavour to provide you with reasonable notice of such changes, such as via prominent notice on the Gastronomix Platform or to your email address on record.
              </p>
            </div>
          </AnimatedSection>

          {/* Information We Collect */}
          <AnimatedSection animation="fade-up" delay={400} duration={500}>
            <div style={{ marginBottom: 'var(--space-8, 2rem)' }}>
              <h2 
                className="font-heading uppercase"
                style={{
                  fontSize: 'var(--text-h2, clamp(2rem, 5vw, 3.5rem))',
                  fontWeight: 'var(--weight-bold, 700)',
                  letterSpacing: 'var(--tracking-wide, 0.05em)',
                  lineHeight: 'var(--leading-tight, 1.1)',
                  color: 'var(--color-text-primary, #000000)',
                  marginBottom: 'var(--space-6, 1.5rem)',
                }}
              >
                Information We Collect From You
              </h2>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                  marginBottom: 'var(--space-4, 1rem)',
                }}
              >
                We will collect and process the following information about you:
              </p>
              
              <div style={{ marginTop: 'var(--space-6, 1.5rem)' }}>
                <h3 
                  className="font-heading uppercase"
                  style={{
                    fontSize: 'var(--text-h3, clamp(1.5rem, 4vw, 2.5rem))',
                    fontWeight: 'var(--weight-bold, 700)',
                    letterSpacing: 'var(--tracking-wide, 0.05em)',
                    lineHeight: 'var(--leading-tight, 1.1)',
                    color: 'var(--color-text-primary, #000000)',
                    marginBottom: 'var(--space-4, 1rem)',
                  }}
                >
                  Information you give us
                </h3>
                <ul 
                  className="font-body"
                  style={{
                    fontSize: 'var(--text-base, 1rem)',
                    lineHeight: 'var(--leading-relaxed, 1.75)',
                    color: 'var(--color-text-primary, #000000)',
                    listStyle: 'disc',
                    paddingLeft: 'var(--space-6, 1.5rem)',
                    marginBottom: 'var(--space-6, 1.5rem)',
                  }}
                >
                  <li>Account information including name, email, phone number, address, payment information</li>
                  <li>Content you provide including reviews, ordering details, favorite vendors</li>
                  <li>Communication records when you contact us for customer support</li>
                </ul>

                <h3 
                  className="font-heading uppercase"
                  style={{
                    fontSize: 'var(--text-h3, clamp(1.5rem, 4vw, 2.5rem))',
                    fontWeight: 'var(--weight-bold, 700)',
                    letterSpacing: 'var(--tracking-wide, 0.05em)',
                    lineHeight: 'var(--leading-tight, 1.1)',
                    color: 'var(--color-text-primary, #000000)',
                    marginBottom: 'var(--space-4, 1rem)',
                    marginTop: 'var(--space-6, 1.5rem)',
                  }}
                >
                  Information we collect about you
                </h3>
                <ul 
                  className="font-body"
                  style={{
                    fontSize: 'var(--text-base, 1rem)',
                    lineHeight: 'var(--leading-relaxed, 1.75)',
                    color: 'var(--color-text-primary, #000000)',
                    listStyle: 'disc',
                    paddingLeft: 'var(--space-6, 1.5rem)',
                    marginBottom: 'var(--space-6, 1.5rem)',
                  }}
                >
                  <li>Location information (GPS, IP address)</li>
                  <li>Usage and preference information</li>
                  <li>Transaction details and activity on the Platform</li>
                  <li>Device information and analytics</li>
                </ul>

                <h3 
                  className="font-heading uppercase"
                  style={{
                    fontSize: 'var(--text-h3, clamp(1.5rem, 4vw, 2.5rem))',
                    fontWeight: 'var(--weight-bold, 700)',
                    letterSpacing: 'var(--tracking-wide, 0.05em)',
                    lineHeight: 'var(--leading-tight, 1.1)',
                    color: 'var(--color-text-primary, #000000)',
                    marginBottom: 'var(--space-4, 1rem)',
                    marginTop: 'var(--space-6, 1.5rem)',
                  }}
                >
                  Information we receive from other sources
                </h3>
                <ul 
                  className="font-body"
                  style={{
                    fontSize: 'var(--text-base, 1rem)',
                    lineHeight: 'var(--leading-relaxed, 1.75)',
                    color: 'var(--color-text-primary, #000000)',
                    listStyle: 'disc',
                    paddingLeft: 'var(--space-6, 1.5rem)',
                  }}
                >
                  <li>Information from third parties, partners, or affiliated companies</li>
                  <li>Information from social networking services when you sign in through them</li>
                </ul>
              </div>
            </div>
          </AnimatedSection>

          {/* Cookies */}
          <AnimatedSection animation="fade-up" delay={500} duration={500}>
            <div style={{ marginBottom: 'var(--space-8, 2rem)' }}>
              <h2 
                className="font-heading uppercase"
                style={{
                  fontSize: 'var(--text-h2, clamp(2rem, 5vw, 3.5rem))',
                  fontWeight: 'var(--weight-bold, 700)',
                  letterSpacing: 'var(--tracking-wide, 0.05em)',
                  lineHeight: 'var(--leading-tight, 1.1)',
                  color: 'var(--color-text-primary, #000000)',
                  marginBottom: 'var(--space-6, 1.5rem)',
                }}
              >
                Cookies
              </h2>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                  marginBottom: 'var(--space-4, 1rem)',
                }}
              >
                Our Gastronomix Platform and third parties with whom we partner, may use cookies, pixel tags, web beacons, mobile device IDs, and similar files or technologies to collect and store information with respect to your use of the Services.
              </p>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                }}
              >
                Cookies are small files that are stored on your browser or device by websites. We use cookies for purposes such as authenticating users, remembering preferences, analyzing site traffic, and delivering relevant advertising.
              </p>
            </div>
          </AnimatedSection>

          {/* Uses of Your Information */}
          <AnimatedSection animation="fade-up" delay={600} duration={500}>
            <div style={{ marginBottom: 'var(--space-8, 2rem)' }}>
              <h2 
                className="font-heading uppercase"
                style={{
                  fontSize: 'var(--text-h2, clamp(2rem, 5vw, 3.5rem))',
                  fontWeight: 'var(--weight-bold, 700)',
                  letterSpacing: 'var(--tracking-wide, 0.05em)',
                  lineHeight: 'var(--leading-tight, 1.1)',
                  color: 'var(--color-text-primary, #000000)',
                  marginBottom: 'var(--space-6, 1.5rem)',
                }}
              >
                Uses of Your Information
              </h2>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                  marginBottom: 'var(--space-4, 1rem)',
                }}
              >
                We use the information we collect for the following purposes:
              </p>
              <ul 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                  listStyle: 'disc',
                  paddingLeft: 'var(--space-6, 1.5rem)',
                }}
              >
                <li>To provide, personalise, maintain and improve our products and services</li>
                <li>To carry out our obligations arising from contracts entered into between you and us</li>
                <li>To administer and enhance the security of our Platform</li>
                <li>To provide you with information about services that may interest you</li>
                <li>To understand our users and improve our Services</li>
                <li>To measure and understand the effectiveness of advertising</li>
              </ul>
            </div>
          </AnimatedSection>

          {/* Disclosure of Your Information */}
          <AnimatedSection animation="fade-up" delay={700} duration={500}>
            <div style={{ marginBottom: 'var(--space-8, 2rem)' }}>
              <h2 
                className="font-heading uppercase"
                style={{
                  fontSize: 'var(--text-h2, clamp(2rem, 5vw, 3.5rem))',
                  fontWeight: 'var(--weight-bold, 700)',
                  letterSpacing: 'var(--tracking-wide, 0.05em)',
                  lineHeight: 'var(--leading-tight, 1.1)',
                  color: 'var(--color-text-primary, #000000)',
                  marginBottom: 'var(--space-6, 1.5rem)',
                }}
              >
                Disclosure of Your Information
              </h2>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                  marginBottom: 'var(--space-4, 1rem)',
                }}
              >
                We may share your information with:
              </p>
              <ul 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                  listStyle: 'disc',
                  paddingLeft: 'var(--space-6, 1.5rem)',
                }}
              >
                <li>Service providers and vendors who support our business</li>
                <li>Partner restaurants/merchants when you place orders</li>
                <li>Other users (for delivery partners, we share name, phone number, tracking details)</li>
                <li>Governmental agencies when required by law</li>
                <li>Advertisers and advertising networks (with appropriate opt-out options)</li>
              </ul>
            </div>
          </AnimatedSection>

          {/* Data Security */}
          <AnimatedSection animation="fade-up" delay={800} duration={500}>
            <div style={{ marginBottom: 'var(--space-8, 2rem)' }}>
              <h2 
                className="font-heading uppercase"
                style={{
                  fontSize: 'var(--text-h2, clamp(2rem, 5vw, 3.5rem))',
                  fontWeight: 'var(--weight-bold, 700)',
                  letterSpacing: 'var(--tracking-wide, 0.05em)',
                  lineHeight: 'var(--leading-tight, 1.1)',
                  color: 'var(--color-text-primary, #000000)',
                  marginBottom: 'var(--space-6, 1.5rem)',
                }}
              >
                Data Security
              </h2>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                }}
              >
                We have in place appropriate technical and security measures to secure the information collected by us. We use vault and tokenization services from third party service providers to protect sensitive personal information. However, please be aware that the transmission of information via the internet is not completely secure.
              </p>
            </div>
          </AnimatedSection>

          {/* Grievance Officer */}
          <AnimatedSection animation="fade-up" delay={900} duration={500}>
            <div 
              style={{
                marginTop: 'var(--space-12, 3rem)',
                paddingTop: 'var(--space-8, 2rem)',
                borderTop: '2px solid rgba(229, 36, 19, 0.1)',
              }}
            >
              <h2 
                className="font-heading uppercase"
                style={{
                  fontSize: 'var(--text-h2, clamp(2rem, 5vw, 3.5rem))',
                  fontWeight: 'var(--weight-bold, 700)',
                  letterSpacing: 'var(--tracking-wide, 0.05em)',
                  lineHeight: 'var(--leading-tight, 1.1)',
                  color: 'var(--color-text-primary, #000000)',
                  marginBottom: 'var(--space-6, 1.5rem)',
                }}
              >
                Grievance Officer
              </h2>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                  marginBottom: 'var(--space-4, 1rem)',
                }}
              >
                If you have any queries relating to the processing or usage of information provided by you, please contact:
              </p>
              <div 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                }}
              >
                <p style={{ fontWeight: 'var(--weight-bold, 700)', marginBottom: 'var(--space-2, 0.5rem)' }}>
                  Gastronomix Grievance Officer
                </p>
                <p style={{ marginBottom: 'var(--space-2, 0.5rem)' }}>
                  Delectable Gourmet Pvt Ltd
                </p>
                <p style={{ marginBottom: 'var(--space-2, 0.5rem)' }}>
                  C-19, Skanda Avani C99, Chikkabellandur, Bangalore – 560035
                </p>
                <p>
                  Email:{' '}
                  <a
                    href="mailto:info@gastronomix.life"
                    style={{
                      color: 'var(--color-primary-red, #E52413)',
                      textDecoration: 'none',
                      fontWeight: 'var(--weight-bold, 700)',
                      transition: 'opacity 0.3s ease',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                    onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                  >
                    info@gastronomix.life
                  </a>
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Bottom divider */}
      <SectionDivider color="red" position="bottom" />
    </section>
  )
}

export default Privacy

