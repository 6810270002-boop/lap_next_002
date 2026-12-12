export type CommentItem = {
  id: string;
  author: string;
  content: string;
  postId: string;
  createdAt: string;
};

const comments: CommentItem[] = [
  {
    id: "1",
    author: "Alice",
    content: "บทความดีมาก",
    postId: "general",
    createdAt: new Date().toISOString(),
  },
];

export function getComments() {
  return comments;
}

export function getCommentById(id: string) {
  return comments.find((c) => c.id === id) ?? null;
}

export function addComment(data: {
  author: string;
  content: string;
  postId: string;
}) {
  const newItem: CommentItem = {
    id: String(Date.now()),
    author: data.author,
    content: data.content,
    postId: data.postId,
    createdAt: new Date().toISOString(),
  };
  comments.push(newItem);
  return newItem;
}

export function updateComment(
  id: string,
  updates: Partial<Pick<CommentItem, "author" | "content" | "postId">>
) {
  const index = comments.findIndex((c) => c.id === id);
  if (index === -1) return null;
  comments[index] = {
    ...comments[index],
    ...updates,
  };
  return comments[index];
}

export function deleteComment(id: string) {
  const index = comments.findIndex((c) => c.id === id);
  if (index === -1) return false;
  comments.splice(index, 1);
  return true;
}

