import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faLifeRing,
    faAngleRight,
    faAngleDown,
    faSearch,
    faEnvelope,
    faPhone,
    faComments,
    faBook,
    faShippingFast,
    faUndo,
    faCreditCard,
    faUserCircle,
    faChevronDown,
    faChevronUp,
    faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";

// ─── Data ─────────────────────────────────────────────────────────────────

const supportTopics = [
    { id: "orders", icon: faShippingFast, label: "Orders & Shipping", color: "#0D6EFD", bg: "#EBF3FF", count: 24 },
    { id: "returns", icon: faUndo, label: "Returns & Refunds", color: "#00B517", bg: "#E6F9EC", count: 18 },
    { id: "payment", icon: faCreditCard, label: "Payments & Billing", color: "#FF9017", bg: "#FFF0DF", count: 15 },
    { id: "account", icon: faUserCircle, label: "Account & Security", color: "#FA3434", bg: "#FFF0F0", count: 12 },
    { id: "products", icon: faBook, label: "Product Information", color: "#237CFF", bg: "#EBF3FF", count: 31 },
    { id: "contact", icon: faComments, label: "Contact Support", color: "#8B96A5", bg: "#F5F6F7", count: null },
];

const faqs = [
    {
        id: 1,
        q: "How do I track my order?",
        a: "Once your order ships, you'll receive a confirmation email with a tracking number. You can also log into your account and visit 'My Orders' to see real-time tracking updates. Alternatively, enter your tracking number on our Track Package page.",
        category: "orders",
    },
    {
        id: 2,
        q: "What is your return policy?",
        a: "We offer a 30-day hassle-free return policy. Items must be in their original condition and packaging. To initiate a return, go to 'My Orders', select the item, and click 'Return Item'. Our team will process your refund within 3-5 business days after receiving the item.",
        category: "returns",
    },
    {
        id: 3,
        q: "How long does shipping take?",
        a: "Standard shipping takes 5-7 business days. Express shipping (2-3 business days) and same-day delivery (select cities only) are also available at checkout. Free standard shipping on all orders over $50.",
        category: "orders",
    },
    {
        id: 4,
        q: "What payment methods do you accept?",
        a: "We accept all major credit and debit cards (Visa, Mastercard, Amex), PayPal, Apple Pay, Google Pay, and bank transfers. All transactions are secured with 256-bit SSL encryption.",
        category: "payment",
    },
    {
        id: 5,
        q: "How do I cancel or modify my order?",
        a: "You can cancel or modify your order within 1 hour of placing it. Go to 'My Orders', select the order, and click 'Cancel/Modify'. After 1 hour, the order may have already been dispatched and cannot be cancelled, but you can still return it after delivery.",
        category: "orders",
    },
    {
        id: 6,
        q: "Is my payment information secure?",
        a: "Absolutely. We use bank-level 256-bit SSL encryption for all transactions. We are PCI DSS compliant and never store your full card number on our servers. Your financial data is always protected.",
        category: "payment",
    },
    {
        id: 7,
        q: "How do I reset my password?",
        a: "Click 'Forgot Password' on the login page and enter your email address. You'll receive a password reset link within a few minutes. If you don't see it, check your spam folder. The link is valid for 24 hours.",
        category: "account",
    },
    {
        id: 8,
        q: "How do I contact a seller?",
        a: "On any product page, click 'Send inquiry' or 'Seller's profile' to contact the seller directly. You can also use our messaging system once you've placed an order. Our support team is here if you can't resolve an issue directly with the seller.",
        category: "products",
    },
];

