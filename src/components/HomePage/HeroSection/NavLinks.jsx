import { useState } from "react";
import { Link } from "react-router-dom";
import { navLinksData } from "./navLinksData";

function NavLinks() {
    const [activeId, setActiveId] = useState("automobiles");

    return (
        <ul>
            {navLinksData.map(({ id, title }) => (
                <li
                    key={id}
                    onClick={() => setActiveId(id)}
                    className={`leading-10.25 cursor-pointer rounded-md px-2 transition hover:bg-gray-100 ${activeId === id
                            ? "bg-[#E5F1FF] font-medium text-[#1C1C1C]"
                            : "text-[#505050]"
                        }`}
                >
                    <Link to="/products" className="block w-full h-full">
                        {title}
                    </Link>
                </li>
            ))}
        </ul>
    );
}

export default NavLinks;