import * as CommentModel from "./comment";
import { NotFoundError, ValidationError } from "./errors";

export function listComments() {
  return CommentModel.getComments();
}

export function getCommentById(id: string) {
  const comment = CommentModel.getCommentById(id);
  if (!comment) {
    throw new NotFoundError("ไม่พบคอมเมนต์นี้");
  }
  return comment;
}

export function createComment(data: {
  author?: string;
  content?: string;
  postId?: string;
}) {
  if (!data.author?.trim() || !data.content?.trim()) {
    throw new ValidationError("กรุณากรอกข้อมูลให้ครบ");
  }
  return CommentModel.addComment({
    author: data.author.trim(),
    content: data.content.trim(),
    postId: data.postId ?? "general",
  });
}

export function editComment(
  id: string,
  updates: { author?: string; content?: string }
) {
  if (updates.content !== undefined && updates.content.trim() === "") {
    throw new ValidationError("ข้อความคอมเมนต์ห้ามว่าง");
  }
  const updated = CommentModel.updateComment(id, updates);
  if (!updated) {
    throw new NotFoundError("ไม่พบคอมเมนต์นี้");
  }
  return updated;
}

export function removeComment(id: string) {
  const deleted = CommentModel.deleteComment(id);
  if (!deleted) {
    throw new NotFoundError("ไม่พบคอมเมนต์นี้");
  }
  return true;
}
