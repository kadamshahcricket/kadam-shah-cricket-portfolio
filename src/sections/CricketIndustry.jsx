import { Icon, Highlights } from "../components/Details";
import { Actions } from "../components/Actions";
import { Brand } from "../components/Actions";
import Social from "../components/Social";
export default function CricketIndustry() {
  return (
    <section id="cricket-industry" className="cricket-industry-section">
      <div className="industry-heading">
        <h1>Cricket Industry & Entrepreneurship</h1>
        <strong>
          Experience in cricket. An understanding of the business behind it.
        </strong>
        <div className="opening">
          <div>
            <p>
              My involvement in cricket extends beyond playing and coaching.
              Through my entrepreneurial journey, I have gained practical
              experience in cricket equipment, sportswear, product sourcing,
              supplier coordination and business operations.
            </p>
          </div>
          <div>
            <p>
              Today, I am developing KhelXI Sports while remaining open to
              meaningful collaborations across the cricket and wider sports
              industry.
            </p>
            <Actions ids={["business", "explore"]} />
          </div>
        </div>
      </div>
      <section aria-label="Sportsgood" className="industry-card">
        <h2>Sportsgood</h2>
        <div className="label">2012–2018/19 · Previous venture</div>
        <div className="pair">
          <div>
            <p>
              I co-founded Sportsgood in 2012, focusing on cricket apparel,
              equipment and related sports products.
            </p>
            <p>
              As a competitive cricketer at the time, I was interested in
              understanding not only how equipment was used by players, but also
              how products were sourced, manufactured and supplied.
            </p>
            <p>
              Through Sportsgood, I gained hands-on experience in supplier
              coordination, product sourcing, manufacturing coordination, sales
              and customer relationships.
            </p>
            <p>
              This experience gave me a practical understanding of the
              opportunities and challenges within the cricket equipment and
              sportswear industry.
            </p>
          </div>
          <div>
            <h3>Areas of practical experience</h3>
            <Highlights
              items={[
                ["shirt", "Cricket Apparel & Teamwear"],
                ["ball", "Cricket Equipment Sourcing"],
                ["plan", "Manufacturing Coordination"],
                ["link", "Supplier Relationships"],
                ["people", "Customer Relationships"],
                ["case", "Business Operations"],
              ]}
            />
            <Social ids={[5]} />
          </div>
        </div>
      </section>
      <section aria-label="KhelXI Sports" className="industry-card">
        <h2>KhelXI Sports</h2>

        <div className="grid">
          <div>
            <p>
              I founded KhelXI Sports to bring together my cricket experience,
              understanding of sports products and interest in building an
              independent sports brand.
            </p>
            <p>
              The initial focus is sportswear, with future opportunities in
              cricket equipment and the wider sports industry.
            </p>
            <p>
              My aim is to develop the brand with a practical understanding of
              what players, teams and sports organisations need, while gradually
              establishing the right product and supplier relationships.
            </p>
          </div>
          <div className="brand-panel">
            <Brand />
            <div className="label">Founder · In development</div>
            <p>The brand has not yet commercially launched.</p>
            <Actions ids={["visit"]} />
            <Social ids={[6, 7]} />
          </div>
        </div>
        <h3>Development priorities</h3>
        <div className="copy-grid">
          <article>
            <h3>Sportswear & Teamwear</h3>
            <p>Developing an initial focus on practical sportswear products.</p>
          </article>
          <article>
            <h3>Cricket Product Exploration</h3>
            <p>
              Understanding player requirements and exploring potential
              equipment categories.
            </p>
          </article>
          <article>
            <h3>Supplier Development</h3>
            <p>Exploring suitable manufacturer and supplier relationships.</p>
          </article>
          <article>
            <h3>Future Market Opportunities</h3>
            <p>
              Exploring opportunities within India and internationally as the
              brand develops.
            </p>
          </article>
        </div>
      </section>
      <section
        aria-label="Professional Collaboration Areas"
        className="industry-card"
      >
        <h2>Professional Collaboration Areas</h2>
        <div className="copy-grid">
          <article>
            <h3 className="with-icon">
              <Icon name="shirt" />
              Cricket Equipment & Sportswear
            </h3>
            <p>
              I am interested in working with manufacturers, suppliers and
              sports organisations to explore opportunities involving cricket
              equipment, sportswear and teamwear. Product sourcing; custom
              teamwear; manufacturing coordination; understanding player
              requirements.
            </p>
          </article>
          <article>
            <h3 className="with-icon">
              <Icon name="link" />
              Sports Business Partnerships
            </h3>
            <p>
              I welcome professional conversations with cricket academies,
              clubs, manufacturers and sports businesses interested in exploring
              potential collaborations. Academy and club collaborations;
              supplier and manufacturer relationships; sports business
              opportunities; cricket product development discussions.
            </p>
          </article>
          <article>
            <h3 className="with-icon">
              <Icon name="screen" />
              Sports Technology
            </h3>
            <p>
              Drawing on my IT experience, I am interested in exploring
              practical digital solutions that could help cricket organisations
              improve their operations and player development processes. Academy
              administration; player progress tracking; digital operational
              workflows; cricket business process improvement.
            </p>
          </article>
        </div>
      </section>
      <section aria-label="Understanding Cricket From Different Perspectives">
        <h2>Understanding Cricket From Different Perspectives</h2>
        <div className="pair perspectives">
          <div>
            <p>
              My experience as a competitive cricketer helped me understand the
              requirements of players. Co-founding a cricket academy gave me
              practical exposure to coaching and academy operations.
            </p>
            <p>
              Working in cricket equipment and sportswear introduced me to
              sourcing, suppliers and customer requirements, while my IT career
              developed my understanding of project management, structured
              processes and operational improvement.
            </p>
            <p>
              I believe these experiences can contribute to practical solutions
              for cricket organisations and sports businesses.
            </p>
            <Actions ids={["it"]} />
          </div>
          <div className="copy-grid">
            <article>
              <h3>Player Experience</h3>
              <p>Understanding the needs of cricketers.</p>
            </article>
            <article>
              <h3>Academy Experience</h3>
              <p>Understanding training environments and operations.</p>
            </article>
            <article>
              <h3>Business Experience</h3>
              <p>Understanding products, suppliers and customers.</p>
            </article>
            <article>
              <h3>Technology Experience</h3>
              <p>Understanding processes, systems and delivery.</p>
            </article>
          </div>
        </div>
      </section>
      <section aria-label="Who I Am Open to Collaborating With">
        <h2>Who I Am Open to Collaborating With</h2>
        <Highlights
          className="partners"
          items={[
            ["case", "Manufacturers"],
            ["ball", "Cricket Academies"],
            ["people", "Cricket Clubs & Teams"],
            ["bat", "Sports Equipment Suppliers"],
            ["screen", "Sports Technology Companies"],
            ["world", "International Cricket Organisations"],
          ]}
        />
        <h3>Geographic focus</h3>
        <ul className="regions">
          <li>
            <b>Ahmedabad</b> — primary local professional network
          </li>
          <li>
            <b>Gujarat</b> — regional cricket and sports collaborations
          </li>
          <li>
            <b>India</b> — national business and industry opportunities
          </li>
          <li>
            <b>International</b> — open to suitable collaborations and
            professional opportunities
          </li>
        </ul>
      </section>
      <section aria-label="Let's Explore Cricket Business Opportunities">
        <h2>Let's Explore Cricket Business Opportunities</h2>
        <p>
          If you are involved in cricket equipment, sportswear, academy
          development or sports technology, I welcome conversations about
          potential collaborations and professional opportunities.
        </p>
        <Actions ids={["business", "enquiry"]} />
        <p>
          Ahmedabad, Gujarat, India · Open to national and international
          opportunities.
        </p>
      </section>
    </section>
  );
}
