import { createRoot } from "react-dom/client";
import MyApp from "./ToDoList";

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error('Root element "#root" was not found.');
}

createRoot(rootElement).render(<MyApp />);
