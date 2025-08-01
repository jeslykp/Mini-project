export default function Footer() {
    return (
        <footer className="bg-gray-400 text-sm px-4 md:px-16 pt-10 pb-6 mt-[100px]">
            <div >
                <img className="w-40 mx-auto mb-10" src="https://www.evmwheels.com/front-theme/images/logoBig.png" alt="evmLogo" />
            </div>
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-gray-600 pb-6">
                <div>
                    <h3 className="font-semibold mb-3">Quick Links</h3>
                    <ul className="space-y-2 ">
                        <li><a href="/" className="hover:text-white">Home</a></li>
                        <li><a href="/about" className="hover:text-white">About Us</a></li>
                        <li><a href="/contact" className="hover:text-white">Contact</a></li>
                        <li><a href="/subscription" className="hover:text-white">Subscription</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-3">Services</h3>
                    <ul className="space-y-2 ">
                        <li>Self-drive Rentals</li>
                        <li>Monthly Subscription</li>
                        <li>Corporate Booking</li>
                        <li>Airport Pickup</li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-3">Contact</h3>
                    <p className=" mb-2">Phone: +91 9847 343 111</p>
                    <p className=" mb-2">Email: info@evmwheels.com</p>
                    <p >Website: www.evmwheels.com</p>
                </div>
            </div>

            <div className="text-center mt-6 text-xs text-gray-400">
                 EVM Wheels. All Rights Reserved.
            </div>
        </footer>
    );
}
