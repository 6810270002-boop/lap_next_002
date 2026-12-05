const favorites: { title: string; tag: string }[] = [];

export async function GET() {
  return Response.json({ favorites });
}

export async function POST(request: Request) {
  const { title, tag } = await request.json();

  if (!title || title.trim().length < 2) {
    return Response.json({ error: 'ชื่อบทความสั้นเกินไป' }, { status: 400 });
  }
  if (!tag || tag.trim().length < 2) {
    return Response.json({ error: 'หมวดหมู่สั้นเกินไป' }, { status: 400 });
  }

  favorites.push({ title, tag });
  return Response.json({ ok: true, favorites });
}
