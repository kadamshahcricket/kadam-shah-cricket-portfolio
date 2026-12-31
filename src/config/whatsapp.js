function whatsappLink(message) {
  return "https://wa.me/919510037787?text=" + encodeURIComponent(message);
}

export const whatsapp = {
  coaching: whatsappLink(
    "Hello Kadam,\n\nI am interested in cricket coaching and would like to know more about your sessions and availability.",
  ),
  business: whatsappLink(
    "Hello Kadam,\n\nI would like to discuss a potential collaboration in cricket and sports.",
  ),
  general: whatsappLink(
    "Hello Kadam,\n\nI came across your website and would like to connect with you.",
  ),
};
