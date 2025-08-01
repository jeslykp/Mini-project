import image from '../assets/logo.png';
import FullscreenHamburgerMenu from './Hamburger';
import { Link } from "react-router-dom";

export default function Header() {
    return (
        <div className="w-full flex flex-wrap justify-between items-center py-4 px-4 md:px-8 bg-white shadow-md">
            <Link to="/" className="mb-2 md:mb-0">
                <img src={image} alt="Logo" className="h-10 w-auto object-contain cursor-pointer" />
            </Link>
            <div className="flex flex-wrap items-center gap-2">
                <button className="p-2 text-sm border rounded border-black">
                    Subscription
                </button>
                <button className="p-2 text-sm text-white bg-black rounded">
                    Register
                </button>
                <FullscreenHamburgerMenu />
            </div>
        </div>
    );
}
