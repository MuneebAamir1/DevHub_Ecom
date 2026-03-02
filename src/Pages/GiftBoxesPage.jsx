import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faGift,
    faAngleRight,
    faStar,
    faHeart,
    faCheck,
    faShippingFast,
    faUndo,
    faShieldAlt,
} from "@fortawesome/free-solid-svg-icons";

// ─── Data ─────────────────────────────────────────────────────────────────

const giftCategories = [
    { id: "all", label: "All Gifts", emoji: "🎁" },
    { id: "tech", label: "Tech Gifts", emoji: "💻" },
    { id: "fashion", label: "Fashion", emoji: "👗" },
    { id: "home", label: "Home & Living", emoji: "🏠" },
    { id: "kids", label: "Kids & Toys", emoji: "🧸" },
    { id: "luxury", label: "Luxury", emoji: "✨" },
];

const occasions = [
    { id: "birthday", label: "Birthday", emoji: "🎂" },
    { id: "anniversary", label: "Anniversary", emoji: "💍" },
    { id: "wedding", label: "Wedding", emoji: "💒" },
    { id: "christmas", label: "Christmas", emoji: "🎄" },
    { id: "valentine", label: "Valentine's", emoji: "❤️" },
];

const giftBoxes = [
    {
        id: 1,
        name: "Premium Tech Lover Gift Set",
        description: "Wireless earbuds + smart watch + phone stand",
        price: 149,
        originalPrice: 220,
        rating: 4.8,
        reviews: 1203,
        img: "/gift-electronics.png",
        tag: "Best Seller",
        tagColor: "#FF9017",
        includes: ["Wireless earbuds", "Smart watch band", "Phone stand", "Gift wrap"],
        category: "tech",
    },
    {
        id: 2,
        name: "Luxury Leather Accessories Box",
        description: "Wallet + belt + card holder in premium leather",
        price: 89,
        originalPrice: 130,
        rating: 4.7,
        reviews: 876,
        img: "/alibaba/cloth/leather-wallet.png",
        tag: "Top Rated",
        tagColor: "#00B517",
        includes: ["Leather wallet", "Card holder", "Keychain", "Gift box"],
        category: "fashion",
    },
    {
        id: 3,
        name: "Home Comfort Luxury Bundle",
        description: "Scented candles + mug + throw blanket",
        price: 119,
        originalPrice: 175,
        rating: 4.6,
        reviews: 542,
        img: "/alibaba/tech/stainless-mug.png",
        tag: "Trending",
        tagColor: "#237CFF",
        includes: ["Scented candle set", "Premium mug", "Throw blanket", "Gift wrap"],
        category: "home",
    },
    {
        id: 4,
        name: "Photography Enthusiast Kit",
        description: "Camera accessories and carrying case bundle",
        price: 199,
        originalPrice: 289,
        rating: 4.9,
        reviews: 321,
        img: "/alibaba/cloth/canon-camera.png",
        tag: "Premium",
        tagColor: "#FA3434",
        includes: ["Camera bag", "Lens kit", "Cleaning set", "Memory card"],
        category: "tech",
    },
    {
        id: 5,
        name: "Sporty Watch & Band Set",
        description: "Smart watch with 3 replacement bands",
        price: 249,
        originalPrice: 350,
        rating: 4.8,
        reviews: 2109,
        img: "/Image/tech/watch.png",
        tag: "Best Seller",
        tagColor: "#FF9017",
        includes: ["Smart watch", "3 sport bands", "Charging dock", "Gift box"],
        category: "tech",
    },
    {
        id: 6,
        name: "Kids Adventure Toy Bundle",
        description: "Educational toys and games for ages 4-10",
        price: 79,
        originalPrice: 120,
        rating: 4.5,
        reviews: 3421,
        img: "/gift-electronics.png",
        tag: "Kids Pick",
        tagColor: "#FA3434",
        includes: ["Building blocks", "Puzzle set", "Art supplies", "Activity book"],
        category: "kids",
    },
];

const perks = [
    { icon: faGift, title: "Free Gift Wrapping", desc: "Every box beautifully wrapped at no extra cost" },
    { icon: faShippingFast, title: "Express Delivery", desc: "Choose same-day or next-day delivery options" },
    { icon: faUndo, title: "30-Day Returns", desc: "Not satisfied? Return it hassle-free" },
    { icon: faShieldAlt, title: "Quality Guaranteed", desc: "All products verified and quality-checked" },
];

// ─── Sub-components ────────────────────────────────────────────────────────

function StarRow({ rating, reviews }) {
    return (
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
                <FontAwesomeIcon
                    key={s}
                    icon={faStar}
                    className={`text-xs ${s <= Math.round(rating) ? "text-[#FF9017]" : "text-[#DEE2E7]"}`}
                />
            ))}
            <span className="text-[#8B96A5] text-xs ml-1">({reviews.toLocaleString()})</span>
        </div>
    );
}

