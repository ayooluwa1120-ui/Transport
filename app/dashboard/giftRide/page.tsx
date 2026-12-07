import PassengerSidebar from "../../components/PassengerSidebar";
import PassengerTopbar from "../../components/PassengerTopbar";

export default function RidesGiftingPage() {
    return (
        <div className="min-h-svh bg-neutral-50 text-black">
            <PassengerSidebar />

            <div className="lg:pl-64">
                <PassengerTopbar passengerName="Alex Morgan" />

                <main className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
                    
                        
                    
                </main>
            </div>
        </div>
    );
}
