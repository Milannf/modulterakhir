"use client";

import Link from "next/link";
import { useCart } from "@/lib/cartContext";
import { useAuth } from "@/lib/authContext";
import { fmt, itemEmoji } from "@/lib/api";

interface Props {
  onClose: () => void;
}

export default function CartDrawer({ onClose }: Props) {
  const { cart, removeFromCart, cartTotal } = useCart();
  const { user } = useAuth();

  return (
    <div
      className="fixed inset-0 z-50 bg-black/25 flex justify-end"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-96 max-w-[95vw] bg-white h-full flex flex-col border-l border-gray-100">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <span className="font-semibold text-sm text-gray-900">Your cart ({cart.length})</span>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-md text-gray-400 hover:bg-gray-50 transition-colors text-lg"
          >
            ×
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <p className="text-center text-sm text-gray-400 py-10">
              Nothing here yet — go add some items!
            </p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0">
                <div className="w-11 h-11 bg-gray-50 rounded-lg flex items-center justify-center text-xl flex-shrink-0">
                  {itemEmoji(item.id)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{item.name}</p>
                  <p className="text-xs text-gray-400">{fmt(item.price)} × {item.qty}</p>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-gray-300 hover:text-red-400 text-sm transition-colors px-1"
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="px-6 py-5 border-t border-gray-100">
            <div className="flex justify-between text-sm font-semibold text-gray-900 mb-4">
              <span>Total</span>
              <span>{fmt(cartTotal)}</span>
            </div>
            <Link
              href={user ? "/payment" : "/login"}
              onClick={onClose}
              className="block w-full text-center py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-700 transition-colors"
            >
              {user ? "Proceed to payment →" : "Sign in to checkout →"}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}