import { Icon } from "./Details";
import { Link } from "react-router";
export const email = "mailto:kadamshahcric@gmail.com";
export const whatsapp = "https://wa.me/919510037787";
const links = {
  discover: ["Discover My Journey", "#journey"],
  services: ["Explore All Coaching Services", "/coaching"],
  recognition: ["Explore My Achievements", "/achievements"],
  book: [
    "Book a Coaching Session",
    whatsapp +
      "?text=" +
      encodeURIComponent(
        "Hello Kadam,\n\nI would like to enquire about cricket coaching and mentoring.\n\nPlayer's age:\nCurrent playing level:\nAreas of improvement:\nPreferred format (in-person/online):\nLocation:\n\nPlease share further details about availability and sessions.",
      ).replaceAll("'", "%27"),
  ],
  business: [
    "Discuss a Collaboration",
    whatsapp +
      "?text=" +
      encodeURIComponent(
        "Hello Kadam,\n\nI would like to discuss a potential cricket industry collaboration.\n\nName:\nCompany or organisation:\nArea of collaboration:\nLocation:\nBrief requirements:\n\nLooking forward to connecting.",
      ),
  ],
  professional: [
    "Discuss Professional Opportunities",
    email + "?subject=Professional%20Opportunity",
  ],
  email: ["Send an Email", email],
  requirements: ["Discuss Your Requirements", email],
  discuss: ["Discuss Your Coaching Requirements", email],
  enquiry: ["Send a Business Enquiry", email],
  journey: ["Explore My Journey", "/playing-career"],
  career: ["Explore My Playing Career", "/playing-career"],
  playing: ["View Playing Career", "/playing-career"],
  coach: ["Explore Coaching & Mentoring", "/coaching"],
  awards: ["View Achievements", "/achievements"],
  ventures: ["Explore My Cricket Ventures", "/cricket-industry"],
  it: ["Explore My Professional Journey", "/it-experience"],
  contact: ["Get in Touch", "/contact"],
  visit: ["Visit KhelXI Sports", "https://khelxi.com/"],
  explore: ["Explore KhelXI Sports", "https://khelxi.com/"],
  linkedin: ["Connect on LinkedIn", "https://www.linkedin.com/in/kadamshahh/"],
  message: ["Message on WhatsApp", whatsapp],
};
export function Actions({ ids }) {
  return (
    <div className="actions">
      {ids.map((id, i) => {
        const [text, url] = links[id];
        const className = i ? "btn second" : "btn";
        if (url.startsWith("/"))
          return (
            <Link key={id} className={className} to={url}>
              {text} <Icon name="arrowDiagonal" />
            </Link>
          );
        return (
          <a
            key={id}
            href={url}
            className={className}
            {...(url.startsWith("https:")
              ? {
                  target: "_blank",
                  rel: "noopener noreferrer",
                  "aria-label": text + " (opens in new tab)",
                }
              : {})}
          >
            {text}{" "}
            <Icon name={id === "discover" ? "arrowDown" : "arrowDiagonal"} />
          </a>
        );
      })}
    </div>
  );
}
export function ContactDetails() {
  return (
    <>
      <a className="contact-method" href="tel:+919510037787">
        <Icon name="phone" />
        Phone & WhatsApp: +91 95100 37787
      </a>
      <a className="contact-method" href={email}>
        <Icon name="mail" />
        Email: kadamshahcric@gmail.com
      </a>
    </>
  );
}
export function Brand() {
  return <div className="brand" role="img" aria-label="KhelXI Sports" />;
}
