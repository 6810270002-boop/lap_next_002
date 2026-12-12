import {
  editComment,
  getCommentById,
  removeComment,
} from "@/lib/commentService";
import { withErrorHandling } from "@/lib/withErrorHandling";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export const GET = withErrorHandling(
  async (_request: Request, context: RouteContext) => {
    const { id } = await context.params;
    const comment = getCommentById(id);
    return Response.json({ comment });
  }
);

export const PATCH = withErrorHandling(
  async (request: Request, context: RouteContext) => {
    const { id } = await context.params;
    const updates = await request.json();
    const item = editComment(id, updates);
    return Response.json({ ok: true, item });
  }
);

export const DELETE = withErrorHandling(
  async (_request: Request, context: RouteContext) => {
    const { id } = await context.params;
    removeComment(id);
    return Response.json({ ok: true }, { status: 200 });
  }
);
