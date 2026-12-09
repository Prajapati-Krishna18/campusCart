
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
    ShoppingCart,
    ArrowLeft,
    ArrowRight,
    ImagePlus,
    Tag,
    MapPin,
    User,
    Package,
    CheckCircle2,
    X,
    Mail,
    Menu,
    IndianRupee,
    FileText,
    ShieldCheck,
} from "lucide-react";
import NavbarAuth from "@/components/NavbarAuth";
import { useAuth } from "@/hooks/useAuth";
import { isPositivePrice, isValidImageUrl } from "@/lib/validation";

export default function SellPage() {
    const router = useRouter();
    const { user, loadingAuth } = useAuth();
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        category: "",
        price: "",
        condition: "",
        image: "",
        location: "",
    });

    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [mobileMenu, setMobileMenu] = useState(false);

    useEffect(() => {
        if (!loadingAuth && !user) {
            router.replace("/login?redirect=/sell");
        }
    }, [loadingAuth, router, user]);

    // Update form values
    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    };

    // Submit product form
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        if (!user || user.role !== "seller") {
            setError("Please log in with a seller account to publish a listing.");
            return;
        }

        if (
            !formData.name.trim() ||
            !formData.category.trim() ||
            !formData.condition.trim() ||
            !formData.description.trim()
        ) {
            setError("Please fill in all required fields.");
            return;
        }

        if (!isPositivePrice(formData.price)) {
            setError("Please enter a valid positive price greater than 0.");
            return;
        }

        if (!isValidImageUrl(formData.image)) {
            setError("Please enter a valid image URL starting with http:// or https://.");
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch("/api/products", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    title: formData.name,
                    description: formData.description,
                    category: formData.category,
                    price: Number(formData.price),
                    condition: formData.condition,
                    image: formData.image,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Failed to publish listing");
            }

            setSubmitted(true);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to publish listing"
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    // Reset form
    const handleReset = () => {
        setFormData({
            name: "",
            description: "",
            category: "",
            price: "",
            condition: "",
            image: "",
            location: "",
        });

        setError("");
        setSubmitted(false);
    };

    if (loadingAuth || !user) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#fafafa]">
                <p className="text-sm font-semibold text-gray-500">
                    {loadingAuth ? "Checking session..." : "Redirecting to login..."}
                </p>
            </div>
        );
    }

    return (
        <main className="min-h-screen w-full overflow-x-clip bg-[#fafafa] text-black">

            {/* NAVBAR */}
            <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
                <div className="mx-auto flex h-[70px] max-w-[1400px] items-center justify-between gap-3 px-4 sm:h-[76px] sm:px-8 lg:px-12">

                    <Link href="/" className="flex shrink-0 items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
                            <ShoppingCart size={20} />
                        </div>

                        <span className="text-lg font-black sm:text-xl">
                            CampusCart.
                        </span>
                    </Link>

                    <nav className="hidden items-center gap-8 md:flex">
                        <Link href="/" className="text-sm text-gray-500 hover:text-black">
                            Home
                        </Link>

                        <Link
                            href="/products"
                            className="text-sm text-gray-500 hover:text-black"
                        >
                            Explore
                        </Link>

                        <Link href="/sell" className="text-sm font-bold">
                            Sell
                        </Link>

                        <Link
                            href="/dashboard"
                            className="text-sm text-gray-500 hover:text-black"
                        >
                            Dashboard
                        </Link>
                    </nav>

                    <NavbarAuth />

                    <button
                        onClick={() => setMobileMenu(!mobileMenu)}
                        className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-gray-100 md:hidden"
                        aria-label="Toggle menu"
                    >
                        {mobileMenu ? <X size={23} /> : <Menu size={23} />}
                    </button>
                </div>

                {mobileMenu && (
                    <nav className="border-t border-gray-100 bg-white px-5 py-4 md:hidden">
                        {[
                            ["Home", "/"],
                            ["Explore", "/products"],
                            ["Sell", "/sell"],
                            ["Dashboard", "/dashboard"],
                        ].map(([name, href]) => (
                            <Link
                                key={name}
                                href={href}
                                onClick={() => setMobileMenu(false)}
                                className="block border-b border-gray-100 py-3 text-sm font-semibold"
                            >
                                {name}
                            </Link>
                        ))}
                        <NavbarAuth
                            variant="mobile"
                            onAction={() => setMobileMenu(false)}
                        />
                    </nav>
                )}
            </header>

            {/* PAGE INTRODUCTION */}
            <section className="mx-auto max-w-[1400px] px-4 pb-8 pt-10 sm:px-8 lg:px-12 lg:pt-14">

                <Link
                    href="/products"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-black"
                >
                    <ArrowLeft size={17} />
                    Back to Products
                </Link>

                <div className="mt-7">
                    <p className="text-xs font-bold uppercase tracking-[3px] text-gray-400">
                        CAMPUS MARKETPLACE / SELL
                    </p>

                    <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
                        Sell Your Item<span className="text-gray-400">.</span>
                    </h1>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
                        Have something you no longer need? Give it a second life.
                        List your product and connect with students around your campus.
                    </p>
                </div>
            </section>

            {/* MAIN FORM SECTION */}
            <section className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-4 pb-16 sm:px-8 lg:grid-cols-[1fr_350px] lg:px-12">

                {/* PRODUCT FORM */}
                <div className="min-w-0 rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8">

                    <div className="mb-8 border-b border-gray-100 pb-6">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-black text-white">
                                <Package size={22} />
                            </div>

                            <div>
                                <h2 className="text-xl font-black">
                                    Product Information
                                </h2>

                                <p className="mt-1 text-xs text-gray-500">
                                    Enter the details of the product you want to sell.
                                </p>
                            </div>
                        </div>
                    </div>

                    {loadingAuth ? (
                        <div className="flex min-h-[300px] items-center justify-center">
                            <p className="text-sm font-semibold text-gray-500">
                                Checking seller session...
                            </p>
                        </div>
                    ) : !user ? (
                        <div className="flex min-h-[340px] flex-col items-center justify-center px-3 text-center">
                            <h2 className="text-2xl font-black">
                                Seller Login Required
                            </h2>
                            <p className="mt-3 max-w-md text-sm leading-7 text-gray-500">
                                Please log in or create a seller account to publish items on
                                CampusCart.
                            </p>
                            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                                <Link
                                    href="/login?redirect=/sell"
                                    className="rounded-xl bg-black px-6 py-3.5 text-sm font-bold text-white hover:bg-gray-800"
                                >
                                    Log In
                                </Link>
                                <Link
                                    href="/signup"
                                    className="rounded-xl border border-black px-6 py-3.5 text-sm font-bold hover:bg-gray-100"
                                >
                                    Create Seller Account
                                </Link>
                            </div>
                        </div>
                    ) : user.role !== "seller" ? (
                        <div className="flex min-h-[340px] flex-col items-center justify-center px-3 text-center">
                            <h2 className="text-2xl font-black">
                                Seller Account Required
                            </h2>
                            <p className="mt-3 max-w-md text-sm leading-7 text-gray-500">
                                You are currently signed in as a Buyer ({user.email}). Sign up
                                or log in with a Seller account to list products.
                            </p>
                            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                                <Link
                                    href="/products"
                                    className="rounded-xl bg-black px-6 py-3.5 text-sm font-bold text-white hover:bg-gray-800"
                                >
                                    Browse Products
                                </Link>
                                <Link
                                    href="/signup"
                                    className="rounded-xl border border-black px-6 py-3.5 text-sm font-bold hover:bg-gray-100"
                                >
                                    Register as Seller
                                </Link>
                            </div>
                        </div>
                    ) : submitted ? (
                        /* SUCCESS MESSAGE */
                        <div className="flex min-h-[400px] flex-col items-center justify-center px-3 text-center">

                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-700">
                                <CheckCircle2 size={42} />
                            </div>

                            <h2 className="mt-6 text-2xl font-black">
                                Listing Created Successfully!
                            </h2>

                            <p className="mt-3 max-w-md text-sm leading-7 text-gray-500">
                                Your product listing has been saved to the database and is
                                now live on CampusCart.
                            </p>

                            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">

                                <button
                                    onClick={handleReset}
                                    className="rounded-xl border border-black px-6 py-3.5 text-sm font-bold transition hover:bg-gray-100"
                                >
                                    Add Another Product
                                </button>

                                <Link
                                    href="/products"
                                    className="flex items-center justify-center gap-2 rounded-xl bg-black px-6 py-3.5 text-sm font-bold text-white transition hover:bg-gray-800"
                                >
                                    Explore Products
                                    <ArrowRight size={17} />
                                </Link>

                            </div>
                        </div>
                    ) : (

                        <form onSubmit={handleSubmit} className="space-y-7">

                            {/* PRODUCT NAME */}
                            <div>
                                <label className="mb-3 block text-sm font-bold">
                                    Product Name <span className="text-red-500">*</span>
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="e.g. HP Laptop i5 8GB RAM"
                                    required
                                    maxLength={100}
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-black"
                                />
                            </div>

                            {/* CATEGORY AND PRICE */}
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                <div>
                                    <label className="mb-3 block text-sm font-bold">
                                        Category <span className="text-red-500">*</span>
                                    </label>

                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        required
                                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none focus:border-black"
                                    >
                                        <option value="">Select Category</option>
                                        <option value="Books">Books</option>
                                        <option value="Laptops">Laptops</option>
                                        <option value="Accessories">Accessories</option>
                                        <option value="Furniture">Furniture</option>
                                        <option value="Stationery">Stationery</option>
                                        <option value="Gaming">Gaming</option>
                                        <option value="Bikes">Bikes</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-3 block text-sm font-bold">
                                        Selling Price (₹) <span className="text-red-500">*</span>
                                    </label>

                                    <div className="relative">
                                        <IndianRupee
                                            size={17}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                        />

                                        <input
                                            type="number"
                                            name="price"
                                            value={formData.price}
                                            onChange={handleChange}
                                            placeholder="Enter price"
                                            min="1"
                                            required
                                            className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm outline-none focus:border-black"
                                        />
                                    </div>
                                </div>

                            </div>

                            {/* CONDITION */}
                            <div>
                                <label className="mb-3 block text-sm font-bold">
                                    Product Condition <span className="text-red-500">*</span>
                                </label>

                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                                    {["Like New", "Good", "Used"].map((item) => (
                                        <button
                                            key={item}
                                            type="button"
                                            onClick={() =>
                                                setFormData({ ...formData, condition: item })
                                            }
                                            className={`rounded-xl border px-4 py-3.5 text-sm font-semibold transition ${formData.condition === item
                                                    ? "border-black bg-black text-white"
                                                    : "border-gray-200 text-gray-600 hover:border-black"
                                                }`}
                                        >
                                            {item}
                                        </button>
                                    ))}

                                </div>

                                <input
                                    type="text"
                                    value={formData.condition}
                                    required
                                    onChange={() => { }}
                                    tabIndex={-1}
                                    aria-label="Selected product condition"
                                    className="pointer-events-none absolute h-px w-px opacity-0"
                                />
                            </div>

                            {/* DESCRIPTION */}
                            <div>
                                <label className="mb-3 flex items-center gap-2 text-sm font-bold">
                                    <FileText size={17} />
                                    Product Description
                                    <span className="text-red-500">*</span>
                                </label>

                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Describe your product, its features, usage and condition..."
                                    rows={5}
                                    required
                                    maxLength={1000}
                                    className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3.5 text-sm leading-7 outline-none transition placeholder:text-gray-400 focus:border-black"
                                />

                                <p className="mt-2 text-right text-xs text-gray-400">
                                    {formData.description.length}/1000 characters
                                </p>
                            </div>

                            {/* IMAGE URL */}
                            <div>
                                <label className="mb-3 flex items-center gap-2 text-sm font-bold">
                                    <ImagePlus size={18} />
                                    Product Image URL
                                </label>

                                <input
                                    type="url"
                                    name="image"
                                    value={formData.image}
                                    onChange={handleChange}
                                    placeholder="https://example.com/product-image.jpg"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-black"
                                />

                                {formData.image && (
                                    <div className="mt-4 overflow-hidden rounded-xl border border-gray-200">
                                        <img
                                            src={formData.image}
                                            alt="Product preview"
                                            className="h-52 w-full object-cover"
                                        />
                                    </div>
                                )}

                                <p className="mt-2 text-xs leading-5 text-gray-400">
                                    Paste a publicly accessible image URL to preview your product.
                                </p>
                            </div>

                            {/* DIVIDER */}
                            <div className="border-t border-gray-100" />

                            {/* SELLER INFORMATION */}
                            <div>
                                <h3 className="mb-5 text-lg font-black">
                                    Seller Information
                                </h3>

                                <div className="space-y-5">

                                    <div>
                                        <label className="mb-3 flex items-center gap-2 text-sm font-bold">
                                            <User size={17} />
                                            Seller Name <span className="text-red-500">*</span>
                                        </label>

                                        <input
                                            type="text"
                                            value={user.fullName}
                                            readOnly
                                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-700 outline-none"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-3 flex items-center gap-2 text-sm font-bold">
                                            <Mail size={17} />
                                            Seller Email <span className="text-red-500">*</span>
                                        </label>

                                        <input
                                            type="email"
                                            value={user.email}
                                            readOnly
                                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-700 outline-none"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-3 flex items-center gap-2 text-sm font-bold">
                                            <MapPin size={17} />
                                            Campus Location <span className="text-red-500">*</span>
                                        </label>

                                        <input
                                            type="text"
                                            name="location"
                                            value={formData.location}
                                            onChange={handleChange}
                                            placeholder="e.g. University Campus, Hostel Block A"
                                            required
                                            className="w-full rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none focus:border-black"
                                        />
                                    </div>

                                </div>
                            </div>

                            {error && (
                                <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
                                    {error}
                                </p>
                            )}

                            {/* FORM BUTTONS */}
                            <div className="flex flex-col gap-3 border-t border-gray-100 pt-6 sm:flex-row">

                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="rounded-xl border border-gray-200 px-6 py-4 text-sm font-bold transition hover:bg-gray-100"
                                >
                                    Reset Form
                                </button>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-black px-6 py-4 text-sm font-bold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
                                >
                                    {isSubmitting ? "Publishing..." : "Publish Listing"}
                                    <ArrowRight size={18} />
                                </button>

                            </div>

                        </form>
                    )}
                </div>

                {/* RIGHT SIDEBAR */}
                <aside className="flex min-w-0 flex-col gap-5">

                    {/* LISTING TIPS */}
                    <div className="rounded-2xl border border-gray-100 bg-white p-6">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
                            <Tag size={23} />
                        </div>

                        <h3 className="mt-5 text-xl font-black">
                            Tips for a Great Listing
                        </h3>

                        <div className="mt-6 space-y-5">

                            {[
                                {
                                    title: "Use a Clear Title",
                                    description: "Mention the product name and important details.",
                                },
                                {
                                    title: "Choose the Right Price",
                                    description: "Keep your price reasonable for students.",
                                },
                                {
                                    title: "Add a Good Image",
                                    description: "Use a clear product image to attract buyers.",
                                },
                                {
                                    title: "Describe Honestly",
                                    description: "Mention the actual condition of your item.",
                                },
                            ].map((tip, index) => (
                                <div key={tip.title} className="flex gap-3">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black text-xs font-bold text-white">
                                        {index + 1}
                                    </div>

                                    <div>
                                        <h4 className="text-sm font-bold">{tip.title}</h4>

                                        <p className="mt-1 text-xs leading-6 text-gray-500">
                                            {tip.description}
                                        </p>
                                    </div>
                                </div>
                            ))}

                        </div>
                    </div>

                    {/* SAFETY CARD */}
                    <div className="rounded-2xl bg-black p-6 text-white">

                        <ShieldCheck size={30} />

                        <h3 className="mt-5 text-xl font-black">
                            Stay Safe While Selling
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-gray-400">
                            Always provide accurate product information and arrange
                            exchanges in safe, public campus locations.
                        </p>

                    </div>

                    {/* SIMPLE PROCESS */}
                    <div className="rounded-2xl border border-gray-100 bg-white p-6">

                        <h3 className="text-lg font-black">
                            What Happens Next?
                        </h3>

                        <div className="mt-5 space-y-5">

                            <div className="flex gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100">
                                    <Package size={18} />
                                </div>

                                <div>
                                    <h4 className="text-sm font-bold">Publish Listing</h4>
                                    <p className="mt-1 text-xs text-gray-500">
                                        Submit your product information.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100">
                                    <User size={18} />
                                </div>

                                <div>
                                    <h4 className="text-sm font-bold">Connect with Buyers</h4>
                                    <p className="mt-1 text-xs text-gray-500">
                                        Interested students can contact you.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100">
                                    <CheckCircle2 size={18} />
                                </div>

                                <div>
                                    <h4 className="text-sm font-bold">Complete the Deal</h4>
                                    <p className="mt-1 text-xs text-gray-500">
                                        Exchange your product safely.
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>

                </aside>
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
                        Explore Products
                    </Link>

                </div>
            </footer>

        </main>
    );
}