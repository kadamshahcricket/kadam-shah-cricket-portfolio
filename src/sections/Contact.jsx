import WhatsApp from "../components/WhatsApp";
import Social from "../components/Social";
function Contact() {
  const opportunities = [
    "Cricket coaching and player development",
    "Cricket academy management and operations",
    "Sports management and event coordination",
    "Cricket equipment and sportswear business collaborations",
    "Sports technology and IT partnerships",
    "Cricket business development",
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-heading">
          <p className="section-label">LET'S CONNECT</p>

          <h1>
            Have a <span>Conversation</span>
          </h1>

          <p>
            I welcome conversations with cricket associations, academies, clubs,
            sports organisations, equipment manufacturers and potential business
            partners.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-message">
            <h2>Connect about cricket and collaboration.</h2>

            <p>
              For a professional opportunity, cricket initiative or sports
              business conversation, you can reach me directly by email or
              through LinkedIn.
            </p>

            <WhatsApp />
            <Social ids={[3, 4]} />
            <div className="contact-methods">
              <a
                className="contact-method"
                href="mailto:kadamshahcric@gmail.com"
              >
                <span className="contact-method-label">
                  Email Kadam Shah at
                </span>{" "}
                <span className="contact-method-value">
                  kadamshahcric@gmail.com
                </span>
              </a>
              <a
                className="contact-method"
                href="https://www.linkedin.com/in/kadamshahh/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-method-label">
                  Connect with Kadam Shah on
                </span>{" "}
                <span className="contact-method-value">LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="contact-opportunities">
            <h2>Open to conversations about</h2>

            <ol className="contact-opportunity-list">
              {opportunities.map((opportunity, index) => (
                <li className="contact-opportunity" key={opportunity}>
                  <span aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{opportunity}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
