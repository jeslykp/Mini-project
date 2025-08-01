export default function ContactUs() {
    return (
      <div className="min-h-screen bg-gray-50 px-4 py-12 flex items-center justify-center">
        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10">
          
          <div className="bg-white shadow-lg rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-center mb-6">Contact Us</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">First Name</label>
                <input
                  type="text"
                  placeholder="Enter your first name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
  
              <div>
                <label className="block text-sm font-medium mb-1">Last Name</label>
                <input
                  type="text"
                  placeholder="Enter your last name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
  
              <div>
                <label className="block text-sm font-medium mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
  
              <div>
                <label className="block text-sm font-medium mb-1">Message</label>
                <textarea
                  rows="4"
                  placeholder="Write your message..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
                ></textarea>
              </div>
  
              <button
                type="submit"
                className="w-full bg-yellow-400 font-semibold py-2 rounded-lg transition"
              >
                Send Message
              </button>
            </form>
          </div>
  
          <div className="bg-white shadow-lg rounded-2xl p-8 space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-2 text-blue-800">EVM Wheels Car Rentals</h3>
              <p className="font-medium">M/s EVM Passenger Cars India (P) Ltd</p>
              <p className="text-gray-700">
                TC 79/1783-1, Volkswagen Thiruvananthapuram,<br />
                NH Bypass, Venpalavattom, Anayara PO,<br />
                Trivandrum, Kerala - 695029
              </p>
            </div>
  
            <div>
              <h3 className="text-xl font-semibold mb-2 text-blue-800">EVM Wheels Bike Rentals</h3>
              <p className="font-medium">M/s Explorides Enterprises Pvt Ltd</p>
              <p className="text-gray-700">
                23/8, MS&amp;S Chambers,<br />
                Civil Line Road, Padamughal,<br />
                Ernakulam, Kerala - 682042
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }
  