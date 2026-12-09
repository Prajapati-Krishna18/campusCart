
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
    ShoppingCart,
    Heart,
    Search,
    Trash2,
    ArrowRight,
    ArrowLeft,
    MapPin,
    Menu,
    X,
    Package,
} from "lucide-react";
import NavbarAuth from "@/components/NavbarAuth";
import { useAuth } from "@/hooks/useAuth";
import { useFavorites } from "@/hooks/useFavorites";

export default function FavoritesPage() {
    const router = useRouter();
    const { user, loadingAuth } = useAuth();
    const {
        favorites,
        loadingFavorites,
        favoritesError,
        removeFavorite,
    } = useFavorites();

    const [search, setSearch] = useState("");
    const [mobileMenu, setMobileMenu] = useState(false);

    useEffect(() => {
        if (!loadingAuth && !user) {
            router.replace("/login?redirect=/favorites");
        }
    }, [loadingAuth, router, user]);

    if (loadingAuth || !user) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#fafafa]">
                <p className="text-sm font-semibold text-gray-500">
                    {loadingAuth ? "Checking session..." : "Redirecting to login..."}
                </p>
            </div>
        );
    }

    // FILTER FAVORITES
    const filteredFavorites = favorites.filter((product) => {
        return (
            product.title.toLowerCase().includes(search.toLowerCase()) ||
            product.category.toLowerCase().includes(search.toLowerCase())
        );
    });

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
                        <Link
                            href="/"
                            className="text-sm text-gray-500 hover:text-black"
                        >
                            Home
                        </Link>

                        <Link
                            href="/products"
                            className="text-sm text-gray-500 hover:text-black"
                        >
                            Explore
                        </Link>

                        <Link
                            href="/sell"
                            className="text-sm text-gray-500 hover:text-black"
                        >
                            Sell
                        </Link>

                        <Link
                            href="/favorites"
                            className="text-sm font-bold"
                        >
                            Favorites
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
            <section className="mx-auto max-w-[1400px] px-4 pb-8 pt-10 sm:px-8 sm:pt-14 lg:px-12">

                <Link
                    href="/products"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-black"
                >
                    <ArrowLeft size={17} />
                    Back to Products
                </Link>

                <div className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">

                    <div>
                        <p className="text-xs font-bold uppercase tracking-[3px] text-gray-400">
                            CAMPUS MARKETPLACE / FAVORITES
                        </p>

                        <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
                            Your Favorites<span className="text-gray-400">.</span>
                        </h1>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
                            All your saved products in one place. Find your favorite
                            deals whenever you need them.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-black text-white">
                            <Heart size={22} />
                        </div>

                        <div>
                            <p className="text-2xl font-black">
                                {favorites.length}
                            </p>

                            <p className="text-xs text-gray-500">
                                Saved Products
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* SEARCH SECTION */}
            <section className="mx-auto max-w-[1400px] px-4 py-5 sm:px-8 lg:px-12">
                <div className="flex w-full items-center gap-3 rounded-2xl border border-gray-100 bg-white px-4 py-2 shadow-sm">

                    <Search size={20} className="shrink-0 text-gray-400" />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search your favorite products..."
                        className="w-full min-w-0 bg-transparent py-3 text-sm outline-none placeholder:text-gray-400"
                    />

                    {search && (
                        <button
                            onClick={() => setSearch("")}
                            aria-label="Clear search"
                        >
                            <X size={18} className="text-gray-400" />
                        </button>
                    )}

                </div>
            </section>

            {/* FAVORITE PRODUCTS */}
            <section className="mx-auto max-w-[1400px] px-4 py-8 sm:px-8 lg:px-12">

                <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-xl font-black">
                            Saved Products
                        </h2>

                        <p className="mt-1 text-xs text-gray-500">
                            {filteredFavorites.length} products found
                        </p>
                    </div>

                    <Link
                        href="/products"
                        className="flex items-center gap-2 text-xs font-bold transition hover:underline sm:text-sm"
                    >
                        Explore More
                        <ArrowRight size={16} />
                    </Link>
                </div>

                {/* PRODUCT GRID */}
                {favoritesError && (
                    <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-600">
                        {favoritesError}
                    </div>
                )}

                {loadingFavorites ? (
                    <div className="flex min-h-[350px] flex-col items-center justify-center rounded-3xl border border-gray-100 bg-white px-5 py-12 text-center">
                        <p className="text-sm font-semibold text-gray-500">
                            Loading favorites...
                        </p>
                    </div>
                ) : filteredFavorites.length > 0 ? (

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                        {filteredFavorites.map((product) => (

                            <article
                                key={product._id}
                                className="group min-w-0 overflow-hidden rounded-2xl border border-gray-100 bg-white transition hover:-translate-y-1 hover:shadow-xl"
                            >

                                {/* PRODUCT IMAGE */}
                                <div className="relative h-56 w-full overflow-hidden bg-gray-100">

                                    {product.image ? (
                                        <img
                                            src={product.image}
                                            alt={product.title}
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center text-gray-300">
                                            <Package size={40} />
                                        </div>
                                    )}

                                    <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold text-black">
                                        {product.status}
                                    </span>

                                    {/* REMOVE FAVORITE */}
                                    <button
                                        onClick={() => removeFavorite(product._id)}
                                        aria-label={`Remove ${product.title} from favorites`}
                                        className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110 hover:bg-red-50"
                                    >
                                        <Heart
                                            size={19}
                                            fill="black"
                                            className="text-black"
                                        />
                                    </button>

                                </div>

                                {/* PRODUCT INFORMATION */}
                                <div className="min-w-0 p-5">

                                    <div className="flex items-center justify-between gap-2">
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

                                    <p className="mt-3 text-2xl font-black">
                                        ₹{product.price.toLocaleString("en-IN")}
                                    </p>

                                    {/* SELLER INFORMATION */}
                                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-gray-100 pt-4">

                                        <div className="min-w-0">
                                            <p className="text-[10px] text-gray-400">
                                                Seller
                                            </p>

                                            <p className="truncate text-xs font-semibold">
                                                {product.sellerName}
                                            </p>
                                        </div>

                                        <div className="flex shrink-0 items-center gap-1 text-[10px] text-gray-500">
                                            <MapPin size={13} />
                                            Campus
                                        </div>

                                    </div>

                                    {/* ACTION BUTTONS */}
                                    <div className="mt-5 flex gap-2">

                                        <Link
                                            href={`/products/${product._id}`}
                                            className="flex flex-1 items-center justify-center rounded-xl bg-black px-3 py-3.5 text-xs font-bold text-white transition hover:bg-gray-800"
                                        >
                                            View Details
                                        </Link>

                                        <button
                                            onClick={() => removeFavorite(product._id)}
                                            aria-label="Remove from favorites"
                                            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gray-200 text-gray-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                                        >
                                            <Trash2 size={17} />
                                        </button>

                                    </div>

                                </div>
                            </article>

                        ))}

                    </div>

                ) : (

                    /* EMPTY STATE */
                    <div className="flex min-h-[350px] flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center">

                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
                            {favorites.length === 0 ? (
                                <Heart size={35} className="text-gray-400" />
                            ) : (
                                <Package size={35} className="text-gray-400" />
                            )}
                        </div>

                        <h3 className="mt-6 text-2xl font-black">
                            {favorites.length === 0
                                ? "No Favorites Yet"
                                : "No Products Found"}
                        </h3>

                        <p className="mt-3 max-w-sm text-sm leading-7 text-gray-500">
                            {favorites.length === 0
                                ? "You haven't saved any products yet. Explore the marketplace and add products you like to your favorites."
                                : "We couldn't find any saved products matching your search. Try another search term."}
                        </p>

                        <div className="mt-7 flex flex-col gap-3 sm:flex-row">

                            {favorites.length > 0 && (
                                <button
                                    onClick={() => setSearch("")}
                                    className="rounded-xl border border-gray-200 px-6 py-3.5 text-sm font-bold hover:bg-gray-100"
                                >
                                    Clear Search
                                </button>
                            )}

                            <Link
                                href="/products"
                                className="flex items-center justify-center gap-2 rounded-xl bg-black px-6 py-3.5 text-sm font-bold text-white transition hover:bg-gray-800"
                            >
                                Explore Products
                                <ArrowRight size={17} />
                            </Link>

                        </div>

                    </div>

                )}
            </section>

            {/* BOTTOM CTA */}
            <section className="mx-auto max-w-[1400px] px-4 py-12 sm:px-8 lg:px-12">
                <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-black p-8 text-center text-white sm:flex-row sm:p-10 sm:text-left">

                    <div>
                        <h2 className="text-2xl font-black sm:text-3xl">
                            Still Looking for Something?
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-gray-400">
                            Discover affordable products from students around your campus.
                        </p>
                    </div>

                    <Link
                        href="/products"
                        className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-sm font-bold text-black transition hover:bg-gray-200"
                    >
                        Explore Marketplace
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
                        Explore Products
                    </Link>

                </div>
            </footer>

        </main>
    );
}