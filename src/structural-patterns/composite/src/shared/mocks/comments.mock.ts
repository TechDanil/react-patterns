import type { Comment } from "../types/comment.type";

export const comments: Comment[] = [
  {
    id: 1,
    text: "This is the first comment",
    replies: [
      { id: 2, text: "Reply to first comment" },
      {
        id: 3,
        text: "Another reply with nested replies",
        replies: [{ id: 4, text: "Deep nested reply" }],
      },
    ],
  },
  { id: 5, text: "Second top-level comment" },
];
