import { NextResponse } from "next/server";
import { subscribeToNewsletter } from "@/lib/brevo";

export async function POST(request: Request) {
	try {
		const { email } = await request.json();

		// Validate email
		if (!email || typeof email !== "string") {
			return NextResponse.json({ error: "Email is required" }, { status: 400 });
		}

		// Basic email validation
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		const normalizedEmail = email.trim().toLowerCase();
		if (!emailRegex.test(normalizedEmail)) {
			return NextResponse.json(
				{ error: "Invalid email format" },
				{ status: 400 }
			);
		}

		const result = await subscribeToNewsletter(normalizedEmail, "ravixstudio.com");
		if (result === "already_subscribed") {
			return NextResponse.json(
				{ error: "Email already subscribed" },
				{ status: 409 }
			);
		}

		return NextResponse.json(
			{ message: "Subscribed! Check your inbox for a welcome email." },
			{ status: 201 }
		);
	} catch (error) {
		console.error("Newsletter subscription error:", error);
		return NextResponse.json(
			{ error: "Failed to subscribe. Please try again." },
			{ status: 500 }
		);
	}
}
