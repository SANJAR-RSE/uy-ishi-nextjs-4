"use client";

import axios from "axios";
import React, { useEffect, useState } from "react";

const API = "https://69e36cd23327837a155321b1.mockapi.io/api/api";
const APIp = "https://6a1b0844bc2f94475492f063.mockapi.io/product";

type Product = {
  id: number;
  name: string;
  price: string;
};

function Home() {
  const [data, setData] = useState<Product[]>([]);
  const [datapost, setdatapost] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchProducts() {
    try {
      const res = await axios.get<Product[]>(API);
      setData(res.data);
    } finally {
      setLoading(false);
    }
  }

  async function fetchaddpro() {
    const res = await axios.get<Product[]>(APIp);
    setdatapost(res.data);
  }

  async function deleteProduct(id: number) {
    await axios.delete(`${API}/${id}`);
    setData((prev) => prev.filter((p) => p.id !== id));
  }

  async function deleteaddpro(id: any) {
    await axios.delete(`${APIp}/${id}`);
    setdatapost((prev) => prev.filter((p) => p.id));
  }

  async function addproduct(id: number) {
    const product = data.find((p) => p.id === id);
    if (!product) return;

    await axios.post(APIp, {
      id: product.id,
      name: product.name,
      price: product.price,
    });
  }

  useEffect(() => {
    (fetchProducts(), fetchaddpro());
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-neutral-400 animate-pulse"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    );

  return (
    <main className="max-w-7xl ml-27  px-6 py-12 font-sans">
      <header className="flex items-baseline justify-between border-b border-neutral-200 pb-4 mb-8">
        <h1 className="text-2xl font-medium text-neutral-900">Mahsulotlar</h1>
        <span className="text-sm text-neutral-400 font-mono">
          {" "}
          {data.length} ta mahsulot
        </span>
      </header>
      <input
        className="w-full mb-10 h-10 rounded-2xl border"
        placeholder="   search product"
        type="text"
      />

      <h1 className="text-lg font-medium mb-4">Qo'shilgan Mahsulotlar</h1>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-3 mb-10">
        {datapost.map((product) => (
          <div
            key={product.id}
            className="border border-neutral-200 rounded-xl p-5 flex flex-col gap-2 hover:border-neutral-300 transition-colors"
          >
            <span className="font-mono text-xs text-neutral-400">
              #{product.id}
            </span>
            <span className="text-[15px] font-medium text-neutral-900">
              {product.name}
            </span>
            <div className="flex items-baseline gap-1 mt-auto">
              <span className="font-mono text-xl font-medium">
                {Number(product.price).toFixed(2)}
              </span>
              <span className="text-sm text-neutral-400">USD</span>
              <button
                onClick={() => deleteaddpro(product.id)}
                className="mt-3 w-full py-2 text-sm text-red-500 border border-red-200 rounded-lg
                  hover:bg-red-50 transition-colors flex items-center justify-center gap-1.5"
              >
                🗑 O'chirish
              </button>
            </div>
          </div>
        ))}
      </div>

      <hr />

      {data.length === 0 ? (
        <p className="text-center text-neutral-400 py-16">Mahsulotlar yo'q</p>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-3 mt-15">
          {data.map((product) => (
            <div
              key={product.id}
              className="border border-neutral-200 rounded-xl p-5 flex flex-col gap-2 hover:border-neutral-300 transition-colors"
            >
              <span className="font-mono text-xs text-neutral-400">
                #{product.id}
              </span>
              <span className="text-[15px] font-medium text-neutral-900">
                {product.name}
              </span>
              <div className="flex items-baseline gap-1 mt-auto">
                <span className="font-mono text-xl font-medium">
                  {Number(product.price).toFixed(2)}
                </span>
                <span className="text-sm text-neutral-400">USD</span>
              </div>
              <button
                onClick={() => deleteProduct(product.id)}
                className="mt-3 w-full py-2 text-sm text-red-500 border border-red-200 rounded-lg
                  hover:bg-red-50 transition-colors flex items-center justify-center gap-1.5"
              >
                🗑 O'chirish
              </button>
              <button
                onClick={() => addproduct(product.id)}
                className="border border-[#9ab6ed] text-[#9ab6ed] rounded-2xl hover:bg-[#d7e2f9] duration-300 ease-out "
              >
                +
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default Home;
