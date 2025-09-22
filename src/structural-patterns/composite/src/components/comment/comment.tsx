import type { FunctionComponent } from "react";
import type { Comment as CommentContent } from "../../shared/types/comment.type";

type Props = {
  comment: CommentContent;
};

export const Comment: FunctionComponent<Props> = (props) => {
  const { comment } = props;

  return (
    <li>
      <p>{comment.text}</p>
      {comment.replies && comment.replies.length > 0 && (
        <ul>
          {comment.replies.map((reply, index) => (
            <Comment key={index} comment={reply} />
          ))}
        </ul>
      )}
    </li>
  );
};
