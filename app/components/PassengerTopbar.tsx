"use client";

import { useEffect, useState } from "react";
import { FaBell, FaCarSide } from "react-icons/fa";

function getGreeting(hour: number) {
	if (hour < 12) return "Good morning";
	if (hour < 18) return "Good afternoon";
	return "Good evening";
}

function getInitials(name: string) {
	return name
		.trim()
		.split(/\s+/)
		.slice(0, 2)
		.map((part) => part[0]?.toUpperCase() ?? "")
		.join("");
}

export default function PassengerTopbar({
	passengerName = "Alex Morgan",
}: {
	passengerName?: string;
}) {
	const [greeting, setGreeting] = useState("Hello");
	const firstName = passengerName.trim().split(/\s+/)[0] || passengerName;

	useEffect(() => {
		setGreeting(getGreeting(new Date().getHours()));
	}, []);

	return (
		<header className="sticky top-0 z-10 flex min-h-[76px] items-center justify-between border-b border-black/10 bg-white/95 px-5 backdrop-blur sm:px-8 lg:px-10">
			<div className="flex items-center gap-3 lg:hidden">
				<span className="flex size-9 items-center justify-center rounded-full bg-black text-white">
					<FaCarSide aria-hidden="true" />
				</span>
				<span className="font-bold tracking-tight">Transport</span>
			</div>
			<div className="hidden lg:block">
				<p className="text-sm font-semibold">
					{greeting}, {firstName}
				</p>
				<p className="mt-0.5 text-xs text-black/50">Passenger dashboard</p>
			</div>
			<div className="ml-auto flex items-center gap-3 sm:gap-5">
				<a
					aria-label="Notifications"
					className="hidden size-10 items-center justify-center rounded-full text-black/60 transition hover:bg-black/5 hover:text-black sm:flex"
					href="#notifications"
				>
					<FaBell aria-hidden="true" />
				</a>
				<div className="flex items-center gap-3 border-l border-black/10 pl-4 sm:pl-5">
					<div className="flex size-10 items-center justify-center rounded-full bg-black text-sm font-bold text-white">
						{getInitials(passengerName)}
					</div>
					<div>
						<p className="text-[10px] text-black/50 lg:hidden">{greeting}</p>
						<p className="text-xs font-semibold leading-5 sm:text-sm">
							{passengerName}
						</p>
						<p className="hidden text-xs text-black/50 lg:block">Passenger</p>
					</div>
				</div>
			</div>
		</header>
	);
}
