export type ClientReview = {
	quote: string;
	name: string;
	role: string;
	company: string;
	url?: string;
	avatar?: string;
};

// Only add real, client-approved reviews here.
export const clientReviews: readonly ClientReview[] = [];
