import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Comments } from "./structural-patterns/composite/src/components/comments/comments";
import { comments } from "./structural-patterns/composite/src/shared/mocks/comments.mock";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Comments comments={comments} />
  </StrictMode>,
);
