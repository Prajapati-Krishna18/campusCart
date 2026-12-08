
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, Suspense } from "react";
import {
    ArrowLeft,
    ArrowRight,
    Heart,
    MapPin,
    ShieldCheck,
    ShoppingBag,
    MessageCircle,
    CheckCircle2,
    Package,
    User,
    X,
} from "lucide-react";

// TEMPORARY PRODUCT DATA
const products = [
    {
        id: 1,
        name: "HP Laptop (i5, 8GB RAM)",
        category: "Laptops",
        price: 22000,
        condition: "Like New",
        status: "Available",
        seller: "Rahul Patel",
        location: "Campus",
        description:
            "A well-maintained HP laptop suitable for programming, college assignments, online classes and everyday student work. The laptop is in good working condition and has been carefully used.",
        specifications: [
            { label: "Brand", value: "HP" },
            { label: "Processor", value: "Intel Core i5" },
            { label: "RAM", value: "8GB" },
            { label: "Condition", value: "Like New" },
            { label: "Category", value: "Electronics" },
        ],
        image:
            "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1000&q=90",
    },
    {
        id: 2,
        name: "Engineering Books Set",
        category: "Books",
        price: 1200,
        condition: "Good",
        status: "Available",
        seller: "Amit Shah",
        location: "Campus",
        description:
            "A collection of useful engineering textbooks for college students. These books are suitable for semester preparation, assignments and regular study.",
        specifications: [
            { label: "Type", value: "Engineering Books" },
            { label: "Quantity", value: "Multiple Books" },
            { label: "Condition", value: "Good" },
            { label: "Category", value: "Books" },
        ],
        image:
            "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=1000&q=90",
    },
    {
        id: 3,
        name: "Wireless Headphones",
        category: "Accessories",
        price: 2499,
        condition: "Like New",
        status: "Reserved",
        seller: "Priya Mehta",
        location: "Campus",
        description:
            "Comfortable wireless headphones for music, online classes, meetings and entertainment. A useful accessory for everyday student life.",
        specifications: [
            { label: "Type", value: "Wireless" },
            { label: "Connectivity", value: "Bluetooth" },
            { label: "Condition", value: "Like New" },
            { label: "Category", value: "Accessories" },
        ],
        image:
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000&q=90",
    },
    {
        id: 4,
        name: "Study Table & Chair",
        category: "Furniture",
        price: 1800,
        condition: "Good",
        status: "Available",
        seller: "Karan Joshi",
        location: "Campus",
        description:
            "A practical study table and comfortable chair for students. Suitable for hostel rooms, home study spaces and everyday college work.",
        specifications: [
            { label: "Product", value: "Table and Chair" },
            { label: "Material", value: "Wood and Metal" },
            { label: "Condition", value: "Good" },
            { label: "Category", value: "Furniture" },
        ],
        image:
            "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000&q=90",
    },
    {
        id: 5,
        name: "Gaming Controller",
        category: "Gaming",
        price: 1500,
        condition: "Like New",
        status: "Available",
        seller: "Dev Patel",
        location: "Campus",
        description:
            "A gaming controller in good working condition. Suitable for students who enjoy gaming during their free time.",
        specifications: [
            { label: "Type", value: "Gaming Controller" },
            { label: "Condition", value: "Like New" },
            { label: "Category", value: "Gaming" },
        ],
        image:
            "https://images.unsplash.com/photo-1593118247619-e2d6f056869e?w=1000&q=90",
    },
    {
        id: 6,
        name: "Classic Study Books",
        category: "Books",
        price: 650,
        condition: "Used",
        status: "Available",
        seller: "Neha Shah",
        location: "Campus",
        description:
            "Useful second-hand study books for students looking for affordable learning materials.",
        specifications: [
            { label: "Type", value: "Study Books" },
            { label: "Condition", value: "Used" },
            { label: "Category", value: "Books" },
        ],
        image:
            "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1000&q=90",
    },
    {
        id: 7,
        name: "Laptop Accessories",
        category: "Accessories",
        price: 899,
        condition: "Good",
        status: "Reserved",
        seller: "Jay Patel",
        location: "Campus",
        description:
            "Useful laptop accessories for students, suitable for everyday study and computer work.",
        specifications: [
            { label: "Type", value: "Laptop Accessories" },
            { label: "Condition", value: "Good" },
            { label: "Category", value: "Accessories" },
        ],
        image:
            "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=1000&q=90",
    },
    {
        id: 8,
        name: "Office Chair",
        category: "Furniture",
        price: 2500,
        condition: "Like New",
        status: "Available",
        seller: "Meet Shah",
        location: "Campus",
        description:
            "A comfortable office chair suitable for studying, working and long hours at a desk.",
        specifications: [
            { label: "Type", value: "Office Chair" },
            { label: "Condition", value: "Like New" },
            { label: "Category", value: "Furniture" },
        ],
        image:
            "https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=1000&q=90",
    },
];

