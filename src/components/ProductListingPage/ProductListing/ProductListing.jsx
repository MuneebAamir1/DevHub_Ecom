import { useState } from "react";
import { faAngleDown, faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import SelectedFilters from "./SelectedFilters";
import { selectedFiltersData } from "./selectedFiltersData";
import ProductCard from "./ProductCard";
import { productCardData } from "./productCardData";

const ITEMS_PER_PAGE = 8;

function ProductListing() {
  const [currentPage, setCurrentPage] = useState(1);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState("featured");
  const [itemsPerPage, setItemsPerPage] = useState(ITEMS_PER_PAGE);

  // Filter data
  const filteredData = verifiedOnly
    ? productCardData.filter((p) => p.verified)
    : productCardData;

  const totalPages = Math.max(1, Math.ceil(filteredData.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedData = filteredData.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  function goToPage(page) {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  }

  function handleItemsPerPage(e) {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1);
  }

  return (
    <div className="product-listing-container flex flex-col gap-4.5">

      {/* Top strip */}
      <div className="top-strip-container flex items-center justify-between h-15.5 w-230.25 bg-white border border-[#DEE2E7] rounded-md px-3.5">
        <h3>{filteredData.length.toLocaleString()} items in Mobile accessory</h3>

        <div className="filters-grids-container flex items-center gap-3.25">
          {/* Verified only checkbox */}
          <label htmlFor="verifiedOnly" className="flex items-center gap-2.75 cursor-pointer select-none">
            <input
              id="verifiedOnly"
              type="checkbox"
              className="h-5 w-5 cursor-pointer"
              checked={verifiedOnly}
              onChange={(e) => { setVerifiedOnly(e.target.checked); setCurrentPage(1); }}
            />
            Verified only
          </label>

          {/* Sort dropdown */}
          <div className="dropdown-container relative cursor-pointer">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none h-10 w-43 border border-[#DEE2E7] pl-2.25 rounded-md cursor-pointer outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Best Rating</option>
            </select>
            <FontAwesomeIcon
              icon={faAngleDown}
              size="sm"
              className="text-[#8B96A5] absolute left-[85%] top-[32%] pointer-events-none"
            />
          </div>

          {/* Grid / bar view toggle */}
          <div className="grid-bar-container flex h-10 w-19 border border-[#DEE2E7] rounded-md overflow-hidden cursor-pointer">
            <div className="grid-view flex items-center justify-center bg-[#EFF2F4] h-10 w-9.5 border-r border-[#DEE2E7]">
              <img src="/icons/grid-icon.svg" alt="grid icon" />
            </div>
            <div className="bar-view flex items-center justify-center h-10 w-9.5">
              <img src="/icons/bar-icon.svg" alt="bar icon" />
            </div>
          </div>
        </div>
      </div>

      {/* Active filter tags + clear */}
      <div className="filter-tag-clear-filter flex gap-2">
        {selectedFiltersData.map((data) => (
          <SelectedFilters key={data.id} filterName={data.filterName} />
        ))}
        <button
          className="text-[#0D6EFD] pl-2 cursor-pointer hover:underline"
          onClick={() => { setVerifiedOnly(false); setCurrentPage(1); }}
        >
          Clear all filter
        </button>
      </div>

      {/* Product cards */}
      <div className="product-cards-container flex flex-wrap gap-4.5">
        {paginatedData.length > 0 ? (
          paginatedData.map((productDetail) => (
            <ProductCard key={productDetail.id} productDetails={productDetail} />
          ))
        ) : (
          <p className="text-[#8B96A5] py-8">No products found.</p>
        )}
      </div>

      {/* Pagination */}
      <div className="pagination-container flex justify-end items-center gap-2 mt-4 w-230.25">
        {/* Items per page */}
        <div className="relative">
          <select
            value={itemsPerPage}
            onChange={handleItemsPerPage}
            className="appearance-none h-10 w-32 border border-[#DEE2E7] rounded-md px-3 bg-white cursor-pointer pr-8 outline-none"
          >
            <option value={8}>Show 8</option>
            <option value={10}>Show 10</option>
            <option value={20}>Show 20</option>
          </select>
          <FontAwesomeIcon
            icon={faAngleDown}
            className="text-[#8B96A5] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
          />
        </div>

        {/* Page number buttons */}
        <div className="flex border border-[#DEE2E7] rounded-md overflow-hidden bg-white">
          <button
            onClick={() => goToPage(safePage - 1)}
            disabled={safePage === 1}
            className="h-10 w-11 flex items-center justify-center border-r border-[#DEE2E7] hover:bg-gray-50 disabled:opacity-40 cursor-pointer"
          >
            <FontAwesomeIcon icon={faAngleLeft} className="text-[#1C1C1C]" />
          </button>

          <ul className="flex items-center">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <li
                key={page}
                onClick={() => goToPage(page)}
                className={`h-10 w-11 flex items-center justify-center border-r border-[#DEE2E7] cursor-pointer select-none ${page === safePage
                    ? "bg-[#EFF2F4] font-semibold text-[#1C1C1C]"
                    : "hover:bg-gray-50 text-[#505050]"
                  }`}
              >
                {page}
              </li>
            ))}
          </ul>

          <button
            onClick={() => goToPage(safePage + 1)}
            disabled={safePage === totalPages}
            className="h-10 w-11 flex items-center justify-center hover:bg-gray-50 disabled:opacity-40 cursor-pointer"
          >
            <FontAwesomeIcon icon={faAngleRight} className="text-[#1C1C1C]" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductListing;