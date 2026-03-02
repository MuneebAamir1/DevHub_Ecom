import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faChevronDown } from "@fortawesome/free-solid-svg-icons";

// Nav items config — each points to its dedicated page
const menuItems = [
  { id: "all-category", label: "All category", to: "/products" },
  { id: "hot-offers", label: "Hot offers", to: "/hot-offers" },
  { id: "gift-boxes", label: "Gift boxes", to: "/gift-boxes" },
  { id: "projects", label: "Projects", to: "/products" },
  { id: "menu-item", label: "Menu item", to: "/products" },
  { id: "help", label: "Help", to: "/help" },
];


function ManuSection() {
  return (
    <nav className="border border-[#E0E0E0] w-full px-20 flex items-center justify-between">
      {/* Nav links */}
      <section className="manu-links flex items-center h-14">

        <div className="bars-container pr-1 cursor-pointer" aria-label="Open menu">
          <FontAwesomeIcon icon={faBars} size="lg" />
        </div>

        <ul className="text-[16px] flex gap-10 items-center w-155 relative">
          {menuItems.map(({ id, label, to }) => (
            <li key={id} className="cursor-pointer hover:text-[#0D6EFD] transition-colors">
              <Link to={to}>{label}</Link>
            </li>
          ))}
          <div className="arrow-container absolute left-[97%] text-[#8B96A5] cursor-pointer">
            <FontAwesomeIcon icon={faChevronDown} size="sm" />
          </div>
        </ul>
      </section>

      {/* Language and country dropdowns */}
      <section className="lang-country-container flex gap-12 relative">
        <select name="lang-dropdown" className="appearance-none cursor-pointer outline-none">
          <option value="English, USD">English, USD</option>
        </select>
        <span className="down-arrow text-[#8B96A5] absolute left-[45%] cursor-pointer">
          <FontAwesomeIcon icon={faChevronDown} size="xs" />
        </span>

        <button className="flex items-center gap-2 cursor-pointer">
          Ship to
          <img src="/flags/DE@2x.png" alt="Germany" className="w-4 h-4" />
        </button>
        <span className="down-arrow text-[#8B96A5] absolute left-[104%] cursor-pointer">
          <FontAwesomeIcon icon={faChevronDown} size="xs" />
        </span>
      </section>
    </nav>
  );
}

export default ManuSection;