"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/lib/authContext";
import { useCart } from "@/lib/cartContext";
import CartDrawer from "./Cartdrawer";

const navLinks = [
  { href: "/ItemsSelling", label: "🛍️ Shop" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 px-6 h-15 flex items-center justify-between">
        <Link href="/ItemsSeling" className="font-semibold text-lg text-gray-900 no-underline">
          Shoppe.
        </Link>

        <div className="flex items-center gap-1">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-xs font-medium px-4 py-2 rounded-md transition-colors ${
                pathname === href
                  ? "bg-gray-900 text-white"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <span className="text-xs text-gray-400">Hi, {user.name || user.email}</span>
              <button
                onClick={logout}
                className="text-xs font-medium px-4 py-2 border border-gray-200 rounded-md text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className={`text-xs font-medium px-4 py-2 border rounded-md transition-colors ${
                  pathname === "/login"
                    ? "bg-gray-900 text-white border-gray-900"
                    : "border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                Log in
              </Link>
              <Link
                href="/register"
                className={`text-xs font-medium px-4 py-2 rounded-md transition-colors ${
                  pathname === "/register"
                    ? "bg-gray-700 text-white"
                    : "bg-gray-900 text-white hover:bg-gray-700"
                }`}
              >
                Register
              </Link>
            </>
          )}
          <button
            onClick={() => setCartOpen(true)}
            className="flex items-center gap-1.5 text-xs font-medium px-4 py-2 border border-gray-200 rounded-md bg-white text-gray-900 hover:bg-gray-50 transition-colors"
          >
            🛒 Cart
            {cartCount > 0 && (
              <span className="bg-gray-900 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {cartOpen && <CartDrawer onClose={() => setCartOpen(false)} />}
    </>
  );
}