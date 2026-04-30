"use client";

import { useEffect, useState } from "react";
import { api, fmt, itemEmoji } from "@/lib/api";
import { useCart } from "@/lib/cartContext";
import { Item } from "@/lib/types";

export default function ItemsSelingPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { cart, addToCart, changeQty } = useCart();

  useEffect(() => {
    api<Item[]>("/items")
      .then(setItems)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const getQty = (id: number) => cart.find((c) => c.id === id)?.qty ?? 0;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900 mb-1">Our Products</h1>
        <p className="text-sm text-gray-400">
          {loading ? "Loading…" : `${items.length} items available`}
        </p>
      </div>

      {error && (
        <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3 mb-6">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="border border-gray-100 rounded-2xl overflow-hidden animate-pulse">
                <div className="bg-gray-100 aspect-video w-full" />
                <div className="p-4 space-y-2">
                  <div className="h-3.5 bg-gray-100 rounded w-2/3" />
                  <div className="h-3.5 bg-gray-100 rounded w-5/6" />
                  <div className="h-3.5 bg-gray-100 rounded w-1/3" />
                </div>
              </div>
            ))
          : items.map((item) => {
              const qty = getQty(item.id);
              return (
                <div
                  key={item.id}
                  className="border border-gray-100 rounded-2xl overflow-hidden bg-white flex flex-col hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
                >
                  <div className="aspect-video w-full bg-gray-50 flex items-center justify-center text-4xl border-b border-gray-100">
                    {itemEmoji(item.id)}
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <p className="font-semibold text-sm text-gray-900 mb-1">{item.name}</p>
                    <p className="text-xs text-gray-400 leading-relaxed flex-1 mb-3">
                      {item.description || "No description available."}
                    </p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-base text-gray-900">{fmt(item.price)}</p>
                        <p className="text-xs text-gray-400">Stock: {item.stock ?? "—"}</p>
                      </div>
                      {qty === 0 ? (
                        <button
                          disabled={item.stock === 0}
                          onClick={() => addToCart(item)}
                          className="px-3 py-1.5 bg-gray-900 text-white text-xs font-medium rounded-md hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                        >
                          {item.stock === 0 ? "Out of stock" : "+ Add"}
                        </button>
                      ) : (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => changeQty(item.id, -1)}
                            className="w-7 h-7 border border-gray-200 rounded-md text-sm flex items-center justify-center hover:bg-gray-50 transition-colors"
                          >
                            −
                          </button>
                          <span className="text-sm font-medium w-4 text-center">{qty}</span>
                          <button
                            onClick={() => changeQty(item.id, +1)}
                            className="w-7 h-7 border border-gray-200 rounded-md text-sm flex items-center justify-center hover:bg-gray-50 transition-colors"
                          >
                            +
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
      </div>
    </div>
  );
}