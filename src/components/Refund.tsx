import React from 'react'
import AnimatedSection from './AnimatedSection'
import SectionDivider from './SectionDivider'

const Refund: React.FC = () => {
  return (
    <section 
      id="refund"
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
                Customer Refund Policy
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

          {/* Cancellations */}
          <AnimatedSection animation="fade-up" delay={100} duration={500}>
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
                Cancellations
              </h2>

              {/* Customer Cancellation */}
              <div style={{ marginBottom: 'var(--space-6, 1.5rem)' }}>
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
                  Customer Cancellation
                </h3>
                <p 
                  className="font-body"
                  style={{
                    fontSize: 'var(--text-base, 1rem)',
                    lineHeight: 'var(--leading-relaxed, 1.75)',
                    color: 'var(--color-text-primary, #000000)',
                    marginBottom: 'var(--space-4, 1rem)',
                  }}
                >
                  As a general rule you shall not be entitled to cancel your order once placed. You may choose to cancel your order only within one-minute of the order being placed by you. However, subject to your previous cancellation history, Gastronomix reserves the right to deny any refund to you pursuant to a cancellation initiated by you even if the same is within one-minute.
                </p>
                <p 
                  className="font-body"
                  style={{
                    fontSize: 'var(--text-base, 1rem)',
                    lineHeight: 'var(--leading-relaxed, 1.75)',
                    color: 'var(--color-text-primary, #000000)',
                  }}
                >
                  If you cancel your order after one minute of placing it, Gastronomix shall have a right to charge you 100% of the order amount as the cancellation fee (inclusive of applicable taxes whenever not expressly mentioned), with a right to either not to refund the order value in case your order is prepaid or recover from your subsequent order in case your order is postpaid, to compensate our restaurant/merchants and delivery partners.
                </p>
              </div>

              {/* Non-Customer Cancellation */}
              <div style={{ marginBottom: 'var(--space-6, 1.5rem)' }}>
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
                  Non-Customer Cancellation
                </h3>
                <p 
                  className="font-body"
                  style={{
                    fontSize: 'var(--text-base, 1rem)',
                    lineHeight: 'var(--leading-relaxed, 1.75)',
                    color: 'var(--color-text-primary, #000000)',
                    marginBottom: 'var(--space-4, 1rem)',
                  }}
                >
                  Gastronomix reserves the right to charge you cancellation fee for the orders constrained to be cancelled by Gastronomix for reasons not attributable to Gastronomix, including but not limited to:
                </p>
                <ul 
                  className="font-body"
                  style={{
                    fontSize: 'var(--text-base, 1rem)',
                    lineHeight: 'var(--leading-relaxed, 1.75)',
                    color: 'var(--color-text-primary, #000000)',
                    listStyle: 'disc',
                    paddingLeft: 'var(--space-6, 1.5rem)',
                    marginBottom: 'var(--space-4, 1rem)',
                  }}
                >
                  <li>In the event if the address provided by you is either wrong or falls outside the delivery zone</li>
                  <li>Failure to contact you by phone or email at the time of delivering the order booking</li>
                  <li>Failure to deliver your order due to lack of information, direction or authorization from you at the time of delivery</li>
                  <li>Unavailability of all the items ordered by you at the time of booking the order</li>
                </ul>
                <p 
                  className="font-body"
                  style={{
                    fontSize: 'var(--text-base, 1rem)',
                    lineHeight: 'var(--leading-relaxed, 1.75)',
                    color: 'var(--color-text-primary, #000000)',
                    marginBottom: 'var(--space-4, 1rem)',
                  }}
                >
                  However, in the unlikely event of an item on your order being unavailable, Gastronomix will contact you on the phone number provided to us at the time of placing the order and inform you of such unavailability. In such an event you will be entitled to cancel the entire order and shall be entitled to a refund to an amount upto 100% of the order value.
                </p>
                <p 
                  className="font-body"
                  style={{
                    fontSize: 'var(--text-base, 1rem)',
                    lineHeight: 'var(--leading-relaxed, 1.75)',
                    color: 'var(--color-text-primary, #000000)',
                  }}
                >
                  In case of cancellations for the reasons attributable to Gastronomix or the restaurant partner or delivery partners, Gastronomix shall not charge you any cancellation fee.
                </p>
              </div>

              {/* Cancellation Policy for Gastronomix Stores */}
              <div>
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
                  Cancellation Policy for Gastronomix Stores
                </h3>
                <p 
                  className="font-body"
                  style={{
                    fontSize: 'var(--text-base, 1rem)',
                    lineHeight: 'var(--leading-relaxed, 1.75)',
                    color: 'var(--color-text-primary, #000000)',
                    marginBottom: 'var(--space-4, 1rem)',
                  }}
                >
                  The orders placed by the User using the Platform are non-cancellable and non-refundable except if refund is requested under the following conditions:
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
                  <li>If the order could not be delivered within the stipulated time of delivery i.e. 2 hours</li>
                  <li>If the Merchant cancels the order due to reasons not attributable to User</li>
                  <li>If Gastronomix cancels the order due to reasons not attributable to User</li>
                </ul>
              </div>
            </div>
          </AnimatedSection>

          {/* Refunds */}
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
                Refunds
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
                You may be entitled to a refund for prepaid orders post deduction of cancellation fee as described above or in a manner as deemed fit by Gastronomix in its sole discretion. You shall also be entitled to a refund of portionate value in the event packaging of an item in an order or the complete order, is either tampered or damaged and you refuse to accept at the time of delivery.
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
                You may be entitled to a refund upto 100% of the order value if Gastronomix Delivery Partner fails to deliver the order to you due to a causes attributable to Gastronomix, however such refunds will be assessed on a case to case basis by Gastronomix.
              </p>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                }}
              >
                Our decision on refunds shall be final and binding.
              </p>
            </div>
          </AnimatedSection>

          {/* Refund Timelines Table */}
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
                Refund Timelines
              </h2>
              <div 
                style={{
                  overflowX: 'auto',
                  marginBottom: 'var(--space-6, 1.5rem)',
                }}
              >
                <table 
                  className="font-body"
                  style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    fontSize: 'var(--text-base, 1rem)',
                    lineHeight: 'var(--leading-normal, 1.5)',
                  }}
                >
                  <thead>
                    <tr style={{ borderBottom: '2px solid rgba(229, 36, 19, 0.2)' }}>
                      <th 
                        className="font-heading uppercase"
                        style={{
                          padding: 'var(--space-4, 1rem)',
                          textAlign: 'left',
                          fontWeight: 'var(--weight-bold, 700)',
                          letterSpacing: 'var(--tracking-wide, 0.05em)',
                          color: 'var(--color-text-primary, #000000)',
                        }}
                      >
                        Payment Method
                      </th>
                      <th 
                        className="font-heading uppercase"
                        style={{
                          padding: 'var(--space-4, 1rem)',
                          textAlign: 'left',
                          fontWeight: 'var(--weight-bold, 700)',
                          letterSpacing: 'var(--tracking-wide, 0.05em)',
                          color: 'var(--color-text-primary, #000000)',
                        }}
                      >
                        Refund Source
                      </th>
                      <th 
                        className="font-heading uppercase"
                        style={{
                          padding: 'var(--space-4, 1rem)',
                          textAlign: 'left',
                          fontWeight: 'var(--weight-bold, 700)',
                          letterSpacing: 'var(--tracking-wide, 0.05em)',
                          color: 'var(--color-text-primary, #000000)',
                        }}
                      >
                        TAT
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid rgba(229, 36, 19, 0.1)' }}>
                      <td style={{ padding: 'var(--space-4, 1rem)', color: 'var(--color-text-primary, #000000)' }}>
                        Net Banking
                      </td>
                      <td style={{ padding: 'var(--space-4, 1rem)', color: 'var(--color-text-primary, #000000)' }}>
                        Source
                      </td>
                      <td style={{ padding: 'var(--space-4, 1rem)', color: 'var(--color-text-primary, #000000)' }}>
                        5-7 Business Days
                      </td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid rgba(229, 36, 19, 0.1)' }}>
                      <td style={{ padding: 'var(--space-4, 1rem)', color: 'var(--color-text-primary, #000000)' }}>
                        Debit/Credit Cards
                      </td>
                      <td style={{ padding: 'var(--space-4, 1rem)', color: 'var(--color-text-primary, #000000)' }}>
                        Source
                      </td>
                      <td style={{ padding: 'var(--space-4, 1rem)', color: 'var(--color-text-primary, #000000)' }}>
                        4-7 Business Days
                      </td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid rgba(229, 36, 19, 0.1)' }}>
                      <td style={{ padding: 'var(--space-4, 1rem)', color: 'var(--color-text-primary, #000000)' }}>
                        UPI
                      </td>
                      <td style={{ padding: 'var(--space-4, 1rem)', color: 'var(--color-text-primary, #000000)' }}>
                        Source
                      </td>
                      <td style={{ padding: 'var(--space-4, 1rem)', color: 'var(--color-text-primary, #000000)' }}>
                        2-4 Business Days
                      </td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid rgba(229, 36, 19, 0.1)' }}>
                      <td style={{ padding: 'var(--space-4, 1rem)', color: 'var(--color-text-primary, #000000)' }}>
                        Wallets (Paytm/Mobikwik/Freecharge)
                      </td>
                      <td style={{ padding: 'var(--space-4, 1rem)', color: 'var(--color-text-primary, #000000)' }}>
                        Source
                      </td>
                      <td style={{ padding: 'var(--space-4, 1rem)', color: 'var(--color-text-primary, #000000)' }}>
                        1 Hour
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </AnimatedSection>

          {/* Payment at Delivery */}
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
                Payment at Delivery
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
                In case of payment at the time of delivery, you will not be required to pay for:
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
                <li>Orders where packaging is either tampered or damaged at the time of delivery</li>
                <li>Wrong order being delivered</li>
                <li>Items missing from your order at the time of delivery</li>
              </ul>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-text-primary, #000000)',
                  marginTop: 'var(--space-4, 1rem)',
                }}
              >
                Provided the same is communicated to Gastronomix Customer Care before the order is marked delivered.
              </p>
            </div>
          </AnimatedSection>

          {/* Contact Information */}
          <AnimatedSection animation="fade-up" delay={500} duration={500}>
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
                For any queries regarding refunds, please contact us at{' '}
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

export default Refund

