/**
 * PROVISIONAL: placeholder contact details. Replace with the client's real
 * showroom address, phone and inbox before launch — these strings are the
 * only place they appear.
 */
export const SHOWROOM = {
  phone: "+91 98765 43210",
  phoneHref: "+919876543210",
  email: "hello@vasundharadiamondroofs.in",
  hours: "Mon — Sat, 10:30am — 7:30pm",
  hoursDetail: ["Monday — Saturday, 10:30am — 7:30pm", "Sunday, by appointment only"],
  addressLines: [
    "Vasundhara House, Jubilee Hills Road No. 36,",
    "Hyderabad, Telangana 500033",
  ],
} as const;

/** A plain Maps search link — no API key, no embed, just "get directions". */
export const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  SHOWROOM.addressLines.join(" "),
)}`;
