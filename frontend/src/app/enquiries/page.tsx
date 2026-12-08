
"use client";

import Link from "next/link";
import { useState } from "react";
import {
    ShoppingCart,
    MessageCircle,
    Search,
    ArrowRight,
    ArrowLeft,
    MapPin,
    Clock,
    CheckCircle2,
    XCircle,
    Trash2,
    Mail,
    User,
    Package,
    Menu,
    X,
    Eye,
    Check,
    Inbox,
} from "lucide-react";

// ENQUIRY TYPE
type Enquiry = {
    id: number;
    buyer: string;
    email: string;
    product: string;
    productId: number;
    price: number;
    image: string;
    message: string;
    date: string;
    status: "Unread" | "Read";
    response: "Pending" | "Accepted" | "Rejected";
};

// TEMPORARY ENQUIRY DATA
const initialEnquiries: Enquiry[] = [
    {
        id: 1,
        buyer: "Amit Shah",
        email: "amit@example.com",
        product: "HP Laptop (i5, 8GB RAM)",
        productId: 1,
        price: 22000,
        image:
            "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=85",
        message:
            "Hello! I am interested in buying this laptop. Is the price negotiable? Also, can I check the laptop before purchasing?",
        date: "Today, 10:30 AM",
        status: "Unread",
        response: "Pending",
    },
    {
        id: 2,
        buyer: "Priya Mehta",
        email: "priya@example.com",
        product: "Engineering Books Set",
        productId: 2,
        price: 1200,
        image:
            "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=85",
        message:
            "Hi! I need these books for my upcoming semester. Are all the books available together?",
        date: "Today, 09:15 AM",
        status: "Unread",
        response: "Pending",
    },
    {
        id: 3,
        buyer: "Dev Patel",
        email: "dev@example.com",
        product: "Wireless Headphones",
        productId: 3,
        price: 2499,
        image:
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=85",
        message:
            "I would like to purchase these headphones. Can we meet at the college campus tomorrow?",
        date: "Yesterday, 04:20 PM",
        status: "Read",
        response: "Pending",
    },
    {
        id: 4,
        buyer: "Neha Shah",
        email: "neha@example.com",
        product: "Study Table & Chair",
        productId: 4,
        price: 1800,
        image:
            "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400&q=85",
        message:
            "Hello, I am interested in your study table. Is delivery possible near the hostel?",
        date: "Yesterday, 02:10 PM",
        status: "Read",
        response: "Accepted",
    },
    {
        id: 5,
        buyer: "Jay Patel",
        email: "jay@example.com",
        product: "Gaming Controller",
        productId: 5,
        price: 1500,
        image:
            "https://images.unsplash.com/photo-1593118247619-e2d6f056869e?w=400&q=85",
        message:
            "Is this controller compatible with a PC? I am interested in buying it.",
        date: "20 Nov, 11:00 AM",
        status: "Read",
        response: "Rejected",
    },
];

