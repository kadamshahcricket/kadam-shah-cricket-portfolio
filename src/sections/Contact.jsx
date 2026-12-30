import { Actions } from "../components/Actions";
import { ContactDetails } from "../components/Actions";
import Social from "../components/Social";
export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h1>Let's Talk Cricket.</h1>
      <div className="contact-content">
        <div>
          <p>
            Whether you are a parent looking for cricket coaching for your
            child, a player looking to improve your game, or a cricket
            organisation exploring professional collaborations, I would be happy
            to hear from you.
          </p>
          <p>
            I offer personal cricket coaching in Ahmedabad, online mentoring
            across India and internationally, and welcome conversations around
            academy development, sports business and professional opportunities
            within the cricket industry.
          </p>
        </div>
        <div>
          <ContactDetails />
          <p>
            Based in: Ahmedabad, Gujarat, India. In-person coaching by
            appointment.
          </p>
          <p>
            Online Availability: India & International. Gujarati, Hindi and
            English.
          </p>
          <Actions ids={["message", "email"]} />
        </div>
      </div>
      <section aria-label="How Can I Help You?">
        <h2>How Can I Help You?</h2>
        <div className="copy-grid enquiries">
          <article className="contact-opportunity">
            <div>
              <h3>Cricket Coaching & Mentoring</h3>
              <p>
                For parents, beginners, developing players and competitive
                cricketers looking for personal coaching, fast-bowling guidance,
                batting fundamentals, video analysis or online mentoring.
              </p>
              <Actions ids={["book"]} />
            </div>
          </article>
          <article className="contact-opportunity">
            <div>
              <h3>Cricket & Sports Business Collaborations</h3>
              <p>
                For academies, clubs, manufacturers and sports businesses
                interested in equipment sourcing, sportswear, academy
                development and potential sports technology collaborations.
              </p>
              <Actions ids={["business"]} />
            </div>
          </article>
          <article className="contact-opportunity">
            <div>
              <h3>Professional Opportunities</h3>
              <p>
                Open to conversations involving cricket coaching, sports
                management, academy operations, leadership and
                technology-enabled opportunities across India and
                internationally.
              </p>
              <Actions ids={["professional"]} />
            </div>
          </article>
        </div>
      </section>
      <section aria-label="Start a Conversation">
        <h2>Start a Conversation</h2>
        <p>Choose your enquiry type and prepare a WhatsApp message.</p>
        <p>
          For children, enquiries should be made by a parent or guardian. Please
          do not include sensitive personal or medical information.
        </p>
        <Actions ids={["book", "business"]} />
      </section>
      <section aria-label="Coaching Location & Availability">
        <h2>Coaching Location & Availability</h2>
        <dl className="copy-grid playing-profile">
          <div>
            <dt>Primary coaching venue</dt>
            <dd>Sardar Patel Stadium, Ahmedabad</dd>
          </div>
          <div>
            <dt>Service areas</dt>
            <dd>Across Ahmedabad</dd>
          </div>
          <div>
            <dt>Online mentoring</dt>
            <dd>India and international</dd>
          </div>
          <div>
            <dt>Session formats</dt>
            <dd>One-to-one, group and online</dd>
          </div>
          <div>
            <dt>Minimum age</dt>
            <dd>Around 5–6 years, based on readiness</dd>
          </div>
          <div>
            <dt>Languages</dt>
            <dd>Gujarati, Hindi and English</dd>
          </div>
          <div>
            <dt>Availability</dt>
            <dd>By appointment</dd>
          </div>
          <div>
            <dt>Session fees</dt>
            <dd>Discussed during enquiry</dd>
          </div>
        </dl>
        <p>
          The exact meeting location and session timing will be confirmed when
          arranging your coaching session.
        </p>
      </section>
      <section aria-label="Connect With Me">
        <h2>Connect With Me</h2>
        <Social ids={[0, 3, 1, 8]} />
        <p>LinkedIn — Professional networking and opportunities.</p>
        <p>Instagram — Cricket journey and personal updates.</p>
        <p>Facebook — Cricket community and updates.</p>
        <p>KhelXI Sports — Independent sports brand in development.</p>
      </section>
      <section aria-label="Frequently Asked Questions">
        <h2>Frequently Asked Questions</h2>
        <details className="faq">
          <summary>How can I book a cricket coaching session?</summary>
          <p>
            Contact me through WhatsApp with the player's age, experience and
            coaching requirements.
          </p>
        </details>
        <details className="faq">
          <summary>Can I book online cricket mentoring?</summary>
          <p>
            Yes. Online mentoring is available across India and internationally,
            subject to scheduling.
          </p>
        </details>
        <details className="faq">
          <summary>How much does coaching cost?</summary>
          <p>
            Fees are discussed directly based on the coaching format and
            requirements.
          </p>
        </details>
        <details className="faq">
          <summary>Can parents contact you directly?</summary>
          <p>
            Yes. Parents and guardians are welcome to discuss their child's
            cricket development.
          </p>
        </details>
        <details className="faq">
          <summary>Are you open to cricket business partnerships?</summary>
          <p>
            Yes. I welcome conversations around relevant cricket industry and
            sports business collaborations.
          </p>
        </details>
      </section>
    </section>
  );
}
