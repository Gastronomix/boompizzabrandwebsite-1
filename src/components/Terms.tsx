import React from 'react'
import AnimatedSection from './AnimatedSection'
import SectionDivider from './SectionDivider'

const Terms: React.FC = () => {
  return (
    <section 
      id="terms"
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
                Terms & Conditions
              </h1>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-normal, 1.5)',
                  color: 'var(--color-text-primary, #000000)',
                }}
              >
                Last updated: June 2023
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
                This document is an electronic record in terms of Information Technology Act, 2000 and rules there under as applicable and the amended provisions pertaining to electronic records in various statutes as amended by the Information Technology Act, 2000. This document is published in accordance with the provisions of Rule 3 (1) of the Information Technology (Intermediaries guidelines) Rules, 2011 that require publishing the rules and regulations, privacy policy and Terms of Use for access or usage of www.Gastronomix.life website and Gastronomix application for mobile and handheld devices.
              </p>
            </div>
          </AnimatedSection>

          {/* Terms Of Use */}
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
                Terms Of Use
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
                These terms of use (the "Terms of Use") govern your use of our website www.Gastronomix.life (the "Website") and our "Gastronomix" application for mobile and handheld devices (the "App"). The Website and the App are jointly referred to as the "Platform". Please read these Terms of Use carefully before you use the services. If you do not agree to these Terms of Use, you may not use the services on the Platform, and we request you to uninstall the App.
              </p>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                  marginBottom: 'var(--space-4, 1rem)',
                }}
              >
                By installing, downloading or even merely using the Platform, you shall be contracting with Gastronomix and you signify your acceptance to the Terms of Use and other Gastronomix policies (including but not limited to the Cancellation & Refund Policy, Privacy Policy and Take Down Policy) as posted on the Platform from time to time, which takes effect on the date on which you download, install or use the Services, and create a legally binding arrangement to abide by the same.
              </p>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                }}
              >
                The Platform is operated and owned by Delectable Gourmet Private Limited, a company incorporated under the Companies Act, 1956 and having its registered office at No. C19, Skanda Avani C99, Chikkabellandur, Bangalore – 560 035. For the purpose of these Terms of Use, wherever the context so requires, "you" shall mean any natural or legal person who has agreed to become a buyer or customer on the Platform by providing Registration Data while registering on the Platform as a registered user using any computer systems. The terms "Gastronomix", "we", "us" or "our" shall mean Delectable Gourmet Private Limited.
              </p>
            </div>
          </AnimatedSection>

          {/* Platform Services */}
          <AnimatedSection animation="fade-up" delay={300} duration={500}>
            <div style={{ marginBottom: 'var(--space-8, 2rem)' }}>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                }}
              >
                Gastronomix enables transactions between participant restaurants/merchants and buyers, dealing in prepared food and beverages ("Platform Services"). The buyers ("Buyer/s") can choose and place orders ("Orders") from variety of products listed and offered for sale by various neighbourhood merchants including but not limited to the restaurants and eateries ("Merchant/s"), on the Platform and Gastronomix enables delivery of such orders at select localities of serviceable cities across India ("Delivery Services"). The Platform Services and Delivery Services are collectively referred to as "Services". For the delivery services rendered, Gastronomix may charge you delivery fee (inclusive of applicable taxes whenever not expressly mentioned).
              </p>
            </div>
          </AnimatedSection>

          {/* Amendments */}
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
                Amendments
              </h2>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                }}
              >
                These Terms of Use are subject to modifications at any time. We reserve the right to modify or change these Terms of Use and other Gastronomix policies at any time by posting changes on the Platform, and you shall be liable to update yourself of such changes, if any, by accessing the changes on the Platform.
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
                Your continued usage of the services after any change is posted constitutes your acceptance of the amended Terms of Use and other Gastronomix policies. As long as you comply with these Terms of Use, Gastronomix grants you a personal, non-exclusive, non-transferable, limited privilege to access, enter, and use the Platform.
              </p>
            </div>
          </AnimatedSection>

          {/* Use of Platform and Services */}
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
                Use of Platform and Services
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
                All commercial/contractual terms are offered by and agreed to between Buyers and Merchants alone. Gastronomix does not have any control or does not determine or advise or in any way involve itself in the offering or acceptance of such commercial/contractual terms between the Buyers and Merchants.
              </p>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                }}
              >
                Gastronomix is operating an online marketplace and assumes the role of facilitator, and does not at any point of time during any transaction between Buyer and Merchant on the Platform come into or take possession of any of the products or services offered by Merchant.
              </p>
            </div>
          </AnimatedSection>

          {/* Bookings and Financial Terms */}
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
                Bookings and Financial Terms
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
                The Platform allows you to place food order bookings and we will, subject to the terms and conditions set out herein, enable delivery of such order to you.
              </p>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                }}
              >
                All payments made against the purchases/services on the Platform by you shall be compulsorily in Indian Rupees acceptable in the Republic of India. You can pay by (i) credit card or debit card or net banking; (ii) any other RBI approved payment method at the time of booking an order; or (iii) credit or debit card or cash at the time of delivery.
              </p>
            </div>
          </AnimatedSection>

          {/* Account Registration */}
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
                Account Registration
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
                You may access the Platform by registering to create an account ("Gastronomix Account") and become a member ("Membership"). You agree to provide accurate, current and complete information during the registration process and to update such information to keep it accurate, current and complete.
              </p>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                }}
              >
                You are responsible for safeguarding your password. You agree that you will not disclose your password to any third party and that you will take sole responsibility for any activities or actions under your Gastronomix Account, whether or not you have authorized such activities or actions.
              </p>
            </div>
          </AnimatedSection>

          {/* Contact Information */}
          <AnimatedSection animation="fade-up" delay={800} duration={500}>
            <div 
              style={{
                marginTop: 'var(--space-12, 3rem)',
                paddingTop: 'var(--space-8, 2rem)',
                borderTop: '2px solid rgba(229, 36, 19, 0.1)',
              }}
            >
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                }}
              >
                For the complete Terms & Conditions, please contact us at{' '}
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
          </AnimatedSection>
        </div>
      </div>

      {/* Bottom divider */}
      <SectionDivider color="red" position="bottom" />
    </section>
  )
}

export default Terms

