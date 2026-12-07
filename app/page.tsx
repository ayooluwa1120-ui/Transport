import { FaCarSide, FaGoogle } from "react-icons/fa";
import Link from 'next/link';

export default function Page() {
	return (
		<main className="min-h-svh bg-white text-black lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(480px,0.95fr)]">
			<section className="relative hidden overflow-hidden bg-black text-white lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
				<div
					aria-hidden="true"
					className="absolute inset-0 opacity-15"
					style={{
						backgroundImage:
							"radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
						backgroundSize: "28px 28px",
					}}
				/>

				<Link
					aria-label="Ride home"
					className="relative z-10 flex items-center gap-3 text-sm font-semibold"
					href="/signup"
				>
					<span className="flex size-11 items-center justify-center rounded-full border border-white/40 bg-white text-black">
						<FaCarSide aria-hidden="true" />
					</span>
					<span className="text-base font-bold tracking-tight">Transport</span>
				</Link>

				<div className="relative z-10 max-w-xl">
					<p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-white/60">
						Passenger, elevated
					</p>
					<h2 className="text-5xl font-semibold leading-[1.05] tracking-tight xl:text-6xl">
						Your ride,
						<br />
						without limits.
					</h2>
					<p className="mt-7 max-w-md text-base leading-7 text-white/65">
						One subscription for effortless daily rides, airport trips, and
						every destination in between.
					</p>
				</div>

				<p className="relative z-10 text-xs text-white/50">
					Available in your city
				</p>
			</section>

			<section className="flex min-h-svh items-center justify-center px-5 py-8 sm:px-10">
				<div className="w-full max-w-[430px]">
					<Link
						aria-label="Ride home"
						className="mb-16 flex items-center gap-3 text-sm font-semibold lg:hidden"
						href="/"
					>
						<span className="flex size-10 items-center justify-center rounded-full bg-black text-white">
							<FaCarSide aria-hidden="true" />
						</span>
						<span className="text-base font-bold tracking-tight">
							Transport
						</span>
					</Link>

					<div>
						<p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-black/50">
							Passenger account
						</p>
						<h1
							id="login-title"
							className="text-4xl font-semibold tracking-tight sm:text-[44px]"
						>
							Welcome back
						</h1>
						<p className="mt-3 text-sm leading-6 text-black/60">
							Enter your details to manage rides and your membership.
						</p>
					</div>

					<form className="mt-9 space-y-5">
						<div className="space-y-2">
							<label className="text-sm font-semibold" htmlFor="email">
								Email address
							</label>
							<input
								autoComplete="email"
								className="h-14 w-full rounded-xl border border-black/15 bg-white px-4 text-sm outline-none transition focus:border-black focus:ring-4 focus:ring-black/5"
								id="email"
								name="email"
								placeholder="name@gmail.com.com"
								required
								type="email"
							/>
						</div>

						<div className="space-y-2">
							<div className="flex items-center justify-between">
								<label className="text-sm font-semibold" htmlFor="password">
									Password
								</label>
								<Link
									className="text-xs font-semibold underline decoration-black/30 underline-offset-4 transition hover:decoration-black"
									href="/forgotpassword"
								>
									Forgot password?
								</Link>
							</div>
							<input
								autoComplete="current-password"
								className="h-14 w-full rounded-xl border border-black/15 bg-white px-4 text-sm outline-none transition focus:border-black focus:ring-4 focus:ring-black/5"
								id="password"
								name="password"
								placeholder="Enter your password"
								required
								type="password"
							/>
						</div>

						<button
							className="mt-1 h-14 w-full rounded-xl bg-black text-sm font-semibold text-white shadow-[0_12px_30px_rgba(0,0,0,0.16)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(0,0,0,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4 active:translate-y-0"
							type="submit"
						>
							Sign in
						</button>
					</form>

					<div aria-hidden="true" className="my-6 flex items-center gap-4">
						<span className="h-px flex-1 bg-black/10" />
						<p className="text-xs font-medium text-black/40">
							or continue with
						</p>
						<span className="h-px flex-1 bg-black/10" />
					</div>

					<button
						className="flex h-14 w-full items-center justify-center gap-3 rounded-xl border border-black/15 bg-white text-sm font-semibold transition hover:border-black hover:bg-black hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4"
						type="button"
					>
						<FaGoogle aria-hidden="true" />
						<span>Google</span>
					</button>

					<p className="mt-8 text-center text-sm text-black/55">
						New to Ride?{" "}
						<Link
							className="font-semibold text-black underline decoration-black/30 underline-offset-4 transition hover:decoration-black"
							href="/signup"
						>
							Create an account
						</Link>
					</p>
				</div>
			</section>
		</main>
	);
}
