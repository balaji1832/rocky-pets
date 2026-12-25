export const contactNumber = "+91 96005 34403";
const contactDigits = contactNumber.replace(/\D/g, "");

export const phoneHref = `tel:+${contactDigits}`;
export const whatsappHref = `https://wa.me/${contactDigits}`;
