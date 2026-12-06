import { createMessage, listMessages } from "@/lib/messageService";

export async function POST(request: Request) {
  const body = await request.json();
  try {
    const saved = createMessage(body);
    return Response.json({ ok: true, item: saved }, { status: 201 });
  } catch (err) {
    return Response.json({ error: (err as Error).message }, { status: 400 });
  }
}
export async function GET(request: Request) {
  const url = new URL(request.url);
  const search = url.searchParams.get("search") ?? "";
  const all = listMessages();
  const filtered = search
    ? all.filter((m) => m.name.includes(search) || m.message.includes(search))
    : all;
  return Response.json({ messages: filtered });
}
