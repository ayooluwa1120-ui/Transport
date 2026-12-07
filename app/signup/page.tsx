import { FaCarSide, FaGoogle } from "react-icons/fa";
import Link from 'next/link';

export default function SignupPage() {
	const inputClassName =
		"h-14 w-full rounded-xl border border-black/15 bg-white px-4 text-sm outline-none transition focus:border-black focus:ring-4 focus:ring-black/5";

	return (
		<main className="min-h-svh bg-white text-black lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(520px,0.95fr)]">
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
					href="/"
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
						Every journey,
						<br />
						easier.
					</h2>
					<p className="mt-7 max-w-md text-base leading-7 text-white/65">
						Create your account and get access to effortless daily rides,
						airport trips, and one simple subscription.
					</p>
				</div>

				<p className="relative z-10 text-xs text-white/50">
					Available in your city
				</p>
			</section>

			<section className="flex min-h-svh items-center justify-center px-5 py-8 sm:px-10">
				<div className="w-full max-w-[520px]">
					<Link
						aria-label="Ride home"
						className="mb-10 flex items-center gap-3 text-sm font-semibold lg:hidden"
						href="/"
					>
						<span className="flex size-10 items-center justify-center rounded-full bg-black text-white">
							<FaCarSide aria-hidden="true" />
						</span>
						<span className="text-base font-bold tracking-tight">Transport</span>
					</Link>

					<div>
						<p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-black/50">
							Create a passenger account
						</p>
						<h1
							id="signup-title"
							className="text-4xl font-semibold tracking-tight sm:text-[44px]"
						>
							Start riding
						</h1>
						<p className="mt-3 text-sm leading-6 text-black/60">
							Complete your profile to activate your membership.
						</p>
					</div>

					<form aria-labelledby="signup-title" className="mt-8 space-y-5">
						<div className="grid gap-5 sm:grid-cols-2">
							<div className="space-y-2">
								<label className="text-sm font-semibold" htmlFor="first-name">
									First Name
								</label>
								<input
									autoComplete="given-name"
									className={inputClassName}
									id="first-name"
									name="firstName"
									placeholder="Alex"
									required
									type="text"
								/>
							</div>

							<div className="space-y-2">
								<label className="text-sm font-semibold" htmlFor="last-name">
									Last Name
								</label>
								<input
									autoComplete="family-name"
									className={inputClassName}
									id="last-name"
									name="lastName"
									placeholder="Morgan"
									required
									type="text"
								/>
							</div>
						</div>

						<div className="space-y-2">
							<label className="text-sm font-semibold" htmlFor="email">
								Email
							</label>
							<input
								autoComplete="email"
								className={inputClassName}
								id="email"
								name="email"
								placeholder="name@gmail.com"
								required
								type="email"
							/>
						</div>

						<div className="grid gap-5 sm:grid-cols-2">
							<div className="space-y-2">
								<label
									className="text-sm font-semibold"
									htmlFor="payment-provider"
								>
									Payment Provider
								</label>
								<select
									className={`${inputClassName} cursor-pointer appearance-none`}
									defaultValue=""
									id="payment-provider"
									name="paymentProvider"
									required
								>
									<option disabled value="">
										Select provider
									</option>
									<option value="orange-money">Orange Money</option>
									<option value="mtn-momo">MTN MoMo</option>
								</select>
							</div>

							<div className="space-y-2">
								<label
									className="text-sm font-semibold"
									htmlFor="account-number"
								>
									Account Number
								</label>
								<input
									autoComplete="off"
									className={inputClassName}
									id="account-number"
									inputMode="numeric"
									name="accountNumber"
									placeholder="Mobile Money Account Number"
									required
									type="tel"
								/>
							</div>
						</div>

						<div className="space-y-2">
							<label className="text-sm font-semibold" htmlFor="currency">
								Preferred Currency
							</label>
							<select
								className={`${inputClassName} cursor-pointer appearance-none`}
								defaultValue=""
								id="currency"
								name="preferredCurrency"
								required
							>
								<option disabled value="">
									Select currency
								</option>
								<option value="NGN">LRD - Liberian dollar</option>
								<option value="USD">USD - US dollar</option>
							</select>
						</div>

						<div className="space-y-2">
							<label className="text-sm font-semibold" htmlFor="password">
								Password
							</label>
							<input
								autoComplete="new-password"
								className={inputClassName}
								id="password"
								name="password"
								placeholder="Create a password"
								required
								type="password"
							/>
						</div>

						<button
							className="mt-1 h-14 w-full rounded-xl bg-black text-sm font-semibold text-white shadow-[0_12px_30px_rgba(0,0,0,0.16)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(0,0,0,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4 active:translate-y-0"
							type="submit"
						>
							Create account
						</button>
					</form>

					<div aria-hidden="true" className="my-5 flex items-center gap-4">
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
						<span>Sign up with Google</span>
					</button>

					<p className="mt-6 text-center text-sm text-black/55">
						Already have an account?{" "}
						<Link
							className="font-semibold text-black underline decoration-black/30 underline-offset-4 transition hover:decoration-black"
							href="/"
						>
							Sign in
						</Link>
					</p>
				</div>
			</section>
		</main>
	);
}
