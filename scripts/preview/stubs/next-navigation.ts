export function usePathname(): string {
  if (typeof window !== "undefined") return window.location.pathname.replace(/\/index\.html$/, "").replace(/\/$/, "") || "/";
  return (globalThis as unknown as { __PATH__: string }).__PATH__;
}
export function useRouter() { return { push: (u: string) => { window.location.href = u; }, refresh() {} }; }
export function notFound(): never { throw new Error("notFound"); }
