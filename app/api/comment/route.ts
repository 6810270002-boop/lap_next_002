import {
  createComment,
  listComments,
} from "@/lib/commentService";
import { withErrorHandling } from "@/lib/withErrorHandling";

export const GET = withErrorHandling(async (request: Request) => {
  const url = new URL(request.url);
  const search = (url.searchParams.get("search") ?? "").trim();
  const all = listComments();

  const comments = search
    ? all.filter(
        (c) =>
          c.author?.includes(search) || c.content?.includes(search)
      )
    : all;

  return Response.json({ comments });
});

export const POST = withErrorHandling(async (request: Request) => {
  const body = await request.json();
  const item = createComment(body);
  return Response.json({ ok: true, item }, { status: 201 });
});
