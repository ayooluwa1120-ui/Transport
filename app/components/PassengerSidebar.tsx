"use client";

import { useState } from "react";
import {
	FaArrowRight,
	FaBell,
	FaCarSide,
	FaCommentDots,
	FaCreditCard,
	FaExclamationCircle,
	FaGift,
	FaUser,
} from "react-icons/fa";

const navigationItems = [
	{ label: "Profile", href: "#profile", icon: FaUser },
	{ label: "Subscription", href: "#subscription", icon: FaCreditCard },
	{ label: "Booked Rides", href: "#booked-rides", icon: FaCarSide },
	{ label: "Gifted Rides", href: "#gifted-rides", icon: FaGift },
	{ label: "Notifications", href: "#notifications", icon: FaBell },
	{ label: "Give Feedback", href: "#feedback", icon: FaCommentDots },
	{ label: "Report Issue", href: "#report-issue", icon: FaExclamationCircle },
];

export default function PassengerSidebar({
	activeHref = "#profile",
}: {
	activeHref?: string;
}) {
	const [selectedHref, setSelectedHref] = useState(activeHref);

	return (
		<>
			<aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-black/10 bg-white px-5 py-7 lg:flex">
				<a
					aria-label="Transport home"
					className="mb-12 flex items-center gap-3 px-2"
					href="/"
				>
					<span className="flex size-10 items-center justify-center rounded-full bg-black text-white">
						<FaCarSide aria-hidden="true" />
					</span>
					<span className="text-lg font-bold tracking-tight">Transport</span>
				</a>

				<p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.2em] text-black/40">
					Passenger menu
				</p>
				<nav aria-label="Passenger navigation" className="space-y-1">
					{navigationItems.map(({ label, href, icon: Icon }) => (
						<a
							aria-current={href === selectedHref ? "page" : undefined}
							className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
								href === selectedHref
									? "bg-black text-white"
									: "text-black/60 hover:bg-black/5 hover:text-black"
							}`}
							href={href}
							key={label}
							onClick={() => setSelectedHref(href)}
						>
							<Icon aria-hidden="true" className="text-base" />
							<span>{label}</span>
						</a>
					))}
				</nav>

				<div className="mt-auto rounded-2xl bg-neutral-100 p-4">
					<p className="text-sm font-semibold">Need a hand?</p>
					<p className="mt-1 text-xs leading-5 text-black/55">
						Our team is here whenever you need us.
					</p>
					<a
						className="mt-4 inline-flex items-center gap-2 text-xs font-bold"
						href="#report-issue"
					>
						Contact support <FaArrowRight aria-hidden="true" />
					</a>
				</div>
			</aside>

			<nav
				aria-label="Passenger navigation"
				className="flex gap-2 overflow-x-auto border-b border-black/10 bg-white px-5 py-3 lg:hidden"
			>
				{navigationItems.map(({ label, href, icon: Icon }) => (
					<a
						aria-current={href === selectedHref ? "page" : undefined}
						className={`flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-xs font-medium ${
							href === selectedHref
								? "bg-black text-white"
								: "bg-neutral-100 text-black/70"
						}`}
						href={href}
						key={label}
						onClick={() => setSelectedHref(href)}
					>
						<Icon aria-hidden="true" />
						{label}
					</a>
				))}
			</nav>
		</>
	);
}
