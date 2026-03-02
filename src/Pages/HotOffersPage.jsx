import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faBolt,
    faTag,
    faFire,
    faClock,
    faAngleRight,
    faHeart,
    faStar,
} from "@fortawesome/free-solid-svg-icons";

// ─── Data ──────────────────────────────────────────────────────────────────

const categories = [
    { id: "electronics", label: "Electronics", icon: "💻" },
    { id: "fashion", label: "Fashion", icon: "👗" },
    { id: "home", label: "Home & Garden", icon: "🏠" },
    { id: "sports", label: "Sports", icon: "⚽" },
    { id: "beauty", label: "Beauty", icon: "💄" },
    { id: "toys", label: "Toys", icon: "🎮" },
];

const flashDeals = [
    {
        id: 1,
        name: "Wireless Noise-Cancelling Headphones",
        originalPrice: 299,
        salePrice: 149,
        discount: 50,
        rating: 4.8,
        reviews: 2341,
        sold: 1204,
        img: "/offer-headphones.png",
        badge: "Flash Deal",
        badgeColor: "#FA3434",
    },
    {
        id: 2,
        name: "Pro Smartphone 256GB – Latest Model",
        originalPrice: 899,
        salePrice: 599,
        discount: 33,
        rating: 4.9,
        reviews: 5678,
        sold: 3120,
        img: "/offer-phone.png",
        badge: "Best Seller",
        badgeColor: "#FF9017",
    },
    {
        id: 3,
        name: "4K Ultra-Slim Smart TV 55\"",
        originalPrice: 1199,
        salePrice: 749,
        discount: 38,
        rating: 4.7,
        reviews: 892,
        sold: 421,
        img: "/alibaba/tech/headphone.png",
        badge: "Limited Stock",
        badgeColor: "#237CFF",
    },
    {
        id: 4,
        name: "Stainless Steel Travel Mug",
        originalPrice: 49,
        salePrice: 24,
        discount: 51,
        rating: 4.6,
        reviews: 1102,
        sold: 890,
        img: "/alibaba/tech/stainless-mug.png",
        badge: "Flash Deal",
        badgeColor: "#FA3434",
    },
    {
        id: 5,
        name: "Men's Classic Leather Wallet",
        originalPrice: 79,
        salePrice: 39,
        discount: 51,
        rating: 4.5,
        reviews: 743,
        sold: 512,
        img: "/alibaba/cloth/leather-wallet.png",
        badge: "Hot Today",
        badgeColor: "#00B517",
    },
    {
        id: 6,
        name: "Smart Watch Series X – GPS & Health",
        originalPrice: 399,
        salePrice: 219,
        discount: 45,
        rating: 4.8,
        reviews: 3201,
        sold: 1780,
        img: "/Image/tech/watch.png",
        badge: "Flash Deal",
        badgeColor: "#FA3434",
    },
    {
        id: 7,
        name: "Canon DSLR Camera Kit Bundle",
        originalPrice: 1499,
        salePrice: 899,
        discount: 40,
        rating: 4.9,
        reviews: 445,
        sold: 198,
        img: "/alibaba/cloth/canon-camera.png",
        badge: "Limited Stock",
        badgeColor: "#237CFF",
    },
    {
        id: 8,
        name: "Women's Casual Summer Dress",
        originalPrice: 89,
        salePrice: 45,
        discount: 49,
        rating: 4.4,
        reviews: 2109,
        sold: 1640,
        img: "/alibaba/cloth/dress-suit.png",
        badge: "Best Seller",
        badgeColor: "#FF9017",
    },
];

