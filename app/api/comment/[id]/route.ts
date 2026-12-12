import {
  editComment,
  getCommentById,
  removeComment,
} from "@/lib/commentService";
import { withErrorHandling } from "@/lib/withErrorHandling";

type Context = {
  params: Promise<{ id: string }> | { id: string };
};

async function getId(context: Context): Promise<string> {
  const resolved = await context.params;
  return resolved.id;
}

export const GET = withErrorHandling(
  async (_request: Request, context: Context) => {
    const id = await getId(context);
    const comment = getCommentById(id);
    return Response.json({ comment });
  }
);

export const PATCH = withErrorHandling(
  async (request: Request, context: Context) => {
    const id = await getId(context);
    const updates = await request.json();
    const item = editComment(id, updates);
    return Response.json({ ok: true, item });
  }
);

export const DELETE = withErrorHandling(
  async (_request: Request, context: Context) => {
    const id = await getId(context);
    removeComment(id);
    return Response.json({ ok: true }, { status: 200 });
  }
);
