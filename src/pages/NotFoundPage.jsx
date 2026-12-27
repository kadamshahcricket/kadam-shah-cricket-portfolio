import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <section className="contact-section">
      <div className="contact-container">
        <div className="contact-heading">
          <p className="section-label">404</p>
          <h2>Page Not Found</h2>
          <p>The page you are looking for could not be found.</p>
          <div className="hero-buttons">
            <Link to="/">Return to Home</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotFoundPage;
