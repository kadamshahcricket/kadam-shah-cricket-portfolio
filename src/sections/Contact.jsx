function Contact() {
  const opportunities = [
    'Cricket & sports industry collaborations',
    'Academy and cricket development initiatives',
    'Professional networking and opportunities',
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
            I welcome meaningful conversations with
            cricket organisations, academies, sports
            professionals and potential collaborators.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-message">
            <h3>Let's build something meaningful around cricket.</h3>

            <p>
              Whether it is a professional opportunity,
              a cricket initiative or a sports business
              collaboration, I would be glad to connect.
            </p>
          </div>

          <div className="contact-opportunities">
            <h3>Open to conversations about</h3>

            {opportunities.map((opportunity, index) => (
              <div className="contact-opportunity" key={index}>
                <span>0{index + 1}</span>
                <p>{opportunity}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;