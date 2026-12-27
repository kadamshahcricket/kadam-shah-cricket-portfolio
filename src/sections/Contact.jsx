function Contact() {
  const opportunities = [
    'Cricket coaching and player development',
    'Cricket academy management and operations',
    'Sports management and event coordination',
    'Cricket equipment and sportswear business collaborations',
    'Sports technology and IT partnerships',
    'Cricket business development',
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-heading">
          <p className="section-label">LET'S CONNECT</p>

          <h2>
            Have a <span>Conversation</span>
          </h2>

          <p>
            I welcome conversations with cricket associations, academies,
            clubs, sports organisations, equipment manufacturers and potential
            business partners.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-message">
            <h3>Connect about cricket and collaboration.</h3>

            <p>
              For a professional opportunity, cricket initiative or sports
              business conversation, you can reach me directly by email or
              through LinkedIn.
            </p>

            <div className="contact-methods" aria-label="Contact details">
              <a
                className="contact-method"
                href="mailto:kadamshahcric@gmail.com"
                aria-label="Email Kadam Shah at kadamshahcric@gmail.com"
              >
                <span className="contact-method-label">Email</span>
                <span className="contact-method-value">kadamshahcric@gmail.com</span>
              </a>
              <a
                className="contact-method"
                href="https://www.linkedin.com/in/kadamshahh/"
                aria-label="Connect with Kadam Shah on LinkedIn"
              >
                <span className="contact-method-label">LinkedIn</span>
                <span className="contact-method-value">LinkedIn profile</span>
              </a>
            </div>
          </div>

          <div className="contact-opportunities">
            <h3>Open to conversations about</h3>

            <ol className="contact-opportunity-list">
              {opportunities.map((opportunity, index) => (
                <li className="contact-opportunity" key={opportunity}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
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
