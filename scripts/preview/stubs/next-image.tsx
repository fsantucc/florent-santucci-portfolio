import * as React from "react";
type Props = React.ImgHTMLAttributes<HTMLImageElement> & { priority?: boolean; placeholder?: string };
export default function Image({ priority, placeholder, ...rest }: Props) {
  void placeholder;
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...rest} fetchPriority={priority ? "high" : undefined} />;
}
