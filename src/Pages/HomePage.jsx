import DealsAndOffers from "../Components/HomePage/DealsAndOffers/DealsAndOffers";
import ExtraServices from "../Components/HomePage/ExtraServices/ExtraServices";
import HeroSection from "../Components/HomePage/HeroSection/HeroSection";
import InquiryPage from "../Components/HomePage/InquiryPage/InquiryPage";
import { electronicsAndGadgets } from "../Components/HomePage/ProdsListing/electronicsAndGadgets";
import { homeAndOutdoorProdData } from "../Components/HomePage/ProdsListing/homeAndOutdoorProdData";
import ProdsListing from "../Components/HomePage/ProdsListing/ProdsListing";
import RecomendedItems from "../Components/HomePage/RecomendedItems/RecomendedItems";
import SuppliersByOrigin from "../Components/HomePage/SuppliersByOrigin/SuppliersByOrigin";

// Config for the dual product listing sections
const productSections = [
    {
        key: "home-outdoor",
        title: ["Home and", "outdoor"],
        bgImg: "home-n-outdoor",
        products: homeAndOutdoorProdData,
    },
    {
        key: "electronics-gadgets",
        title: ["Consumer", "electronics and", "gadgets"],
        bgImg: "electronics-n-gadgets",
        products: electronicsAndGadgets,
    },
];

function HomePage() {
    return (
        <>
            <HeroSection />
            <DealsAndOffers />

            {productSections.map(({ key, title, bgImg, products }) => (
                <ProdsListing key={key} title={title} bgImg={bgImg} products={products} />
            ))}

            <InquiryPage />
            <RecomendedItems />
            <ExtraServices />
            <SuppliersByOrigin />
        </>
    );
}

export default HomePage;