function GiftCard({ box }) {
    const [wished, setWished] = useState(false);
    const discount = Math.round(((box.originalPrice - box.price) / box.originalPrice) * 100);

    return (
        <Link
            to="/products/product-details"
            className="bg-white border border-[#DEE2E7] rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-200 flex flex-col group"
        >
            {/* Image */}
            <div className="relative flex items-center justify-center bg-[#F7FAFC] p-8 h-52">
                <img
                    src={box.img}
                    alt={box.name}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
                <span
                    className="absolute top-3 left-3 text-white text-xs font-bold px-2.5 py-1 rounded-full"
                    style={{ backgroundColor: box.tagColor }}
                >
                    {box.tag}
                </span>
                <span className="absolute top-3 right-10 bg-[#FA3434] text-white text-xs font-bold px-2 py-1 rounded-md">
                    -{discount}%
                </span>
                <button
                    className="absolute top-3 right-3 text-[#8B96A5] hover:text-[#FA3434] transition-colors"
                    onClick={(e) => { e.preventDefault(); setWished((w) => !w); }}
                >
                    <FontAwesomeIcon icon={faHeart} className={wished ? "text-[#FA3434]" : ""} />
                </button>
            </div>

            {/* Info */}
            <div className="p-5 flex flex-col gap-3 flex-1">
                <StarRow rating={box.rating} reviews={box.reviews} />
                <h3 className="font-semibold text-[#1C1C1C] text-base leading-snug group-hover:text-[#0D6EFD] transition-colors">
                    {box.name}
                </h3>
                <p className="text-[#8B96A5] text-sm">{box.description}</p>

                {/* What's included */}
                <ul className="space-y-1">
                    {box.includes.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs text-[#505050]">
                            <FontAwesomeIcon icon={faCheck} className="text-[#00B517] text-[10px]" />
                            {item}
                        </li>
                    ))}
                </ul>

                {/* Price */}
                <div className="flex items-center gap-3 mt-auto pt-2 border-t border-[#EEF1F4]">
                    <span className="text-[#0D6EFD] font-bold text-xl">${box.price}</span>
                    <span className="text-[#8B96A5] line-through text-sm">${box.originalPrice}</span>
                    <span className="ml-auto bg-[#FFF0DF] text-[#FF9017] text-xs font-bold px-2 py-1 rounded-md">
                        Save ${box.originalPrice - box.price}
                    </span>
                </div>
            </div>
        </Link>
    );
}

// ─── Page ─────────────────────────────────────────────────────────────────

function GiftBoxesPage() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [activeOccasion, setActiveOccasion] = useState(null);

    const filtered = activeCategory === "all"
        ? giftBoxes
        : giftBoxes.filter((b) => b.category === activeCategory);

    return (
        <div className="min-h-screen bg-[#F7FAFC]">

            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-[#8B96A5] text-sm py-3">
                <Link to="/" className="hover:text-[#0D6EFD]">Home</Link>
                <FontAwesomeIcon icon={faAngleRight} className="text-[10px]" />
                <span className="text-[#1C1C1C] font-medium">Gift Boxes</span>
            </nav>

            {/* Hero */}
            <div className="w-full rounded-xl overflow-hidden mb-8 relative">
                <img
                    src="/gift-box-banner.png"
                    alt="Gift Boxes Banner"
                    className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/55 to-transparent flex items-center px-12">
                    <div className="text-white">
                        <div className="flex items-center gap-3 mb-2">
                            <FontAwesomeIcon icon={faGift} className="text-[#FF9017] text-3xl" />
                            <span className="text-[#FF9017] font-semibold text-lg uppercase tracking-wider">Curated Collections</span>
                        </div>
                        <h1 className="text-4xl font-bold mb-1">Gift Boxes</h1>
                        <p className="text-white/80 text-lg">Perfectly curated, beautifully wrapped</p>
                    </div>
                </div>
            </div>

            {/* Perks strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {perks.map(({ icon, title, desc }) => (
                    <div key={title} className="bg-white border border-[#DEE2E7] rounded-xl p-4 flex items-start gap-3">
                        <div className="w-10 h-10 bg-[#EBF3FF] rounded-lg flex items-center justify-center shrink-0">
                            <FontAwesomeIcon icon={icon} className="text-[#0D6EFD]" />
                        </div>
                        <div>
                            <p className="font-semibold text-[#1C1C1C] text-sm">{title}</p>
                            <p className="text-[#8B96A5] text-xs mt-0.5">{desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Shop by occasion */}
            <div className="bg-white border border-[#DEE2E7] rounded-xl p-5 mb-8">
                <h2 className="font-bold text-[#1C1C1C] text-lg mb-4">
                    <FontAwesomeIcon icon={faGift} className="text-[#FF9017] mr-2" />
                    Shop by Occasion
                </h2>
                <div className="flex gap-3 flex-wrap">
                    {occasions.map((occ) => (
                        <button
                            key={occ.id}
                            onClick={() => setActiveOccasion(activeOccasion === occ.id ? null : occ.id)}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-full border font-medium text-sm transition-all ${activeOccasion === occ.id
                                    ? "bg-[#FF9017] text-white border-[#FF9017]"
                                    : "bg-white text-[#505050] border-[#DEE2E7] hover:border-[#FF9017] hover:text-[#FF9017]"
                                }`}
                        >
                            <span>{occ.emoji}</span> {occ.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Category filter */}
            <div className="flex gap-3 flex-wrap mb-6">
                {giftCategories.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-all ${activeCategory === cat.id
                                ? "bg-[#0D6EFD] text-white border-[#0D6EFD]"
                                : "bg-white text-[#505050] border-[#DEE2E7] hover:border-[#0D6EFD] hover:text-[#0D6EFD]"
                            }`}
                    >
                        <span>{cat.emoji}</span> {cat.label}
                    </button>
                ))}
            </div>

            {/* Gift cards grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {filtered.map((box) => (
                    <GiftCard key={box.id} box={box} />
                ))}
            </div>

            {/* Bottom CTA banner */}
            <div className="bg-[#237CFF] rounded-xl p-7 flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
                <div className="text-white">
                    <h2 className="text-2xl font-semibold">Super discount on more than 100 USD</h2>
                    <p className="text-white/80 mt-1">Have you ever finally just write dummy info</p>
                </div>
                <Link
                    to="/products"
                    className="bg-[#FF9017] text-white px-6 py-2.5 rounded-md font-semibold hover:bg-[#e68215] transition-colors whitespace-nowrap"
                >
                    Shop now
                </Link>
            </div>
        </div>
    );
}

export default GiftBoxesPage;
