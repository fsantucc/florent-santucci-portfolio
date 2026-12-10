import { renderToString } from "react-dom/server";
import { motionFlagScript } from "@/components/layout/SiteShell";
import { previewRoutes } from "./routes";

export function renderAll() {
  return previewRoutes.map((route) => {
    (globalThis as unknown as { __PATH__: string }).__PATH__ = route.path;
    const html = renderToString(route.element());
    return {
      path: route.path,
      lang: route.locale === "fr" ? "fr-CH" : "en",
      title: `Preview ${route.path}`,
      html,
      motionScript: motionFlagScript,
    };
  });
}
