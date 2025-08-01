import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from "react-router-dom";

export default function FullscreenHamburgerMenu() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : 'auto';
    }, [isOpen]);

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="focus:outline-none p-2 me-4 bg-yellow-400 rounded-md text-sm"
            >
                <Menu size={24} />
            </button>

            <div className={`fixed top-0 right-0 h-full border border-gray-500 w-1/4 bg-white z-50 transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>

                <div className="flex justify-between items-center px-4 py-3 border-b">
                    <h1 className="text-xl font-bold text-black">Menu</h1>
                    <button onClick={() => setIsOpen(false)}>
                        <X size={28} />
                    </button>
                </div>

                <ul className="flex flex-col items-center justify-center h-[80%] gap-10 text-xl font-semibold text-black">
                    <li className="hover:text-blue-600 cursor-pointer">Home</li>
                    <hr className='border border-gray-500'></hr>
                    <Link to="/cars"> <li className="hover:text-blue-600 cursor-pointer">Products</li>
                    </Link>
                    <hr></hr>
                    <Link to="/about"> <li className="hover:text-blue-600 cursor-pointer">About</li>
                    </Link>
                    <hr></hr>
                    <Link to="/contact"> <li className="hover:text-blue-600 cursor-pointer">Contact</li>
                    </Link>
                </ul>
            </div>
        </>
    );
}
