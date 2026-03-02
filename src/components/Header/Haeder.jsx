import ManuSection from "./ManuSection";
import TopSection from "./TopSection";

/** Site-wide header: top utility bar + main navigation menu */
function Haeder() {
  return (
    <header>
      <TopSection />
      <ManuSection />
    </header>
  );
}

export default Haeder;