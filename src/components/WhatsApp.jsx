import { useEffect, useRef } from "react";
export default function WhatsApp({ floating = false }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!floating || typeof ResizeObserver === "undefined") return;
    const button = ref.current;
    let frame;
    function update() {
      const bounds = button.getBoundingClientRect();
      const covered = [
        ...document.querySelectorAll(
          "a:not(.floating),button,summary,input,textarea,.photo small,.homepage :is(h1,h2,h3,p,b,strong,figcaption,.qualification-line,.availability-line),body:has(.homepage) footer .wrap",
        ),
      ].some((control) => {
        const box = control.getBoundingClientRect();
        return (
          box.width &&
          box.left < bounds.right &&
          box.right > bounds.left &&
          box.bottom > bounds.top &&
          box.top < bounds.bottom
        );
      });
      button.classList.toggle("obstructed", covered);
    }
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, [floating]);
  return (
    <a
      ref={ref}
      className={floating ? "whatsapp floating" : "whatsapp"}
      aria-label={
        floating ? "WhatsApp Kadam Shah (opens in new tab)" : "WhatsApp Kadam Shah directly"
      }
      target="_blank"
      rel="noopener noreferrer"
      href="https://wa.me/919510037787?text=Hi%20Kadam%2C%20I%20came%20across%20your%20cricket%20portfolio%20and%20would%20like%20to%20connect%20with%20you."
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d="M3 21l1.3-4.5a9.5 9.5 0 1 1 3.4 3.6Z" />
        <path
          fill="currentColor"
          stroke="none"
          d="M8 6.7q1-1 2 2l-1 1.7q1 2.3 3.9 3.6l1.5-1.5 3 1.4q.2 3.6-3.8 2.7Q8 15 6.9 9.5 6.6 7.8 8 6.7"
        />
      </svg>
      {!floating && "WhatsApp"}
    </a>
  );
}
