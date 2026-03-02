import { Link } from "react-router-dom";

function NavLinks({ heading, subLinks }) {
    return (
        <section className="nav-links-container flex flex-col gap-2">
            <h2 className="font-medium">{heading}</h2>
            <ul>
                {subLinks.map(({ id, label, href }) => (
                    <li key={id} className="text-[#8B96A5] leading-7 hover:text-[#1C1C1C] transition-colors">
                        <Link to={href}>{label}</Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default NavLinks;