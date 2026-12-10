import * as React from "react";
type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; prefetch?: boolean; scroll?: boolean; replace?: boolean };
export default function Link({ href, prefetch, scroll, replace, ...rest }: Props) {
  void prefetch; void scroll; void replace;
  return <a href={href} {...rest} />;
}
