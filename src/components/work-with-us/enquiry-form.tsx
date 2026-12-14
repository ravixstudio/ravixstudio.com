"use client";

import { RiArrowRightUpLine } from "@remixicon/react";
import { useState, useSyncExternalStore, type FormEvent } from "react";
import { projectTypes, studioEmail } from "./content";
import styles from "./enquiry-form.module.css";

type Status = { kind: "idle" | "sending" | "success" | "error"; message?: string };

const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

export function EnquiryForm() {
	const [status, setStatus] = useState<Status>({ kind: "idle" });
	const ready = useSyncExternalStore(subscribe, clientReady, serverReady);

	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const form = event.currentTarget;
		setStatus({ kind: "sending" });

		try {
			const response = await fetch("/api/enquiry", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(Object.fromEntries(new FormData(form))),
			});
			const body = await response.json();
			if (!response.ok) {
				setStatus({ kind: "error", message: body.error });
				return;
			}
			form.reset();
			setStatus({ kind: "success", message: body.message });
		} catch {
			setStatus({ kind: "error", message: "We couldn’t send your message. Please try again or email us instead." });
		}
	}

	return (
		<form method="post" className={styles.form} onSubmit={submit}>
			<div className={styles.pair}>
				<label>Your name<input name="name" autoComplete="name" maxLength={100} required /></label>
				<label>Your email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
			</div>
			<div className={styles.pair}>
				<label>
					What do you need help with?
					<select name="project" defaultValue="" required>
						<option value="" disabled>Select a project type</option>
						{projectTypes.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
					</select>
				</label>
				<label>
					<span>Budget <span className={styles.optional}>(optional)</span></span>
					<input name="budget" maxLength={100} placeholder="A rough range is fine" />
				</label>
			</div>
			<div className={styles.pair}>
				<label>
					<span>Live URL or App Store link <span className={styles.optional}>(optional)</span></span>
					<input name="liveUrl" type="url" maxLength={2048} placeholder="https://" />
				</label>
				<label>
					<span>Target date <span className={styles.optional}>(optional)</span></span>
					<input name="targetDate" type="date" />
				</label>
			</div>
			<label>
				A little about your project
				<textarea name="message" rows={4} maxLength={4000} placeholder="What would you like to build or improve?" required />
			</label>
			<div className={styles.trap} aria-hidden="true">
				<label>Leave this empty<input name="companyWebsite" tabIndex={-1} autoComplete="off" /></label>
			</div>
			<button type="submit" disabled={!ready || status.kind === "sending"}>
				{status.kind === "sending" ? "Sending…" : "Send enquiry"} <RiArrowRightUpLine aria-hidden="true" />
			</button>
			<noscript>
				<p className={styles.status}>Without JavaScript, email us at <a href={"mailto:" + studioEmail}>{studioEmail}</a>.</p>
			</noscript>
			<p role="status" className={styles.status}>
				{status.message}
				{status.kind === "error" && <> <a href={"mailto:" + studioEmail}>{studioEmail}</a></>}
			</p>
		</form>
	);
}
