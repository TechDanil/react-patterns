import type { FunctionComponent } from "react";
import type { Comment as CommentContent } from "../../shared/types/comment.type";
import { Comment } from "../comment/comment";

type Props = {
  comments: CommentContent[];
};

export const Comments: FunctionComponent<Props> = (props) => {
  const { comments } = props;

  return (
    <ul>
      {comments.map((comment) => (
        <Comment key={comment.id} comment={comment} />
      ))}
    </ul>
  );
};
