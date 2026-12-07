import PassengerTopbar from "../../components/PassengerTopbar";

export default function RidesBookingPage() {
	return (
		<div className="min-h-svh bg-neutral-50 text-black">
			
			<div className="lg:pl-64">
				<PassengerTopbar passengerName="Alex Morgan" />

				<main className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
					<div className="mx-auto max-w-3xl">
						<div className="mb-8">
							<p className="text-sm font-semibold uppercase tracking-wide text-black">
								Ride booking
							</p>
							<h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-900">
								Book a ride
							</h1>
							<p className="mt-2 text-neutral-600">
								Enter your trip details to arrange your ride.
							</p>
						</div>

						<form className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
							<div className="grid gap-6 sm:grid-cols-2">
								<div>
									<label
										className="mb-2 block text-sm font-medium text-neutral-800"
										htmlFor="pickup-location"
									>
										Pick Up Location
									</label>
									<input
										autoComplete="street-address"
										className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-black focus:ring-2 focus:ring-black"
										id="pickup-location"
										name="pickupLocation"
										placeholder="Enter pick up address"
										required
										type="text"
									/>
								</div>

								<div>
									<label
										className="mb-2 block text-sm font-medium text-neutral-800"
										htmlFor="dropoff-location"
									>
										Drop Off Location
									</label>
									<input
										className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-black focus:ring-2 focus:ring-black"
										id="dropoff-location"
										name="dropoffLocation"
										placeholder="Enter drop off address"
										required
										type="text"
									/>
								</div>

								<div>
									<label
										className="mb-2 block text-sm font-medium text-neutral-800"
										htmlFor="pickup-time"
									>
										Pick Up Time
									</label>
									<input
										className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-neutral-900 outline-none transition focus:border-black focus:ring-2 focus:ring-black"
										id="pickup-time"
										name="pickupTime"
										required
										type="datetime-local"
									/>
								</div>

								<div>
									<label
										className="mb-2 block text-sm font-medium text-neutral-800"
										htmlFor="passengers"
									>
										Amount Of Passengers
									</label>
									<input
										aria-describedby="passengers-limit"
										className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-neutral-900 outline-none transition focus:border-black focus:ring-2 focus:ring-black"
										id="passengers"
										max={3}
										min={1}
										name="passengers"
										required
										type="number"
										defaultValue={1}
									/>
									<p
										className="mt-2 text-sm text-neutral-500"
										id="passengers-limit"
									>
										Maximum 3 passengers
									</p>
								</div>
							</div>

							<div className="mt-8 flex justify-end border-t border-neutral-100 pt-6">
								<button
									className="w-full rounded-lg bg-black px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-black border border-black focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 sm:w-auto"
									type="submit"
								>
									Book Ride
								</button>
							</div>
						</form>
					</div>
				</main>
			</div>
		</div>
	);
}
