import { hydrateRoot } from "react-dom/client";
import { previewRoutes } from "./routes";

const path = (window as unknown as { __ROUTE__: string }).__ROUTE__;
const route = previewRoutes.find((r) => r.path === path);
const root = document.getElementById("root");
if (route && root) {
  hydrateRoot(root, route.element(), {
    onRecoverableError: (error) => console.error("[hydration]", error),
  });
}
