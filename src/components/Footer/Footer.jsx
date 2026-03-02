import { socialIconsData } from "./socialIconsData";
import SocialIcons from "./SocialIcons";
import { navLinksData } from "./navLinksData";
import NavLinks from "./NavLinks";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronUp } from "@fortawesome/free-solid-svg-icons";
import Newsletter from "./Newsletter/Newsletter";

function Footer() {
  return (
    <footer>

      {/* Newsletter subscription strip */}
      <Newsletter />

      {/* Main footer body */}
      <div className="footer-container flex justify-between items-center px-20 h-64">

        {/* Brand + social links */}
        <section className="brand-social-container flex flex-col gap-4 w-69">
          <div className="brand-container">
            <img src="/Brand/logo-colored.png" alt="Ecommerce brand logo" />
          </div>
          <p className="text-[#505050]">Best information about the company gies here but now lorem ipsum is</p>
          <div className="social-links flex items-center gap-2.5">
            {socialIconsData.map((socialData) => (
              <SocialIcons key={socialData.id} icon={socialData.icon} />
            ))}
          </div>
        </section>

        {/* Navigation link columns */}
        <section className="nav-links flex gap-28">
          {navLinksData.map((data) => (
            <NavLinks key={data.id} heading={data.heading} subLinks={data.subLinks} />
          ))}
        </section>

        {/* App download links */}
        <section className="app-links flex flex-col gap-3 -mt-2.75">
          <h4 className="font-medium">Get app</h4>
          <a href="/">
            <img src="/app/app_store.png" alt="Download on the App Store" />
          </a>
          <a href="/">
            <img src="/app/android.png" alt="Get it on Google Play" />
          </a>
        </section>
      </div>

      {/* Copyright + language selector */}
      <div className="copywrite border border-[#DEE2E7] bg-[#EFF2F4] h-17 flex items-center justify-between px-20">
        <p className="text-[#606060]">© 2023 Ecommerce.</p>
        <button className="flex items-center gap-1.5 cursor-pointer text-[#606060]">
          <img src="/flags/US@2x.png" alt="English" />
          English
          <FontAwesomeIcon icon={faChevronUp} size="sm" className="text-black" />
        </button>
      </div>
    </footer>
  );
}

export default Footer;