// Countdown timer hook
function useCountdown(targetSeconds) {
    const [timeLeft, setTimeLeft] = useState(targetSeconds);
    useEffect(() => {
        const interval = setInterval(() => {
            setTimeLeft((t) => (t > 0 ? t - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const hours = String(Math.floor(timeLeft / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((timeLeft % 3600) / 60)).padStart(2, "0");
    const seconds = String(timeLeft % 60).padStart(2, "0");
    return { hours, minutes, seconds };
}

// ─── Sub-components ────────────────────────────────────────────────────────

function CountdownUnit({ value, label }) {
    return (
        <div className="flex flex-col items-center">
            <span className="bg-[#1C1C1C] text-white font-bold text-xl w-12 h-12 flex items-center justify-center rounded-md">
                {value}
            </span>
            <span className="text-[#8B96A5] text-xs mt-1">{label}</span>
        </div>
    );
}

function StarRow({ rating }) {
    return (
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
                <FontAwesomeIcon
                    key={s}
                    icon={faStar}
                    className={`text-xs ${s <= Math.round(rating) ? "text-[#FF9017]" : "text-[#DEE2E7]"}`}
                />
            ))}
            <span className="text-[#FF9017] text-xs ml-1">{rating}</span>
        </div>
    );
}

function DealCard({ deal }) {
    const [wished, setWished] = useState(false);
    return (
        <Link
            to="/products/product-details"
            className="bg-white border border-[#DEE2E7] rounded-lg overflow-hidden cursor-pointer group hover:shadow-lg transition-shadow duration-200 flex flex-col"
        >
            {/* Image area */}
            <div className="relative flex items-center justify-center bg-[#F7FAFC] p-6 h-48">
                <img
                    src={deal.img}
                    alt={deal.name}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
                {/* Discount badge */}
                <span className="absolute top-3 left-3 bg-[#FA3434] text-white text-xs font-bold px-2 py-1 rounded-md">
                    -{deal.discount}%
                </span>
                {/* Type badge */}
                <span
                    className="absolute top-3 right-10 text-white text-xs font-semibold px-2 py-1 rounded-md"
                    style={{ backgroundColor: deal.badgeColor }}
                >
                    {deal.badge}
                </span>
                {/* Wishlist */}
                <button
                    className="absolute top-3 right-3 text-[#8B96A5] hover:text-[#FA3434] transition-colors"
                    onClick={(e) => { e.preventDefault(); setWished((w) => !w); }}
                    aria-label="Add to wishlist"
                >
                    <FontAwesomeIcon icon={faHeart} className={wished ? "text-[#FA3434]" : ""} />
                </button>
            </div>

            {/* Info */}
            <div className="p-4 flex flex-col gap-2 flex-1">
                <StarRow rating={deal.rating} />
                <p className="text-[#1C1C1C] text-sm font-medium leading-snug line-clamp-2 group-hover:text-[#0D6EFD] transition-colors">
                    {deal.name}
                </p>
                <div className="flex items-center gap-2 mt-auto">
                    <span className="text-[#FA3434] font-bold text-lg">${deal.salePrice}</span>
                    <span className="text-[#8B96A5] line-through text-sm">${deal.originalPrice}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#8B96A5]">
                    <span>{deal.reviews.toLocaleString()} reviews</span>
                    <span>{deal.sold.toLocaleString()} sold</span>
                </div>
                {/* Stock bar */}
                <div className="w-full bg-[#EFF2F4] rounded-full h-1.5 mt-1">
                    <div
                        className="bg-[#FA3434] h-1.5 rounded-full"
                        style={{ width: `${Math.min(100, (deal.sold / (deal.sold + 200)) * 100).toFixed(0)}%` }}
                    />
                </div>
                <p className="text-xs text-[#FA3434] font-medium">
                    {200 - Math.min(200, deal.sold % 230)} left in stock!
                </p>
            </div>
        </Link>
    );
}

// ─── Page ─────────────────────────────────────────────────────────────────

function HotOffersPage() {
    const [activeCategory, setActiveCategory] = useState("all");
    const countdown = useCountdown(3 * 3600 + 47 * 60 + 22); // 3h 47m 22s

    return (
        <div className="min-h-screen bg-[#F7FAFC]">

            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-[#8B96A5] text-sm py-3">
                <Link to="/" className="hover:text-[#0D6EFD]">Home</Link>
                <FontAwesomeIcon icon={faAngleRight} className="text-[10px]" />
                <span className="text-[#1C1C1C] font-medium">Hot Offers</span>
            </nav>

            {/* Hero Banner */}
            <div className="w-full rounded-xl overflow-hidden mb-8 relative">
                <img
                    src="/hot-offers-banner.png"
                    alt="Hot Offers Banner"
                    className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center px-12">
                    <div className="text-white">
                        <div className="flex items-center gap-2 mb-2">
                            <FontAwesomeIcon icon={faBolt} className="text-[#FF9017] text-2xl" />
                            <span className="text-[#FF9017] font-semibold text-lg uppercase tracking-wider">Limited Time</span>
                        </div>
                        <h1 className="text-4xl font-bold mb-1">Hot Offers Today</h1>
                        <p className="text-white/80 text-lg">Up to 70% off on top products</p>
                    </div>
                </div>
            </div>

            {/* Countdown + heading row */}
            <div className="bg-white border border-[#DEE2E7] rounded-xl p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-3">
                    <FontAwesomeIcon icon={faFire} className="text-[#FA3434] text-2xl" />
                    <div>
                        <h2 className="text-xl font-bold text-[#1C1C1C]">Flash Deals</h2>
                        <p className="text-[#8B96A5] text-sm">Deals end in:</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <FontAwesomeIcon icon={faClock} className="text-[#8B96A5]" />
                    <div className="flex gap-2 items-center">
                        <CountdownUnit value={countdown.hours} label="Hours" />
                        <span className="text-2xl font-bold text-[#1C1C1C] mb-4">:</span>
                        <CountdownUnit value={countdown.minutes} label="Mins" />
                        <span className="text-2xl font-bold text-[#1C1C1C] mb-4">:</span>
                        <CountdownUnit value={countdown.seconds} label="Secs" />
                    </div>
                </div>
                <Link
                    to="/products"
                    className="bg-[#FF9017] text-white px-6 py-2.5 rounded-md font-semibold hover:bg-[#e68215] transition-colors flex items-center gap-2"
                >
                    <FontAwesomeIcon icon={faTag} /> View All Deals
                </Link>
            </div>

            {/* Category filter pills */}
            <div className="flex gap-3 flex-wrap mb-6">
                {[{ id: "all", label: "All Deals", icon: "🔥" }, ...categories].map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-all ${activeCategory === cat.id
                                ? "bg-[#0D6EFD] text-white border-[#0D6EFD]"
                                : "bg-white text-[#505050] border-[#DEE2E7] hover:border-[#0D6EFD] hover:text-[#0D6EFD]"
                            }`}
                    >
                        <span>{cat.icon}</span> {cat.label}
                    </button>
                ))}
            </div>

            {/* Deals Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mb-10">
                {flashDeals.map((deal) => (
                    <DealCard key={deal.id} deal={deal} />
                ))}
            </div>

            {/* Bottom CTA */}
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

export default HotOffersPage;