const contactMethods = [
    {
        id: "chat",
        icon: faComments,
        title: "Live Chat",
        desc: "Chat with our support team",
        detail: "Available 24/7",
        cta: "Start Chat",
        color: "#0D6EFD",
        bg: "#EBF3FF",
    },
    {
        id: "email",
        icon: faEnvelope,
        title: "Email Support",
        desc: "Send us a detailed message",
        detail: "Response within 24 hours",
        cta: "Send Email",
        color: "#00B517",
        bg: "#E6F9EC",
    },
    {
        id: "phone",
        icon: faPhone,
        title: "Phone Support",
        desc: "Talk to a support agent",
        detail: "Mon–Fri, 9AM–6PM EST",
        cta: "Call Now",
        color: "#FF9017",
        bg: "#FFF0DF",
    },
];

// ─── Sub-components ────────────────────────────────────────────────────────

function FAQItem({ item }) {
    const [open, setOpen] = useState(false);
    return (
        <div className="border border-[#DEE2E7] rounded-lg overflow-hidden">
            <button
                onClick={() => setOpen((o) => !o)}
                className="w-full flex items-center justify-between p-5 bg-white hover:bg-[#F7FAFC] transition-colors text-left"
            >
                <span className="font-medium text-[#1C1C1C] pr-4">{item.q}</span>
                <FontAwesomeIcon
                    icon={open ? faChevronUp : faChevronDown}
                    className="text-[#8B96A5] shrink-0 transition-transform"
                />
            </button>
            {open && (
                <div className="px-5 pb-5 pt-2 bg-white border-t border-[#EEF1F4]">
                    <p className="text-[#505050] leading-relaxed">{item.a}</p>
                </div>
            )}
        </div>
    );
}

// ─── Page ─────────────────────────────────────────────────────────────────

