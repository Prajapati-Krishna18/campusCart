
"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Bike,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  Gamepad2,
  Headphones,
  Heart,
  Laptop,
  Menu,
  Package,
  Recycle,
  Search,
  ShieldCheck,
  ShoppingCart,
  Sofa,
  Users,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import NavbarAuth from "@/components/NavbarAuth";
import { useAuth } from "@/hooks/useAuth";
import { useFavorites } from "@/hooks/useFavorites";
import type { Product } from "@/types/product";

const categories = [
  { name: "Books", icon: BookOpen, count: "120+ items" },
  { name: "Laptops", icon: Laptop, count: "45+ items" },
  { name: "Accessories", icon: Headphones, count: "80+ items" },
  { name: "Furniture", icon: Sofa, count: "35+ items" },
  { name: "Stationery", icon: BookOpen, count: "60+ items" },
  { name: "Gaming", icon: Gamepad2, count: "25+ items" },
  { name: "Bikes", icon: Bike, count: "18+ items" },
];

const steps = [
  {
    number: "01",
    title: "List Your Item",
    description: "Add photos, details, condition and your expected price.",
    icon: ShoppingCart,
  },
  {
    number: "02",
    title: "Discover & Explore",
    description: "Browse listings and find exactly what you need.",
    icon: Search,
  },
  {
    number: "03",
    title: "Connect with Seller",
    description: "Send an enquiry and discuss the product details.",
    icon: Users,
  },
  {
    number: "04",
    title: "Complete the Deal",
    description: "Meet on campus and exchange your item safely.",
    icon: CheckCircle2,
  },
];

const benefits = [
  {
    icon: BookOpen,
    title: "Student Focused",
    description: "Built around everyday campus needs.",
  },
  {
    icon: Recycle,
    title: "Reuse & Reduce",
    description: "Give pre-loved items a second life.",
  },
  {
    icon: CircleDollarSign,
    title: "Save More Money",
    description: "Affordable prices for student budgets.",
  },
];

function SectionHeading({
  title,
  link,
  href,
}: {
  title: string;
  link?: string;
  href?: string;
}) {
  return (
    <div className="mb-7 flex items-center justify-between gap-4">
      <h2 className="text-2xl font-black tracking-tight text-black sm:text-3xl">
        {title}
      </h2>

      {link && (
        <Link
          href={href || "/products"}
          className="group flex shrink-0 items-center gap-2 text-sm font-bold text-black transition hover:gap-3"
        >
          {link}
          <ArrowRight size={17} />
        </Link>
      )}
    </div>
  );
}

