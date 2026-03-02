import Category from "../Components/ProductListingPage/Category/Category";
import SelectionFilters from "../Components/ProductListingPage/SelectionFilters/SelectionFilters";
import ProductListing from "../Components/ProductListingPage/ProductListing/ProductListing";
import TopNavigation from "../Components/ProductListingPage/TopNavigation/TopNavigation";
import { brandsFilterData } from "../Components/ProductListingPage/SelectionFilters/brandsFilterData";
import { featuresFilterData } from "../Components/ProductListingPage/SelectionFilters/featuresFilterData";

// Filter panels displayed in the sidebar
const filterPanels = [
  { name: "Brands", data: brandsFilterData },
  { name: "Features", data: featuresFilterData },
  { name: "Price range", data: featuresFilterData },
  { name: "Condition", data: featuresFilterData },
  { name: "Ratings", data: featuresFilterData },
  { name: "Manufacturer", data: featuresFilterData },
];

function ProductListingPage() {
  return (
    <>
      <TopNavigation />

      {/* Two-column layout: sidebar + product grid */}
      <section className="left-right-container flex gap-9">

        {/* Sidebar: category + filter panels */}
        <div className="flex flex-col">
          <Category />
          {filterPanels.map(({ name, data }) => (
            <SelectionFilters key={name} filterName={name} filterData={data} />
          ))}
        </div>

        {/* Main: product grid */}
        <ProductListing />
      </section>
    </>
  );
}

export default ProductListingPage;