// PRODUCT DETAILS COMPONENT
function ProductDetailsContent() {
    const params = useParams();
    const id = Number(params.id);

    const product = products.find((item) => item.id === id);

    const [favorite, setFavorite] = useState(false);
    const [showEnquiry, setShowEnquiry] = useState(false);
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    // Find related products
    const relatedProducts = products
        .filter(
            (item) =>
                item.category === product?.category && item.id !== product?.id
        )
        .slice(0, 3);

    // Handle enquiry form
    const handleEnquiry = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!message.trim()) return;

        setSubmitted(true);
        setMessage("");
    };

    // Product not found
    if (!product) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center bg-[#fafafa] px-5 text-center">
                <Package size={55} className="text-gray-300" />

                <h1 className="mt-5 text-3xl font-black">
                    Product Not Found
                </h1>

                <p className="mt-3 text-sm text-gray-500">
                    Sorry, this product does not exist or may have been removed.
                </p>

                <Link
                    href="/products"
                    className="mt-7 rounded-xl bg-black px-7 py-3.5 text-sm font-bold text-white"
                >
                    Explore Products
                </Link>
            </main>
        );
    }

    return (
        <main className="min-h-screen w-full overflow-x-clip bg-[#fafafa] text-black">
            {/* NAVBAR */}
            <header className="border-b border-gray-100 bg-white">
                <div className="mx-auto flex h-[70px] max-w-[1400px] items-center justify-between gap-3 px-4 sm:h-[76px] sm:px-8 lg:px-12">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
                            <ShoppingBag size={20} />
                        </div>

                        <span className="text-lg font-black sm:text-xl">
                            CampusCart.
                        </span>
                    </Link>

                    <nav className="hidden items-center gap-8 md:flex">
                        <Link href="/" className="text-sm text-gray-500 hover:text-black">
                            Home
                        </Link>

                        <Link href="/products" className="text-sm font-bold">
                            Explore
                        </Link>

                        <Link href="/sell" className="text-sm text-gray-500 hover:text-black">
                            Sell
                        </Link>

                        <Link
                            href="/dashboard"
                            className="text-sm text-gray-500 hover:text-black"
                        >
                            Dashboard
                        </Link>
                    </nav>

                    <Link
                        href="/sell"
                        className="rounded-full bg-black px-4 py-3 text-xs font-bold text-white sm:px-5 sm:text-sm"
                    >
                        + Sell Item
                    </Link>
                </div>
            </header>

            {/* BREADCRUMB */}
            <section className="mx-auto max-w-[1400px] px-4 pt-8 sm:px-8 lg:px-12">
                <Link
                    href="/products"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-black"
                >
                    <ArrowLeft size={17} />
                    Back to Products
                </Link>

                <p className="mt-5 text-xs font-bold uppercase tracking-[2px] text-gray-400">
                    HOME / EXPLORE / {product.category}
                </p>
            </section>

            {/* PRODUCT DETAILS */}
            <section className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-4 py-8 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-12 lg:py-12">
                {/* PRODUCT IMAGE */}
                <div className="min-w-0">
                    <div className="relative h-[280px] overflow-hidden rounded-2xl bg-gray-100 sm:h-[400px] lg:h-[540px] lg:rounded-3xl">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-cover"
                        />

                        <span
                            className={`absolute left-4 top-4 rounded-full px-4 py-2 text-xs font-bold ${product.status === "Available"
                                    ? "bg-green-100 text-green-800"
                                    : "bg-yellow-100 text-yellow-800"
                                }`}
                        >
                            {product.status}
                        </span>

                        <button
                            onClick={() => setFavorite(!favorite)}
                            aria-label="Toggle favorite"
                            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg transition hover:scale-110"
                        >
                            <Heart
                                size={21}
                                fill={favorite ? "black" : "none"}
                                className="text-black"
                            />
                        </button>
                    </div>

                    <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
                        <ShieldCheck size={17} />
                        Check the product condition before completing your purchase.
                    </div>
                </div>

                {/* PRODUCT INFORMATION */}
                <div className="flex min-w-0 flex-col">
                    <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-full bg-gray-100 px-4 py-2 text-xs font-bold">
                            {product.category}
                        </span>

                        <span className="rounded-full border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-600">
                            {product.condition}
                        </span>
                    </div>

                    <h1 className="mt-6 break-words text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                        {product.name}
                    </h1>

                    <p className="mt-5 text-3xl font-black sm:text-4xl">
                        ₹{product.price.toLocaleString("en-IN")}
                    </p>

                    <p className="mt-2 text-xs text-gray-400">
                        Listed on CampusCart
                    </p>

                    <div className="my-7 border-t border-gray-200" />

                    {/* DESCRIPTION */}
                    <div>
                        <h2 className="text-lg font-black">Product Description</h2>

                        <p className="mt-3 text-sm leading-8 text-gray-500">
                            {product.description}
                        </p>
                    </div>

                    {/* SPECIFICATIONS */}
                    <div className="mt-8">
                        <h2 className="text-lg font-black">Product Information</h2>

                        <div className="mt-4 overflow-hidden rounded-2xl border border-gray-200 bg-white">
                            {product.specifications.map((specification, index) => (
                                <div
                                    key={specification.label}
                                    className={`flex items-center justify-between gap-4 px-4 py-4 text-sm ${index !== product.specifications.length - 1
                                            ? "border-b border-gray-100"
                                            : ""
                                        }`}
                                >
                                    <span className="text-gray-500">
                                        {specification.label}
                                    </span>

                                    <span className="text-right font-bold">
                                        {specification.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* SELLER INFORMATION */}
                    <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                            Seller Information
                        </p>

                        <div className="mt-5 flex items-center gap-4">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gray-100">
                                <User size={26} />
                            </div>

                            <div className="min-w-0">
                                <h3 className="truncate text-base font-black">
                                    {product.seller}
                                </h3>

                                <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                                    <MapPin size={13} />
                                    {product.location}
                                </p>

                                <p className="mt-1 text-xs text-gray-400">
                                    CampusCart Seller
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* ACTION BUTTONS */}
                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                        <button
                            onClick={() => {
                                setShowEnquiry(!showEnquiry);
                                setSubmitted(false);
                            }}
                            disabled={product.status !== "Available"}
                            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-black px-5 py-4 text-sm font-bold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
                        >
                            <MessageCircle size={19} />

                            {product.status === "Available"
                                ? "Send Enquiry"
                                : "Currently Reserved"}
                        </button>

                        <button
                            onClick={() => setFavorite(!favorite)}
                            className="flex items-center justify-center gap-2 rounded-xl border border-black px-5 py-4 text-sm font-bold transition hover:bg-black hover:text-white"
                        >
                            <Heart
                                size={19}
                                fill={favorite ? "currentColor" : "none"}
                            />

                            {favorite ? "Saved" : "Add to Favorites"}
                        </button>
                    </div>

                    {/* ENQUIRY FORM */}
                    {showEnquiry && product.status === "Available" && (
                        <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-5">
                            <div className="flex items-center justify-between gap-3">
                                <h3 className="text-lg font-black">Contact Seller</h3>

                                <button
                                    onClick={() => setShowEnquiry(false)}
                                    aria-label="Close enquiry form"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {submitted ? (
                                <div className="mt-5 flex items-start gap-3 rounded-xl bg-green-50 p-4 text-green-800">
                                    <CheckCircle2 size={21} className="shrink-0" />

                                    <div>
                                        <p className="text-sm font-bold">
                                            Enquiry submitted successfully!
                                        </p>

                                        <p className="mt-1 text-xs">
                                            This is a frontend demo. Your enquiry has not been saved
                                            to the database yet.
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleEnquiry} className="mt-5">
                                    <label className="mb-2 block text-sm font-semibold">
                                        Your Message
                                    </label>

                                    <textarea
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        placeholder="Hi, I am interested in this product..."
                                        rows={4}
                                        required
                                        className="w-full resize-none rounded-xl border border-gray-200 p-4 text-sm outline-none transition focus:border-black"
                                    />

                                    <button
                                        type="submit"
                                        className="mt-4 w-full rounded-xl bg-black py-3.5 text-sm font-bold text-white hover:bg-gray-800"
                                    >
                                        Submit Enquiry
                                    </button>
                                </form>
                            )}
                        </div>
                    )}

                    {/* SAFETY MESSAGE */}
                    <div className="mt-7 flex items-start gap-3 rounded-xl bg-gray-100 p-4">
                        <ShieldCheck size={22} className="shrink-0" />

                        <div>
                            <p className="text-sm font-bold">Buy Smart and Stay Safe</p>

                            <p className="mt-1 text-xs leading-6 text-gray-500">
                                Check the item carefully and arrange a safe exchange location
                                on campus.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* RELATED PRODUCTS */}
            {relatedProducts.length > 0 && (
                <section className="mx-auto max-w-[1400px] px-4 py-14 sm:px-8 lg:px-12">
                    <div className="mb-7 flex items-center justify-between gap-3">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[2px] text-gray-400">
                                YOU MAY ALSO LIKE
                            </p>

                            <h2 className="mt-2 text-2xl font-black sm:text-3xl">
                                Related Products
                            </h2>
                        </div>

                        <Link
                            href="/products"
                            className="flex shrink-0 items-center gap-2 text-xs font-bold sm:text-sm"
                        >
                            View All
                            <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {relatedProducts.map((item) => (
                            <Link
                                href={`/products/${item.id}`}
                                key={item.id}
                                className="group min-w-0 overflow-hidden rounded-2xl border border-gray-100 bg-white transition hover:-translate-y-1 hover:shadow-xl"
                            >
                                <div className="h-52 overflow-hidden bg-gray-100">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    />
                                </div>

                                <div className="p-5">
                                    <p className="text-xs font-semibold text-gray-400">
                                        {item.category}
                                    </p>

                                    <h3 className="mt-2 break-words font-bold">
                                        {item.name}
                                    </h3>

                                    <p className="mt-3 text-xl font-black">
                                        ₹{item.price.toLocaleString("en-IN")}
                                    </p>

                                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                                        <span className="text-xs text-gray-500">
                                            {item.status}
                                        </span>

                                        <span className="flex items-center gap-1 text-xs font-bold">
                                            View Details
                                            <ArrowRight size={14} />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* BOTTOM CTA */}
            <section className="mx-auto max-w-[1400px] px-4 py-12 sm:px-8 lg:px-12">
                <div className="flex flex-col items-center justify-between gap-5 rounded-3xl bg-black p-8 text-center text-white sm:flex-row sm:p-10 sm:text-left">
                    <div>
                        <h2 className="text-2xl font-black sm:text-3xl">
                            Find More Great Deals
                        </h2>

                        <p className="mt-3 text-sm text-gray-400">
                            Explore more affordable products on CampusCart.
                        </p>
                    </div>

                    <Link
                        href="/products"
                        className="flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-4 text-sm font-bold text-black hover:bg-gray-200"
                    >
                        Explore Products
                        <ArrowRight size={17} />
                    </Link>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="border-t border-gray-200 bg-white">
                <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:px-8 sm:text-left lg:px-12">
                    <Link href="/" className="text-xl font-black">
                        CampusCart.
                    </Link>

                    <p className="text-xs text-gray-400">
                        © 2026 CampusCart. Made for students, by students.
                    </p>

                    <Link
                        href="/products"
                        className="text-sm font-semibold hover:underline"
                    >
                        Explore More
                    </Link>
                </div>
            </footer>
        </main>
    );
}

// MAIN PAGE WITH SUSPENSE
export default function ProductDetailsPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-screen items-center justify-center bg-[#fafafa]">
                    <p className="text-lg font-semibold text-gray-500">
                        Loading product...
                    </p>
                </div>
            }
        >
            <ProductDetailsContent />
        </Suspense>
    );
}
