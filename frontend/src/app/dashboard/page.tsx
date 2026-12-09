
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
    ShoppingCart,
    LayoutDashboard,
    Package,
    ShoppingBag,
    CheckCircle2,
    Clock,
    Search,
    Plus,
    Edit,
    Trash2,
    Eye,
    MapPin,
    IndianRupee,
    Menu,
    X,
    ArrowRight,
    TrendingUp,
    MessageCircle,
    Heart,
} from "lucide-react";
import NavbarAuth from "@/components/NavbarAuth";
import { useAuth } from "@/hooks/useAuth";
import { isPositivePrice, isValidImageUrl } from "@/lib/validation";
import type { Product } from "@/types/product";

export default function DashboardPage() {
    const router = useRouter();
    const { user, loadingAuth } = useAuth();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editError, setEditError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [mobileMenu, setMobileMenu] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    const [editingProduct, setEditingProduct] =
        useState<Product | null>(null);

    const [deleteProductId, setDeleteProductId] =
        useState<string | null>(null);

    const sellerName = user?.fullName || "Student Seller";

    useEffect(() => {
        if (!loadingAuth && !user) {
            router.replace("/login?redirect=/dashboard");
            return;
        }

        if (loadingAuth || !user || user.role !== "seller") {
            return;
        }

        let cancelled = false;

        async function fetchProducts() {
            try {
                const response = await fetch("/api/products?mine=true");
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || "Failed to load products");
                }

                if (!cancelled) {
                    setProducts(data.products || []);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(
                        err instanceof Error ? err.message : "Failed to load products"
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        fetchProducts();

        return () => {
            cancelled = true;
        };
    }, [loadingAuth, router, user]);

    // DASHBOARD COUNTS
    const totalProducts = products.length;

    const availableProducts = products.filter(
        (product) => product.status === "Available"
    ).length;

    const reservedProducts = products.filter(
        (product) => product.status === "Reserved"
    ).length;

    const soldProducts = products.filter(
        (product) => product.status === "Sold"
    ).length;

    // FILTER PRODUCTS
    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesStatus =
            filter === "All" || product.status === filter;

        return matchesSearch && matchesStatus;
    });

    // UPDATE PRODUCT
    const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!editingProduct) return;
        setEditError("");
        setSuccessMessage("");

        if (
            !editingProduct.title.trim() ||
            !editingProduct.description.trim() ||
            !editingProduct.category.trim()
        ) {
            setEditError("Please fill in all required product fields.");
            return;
        }

        if (!isPositivePrice(editingProduct.price)) {
            setEditError("Please enter a valid positive price greater than 0.");
            return;
        }

        if (!isValidImageUrl(editingProduct.image)) {
            setEditError("Please enter a valid image URL starting with http:// or https://.");
            return;
        }

        setIsSaving(true);

        try {
            const response = await fetch(`/api/products/${editingProduct._id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    title: editingProduct.title.trim(),
                    description: editingProduct.description.trim(),
                    category: editingProduct.category,
                    price: editingProduct.price,
                    condition: editingProduct.condition,
                    image: editingProduct.image.trim(),
                    status: editingProduct.status,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Failed to update product");
            }

            setProducts(
                products.map((product) =>
                    product._id === editingProduct._id ? data.product : product
                )
            );
            setEditingProduct(null);
            setSuccessMessage("Product updated successfully.");
        } catch (err) {
            setEditError(
                err instanceof Error ? err.message : "Failed to update product"
            );
        } finally {
            setIsSaving(false);
        }
    };

    // DELETE PRODUCT
    const handleDelete = async () => {
        if (deleteProductId === null) return;
        setIsDeleting(true);
        setError("");
        setSuccessMessage("");

        try {
            const response = await fetch(`/api/products/${deleteProductId}`, {
                method: "DELETE",
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Failed to delete product");
            }

            setProducts(
                products.filter((product) => product._id !== deleteProductId)
            );
            setDeleteProductId(null);
            setSuccessMessage("Product deleted successfully.");
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to delete product"
            );
        } finally {
            setIsDeleting(false);
        }
    };

    // UPDATE PRODUCT STATUS
    const handleStatusChange = async (
        id: string,
        status: Product["status"]
    ) => {
        setError("");
        setSuccessMessage("");
        setUpdatingId(id);
        try {
            const response = await fetch(`/api/products/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ status }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Failed to update status");
            }

            setProducts(
                products.map((product) =>
                    product._id === id ? data.product : product
                )
            );
            setSuccessMessage(`Product status updated to ${status}.`);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to update status"
            );
        } finally {
            setUpdatingId(null);
        }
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
            <header className="sticky top-0 z-40 border-b border-gray-100 bg-white">
                <div className="mx-auto flex h-[70px] max-w-[1500px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-12">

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
                            href="/dashboard"
                            className="text-sm font-bold"
                        >
                            Dashboard
                        </Link>
                    </nav>

                    <div className="hidden items-center gap-3 sm:flex">
                        <NavbarAuth />
                        <Link
                            href="/sell"
                            className="flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-bold text-white hover:bg-gray-800"
                        >
                            <Plus size={17} />
                            Add Product
                        </Link>
                    </div>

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
                            ["Enquiries", "/enquiries"],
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

                        <Link
                            href="/sell"
                            onClick={() => setMobileMenu(false)}
                            className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-black py-3 text-sm font-bold text-white"
                        >
                            <Plus size={17} />
                            Add Product
                        </Link>
                    </nav>
                )}
            </header>

            {/* DASHBOARD CONTENT */}
            {loadingAuth ? (
                <div className="flex min-h-[60vh] items-center justify-center px-4">
                    <p className="text-sm font-semibold text-gray-500">
                        Checking seller session...
                    </p>
                </div>
            ) : !user ? (
                <div className="mx-auto flex min-h-[65vh] max-w-lg flex-col items-center justify-center px-4 text-center">
                    <div className="w-full rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
                        <h1 className="text-2xl font-black">
                            Seller Login Required
                        </h1>
                        <p className="mt-3 text-sm leading-6 text-gray-500">
                            Log in with your seller account to view your listings, edit
                            details, and track sales.
                        </p>
                        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                            <Link
                                href="/login?redirect=/dashboard"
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
                </div>
            ) : user.role !== "seller" ? (
                <div className="mx-auto flex min-h-[65vh] max-w-lg flex-col items-center justify-center px-4 text-center">
                    <div className="w-full rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
                        <h1 className="text-2xl font-black">
                            Seller Account Required
                        </h1>
                        <p className="mt-3 text-sm leading-6 text-gray-500">
                            You are signed in as a Buyer ({user.email}). Register or log
                            in with a Seller account to manage listings.
                        </p>
                        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                            <Link
                                href="/products"
                                className="rounded-xl bg-black px-6 py-3.5 text-sm font-bold text-white hover:bg-gray-800"
                            >
                                Explore Products
                            </Link>
                            <Link
                                href="/signup"
                                className="rounded-xl border border-black px-6 py-3.5 text-sm font-bold hover:bg-gray-100"
                            >
                                Register as Seller
                            </Link>
                        </div>
                    </div>
                </div>
            ) : (
            <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-8 px-4 py-8 sm:px-8 lg:grid-cols-[230px_minmax(0,1fr)] lg:px-12 lg:py-10">

                {/* SIDEBAR */}
                <aside className="hidden lg:block">
                    <div className="sticky top-28 rounded-2xl border border-gray-100 bg-white p-5">

                        <p className="mb-5 text-[10px] font-bold uppercase tracking-[2px] text-gray-400">
                            MENU
                        </p>

                        <div className="space-y-2">
                            <Link
                                href="/dashboard"
                                className="flex items-center gap-3 rounded-xl bg-black px-4 py-3 text-sm font-bold text-white"
                            >
                                <LayoutDashboard size={18} />
                                Overview
                            </Link>

                            <Link
                                href="/dashboard"
                                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-500 hover:bg-gray-100 hover:text-black"
                            >
                                <Package size={18} />
                                My Products
                            </Link>

                            <Link
                                href="/products"
                                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-500 hover:bg-gray-100 hover:text-black"
                            >
                                <ShoppingBag size={18} />
                                Explore Products
                            </Link>

                            <Link
                                href="/sell"
                                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-500 hover:bg-gray-100 hover:text-black"
                            >
                                <Plus size={18} />
                                Add Product
                            </Link>

                            <Link
                                href="/enquiries"
                                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-500 hover:bg-gray-100 hover:text-black"
                            >
                                <MessageCircle size={18} />
                                Enquiries
                            </Link>

                            <Link
                                href="/favorites"
                                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-500 hover:bg-gray-100 hover:text-black"
                            >
                                <Heart size={18} />
                                Favorites
                            </Link>
                        </div>

                        <div className="my-6 border-t border-gray-100" />

                        <p className="mb-4 text-[10px] font-bold uppercase tracking-[2px] text-gray-400">
                            ACCOUNT
                        </p>

                        <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-sm font-bold text-white">
                                {sellerName.charAt(0).toUpperCase()}
                            </div>

                            <div className="min-w-0">
                                <p className="truncate text-sm font-bold">{sellerName}</p>
                                <p className="text-xs text-gray-400">Student Seller</p>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* MAIN CONTENT */}
                <div className="min-w-0">

                    {/* PAGE HEADING */}
                    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-[3px] text-gray-400 sm:text-xs">
                                CAMPUS MARKETPLACE / DASHBOARD
                            </p>

                            <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                                My Dashboard<span className="text-gray-400">.</span>
                            </h1>

                            <p className="mt-3 text-sm text-gray-500">
                                Manage your listings and keep track of your products.
                            </p>
                        </div>

                        <Link
                            href="/sell"
                            className="flex items-center justify-center gap-2 rounded-xl bg-black px-5 py-3.5 text-sm font-bold text-white transition hover:bg-gray-800"
                        >
                            <Plus size={18} />
                            Add New Product
                        </Link>
                    </div>

                    {/* WELCOME CARD */}
                    <div className="mt-8 flex flex-col justify-between gap-5 overflow-hidden rounded-3xl bg-black p-6 text-white sm:flex-row sm:items-center sm:p-8">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[2px] text-gray-400">
                                SELLER ACCOUNT
                            </p>

                            <h2 className="mt-3 text-2xl font-black sm:text-3xl">
                                Welcome back, {sellerName.split(" ")[0]}!
                            </h2>

                            <p className="mt-3 max-w-lg text-sm leading-6 text-gray-400">
                                Keep your listings updated and connect with students
                                looking for great deals.
                            </p>
                        </div>

                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-2xl font-black">
                            {sellerName.charAt(0).toUpperCase()}
                        </div>
                    </div>

                    {/* STATISTICS */}
                    <section className="mt-8">
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-lg font-black">Overview</h2>
                            <span className="text-xs text-gray-400">Your listings</span>
                        </div>

                        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">

                            {/* TOTAL */}
                            <div className="rounded-2xl border border-gray-100 bg-white p-4 sm:p-5">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-xs font-semibold text-gray-500">
                                        Total Listings
                                    </span>

                                    <Package size={19} className="text-gray-400" />
                                </div>

                                <p className="mt-4 text-3xl font-black">
                                    {totalProducts}
                                </p>

                                <p className="mt-2 text-[10px] text-gray-400">
                                    All your products
                                </p>
                            </div>

                            {/* AVAILABLE */}
                            <div className="rounded-2xl border border-gray-100 bg-white p-4 sm:p-5">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-xs font-semibold text-gray-500">
                                        Available
                                    </span>

                                    <CheckCircle2 size={19} className="text-green-600" />
                                </div>

                                <p className="mt-4 text-3xl font-black">
                                    {availableProducts}
                                </p>

                                <p className="mt-2 text-[10px] text-gray-400">
                                    Ready to sell
                                </p>
                            </div>

                            {/* RESERVED */}
                            <div className="rounded-2xl border border-gray-100 bg-white p-4 sm:p-5">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-xs font-semibold text-gray-500">
                                        Reserved
                                    </span>

                                    <Clock size={19} className="text-yellow-600" />
                                </div>

                                <p className="mt-4 text-3xl font-black">
                                    {reservedProducts}
                                </p>

                                <p className="mt-2 text-[10px] text-gray-400">
                                    On hold
                                </p>
                            </div>

                            {/* SOLD */}
                            <div className="rounded-2xl border border-gray-100 bg-white p-4 sm:p-5">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-xs font-semibold text-gray-500">
                                        Sold
                                    </span>

                                    <TrendingUp size={19} className="text-blue-600" />
                                </div>

                                <p className="mt-4 text-3xl font-black">
                                    {soldProducts}
                                </p>

                                <p className="mt-2 text-[10px] text-gray-400">
                                    Completed sales
                                </p>
                            </div>

                        </div>
                    </section>

                    {/* PRODUCT MANAGEMENT */}
                    <section className="mt-10">

                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div>
                                <h2 className="text-xl font-black">My Products</h2>

                                <p className="mt-1 text-xs text-gray-500">
                                    Manage all your uploaded listings.
                                </p>
                            </div>

                            <span className="text-xs font-semibold text-gray-400">
                                {filteredProducts.length} Products Found
                            </span>
                        </div>

                        {/* SEARCH AND FILTER */}
                        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-3 sm:flex-row sm:items-center">

                            <div className="flex min-w-0 flex-1 items-center gap-3 px-2">
                                <Search size={19} className="shrink-0 text-gray-400" />

                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search your products..."
                                    className="w-full min-w-0 py-2 text-sm outline-none"
                                />
                            </div>

                            <select
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                                className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none sm:w-auto"
                            >
                                <option value="All">All Status</option>
                                <option value="Available">Available</option>
                                <option value="Reserved">Reserved</option>
                                <option value="Sold">Sold</option>
                            </select>

                        </div>

                        {/* PRODUCT LIST */}
                        {error && (
                            <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-600">
                                {error}
                            </div>
                        )}

                        {successMessage && (
                            <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-800">
                                <span>{successMessage}</span>
                                <button
                                    type="button"
                                    onClick={() => setSuccessMessage("")}
                                    aria-label="Dismiss success message"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        )}

                        <div className="mt-5 space-y-4">

                            {loading ? (
                                <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white p-6 text-center">
                                    <p className="text-sm font-semibold text-gray-500">
                                        Loading products...
                                    </p>
                                </div>
                            ) : filteredProducts.length > 0 ? (
                                filteredProducts.map((product) => (
                                    <article
                                        key={product._id}
                                        className="min-w-0 rounded-2xl border border-gray-100 bg-white p-4 transition hover:shadow-md sm:p-5"
                                    >
                                        <div className="flex min-w-0 flex-col gap-4 sm:flex-row">

                                            {/* IMAGE */}
                                            <div className="h-48 w-full shrink-0 overflow-hidden rounded-xl bg-gray-100 sm:h-32 sm:w-36">
                                                {product.image ? (
                                                    <img
                                                        src={product.image}
                                                        alt={product.title}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full items-center justify-center text-gray-300">
                                                        <Package size={32} />
                                                    </div>
                                                )}
                                            </div>

                                            {/* DETAILS */}
                                            <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">

                                                <div className="flex min-w-0 flex-col justify-between gap-3 sm:flex-row">
                                                    <div className="min-w-0">
                                                        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                                                            {product.category}
                                                        </p>

                                                        <h3 className="mt-2 break-words text-base font-black sm:text-lg">
                                                            {product.title}
                                                        </h3>

                                                        <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                                                            <MapPin size={13} />
                                                            {product.sellerName}
                                                            <span>•</span>
                                                            {product.condition}
                                                        </p>
                                                    </div>

                                                    <div className="flex shrink-0 flex-row items-center justify-between gap-3 sm:flex-col sm:items-end sm:justify-start">
                                                        <p className="flex items-center text-xl font-black">
                                                            <IndianRupee size={17} />
                                                            {product.price.toLocaleString("en-IN")}
                                                        </p>

                                                        <span
                                                            className={`rounded-full px-3 py-1.5 text-[10px] font-bold ${product.status === "Available"
                                                                    ? "bg-green-100 text-green-800"
                                                                    : product.status === "Reserved"
                                                                        ? "bg-yellow-100 text-yellow-800"
                                                                        : "bg-gray-200 text-gray-700"
                                                                }`}
                                                        >
                                                            {product.status}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* ACTIONS */}
                                                <div className="flex flex-wrap items-center gap-2 border-t border-gray-100 pt-4">

                                                    <Link
                                                        href={`/products/${product._id}`}
                                                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-xs font-bold transition hover:border-black sm:flex-none"
                                                    >
                                                        <Eye size={15} />
                                                        View
                                                    </Link>

                                                    <button
                                                        onClick={() => {
                                                            setEditError("");
                                                            setEditingProduct({ ...product });
                                                        }}
                                                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-xs font-bold transition hover:border-black sm:flex-none"
                                                    >
                                                        <Edit size={15} />
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() => setDeleteProductId(product._id)}
                                                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-xs font-bold text-red-600 transition hover:border-red-300 hover:bg-red-50 sm:flex-none"
                                                    >
                                                        <Trash2 size={15} />
                                                        Delete
                                                    </button>

                                                    <select
                                                        value={product.status}
                                                        disabled={updatingId === product._id}
                                                        onChange={(e) =>
                                                            handleStatusChange(
                                                                product._id,
                                                                e.target.value as Product["status"]
                                                            )
                                                        }
                                                        aria-label={`Change status for ${product.title}`}
                                                        className="w-full rounded-lg border border-gray-200 bg-white px-2 py-2.5 text-xs font-semibold outline-none disabled:cursor-not-allowed disabled:opacity-50 sm:ml-auto sm:w-auto"
                                                    >
                                                        <option value="Available">Available</option>
                                                        <option value="Reserved">Reserved</option>
                                                        <option value="Sold">Sold</option>
                                                    </select>

                                                </div>
                                            </div>
                                        </div>
                                    </article>
                                ))
                            ) : (
                                /* EMPTY STATE */
                                <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white p-6 text-center">

                                    <Package size={45} className="text-gray-300" />

                                    <h3 className="mt-5 text-xl font-black">
                                        No Products Found
                                    </h3>

                                    <p className="mt-2 text-sm text-gray-500">
                                        Try another search or change your status filter.
                                    </p>

                                    <button
                                        onClick={() => {
                                            setSearch("");
                                            setFilter("All");
                                        }}
                                        className="mt-5 text-sm font-bold underline"
                                    >
                                        Clear Filters
                                    </button>
                                </div>
                            )}

                        </div>
                    </section>

                    {/* BOTTOM CTA */}
                    <section className="mt-10 rounded-3xl bg-white p-6 sm:p-8">
                        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                            <div>
                                <h2 className="text-xl font-black">
                                    Want to sell another item?
                                </h2>

                                <p className="mt-2 text-sm text-gray-500">
                                    Add another product and reach more students.
                                </p>
                            </div>

                            <Link
                                href="/sell"
                                className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-black px-5 py-3.5 text-sm font-bold text-white hover:bg-gray-800"
                            >
                                Add Product
                                <ArrowRight size={17} />
                            </Link>
                        </div>
                    </section>

                </div>
            </div>
            )}

            {/* EDIT PRODUCT MODAL */}
            {editingProduct && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">

                    <div className="my-auto w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl sm:p-7">

                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <h2 className="text-xl font-black">Edit Product</h2>
                                <p className="mt-1 text-xs text-gray-500">
                                    Update your product information.
                                </p>
                            </div>

                            <button
                                onClick={() => setEditingProduct(null)}
                                aria-label="Close edit modal"
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100"
                            >
                                <X size={19} />
                            </button>
                        </div>

                        <form onSubmit={handleUpdate} className="mt-6 space-y-4">

                            <div>
                                <label className="mb-2 block text-sm font-bold">
                                    Product Name
                                </label>

                                <input
                                    type="text"
                                    required
                                    value={editingProduct.title}
                                    onChange={(e) =>
                                        setEditingProduct({
                                            ...editingProduct,
                                            title: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-bold">
                                    Category
                                </label>

                                <select
                                    value={editingProduct.category}
                                    onChange={(e) =>
                                        setEditingProduct({
                                            ...editingProduct,
                                            category: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-black"
                                >
                                    {[
                                        "Books",
                                        "Laptops",
                                        "Accessories",
                                        "Furniture",
                                        "Stationery",
                                        "Gaming",
                                        "Bikes",
                                        "Other",
                                    ].map((category) => (
                                        <option key={category} value={category}>
                                            {category}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-bold">
                                    Selling Price (₹)
                                </label>

                                <input
                                    type="number"
                                    min="1"
                                    required
                                    value={editingProduct.price}
                                    onChange={(e) =>
                                        setEditingProduct({
                                            ...editingProduct,
                                            price: Number(e.target.value),
                                        })
                                    }
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-bold">
                                    Condition
                                </label>

                                <select
                                    value={editingProduct.condition}
                                    onChange={(e) =>
                                        setEditingProduct({
                                            ...editingProduct,
                                            condition: e.target.value as Product["condition"],
                                        })
                                    }
                                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-black"
                                >
                                    <option value="Like New">Like New</option>
                                    <option value="Good">Good</option>
                                    <option value="Used">Used</option>
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-bold">
                                    Description
                                </label>

                                <textarea
                                    rows={3}
                                    required
                                    value={editingProduct.description}
                                    onChange={(e) =>
                                        setEditingProduct({
                                            ...editingProduct,
                                            description: e.target.value,
                                        })
                                    }
                                    className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-bold">
                                    Image URL
                                </label>

                                <input
                                    type="url"
                                    value={editingProduct.image}
                                    onChange={(e) =>
                                        setEditingProduct({
                                            ...editingProduct,
                                            image: e.target.value,
                                        })
                                    }
                                    placeholder="https://example.com/product-image.jpg"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-bold">
                                    Product Status
                                </label>

                                <select
                                    value={editingProduct.status}
                                    onChange={(e) =>
                                        setEditingProduct({
                                            ...editingProduct,
                                            status: e.target.value as Product["status"],
                                        })
                                    }
                                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-black"
                                >
                                    <option value="Available">Available</option>
                                    <option value="Reserved">Reserved</option>
                                    <option value="Sold">Sold</option>
                                </select>
                            </div>

                            {editError && (
                                <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-600">
                                    {editError}
                                </p>
                            )}

                            <div className="flex flex-col gap-3 pt-3 sm:flex-row">
                                <button
                                    type="button"
                                    onClick={() => setEditingProduct(null)}
                                    className="flex-1 rounded-xl border border-gray-200 py-3.5 text-sm font-bold hover:bg-gray-100"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={isSaving}
                                    className="flex-1 rounded-xl bg-black py-3.5 text-sm font-bold text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
                                >
                                    {isSaving ? "Saving..." : "Save Changes"}
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            )}

            {/* DELETE CONFIRMATION MODAL */}
            {deleteProductId !== null && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">

                    <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">

                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
                            <Trash2 size={25} />
                        </div>

                        <h2 className="mt-5 text-xl font-black">
                            Delete Product?
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-gray-500">
                            Are you sure you want to delete this listing? This action
                            cannot be undone.
                        </p>

                        <div className="mt-7 flex gap-3">
                            <button
                                onClick={() => setDeleteProductId(null)}
                                className="flex-1 rounded-xl border border-gray-200 py-3 text-sm font-bold hover:bg-gray-100"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleDelete}
                                disabled={isDeleting}
                                className="flex-1 rounded-xl bg-red-600 py-3 text-sm font-bold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-red-300"
                            >
                                {isDeleting ? "Deleting..." : "Delete"}
                            </button>
                        </div>

                    </div>
                </div>
            )}

            {/* FOOTER */}
            <footer className="border-t border-gray-200 bg-white">
                <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:px-8 sm:text-left lg:px-12">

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
