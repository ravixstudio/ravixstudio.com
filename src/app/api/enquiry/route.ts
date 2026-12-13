import { createEnquiryHandler } from "./handler";

export const POST = createEnquiryHandler(() => ({
	enabled: process.env.ENQUIRY_ENABLED === "true",
	to: process.env.ENQUIRY_TO_EMAIL?.trim(),
	key: process.env.BREVO_API_KEY?.trim(),
}));
