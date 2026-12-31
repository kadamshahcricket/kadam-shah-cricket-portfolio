import { Icon, Facts } from "../components/Details";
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
          <p className="with-icon">
            <Icon name="pin" />
            Based in: Ahmedabad, Gujarat, India. In-person coaching by
            appointment.
          </p>
          <p className="with-icon">
            <Icon name="world" />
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
              <h3 className="with-icon">
                <Icon name="ball" />
                Cricket Coaching & Mentoring
              </h3>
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
              <h3 className="with-icon">
                <Icon name="link" />
                Cricket & Sports Business Collaborations
              </h3>
              <p>
                For academies, clubs, manufacturers and sports businesses
                interested in equipment sourcing, sportswear, academy
                development and potential sports technology collaborations.
              </p>
              <Actions ids={["business"]} />
            </div>
          </article>
          <article
            className="contact-opportunity"
            id="professional-opportunities"
            tabIndex={-1}
          >
            <div>
              <h3 className="with-icon">
                <Icon name="case" />
                Professional Opportunities
              </h3>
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
        <p>
          Choose your enquiry type above to prepare a WhatsApp message or email.
        </p>
        <div className="pair guidance">
          <div>
            <h3>Coaching</h3>
            <ul>
              <li>Player’s age and current playing level</li>
              <li>Areas of improvement</li>
              <li>Preferred format (in-person or online)</li>
              <li>Location</li>
            </ul>
          </div>
          <div>
            <h3>Business</h3>
            <ul>
              <li>Name and organisation</li>
              <li>Area of collaboration</li>
              <li>Location</li>
              <li>Brief requirements</li>
            </ul>
          </div>
        </div>
        <p>
          For children, enquiries should be made by a parent or guardian. Please
          do not include sensitive personal or medical information.
        </p>
      </section>
      <section aria-label="Coaching Location & Availability">
        <h2>Coaching Location & Availability</h2>
        <Facts
          className="copy-grid playing-profile"
          items={[
            [
              "pin",
              "Primary coaching venue",
              "Sardar Patel Stadium, Ahmedabad",
            ],
            ["pin", "Service areas", "Across Ahmedabad"],
            ["world", "Online mentoring", "India and international"],
            ["video", "Session formats", "One-to-one, group and online"],
            ["people", "Minimum age", "Around 5–6 years, based on readiness"],
            ["message", "Languages", "Gujarati, Hindi and English"],
            ["calendar", "Availability", "By appointment"],
            ["message", "Session fees", "Discussed during enquiry"],
          ]}
        />
        <p>
          The exact meeting location and session timing will be confirmed when
          arranging your coaching session.
        </p>
      </section>
      <section aria-label="Connect With Me">
        <h2>Connect With Me</h2>
        <Social
          ids={[0, 3, 1, 8]}
          descriptions={{
            0: "Professional networking and opportunities.",
            3: "Cricket journey and personal updates.",
            1: "Cricket community and updates.",
            8: "Independent sports brand in development.",
          }}
        />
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
