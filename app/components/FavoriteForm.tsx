'use client';

import { useState } from 'react';

export default function FavoriteForm() {
  const [title, setTitle] = useState('');
  const [tag, setTag] = useState('');
  const [error, setError] = useState('');
  const [items, setItems] = useState<{ title: string; tag: string }[]>([]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (title.trim().length < 2) return setError('กรอกชื่อบทความอย่างน้อย 2 ตัวอักษร');
    if (tag.trim().length < 2) return setError('กรอกหมวดหมู่อย่างน้อย 2 ตัวอักษร');
    setError('');

    const res = await fetch('/api/favorites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, tag }),
    });
    const data = await res.json();
    if (!res.ok) return setError(data.error);

    setItems(data.favorites);
    setTitle('');
    setTag('');
  }

  return (
    <div className="border p-4 rounded mt-4">
      <h2 className="font-bold mb-2">บันทึกรายการโปรด</h2>
      <form onSubmit={handleSubmit} className="space-y-2 max-w-sm">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="ชื่อบทความ"
          className="border p-2 w-full rounded"
        />
        <input
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          placeholder="หมวดหมู่ (เช่น React, Next.js)"
          className="border p-2 w-full rounded"
        />
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          บันทึก
        </button>
      </form>
      <ul className="mt-3 text-sm">
        {items.map((x, i) => (
          <li key={i}>★ {x.title} ({x.tag})</li>
        ))}
      </ul>
    </div>
  );
}
