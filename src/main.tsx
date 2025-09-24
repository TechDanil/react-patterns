import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Todos } from "./structural-patterns/facade/src/components/todos/todos";

createRoot(document.getElementById("root")!).render(<StrictMode><Todos /></StrictMode>);