export default function EnquiriesPage() {
    const [enquiries, setEnquiries] =
        useState<Enquiry[]>(initialEnquiries);

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [mobileMenu, setMobileMenu] = useState(false);
    const [selectedEnquiry, setSelectedEnquiry] =
        useState<Enquiry | null>(null);

    const [deleteId, setDeleteId] = useState<number | null>(null);

    // COUNTS
    const totalEnquiries = enquiries.length;

    const unreadEnquiries = enquiries.filter(
        (item) => item.status === "Unread"
    ).length;

    const pendingEnquiries = enquiries.filter(
        (item) => item.response === "Pending"
    ).length;

    const acceptedEnquiries = enquiries.filter(
        (item) => item.response === "Accepted"
    ).length;

    // FILTER ENQUIRIES
    const filteredEnquiries = enquiries.filter((item) => {
        const matchesSearch =
            item.buyer.toLowerCase().includes(search.toLowerCase()) ||
            item.product.toLowerCase().includes(search.toLowerCase()) ||
            item.message.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" ||
            (filter === "Unread" && item.status === "Unread") ||
            (filter === "Read" && item.status === "Read") ||
            item.response === filter;

        return matchesSearch && matchesFilter;
    });

    // MARK AS READ
    const markAsRead = (id: number) => {
        setEnquiries((previous) =>
            previous.map((item) =>
                item.id === id ? { ...item, status: "Read" } : item
            )
        );
    };

    // ACCEPT OR REJECT
    const updateResponse = (
        id: number,
        response: "Accepted" | "Rejected"
    ) => {
        setEnquiries((previous) =>
            previous.map((item) =>
                item.id === id
                    ? { ...item, response, status: "Read" }
                    : item
            )
        );

        setSelectedEnquiry(null);
    };

    // DELETE ENQUIRY
    const deleteEnquiry = () => {
        if (deleteId === null) return;

        setEnquiries((previous) =>
            previous.filter((item) => item.id !== deleteId)
        );

        if (selectedEnquiry?.id === deleteId) {
            setSelectedEnquiry(null);
        }

        setDeleteId(null);
    };

    // OPEN ENQUIRY DETAILS
    const openEnquiry = (item: Enquiry) => {
        markAsRead(item.id);
        setSelectedEnquiry({ ...item, status: "Read" });
    };

    return (
        <main className="min-h-screen w-full overflow-x-clip bg-[#fafafa] text-black">

            {/* NAVBAR */}
            <header className="sticky top-0 z-40 border-b border-gray-100 bg-white">
                <div className="mx-auto flex h-17.5 max-w-350 items-center justify-between gap-3 px-4 sm:px-8 lg:px-12">

                    <Link href="/" className="flex shrink-0 items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
                            <ShoppingCart size={20} />
                        </div>

                        <span className="text-lg font-black sm:text-xl">
                            CampusCart.
                        </span>
                    </Link>

                    <nav className="hidden items-center gap-7 md:flex">
                        <Link href="/" className="text-sm text-gray-500 hover:text-black">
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
                            className="text-sm text-gray-500 hover:text-black"
                        >
                            Favorites
                        </Link>

                        <Link
                            href="/enquiries"
                            className="text-sm font-bold"
                        >
                            Enquiries
                        </Link>

                        <Link
                            href="/dashboard"
                            className="text-sm text-gray-500 hover:text-black"
                        >
                            Dashboard
                        </Link>
                    </nav>

                    <button
                        onClick={() => setMobileMenu(!mobileMenu)}
                        aria-label="Toggle menu"
                        className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-gray-100 md:hidden"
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
                            ["Enquiries", "/enquiries"],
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
                    </nav>
                )}
            </header>

            {/* PAGE INTRODUCTION */}
            <section className="mx-auto max-w-350 px-4 pb-8 pt-10 sm:px-8 lg:px-12">

                <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-black"
                >
                    <ArrowLeft size={17} />
                    Back to Dashboard
                </Link>

                <div className="mt-8">
                    <p className="text-xs font-bold uppercase tracking-[3px] text-gray-400">
                        CAMPUS MARKETPLACE / ENQUIRIES
                    </p>

                    <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
                        Buyer Enquiries<span className="text-gray-400">.</span>
                    </h1>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
                        Manage messages from students interested in your products.
                        Respond to buyers and keep track of your conversations.
                    </p>
                </div>
            </section>

            {/* STATISTICS */}
            <section className="mx-auto max-w-350 px-4 py-5 sm:px-8 lg:px-12">

                <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">

                    {[
                        {
                            label: "Total Enquiries",
                            value: totalEnquiries,
                            icon: MessageCircle,
                        },
                        {
                            label: "Unread Messages",
                            value: unreadEnquiries,
                            icon: Mail,
                        },
                        {
                            label: "Pending Requests",
                            value: pendingEnquiries,
                            icon: Clock,
                        },
                        {
                            label: "Accepted Requests",
                            value: acceptedEnquiries,
                            icon: CheckCircle2,
                        },
                    ].map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.label}
                                className="rounded-2xl border border-gray-100 bg-white p-4 sm:p-5"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <p className="text-xs font-semibold text-gray-500">
                                        {item.label}
                                    </p>

                                    <Icon size={19} className="text-gray-400" />
                                </div>

                                <p className="mt-4 text-3xl font-black">
                                    {item.value}
                                </p>
                            </div>
                        );
                    })}

                </div>
            </section>

            {/* MAIN ENQUIRIES */}
            <section className="mx-auto max-w-350 px-4 py-8 sm:px-8 lg:px-12">

                <div className="mb-6">
                    <h2 className="text-xl font-black">All Messages</h2>

                    <p className="mt-1 text-xs text-gray-500">
                        View and manage all buyer enquiries.
                    </p>
                </div>

                {/* SEARCH AND FILTER */}
                <div className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-3 sm:flex-row sm:items-center">

                    <div className="flex min-w-0 flex-1 items-center gap-3 px-2">
                        <Search size={19} className="shrink-0 text-gray-400" />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search buyer, product or message..."
                            className="w-full min-w-0 py-3 text-sm outline-none"
                        />
                    </div>

                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none sm:w-auto"
                    >
                        <option value="All">All Enquiries</option>
                        <option value="Unread">Unread</option>
                        <option value="Read">Read</option>
                        <option value="Pending">Pending</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Rejected">Rejected</option>
                    </select>

                </div>

                {/* ENQUIRY LIST */}
                <div className="mt-5 space-y-4">

                    {filteredEnquiries.length > 0 ? (
                        filteredEnquiries.map((item) => (

                            <article
                                key={item.id}
                                className={`min-w-0 rounded-2xl border bg-white p-4 transition hover:shadow-md sm:p-5 ${item.status === "Unread"
                                        ? "border-gray-300"
                                        : "border-gray-100"
                                    }`}
                            >

                                <div className="flex min-w-0 flex-col gap-4">

                                    {/* BUYER AND MESSAGE */}
                                    <div className="flex min-w-0 items-start gap-3">

                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-100">
                                            <User size={21} />
                                        </div>

                                        <div className="min-w-0 flex-1">

                                            <div className="flex flex-wrap items-center gap-2">
                                                <h3 className="text-sm font-black">
                                                    {item.buyer}
                                                </h3>

                                                {item.status === "Unread" && (
                                                    <span className="rounded-full bg-blue-100 px-2.5 py-1 text-[10px] font-bold text-blue-700">
                                                        New
                                                    </span>
                                                )}
                                            </div>

                                            <p className="mt-1 break-all text-xs text-gray-400">
                                                {item.email}
                                            </p>

                                            <p className="mt-3 wrap-break-word text-sm leading-7 text-gray-600">
                                                {item.message}
                                            </p>

                                            <p className="mt-3 flex items-center gap-1 text-[10px] text-gray-400">
                                                <Clock size={12} />
                                                {item.date}
                                            </p>

                                        </div>

                                    </div>

                                    {/* PRODUCT INFORMATION */}
                                    <div className="flex min-w-0 flex-col gap-3 rounded-xl bg-gray-50 p-3 sm:flex-row sm:items-center">

                                        <img
                                            src={item.image}
                                            alt={item.product}
                                            className="h-20 w-full rounded-lg object-cover sm:h-16 sm:w-20"
                                        />

                                        <div className="min-w-0 flex-1">
                                            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                                                Interested Product
                                            </p>

                                            <h4 className="mt-1 wrap-break-word text-sm font-bold">
                                                {item.product}
                                            </h4>

                                            <p className="mt-1 text-sm font-black">
                                                ₹{item.price.toLocaleString("en-IN")}
                                            </p>
                                        </div>

                                        <span
                                            className={`w-fit shrink-0 rounded-full px-3 py-1.5 text-[10px] font-bold ${item.response === "Pending"
                                                    ? "bg-yellow-100 text-yellow-800"
                                                    : item.response === "Accepted"
                                                        ? "bg-green-100 text-green-800"
                                                        : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {item.response}
                                        </span>

                                    </div>

                                    {/* ACTIONS */}
                                    <div className="flex flex-wrap items-center gap-2 border-t border-gray-100 pt-4">

                                        <button
                                            onClick={() => openEnquiry(item)}
                                            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-black px-3 py-3 text-xs font-bold text-white transition hover:bg-gray-800 sm:flex-none"
                                        >
                                            <Eye size={15} />
                                            View Message
                                        </button>

                                        {item.status === "Unread" && (
                                            <button
                                                onClick={() => markAsRead(item.id)}
                                                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-3 text-xs font-bold hover:bg-gray-100 sm:flex-none"
                                            >
                                                <Check size={15} />
                                                Mark Read
                                            </button>
                                        )}

                                        <button
                                            onClick={() => setDeleteId(item.id)}
                                            aria-label="Delete enquiry"
                                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-red-600 transition hover:border-red-200 hover:bg-red-50"
                                        >
                                            <Trash2 size={16} />
                                        </button>

                                    </div>

                                </div>
                            </article>

                        ))
                    ) : (

                        /* EMPTY STATE */
                        <div className="flex min-h-75 flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white p-6 text-center">

                            <Inbox size={45} className="text-gray-300" />

                            <h3 className="mt-5 text-xl font-black">
                                No Enquiries Found
                            </h3>

                            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                                There are no enquiries matching your search or selected filter.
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

            {/* ENQUIRY DETAILS MODAL */}
            {selectedEnquiry && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">

                    <div className="my-auto w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl sm:p-7">

                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <h2 className="text-xl font-black">
                                    Enquiry Details
                                </h2>

                                <p className="mt-1 text-xs text-gray-500">
                                    Buyer message and product information.
                                </p>
                            </div>

                            <button
                                onClick={() => setSelectedEnquiry(null)}
                                aria-label="Close enquiry details"
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100"
                            >
                                <X size={19} />
                            </button>
                        </div>

                        <div className="mt-6 rounded-xl bg-gray-50 p-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white">
                                    <User size={21} />
                                </div>

                                <div className="min-w-0">
                                    <h3 className="text-sm font-bold">
                                        {selectedEnquiry.buyer}
                                    </h3>

                                    <p className="break-all text-xs text-gray-500">
                                        {selectedEnquiry.email}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 border-t border-gray-200 pt-4">
                                <p className="text-xs font-bold text-gray-400">
                                    MESSAGE
                                </p>

                                <p className="mt-2 wrap-break-word text-sm leading-7 text-gray-700">
                                    {selectedEnquiry.message}
                                </p>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center gap-3 rounded-xl border border-gray-100 p-3">
                            <img
                                src={selectedEnquiry.image}
                                alt={selectedEnquiry.product}
                                className="h-16 w-16 rounded-lg object-cover"
                            />

                            <div className="min-w-0">
                                <p className="text-[10px] font-bold uppercase text-gray-400">
                                    Product
                                </p>

                                <h4 className="mt-1 wrap-break-word text-sm font-bold">
                                    {selectedEnquiry.product}
                                </h4>

                                <p className="mt-1 text-sm font-black">
                                    ₹{selectedEnquiry.price.toLocaleString("en-IN")}
                                </p>
                            </div>
                        </div>

                        <p className="mt-5 text-xs font-semibold text-gray-500">
                            Request Status: {selectedEnquiry.response}
                        </p>

                        {selectedEnquiry.response === "Pending" ? (
                            <div className="mt-6 grid grid-cols-2 gap-3">

                                <button
                                    onClick={() =>
                                        updateResponse(selectedEnquiry.id, "Accepted")
                                    }
                                    className="flex items-center justify-center gap-2 rounded-xl bg-black py-3.5 text-sm font-bold text-white hover:bg-gray-800"
                                >
                                    <CheckCircle2 size={17} />
                                    Accept
                                </button>

                                <button
                                    onClick={() =>
                                        updateResponse(selectedEnquiry.id, "Rejected")
                                    }
                                    className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 py-3.5 text-sm font-bold text-red-600 hover:bg-red-50"
                                >
                                    <XCircle size={17} />
                                    Reject
                                </button>

                            </div>
                        ) : (
                            <button
                                onClick={() => setSelectedEnquiry(null)}
                                className="mt-6 w-full rounded-xl bg-black py-3.5 text-sm font-bold text-white"
                            >
                                Close
                            </button>
                        )}

                    </div>
                </div>
            )}

            {/* DELETE CONFIRMATION */}
            {deleteId !== null && (
                <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 p-4">

                    <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">

                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
                            <Trash2 size={25} />
                        </div>

                        <h2 className="mt-5 text-xl font-black">
                            Delete Enquiry?
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-gray-500">
                            Are you sure you want to delete this enquiry?
                            This action cannot be undone in this demo.
                        </p>

                        <div className="mt-7 flex gap-3">

                            <button
                                onClick={() => setDeleteId(null)}
                                className="flex-1 rounded-xl border border-gray-200 py-3 text-sm font-bold hover:bg-gray-100"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={deleteEnquiry}
                                className="flex-1 rounded-xl bg-red-600 py-3 text-sm font-bold text-white hover:bg-red-700"
                            >
                                Delete
                            </button>

                        </div>
                    </div>
                </div>
            )}

            {/* FOOTER */}
            <footer className="mt-12 border-t border-gray-200 bg-white">
                <div className="mx-auto flex max-w-350 flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:px-8 sm:text-left lg:px-12">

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
