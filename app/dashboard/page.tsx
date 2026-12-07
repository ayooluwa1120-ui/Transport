import {
	FaArrowRight,
	FaBell,
	FaCarSide,
	FaChevronRight,
	FaClock,
	FaCommentDots,
	FaExclamationCircle,
	FaGift,
	FaMapMarkerAlt,
} from "react-icons/fa";
import PassengerSidebar from "../components/PassengerSidebar";
import PassengerTopbar from "../components/PassengerTopbar";
import Link from 'next/link';

export default function DashboardPage() {
	return (
		<div className="min-h-svh bg-neutral-50 text-black">
			<PassengerSidebar />

			<div className="lg:pl-64">
				<PassengerTopbar passengerName="Alex Morgan" />

				<main className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
					<section
						aria-labelledby="dashboard-title"
						className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
						id="profile"
					>
						<div>
							<p className="mb-2 text-sm font-semibold text-black/50">
								Passenger dashboard
							</p>
							<h1
								className="text-3xl font-semibold tracking-tight sm:text-4xl"
								id="dashboard-title"
							>
								Where to next?
							</h1>
							<p className="mt-2 text-sm text-black/55">
								Your next journey is just a few taps away.
							</p>
						</div>
					</section>

					<section
						aria-label="Ride options"
						className="mt-8 grid gap-4 md:grid-cols-2"
					>
						<Link
							className="group flex min-h-52 flex-col justify-between rounded-3xl bg-black p-6 text-white transition hover:-translate-y-1 hover:shadow-xl sm:p-8"
							href="/dashboard/bookRide"
						>
							<div className="flex items-start justify-between">
								<span className="flex size-12 items-center justify-center rounded-2xl bg-white text-xl text-black">
									<FaCarSide aria-hidden="true" />
								</span>
								<FaArrowRight
									aria-hidden="true"
									className="mt-1 text-white/60 transition group-hover:translate-x-1 group-hover:text-white"
								/>
							</div>
							<div>
								<h2 className="text-2xl font-semibold tracking-tight">
									Book a Ride
								</h2>
								<p className="mt-2 max-w-xs text-sm leading-6 text-white/60">
									Plan your next trip and get where you need to be.
								</p>
							</div>
						</Link>

						<Link
							className="group flex min-h-52 flex-col justify-between rounded-3xl border border-black/10 bg-white p-6 transition hover:-translate-y-1 hover:border-black/25 hover:shadow-lg sm:p-8"
							href="/giftRide"
						>
							<div className="flex items-start justify-between">
								<span className="flex size-12 items-center justify-center rounded-2xl bg-neutral-100 text-xl">
									<FaGift aria-hidden="true" />
								</span>
								<FaArrowRight
									aria-hidden="true"
									className="mt-1 text-black/40 transition group-hover:translate-x-1 group-hover:text-black"
								/>
							</div>
							<div>
								<h2 className="text-2xl font-semibold tracking-tight">
									Gift a Ride
								</h2>
								<p className="mt-2 max-w-xs text-sm leading-6 text-black/55">
									Send someone a ride and make their day a little easier.
								</p>
							</div>
						</Link>
					</section>

					<div className="mt-8 grid gap-5 xl:grid-cols-[1.4fr_0.9fr]">
						<section
							aria-labelledby="booked-rides-title"
							className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8"
							id="booked-rides"
						>
							<div className="flex items-center justify-between">
								<div>
									<p className="text-xs font-semibold uppercase tracking-[0.16em] text-black/40">
										Your schedule
									</p>
									<h2
										className="mt-2 text-xl font-semibold tracking-tight"
										id="booked-rides-title"
									>
										Upcoming ride
									</h2>
								</div>
								<Link
									aria-label="View all booked rides"
									className="flex size-10 items-center justify-center rounded-full border border-black/10 transition hover:bg-black hover:text-white"
									href="/dashboard/bookedRides"
								>
									<FaChevronRight aria-hidden="true" className="text-xs" />
								</Link>
							</div>
							<div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-2xl bg-neutral-50 p-5 sm:flex-row sm:items-center">
								<div className="flex items-start gap-4">
									<span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-black shadow-sm">
										<FaClock aria-hidden="true" />
									</span>
									<div>
										<p className="font-semibold">No upcoming rides</p>
										<p className="mt-1 text-sm text-black/50">
											Your booked rides will appear here.
										</p>
									</div>
								</div>
								<Link
									className="inline-flex items-center gap-2 text-sm font-semibold"
									href="/dashboard/bookRide"
								>
									Book a ride <FaArrowRight aria-hidden="true" />
								</Link>
							</div>
						</section>

						<section
							aria-labelledby="subscription-title"
							className="flex flex-col justify-between rounded-3xl bg-neutral-100 p-6 sm:p-8"
							id="subscription"
						>
							<div>
								<p className="text-xs font-semibold uppercase tracking-[0.16em] text-black/40">
									Membership
								</p>
								<h2
									className="mt-2 text-xl font-semibold tracking-tight"
									id="subscription-title"
								>
									Your subscription
								</h2>
								<p className="mt-3 text-sm leading-6 text-black/55">
									Manage your plan and keep your rides running smoothly.
								</p>
							</div>
							<Link
								className="mt-8 flex items-center justify-between rounded-2xl bg-white p-4 text-sm font-semibold transition hover:bg-black hover:text-white"
								href="#subscription"
							>
								View subscription
								<FaChevronRight aria-hidden="true" className="text-xs" />
							</Link>
						</section>
					</div>

					<section
						aria-label="More passenger options"
						className="mt-5 grid gap-3 sm:grid-cols-3"
					>
						<Link
							className="flex items-center justify-between rounded-2xl border border-black/10 bg-white p-4 transition hover:border-black/30"
							href="#gifted-rides"
							id="gifted-rides"
						>
							<span className="flex items-center gap-3 text-sm font-semibold">
								<FaGift aria-hidden="true" className="text-black/50" />
								Gifted rides
							</span>
							<FaChevronRight
								aria-hidden="true"
								className="text-xs text-black/40"
							/>
						</Link>
						<Link
							className="flex items-center justify-between rounded-2xl border border-black/10 bg-white p-4 transition hover:border-black/30"
							href="mailto:support@transport.com?subject=Passenger%20feedback"
							id="feedback"
						>
							<span className="flex items-center gap-3 text-sm font-semibold">
								<FaCommentDots aria-hidden="true" className="text-black/50" />
								Give feedback
							</span>
							<FaChevronRight
								aria-hidden="true"
								className="text-xs text-black/40"
							/>
						</Link>
						<Link
							className="flex items-center justify-between rounded-2xl border border-black/10 bg-white p-4 transition hover:border-black/30"
							href="mailto:support@transport.com?subject=Passenger%20issue"
							id="report-issue"
						>
							<span className="flex items-center gap-3 text-sm font-semibold">
								<FaExclamationCircle
									aria-hidden="true"
									className="text-black/50"
								/>
								Report an issue
							</span>
							<FaChevronRight
								aria-hidden="true"
								className="text-xs text-black/40"
							/>
						</Link>
					</section>

					<section
						aria-labelledby="notifications-title"
						className="mt-5 flex items-center gap-4 rounded-2xl border border-black/10 bg-white p-5"
						id="notifications"
					>
						<span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-neutral-100">
							<FaBell aria-hidden="true" />
						</span>
						<div>
							<h2 className="text-sm font-semibold" id="notifications-title">
								Notifications
							</h2>
							<p className="mt-1 text-sm text-black/50">
								You're all caught up.
							</p>
						</div>
					</section>

					<div className="mt-8 flex items-center gap-2 text-xs text-black/40">
						<FaMapMarkerAlt aria-hidden="true" />
						<span>Ready when you are.</span>
					</div>
				</main>
			</div>
		</div>
	);
}