function HelpPage() {
    const [search, setSearch] = useState("");
    const [activeTopic, setActiveTopic] = useState("all");

    const filtered = faqs.filter((f) => {
        const matchesTopic = activeTopic === "all" || f.category === activeTopic;
        const matchesSearch =
            !search ||
            f.q.toLowerCase().includes(search.toLowerCase()) ||
            f.a.toLowerCase().includes(search.toLowerCase());
        return matchesTopic && matchesSearch;
    });

    return (
        <div className="min-h-screen bg-[#F7FAFC]">

            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-[#8B96A5] text-sm py-3">
                <Link to="/" className="hover:text-[#0D6EFD]">Home</Link>
                <FontAwesomeIcon icon={faAngleRight} className="text-[10px]" />
                <span className="text-[#1C1C1C] font-medium">Help Center</span>
            </nav>

            {/* Hero */}
            <div className="w-full rounded-xl overflow-hidden mb-8 relative">
                <img
                    src="/help-banner.png"
                    alt="Help Center Banner"
                    className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0D6EFD]/80 to-[#237CFF]/50 flex flex-col items-center justify-center gap-5 px-6">
                    <div className="text-center text-white">
                        <div className="flex items-center justify-center gap-3 mb-2">
                            <FontAwesomeIcon icon={faLifeRing} className="text-3xl text-white/90" />
                            <h1 className="text-4xl font-bold">Help Center</h1>
                        </div>
                        <p className="text-white/80 text-lg">How can we help you today?</p>
                    </div>
                    {/* Search bar */}
                    <div className="w-full max-w-2xl bg-white rounded-xl flex items-center overflow-hidden shadow-lg">
                        <FontAwesomeIcon icon={faSearch} className="text-[#8B96A5] ml-5" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search help articles, FAQs, orders..."
                            className="flex-1 px-4 py-4 outline-none text-[#1C1C1C] placeholder:text-[#8B96A5]"
                        />
                        <button className="bg-[#0D6EFD] text-white px-6 py-4 font-medium hover:bg-[#0a5dd9] transition-colors">
                            Search
                        </button>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap justify-center">
                        {["Track order", "Return item", "Payment issue", "Cancel order"].map((tag) => (
                            <button
                                key={tag}
                                onClick={() => setSearch(tag)}
                                className="bg-white/20 hover:bg-white/30 text-white text-sm px-4 py-1.5 rounded-full border border-white/30 transition-colors"
                            >
                                {tag}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Support topics grid */}
            <h2 className="text-xl font-bold text-[#1C1C1C] mb-4">Browse by topic</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
                {supportTopics.map(({ id, icon, label, color, bg, count }) => (
                    <button
                        key={id}
                        onClick={() => setActiveTopic(activeTopic === id ? "all" : id)}
                        className={`flex flex-col items-center gap-3 p-5 rounded-xl border transition-all hover:shadow-md ${activeTopic === id
                                ? "border-[#0D6EFD] shadow-md"
                                : "border-[#DEE2E7] bg-white"
                            }`}
                        style={{ backgroundColor: activeTopic === id ? bg : undefined }}
                    >
                        <div
                            className="w-12 h-12 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: bg }}
                        >
                            <FontAwesomeIcon icon={icon} style={{ color }} className="text-xl" />
                        </div>
                        <span className="text-[#1C1C1C] font-medium text-sm text-center leading-tight">{label}</span>
                        {count && <span className="text-xs text-[#8B96A5]">{count} articles</span>}
                    </button>
                ))}
            </div>

            {/* FAQ section */}
            <div className="bg-white border border-[#DEE2E7] rounded-xl p-6 mb-8">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-[#1C1C1C]">Frequently Asked Questions</h2>
                    <span className="text-sm text-[#8B96A5]">{filtered.length} results</span>
                </div>

                {filtered.length > 0 ? (
                    <div className="space-y-3">
                        {filtered.map((faq) => (
                            <FAQItem key={faq.id} item={faq} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 text-[#8B96A5]">
                        <FontAwesomeIcon icon={faSearch} className="text-4xl mb-3" />
                        <p className="text-lg font-medium">No results found</p>
                        <p className="text-sm">Try a different search term or browse by topic</p>
                    </div>
                )}
            </div>

            {/* Still need help? Contact methods */}
            <div className="mb-10">
                <h2 className="text-xl font-bold text-[#1C1C1C] mb-2">Still need help?</h2>
                <p className="text-[#8B96A5] mb-5">Our support team is always here for you.</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {contactMethods.map(({ id, icon, title, desc, detail, cta, color, bg }) => (
                        <div
                            key={id}
                            className="bg-white border border-[#DEE2E7] rounded-xl p-6 flex flex-col items-center text-center gap-4 hover:shadow-lg transition-shadow"
                        >
                            <div
                                className="w-16 h-16 rounded-full flex items-center justify-center"
                                style={{ backgroundColor: bg }}
                            >
                                <FontAwesomeIcon icon={icon} className="text-2xl" style={{ color }} />
                            </div>
                            <div>
                                <h3 className="font-bold text-[#1C1C1C] text-lg">{title}</h3>
                                <p className="text-[#8B96A5] text-sm mt-1">{desc}</p>
                                <p className="text-xs text-[#505050] mt-1 font-medium">{detail}</p>
                            </div>
                            <button
                                className="w-full py-2.5 rounded-md font-semibold text-white transition-colors"
                                style={{ backgroundColor: color }}
                            >
                                {cta}
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Quick status checklist */}
            <div className="bg-white border border-[#DEE2E7] rounded-xl p-6 mb-8">
                <h2 className="font-bold text-[#1C1C1C] text-lg mb-4">Quick Self-Service</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                        "Track my order",
                        "Return an item",
                        "Request refund",
                        "Update my address",
                        "Change payment method",
                        "Cancel subscription",
                        "Report a product",
                        "Get invoice",
                    ].map((action) => (
                        <Link
                            key={action}
                            to="/"
                            className="flex items-center gap-2 p-3 rounded-lg border border-[#DEE2E7] hover:border-[#0D6EFD] hover:bg-[#EBF3FF] transition-all text-sm text-[#505050] hover:text-[#0D6EFD]"
                        >
                            <FontAwesomeIcon icon={faCheckCircle} className="text-[#0D6EFD] shrink-0" />
                            {action}
                        </Link>
                    ))}
                </div>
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

export default HelpPage;
