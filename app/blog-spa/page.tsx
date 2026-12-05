"use client"; // ← บรรทัดแรกเสมอ
import { useState, useEffect, Suspense } from "react";
import type { ExternalItem } from "@/lib/external";
import { useRouter, useSearchParams } from "next/navigation";
import FavoriteForm from "../components/FavoriteForm";


function BlogSpaContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedId = searchParams.get("item");
  // อ่านค่าเริ่มต้นจาก URL (?source=news)
  const initialSource =
    searchParams.get("source") === "news" ? "news" : "products";
  function selectSource(s: "products" | "news") {
    setSource(s);
    router.replace(`/blog-spa?source=${s}`); // ← ไม่ reload
  }
  const [items, setItems] = useState<ExternalItem[]>([]);
  const [query, setQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<ExternalItem | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState("");

  const [source, setSource] = useState<"products" | "news">("products");
  useEffect(() => {
    setIsLoading(true);
    setError("");

    fetch(`/api/aggregate?source=${source}`)
      .then((r) => {
        if (!r.ok) {
          throw new Error("ไม่สามารถโหลดข้อมูลได้");
        }
        return r.json();
      })
      .then((data: { external: ExternalItem[]; error?: string }) => {
        if (data.error) {
          setError("ขออภัย ไม่สามารถโหลดข้อมูลได้ในขณะนี้");
        }
        setItems(data.external);
      })
      .catch(() => {
        setError("เกิดข้อผิดพลาดในการเชื่อมต่อ กรุณาลองใหม่อีกครั้ง");
        setItems([]);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [source]); // ← ทํางานใหม่ทุกครั้งที่ source เปลี่ยน
  {
    /* ปุ่ม Tab — วางเหนือ items grid */
  }
  const filteredItems = items.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      (item.subtitle ?? "").toLowerCase().includes(query.toLowerCase()),
  );
  useEffect(() => {
    if (selectedId) {
      const found = items.find((item) => item.id === selectedId);

      if (found) {
        setSelectedItem(found);
      }
    } else {
      setSelectedItem(null);
    }
  }, [selectedId, items]);
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold text-blue-900 mb-6">
        🧩 Blog Aggregator (SPA)
      </h1>
      <input
        type="text"
        placeholder="ค้นหาสินค้าหรือข่าว..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full p-3 mb-6 border rounded-lg"
      />
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => selectSource("products")}
          className={`px-4 py-1.5 rounded border ${
            source === "products"
              ? "bg-blue-600 text-white border-blue-600"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
          }`}
        >
          Products
        </button>
        <button
          onClick={() => selectSource("news")}
          className={`px-4 py-1.5 rounded border ${
            source === "news"
              ? "bg-blue-600 text-white border-blue-600"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
          }`}
        >
          News
        </button>
      </div>

      {isLoading ? (
         <p className="text-gray-400">กําลังโหลด...</p>
      ) : error ? (
        <p className="text-red-500">โหลดข้อมูลไม่สําเร็จ</p>
       
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {filteredItems.length === 0 && (
            <p className="text-gray-500">ไม่พบข้อมูลที่ค้นหา</p>
          )}
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                setSelectedItem(item);
                router.push(`/blog-spa?source=${source}&item=${item.id}`);
              }}
              className="p-4 bg-white rounded-lg border cursor-pointer hover:bg-blue-50"
            >
              <h2 className="font-bold text-blue-800">{item.title}</h2>
              <p className="text-gray-500 text-sm">{item.subtitle}</p>
            </div>
          ))}
        </div>
      )}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-xl max-w-md w-full">
            <h2 className="text-xl font-bold text-blue-900 mb-3">
              รายละเอียดสินค้า
            </h2>

            <h3 className="font-bold mb-2">{selectedItem.title}</h3>

            <p className="text-gray-600 mb-5">{selectedItem.subtitle}</p>

            <button
              onClick={() => {
                setSelectedItem(null);
                router.replace(`/blog-spa?source=${source}`);
              }}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg"
            >
              ปิดหน้าต่าง
            </button>
          </div>
        </div>
      )}
      <FavoriteForm />
    </main>
  );
}
export default function BlogSpaPage() {
  return (
    <Suspense fallback={<p className="p-8 text-gray-400">กำลังโหลด...</p>}>
      <BlogSpaContent />
    </Suspense>
  );
}