export default function Home() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const { user } = useAuth();
  const { favoriteIds: favorites, toggleFavorite } = useFavorites();
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  useEffect(() => {
    async function fetchLatestProducts() {
      try {
        const response = await fetch("/api/products");
        if (response.ok) {
          const data = await response.json();
          setProducts((data.products || []).slice(0, 4));
        }
      } catch {
        // Keep empty list if request fails
      } finally {
        setLoadingProducts(false);
      }
    }

    fetchLatestProducts();
  }, []);

  return (
    <main className="min-h-screen overflow-x-clip bg-white text-black">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white">
              <ShoppingCart size={22} />
            </div>
            <span className="text-2xl font-black tracking-tight">
              CampusCart<span className="text-gray-400">.</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-9 md:flex">
            <Link href="/" className="text-sm font-bold hover:text-gray-500">
              Home
            </Link>
            <Link
              href="/products"
              className="text-sm font-medium text-gray-600 hover:text-black"
            >
              Explore
            </Link>
            <Link
              href="/sell"
              className="text-sm font-medium text-gray-600 hover:text-black"
            >
              Sell
            </Link>
            <Link
              href="/dashboard"
              className="text-sm font-medium text-gray-600 hover:text-black"
            >
              Dashboard
            </Link>
            <a
              href="#about"
              className="text-sm font-medium text-gray-600 hover:text-black"
            >
              About
            </a>
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <Link href="/favorites" aria-label="View favorites">
              <Heart size={22} />
            </Link>
            <NavbarAuth />
            <Link
              href="/sell"
              className="flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-bold text-white transition hover:bg-gray-800"
            >
              <span className="text-lg">+</span>
              Sell Item
            </Link>
          </div>

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="rounded-lg p-2 hover:bg-gray-100 md:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenu ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        {mobileMenu && (
          <nav className="border-t border-gray-100 bg-white px-6 py-5 md:hidden">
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
                className="block border-b border-gray-100 py-3 font-semibold"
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

      {/* HERO SECTION */}
      <section className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-8 lg:px-12 lg:py-24">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2 text-xs font-bold text-gray-700 sm:text-sm">
            <Recycle size={16} />
            Student Second-Hand Marketplace
          </div>

          <h1 className="max-w-[650px] text-5xl font-black leading-[1.08] tracking-[-2.5px] sm:text-6xl lg:text-[68px]">
            Buy & Sell
            <br />
            Pre-loved Items
            <br />
            <span className="text-gray-400">Within Your Campus.</span>
          </h1>

          <p className="mt-7 max-w-[520px] text-base leading-8 text-gray-500 sm:text-lg">
            A student-friendly marketplace to buy, sell, and exchange used
            books, gadgets, furniture, and more at the best price.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="flex items-center gap-3 rounded-xl bg-black px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-gray-800"
            >
              Explore Items
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/sell"
              className="rounded-xl border border-black px-7 py-4 text-sm font-bold transition hover:bg-black hover:text-white"
            >
              Sell Your Item
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4 text-sm font-medium text-gray-600">
            <div className="flex items-center gap-2">
              <ShieldCheck size={21} className="text-black" />
              Safe & Simple
            </div>
            <div className="flex items-center gap-2">
              <Zap size={21} className="text-black" />
              Quick Listings
            </div>
            <div className="flex items-center gap-2">
              <Users size={21} className="text-black" />
              Student Friendly
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[600px]">
          <div className="absolute right-0 top-10 h-[340px] w-[75%] rotate-3 rounded-[50px] bg-gray-100 sm:h-[420px]" />

          <div className="relative z-10 h-[350px] overflow-hidden rounded-[40px] bg-gray-100 sm:h-[450px]">
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=90"
              alt="Students enjoying campus life"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            <div className="absolute bottom-7 left-7 rounded-2xl bg-white px-5 py-3 shadow-xl">
              <p className="text-xs font-medium text-gray-500">
                Your campus marketplace
              </p>
              <p className="text-lg font-black">Buy Smart. Sell Easy.</p>
            </div>
          </div>

          <div className="absolute -left-5 top-12 z-20 rounded-2xl bg-white px-5 py-4 shadow-xl sm:-left-12">
            <div className="flex items-center gap-3">
              <BookOpen size={25} />
              <div>
                <p className="text-sm font-bold">Books</p>
                <p className="text-xs text-gray-500">From ₹99</p>
              </div>
            </div>
          </div>

          <div className="absolute -right-2 top-1/2 z-20 rounded-2xl bg-white px-5 py-4 shadow-xl sm:-right-8">
            <div className="flex items-center gap-3">
              <Laptop size={25} />
              <div>
                <p className="text-sm font-bold">Gadgets</p>
                <p className="text-xs text-gray-500">Student deals</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 lg:px-12">
        <SectionHeading title="Browse by Category" link="View All" />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                href={`/products?category=${encodeURIComponent(category.name)}`}
                key={category.name}
                className="group rounded-2xl border border-gray-100 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:border-black hover:shadow-lg"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 transition group-hover:bg-black group-hover:text-white">
                  <Icon size={27} />
                </div>
                <h3 className="mt-4 text-sm font-bold">{category.name}</h3>
                <p className="mt-1 text-[11px] text-gray-400">
                  {category.count}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section
        id="about"
        className="mx-auto max-w-[1400px] px-5 py-10 sm:px-8 lg:px-12"
      >
        <div className="grid gap-8 rounded-[28px] bg-black p-8 text-white md:grid-cols-4 md:items-center md:p-10">
          <div>
            <p className="text-sm font-medium text-gray-400">THE CAMPUSCART WAY</p>
            <h2 className="mt-3 text-3xl font-black leading-tight">
              Why Choose
              <br />
              CampusCart?
            </h2>
          </div>

          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="border-t border-white/20 pt-6 md:border-l md:border-t-0 md:pl-7 md:pt-0"
              >
                <Icon size={30} className="mb-4" />
                <h3 className="text-lg font-bold">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-400">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* LATEST LISTINGS */}
      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12">
        <SectionHeading
          title="Latest Listings"
          link="View All Items"
          href="/products"
        />

        {loadingProducts ? (
          <div className="flex min-h-[220px] items-center justify-center rounded-2xl border border-gray-100 bg-white">
            <p className="text-sm font-semibold text-gray-500">
              Loading latest listings...
            </p>
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <div
                key={product._id}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden bg-gray-100">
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

                  <span
                    className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${product.status === "Available"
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
                      user ? "Add to favorites" : "Log in to add favorites"
                    }
                    aria-label="Add to favorites"
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
                  >
                    <Heart
                      size={19}
                      fill={favorites.includes(product._id) ? "black" : "none"}
                      className={
                        favorites.includes(product._id)
                          ? "text-black"
                          : "text-gray-700"
                      }
                    />
                  </button>
                </div>

                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    {product.category} · {product.condition}
                  </p>

                  <h3 className="mt-2 line-clamp-1 text-base font-bold">
                    {product.title}
                  </h3>

                  <p className="mt-3 text-xl font-black">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                    <span className="text-xs text-gray-500">
                      Campus location
                    </span>
                    <Link
                      href={`/products/${product._id}`}
                      className="flex items-center gap-1 text-xs font-bold"
                    >
                      View Details
                      <ChevronRight size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white p-6 text-center">
            <p className="text-sm font-semibold text-gray-500">
              No products listed yet. Be the first to sell an item!
            </p>
            <Link
              href="/sell"
              className="mt-4 rounded-xl bg-black px-5 py-3 text-xs font-bold text-white hover:bg-gray-800"
            >
              + Sell Item
            </Link>
          </div>
        )}
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12">
        <div className="rounded-[30px] bg-gray-50 px-6 py-12 sm:px-10">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[3px] text-gray-400">
              SIMPLE PROCESS
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              How CampusCart Works
            </h2>
            <p className="mt-3 text-sm text-gray-500">
              Buy or sell used items in just four simple steps.
            </p>
          </div>

          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div key={step.number} className="text-center">
                  <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-black text-white">
                    <Icon size={29} />
                  </div>

                  <p className="mt-5 text-xs font-bold tracking-widest text-gray-400">
                    STEP {step.number}
                  </p>

                  <h3 className="mt-2 text-lg font-black">{step.title}</h3>

                  <p className="mx-auto mt-2 max-w-[230px] text-sm leading-6 text-gray-500">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* POPULAR CATEGORIES */}
      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12">
        <SectionHeading title="Popular Categories" link="Explore More" />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {[
            {
              name: "Books",
              image:
                "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&q=80",
            },
            {
              name: "Laptops",
              image:
                "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80",
            },
            {
              name: "Accessories",
              image:
                "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
            },
            {
              name: "Furniture",
              image:
                "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&q=80",
            },
            {
              name: "Gaming",
              image:
                "https://images.unsplash.com/photo-1593118247619-e2d6f056869e?w=600&q=80",
            },
          ].map((category) => (
            <Link
              href={`/products?category=${encodeURIComponent(category.name)}`}
              key={category.name}
              className="group relative h-48 overflow-hidden rounded-2xl bg-gray-100 sm:h-56"
            >
              <img
                src={category.image}
                alt={category.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold">
                {category.name}
                <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* SELL CTA */}
      <section className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-[30px] bg-black px-7 py-12 text-white sm:px-14 lg:py-16">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -right-10 -top-20 h-60 w-60 rounded-full border border-white/10" />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                <ShoppingCart size={30} />
              </div>
              <p className="text-xs font-bold uppercase tracking-[3px] text-gray-400">
                GIVE YOUR ITEMS A NEW HOME
              </p>
              <h2 className="mt-3 max-w-[650px] text-3xl font-black sm:text-5xl">
                Have Something to Sell?
              </h2>
              <p className="mt-4 max-w-[500px] text-sm leading-7 text-gray-400 sm:text-base">
                Turn your unused books, gadgets and other essentials into
                someone else&apos;s next favourite find.
              </p>
            </div>

            <Link
              href="/sell"
              className="flex shrink-0 items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-black text-black transition hover:-translate-y-1 hover:bg-gray-200"
            >
              + Sell Your Item
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* NEWSLETTER / COMMUNITY */}
      <section className="mx-auto max-w-[1400px] px-5 pb-16 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-gray-200 p-8 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="text-2xl font-black">
              Be part of the CampusCart community.
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Discover affordable finds and give your unused items a second life.
            </p>
          </div>
          <Link
            href="/products"
            className="flex shrink-0 items-center gap-2 rounded-xl bg-black px-6 py-4 text-sm font-bold text-white hover:bg-gray-800"
          >
            Start Exploring
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-100 bg-white">
        <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 lg:px-12">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <Link href="/" className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
                  <ShoppingCart size={20} />
                </div>
                <span className="text-xl font-black">CampusCart.</span>
              </Link>

              <p className="mt-5 max-w-[260px] text-sm leading-7 text-gray-500">
                Your campus marketplace. Buy smarter, sell easier, and make
                student life more affordable.
              </p>
            </div>

            <div>
              <h3 className="font-black">Explore</h3>
              <div className="mt-5 space-y-3 text-sm text-gray-500">
                <Link href="/products" className="block hover:text-black">
                  All Products
                </Link>
                <Link href="/products" className="block hover:text-black">
                  Categories
                </Link>
                <Link href="/products" className="block hover:text-black">
                  Latest Listings
                </Link>
              </div>
            </div>

            <div>
              <h3 className="font-black">Marketplace</h3>
              <div className="mt-5 space-y-3 text-sm text-gray-500">
                <Link href="/sell" className="block hover:text-black">
                  Sell an Item
                </Link>
                <Link href="/dashboard" className="block hover:text-black">
                  Seller Dashboard
                </Link>
                <Link href="/favorites" className="block hover:text-black">
                  Favorites
                </Link>
              </div>
            </div>

            <div>
              <h3 className="font-black">Our Mission</h3>
              <p className="mt-5 text-sm leading-7 text-gray-500">
                Making campus communities more connected through affordable
                buying, selling and reusing.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-gray-100 pt-7 text-xs text-gray-400 sm:flex-row">
            <p>© 2026 CampusCart. All rights reserved.</p>
            <p>Made for students, by students.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
