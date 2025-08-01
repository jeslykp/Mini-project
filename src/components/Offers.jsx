export default function Offers() {
    return (
      <div className="w-full px-4 py-12">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center">
          Special Offers & Discounts
        </h1>
  
        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-6 sm:gap-10 mt-12 max-w-[90%] mx-auto ">
          <div className="w-full sm:w-[45%] md:w-[30%]">
            <img
              className="w-full rounded-2xl object-cover"
              src="https://www.evmwheels.com/front-theme/images/APP10-8.png"
              alt="promo-1"
            />
          </div>
  
          <div className="w-full sm:w-[45%] md:w-[30%]">
            <img
              className="w-full rounded-2xl object-cover"
              src="https://www.evmwheels.com/front-theme/images/bike3_4.png"
              alt="promo-2"
            />
          </div>
  
          <div className="w-full sm:w-[45%] md:w-[30%]">
            <img
              className="w-full rounded-2xl object-cover"
              src="https://www.evmwheels.com/front-theme/images/car3_4.png"
              alt="promo-3"
            />
          </div>
        </div>
      </div>
    );
  }
  