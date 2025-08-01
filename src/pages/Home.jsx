import { useEffect } from "react";
import Features from "../components/Features";
import Offers from "../components/Offers";
import SearchBox from "../components/SearchBox";

export default function Home() {
  useEffect(()=>{
    localStorage.removeItem("selectedCar");
    localStorage.removeItem("bookingDetails");


  })
    return (
        <>
          <div>
          <div className="w-100 flex justify-center ">
                <img className="w-[90%] md:h-[33vh] xl:h-[66vh] rounded-lg" src="https://www.evmwheels.com/uploads/banner/car/1752336170.jpg" alt="banner" />
            </div>
            <SearchBox />
            <Features/>
            <Offers/>
          </div>

        </>

    )
}