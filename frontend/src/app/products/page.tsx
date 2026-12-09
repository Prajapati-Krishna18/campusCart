
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import {
    Search,
    Heart,
    SlidersHorizontal,
    ArrowUpDown,
    MapPin,
    ShoppingBag,
    ChevronRight,
    X,
    ShoppingCart,
    Menu,
} from "lucide-react";
import NavbarAuth from "@/components/NavbarAuth";
import { useAuth } from "@/hooks/useAuth";
import { useFavorites } from "@/hooks/useFavorites";
import type { Product } from "@/types/product";

const categories = [
    "All",
    "Books",
    "Laptops",
    "Accessories",
    "Furniture",
    "Stationery",
    "Gaming",
    "Bikes",
];

const conditions = ["All", "Like New", "Good", "Used"];

function ProductsPageContent() {
    const searchParams = useSearchParams();
    const categoryParam = searchParams.get("category");
    const initialCategory =
        categoryParam && categories.includes(categoryParam)
            ? categoryParam
            : "All";

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState(initialCategory);
    const [condition, setCondition] = useState("All");
    const [sort, setSort] = useState("newest");
    const { user } = useAuth();
    const { favoriteIds: favorites, toggleFavorite } = useFavorites();
    const [showFilters, setShowFilters] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);

    useEffect(() => {
        async function fetchProducts() {
            try {
                const response = await fetch("/api/products");
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || "Failed to load products");
                }

                setProducts(data.products || []);
            } catch (err) {
                setError(
                    err instanceof Error ? err.message : "Failed to load products"
                );
            } finally {
                setLoading(false);
            }
        }

        fetchProducts();
    }, []);

    // Filter and sort products
    const filteredProducts = products
        .filter((product) => {
            const matchesSearch =
                product.title.toLowerCase().includes(search.toLowerCase()) ||
                product.category.toLowerCase().includes(search.toLowerCase());

            const matchesCategory =
                category === "All" || product.category === category;

            const matchesCondition =
                condition === "All" || product.condition === condition;

            return matchesSearch && matchesCategory && matchesCondition;
        })
        .sort((a, b) => {
            if (sort === "low") return a.price - b.price;
            if (sort === "high") return b.price - a.price;
            return (
                new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            );
        });

    // Reset all filters
    const resetFilters = () => {
        setCategory("All");
        setCondition("All");
        setSearch("");
        setSort("newest");
    };

    return (
        <main className="w-full min-w-0 overflow-x-clip bg-[#fafafa] text-black">
            {/* NAVBAR */}
            <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white">
                <div className="mx-auto flex h-[70px] w-full max-w-[1400px] items-center justify-between gap-3 px-4 sm:h-[76px] sm:px-8 lg:px-12">
                    <Link href="/" className="flex shrink-0 items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
                            <ShoppingCart size={20} />
                        </div>

                        <span className="text-lg font-black tracking-tight sm:text-xl">
                            CampusCart.
                        </span>
                    </Link>

                    <nav className="hidden items-center gap-7 md:flex">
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

                    <div className="hidden items-center gap-3 md:flex">
                        <NavbarAuth />
                        <Link
                            href="/sell"
                            className="flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-bold text-white transition hover:bg-gray-800"
                        >
                            + Sell Item
                        </Link>
                    </div>

                    <button
                        onClick={() => setMobileMenu(!mobileMenu)}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg hover:bg-gray-100 md:hidden"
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
                            ["Sell Item", "/sell"],
                            ["Favorites", "/favorites"],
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
            <section className="mx-auto w-full max-w-[1400px] px-4 pb-8 pt-10 sm:px-8 sm:pt-14 lg:px-12 lg:pt-16">
                <p className="text-[10px] font-bold uppercase tracking-[3px] text-gray-400 sm:text-xs">
                    CAMPUS MARKETPLACE / EXPLORE
                </p>

                <div className="mt-4 flex min-w-0 flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div className="min-w-0">
                        <h1 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                            Discover Your Next Find
                            <span className="text-gray-400">.</span>
                        </h1>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
                            Find affordable second-hand products from students around your
                            campus. Great deals are just a few clicks away.
                        </p>
                    </div>

                    <div className="grid w-full grid-cols-2 gap-3 sm:max-w-[300px]">
                        <div className="rounded-xl border border-gray-100 bg-white p-4">
                            <p className="text-2xl font-black">{products.length}</p>
                            <p className="mt-1 text-xs text-gray-500">Total Listings</p>
                        </div>

                        <div className="rounded-xl border border-gray-100 bg-white p-4">
                            <p className="text-2xl font-black">
                                {products.filter((p) => p.status === "Available").length}
                            </p>
                            <p className="mt-1 text-xs text-gray-500">Available</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* SEARCH BAR */}
            <section className="mx-auto w-full max-w-[1400px] px-4 py-4 sm:px-8 lg:px-12">
                <div className="flex w-full min-w-0 flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm sm:flex-row sm:items-center">
                    <div className="flex min-w-0 flex-1 items-center gap-3 px-2">
                        <Search size={20} className="shrink-0 text-gray-400" />

                        <input
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full min-w-0 bg-transparent py-3 text-sm outline-none placeholder:text-gray-400"
                        />

                        {search && (
                            <button
                                onClick={() => setSearch("")}
                                className="shrink-0"
                                aria-label="Clear search"
                            >
                                <X size={18} className="text-gray-400" />
                            </button>
                        )}
                    </div>

                    <div className="flex w-full gap-2 sm:w-auto">
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-bold transition hover:bg-gray-100 sm:flex-none lg:hidden"
                        >
                            <SlidersHorizontal size={17} />
                            Filters
                        </button>

                        <div className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 px-3 sm:flex-none">
                            <ArrowUpDown size={16} className="shrink-0 text-gray-400" />

                            <select
                                value={sort}
                                onChange={(e) => setSort(e.target.value)}
                                className="w-full min-w-0 bg-transparent py-3 text-xs font-semibold outline-none sm:w-auto sm:text-sm"
                            >
                                <option value="newest">Newest First</option>
                                <option value="low">Price: Low to High</option>
                                <option value="high">Price: High to Low</option>
                            </select>
                        </div>
                    </div>
                </div>
            </section>

            {/* MAIN PRODUCT AREA */}
            <section className="mx-auto grid w-full min-w-0 max-w-[1400px] grid-cols-1 gap-6 px-4 py-8 sm:px-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8 lg:px-12">
                {/* FILTER SIDEBAR */}
                <aside
                    className={`h-fit w-full min-w-0 rounded-2xl border border-gray-100 bg-white p-5 sm:p-6 ${showFilters ? "block" : "hidden lg:block"
                        }`}
                >
                    <div className="mb-7 flex items-center justify-between gap-2">
                        <h2 className="text-lg font-black">Filters</h2>

                        <button
                            onClick={resetFilters}
                            className="text-xs font-bold text-gray-500 underline hover:text-black"
                        >
                            Clear All
                        </button>
                    </div>

                    {/* CATEGORY */}
                    <div className="border-b border-gray-100 pb-7">
                        <h3 className="mb-4 text-sm font-bold">Categories</h3>

                        <div className="space-y-3">
                            {categories.map((item) => (
                                <button
                                    key={item}
                                    onClick={() => {
                                        setCategory(item);
                                        setShowFilters(false);
                                    }}
                                    className={`flex w-full items-center justify-between gap-2 text-left text-sm transition ${category === item
                                            ? "font-bold text-black"
                                            : "text-gray-500 hover:text-black"
                                        }`}
                                >
                                    {item}

                                    {category === item && (
                                        <span className="h-2 w-2 shrink-0 rounded-full bg-black" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* CONDITION */}
                    <div className="border-b border-gray-100 py-7">
                        <h3 className="mb-4 text-sm font-bold">Product Condition</h3>

                        <div className="space-y-3">
                            {conditions.map((item) => (
                                <label
                                    key={item}
                                    className="flex cursor-pointer items-center gap-3 text-sm text-gray-600"
                                >
                                    <input
                                        type="radio"
                                        name="condition"
                                        checked={condition === item}
                                        onChange={() => setCondition(item)}
                                        className="h-4 w-4 accent-black"
                                    />
                                    {item}
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* PRICE SORTING */}
                    <div className="pt-7">
                        <h3 className="mb-4 text-sm font-bold">Sort by Price</h3>

                        <div className="space-y-2">
                            <button
                                onClick={() => setSort("low")}
                                className={`w-full rounded-lg border px-3 py-3 text-left text-xs font-semibold sm:text-sm ${sort === "low"
                                        ? "border-black bg-black text-white"
                                        : "border-gray-200 hover:border-black"
                                    }`}
                            >
                                Lowest Price First
                            </button>

                            <button
                                onClick={() => setSort("high")}
                                className={`w-full rounded-lg border px-3 py-3 text-left text-xs font-semibold sm:text-sm ${sort === "high"
                                        ? "border-black bg-black text-white"
                                        : "border-gray-200 hover:border-black"
                                    }`}
                            >
                                Highest Price First
                            </button>
                        </div>
                    </div>
                </aside>

                {/* PRODUCTS */}
                <div className="w-full min-w-0">
                    {/* PRODUCTS HEADER */}
                    <div className="mb-6 flex min-w-0 flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-xl font-black">All Products</h2>
                            <p className="mt-1 text-xs text-gray-500">
                                Showing {filteredProducts.length} products
                            </p>
                        </div>

                        <span className="rounded-full bg-white px-3 py-2 text-xs font-semibold text-gray-500">
                            {category === "All" ? "All Categories" : category}
                        </span>
                    </div>

                    {/* CATEGORY CHIPS */}
                    <div className="mb-7 flex w-full gap-2 overflow-x-auto pb-3">
                        {categories.map((item) => (
                            <button
                                key={item}
                                onClick={() => setCategory(item)}
                                className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-bold transition ${category === item
                                        ? "bg-black text-white"
                                        : "border border-gray-200 bg-white text-gray-600 hover:border-black hover:text-black"
                                    }`}
                            >
                                {item}
                            </button>
                        ))}
                    </div>

                    {/* PRODUCT GRID */}
                    {loading ? (
                        <div className="flex min-h-[300px] w-full flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white p-6 text-center">
                            <p className="text-sm font-semibold text-gray-500">
                                Loading products...
                            </p>
                        </div>
                    ) : error ? (
                        <div className="flex min-h-[300px] w-full flex-col items-center justify-center rounded-2xl border border-red-200 bg-white p-6 text-center">
                            <p className="text-sm font-bold text-red-600">{error}</p>
                        </div>
                    ) : filteredProducts.length > 0 ? (
                        <div className="grid w-full min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            {filteredProducts.map((product) => (
                                <article
                                    key={product._id}
                                    className="group w-full min-w-0 overflow-hidden rounded-2xl border border-gray-100 bg-white transition hover:-translate-y-1 hover:shadow-xl"
                                >
                                    {/* PRODUCT IMAGE */}
                                    <div className="relative h-52 w-full overflow-hidden bg-gray-100 sm:h-48 lg:h-52">
                                        {product.image ? (
                                            <img
                                                src={product.image}
                                                alt={product.title}
                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="flex h-full w-full items-center justify-center text-gray-300">
                                                <ShoppingBag size={40} />
                                            </div>
                                        )}

                                        <span
                                            className={`absolute left-3 top-3 rounded-full px-3 py-1.5 text-[10px] font-bold sm:text-xs ${product.status === "Available"
                                                    ? "bg-green-100 text-green-800"
                                                    : product.status === "Reserved"
                                                        ? "bg-yellow-100 text-yellow-800"
                                                        : "bg-gray-200 text-gray-700"
                                                }`}
                                        >
                                            {product.status}
                                        </span>

                                        <button
                                            onClick={() => toggleFavorite(product._id)}
                                            disabled={!user}
                                            title={
                                                user
                                                    ? "Toggle favorite"
                                                    : "Log in to add favorites"
                                            }
                                            aria-label="Toggle favorite"
                                            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
                                        >
                                            <Heart
                                                size={18}
                                                fill={
                                                    favorites.includes(product._id) ? "black" : "none"
                                                }
                                                className={
                                                    favorites.includes(product._id)
                                                        ? "text-black"
                                                        : "text-gray-700"
                                                }
                                            />
                                        </button>
                                    </div>

                                    {/* PRODUCT DETAILS */}
                                    <div className="w-full min-w-0 p-4 sm:p-5">
                                        <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                                                {product.category}
                                            </span>

                                            <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-semibold text-gray-600">
                                                {product.condition}
                                            </span>
                                        </div>

                                        <h3 className="mt-3 break-words text-base font-bold">
                                            {product.title}
                                        </h3>

                                        <p className="mt-2 text-2xl font-black">
                                            ₹{product.price.toLocaleString("en-IN")}
                                        </p>

                                        <div className="mt-4 flex min-w-0 items-center justify-between gap-2 border-t border-gray-100 pt-4">
                                            <div className="min-w-0">
                                                <p className="text-[10px] text-gray-400">Seller</p>
                                                <p className="truncate text-xs font-semibold">
                                                    {product.sellerName}
                                                </p>
                                            </div>

                                            <div className="flex shrink-0 items-center gap-1 text-[10px] text-gray-500 sm:text-xs">
                                                <MapPin size={13} />
                                                Campus
                                            </div>
                                        </div>

                                        {/* VIEW DETAILS BUTTON */}
                                        <Link
                                            href={`/products/${product._id}`}
                                            className="mt-5 flex w-full min-w-0 items-center justify-center gap-2 rounded-xl bg-black px-3 py-3.5 text-sm font-bold text-white transition hover:bg-gray-800"
                                        >
                                            View Details
                                            <ChevronRight size={17} />
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        /* EMPTY STATE */
                        <div className="flex min-h-[300px] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white p-6 text-center">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
                                <Search size={27} className="text-gray-400" />
                            </div>

                            <h3 className="mt-5 text-xl font-black">
                                No Products Found
                            </h3>

                            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                                We couldn&apos;t find products matching your search or filters.
                                Try another category or search term.
                            </p>

                            <button
                                onClick={resetFilters}
                                className="mt-6 rounded-xl bg-black px-6 py-3 text-sm font-bold text-white hover:bg-gray-800"
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* SELL CTA */}
            <section className="mx-auto w-full max-w-[1400px] px-4 py-12 sm:px-8 lg:px-12 lg:py-16">
                <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-black p-7 text-center text-white sm:p-10 lg:flex-row lg:p-12 lg:text-left">
                    <div className="min-w-0">
                        <h2 className="text-2xl font-black leading-tight sm:text-3xl">
                            Have Something You Don&apos;t Need?
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-gray-400">
                            Sell your pre-loved items and help another student save money.
                        </p>
                    </div>

                    <Link
                        href="/sell"
                        className="flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-black text-black transition hover:bg-gray-200 sm:w-auto"
                    >
                        + Start Selling
                        <ChevronRight size={18} />
                    </Link>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="w-full border-t border-gray-200 bg-white">
                <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center justify-between gap-5 px-4 py-8 text-center sm:flex-row sm:px-8 sm:text-left lg:px-12">
                    <Link href="/" className="text-xl font-black">
                        CampusCart.
                    </Link>

                    <p className="text-xs text-gray-400">
                        © 2026 CampusCart. Made for students, by students.
                    </p>

                    <Link
                        href="/"
                        className="text-sm font-semibold hover:underline"
                    >
                        Back to Home ↑
                    </Link>
                </div>
            </footer>
        </main>
    );
}

export default function ProductsPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-screen items-center justify-center bg-[#fafafa]">
                    <p className="text-sm font-semibold text-gray-500">
                        Loading products...
                    </p>
                </div>
            }
        >
            <ProductsPageContent />
        </Suspense>
    );
}
