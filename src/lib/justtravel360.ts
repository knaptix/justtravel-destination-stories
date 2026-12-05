export const contactNumberDisplay = "+91 70396 73096";
export const contactNumberHref = "tel:+917039673096";

const whatsappNumber = "917039673096";

export function whatsappHref(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const bookingMessage =
  "Hi JUSTTRAVEL360, I'm interested in the booking option shown for ₹4,999. Please share the details.";
