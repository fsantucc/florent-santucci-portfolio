import * as React from "react";
type Props = React.ImgHTMLAttributes<HTMLImageElement> & {
  priority?: boolean;
  preload?: boolean;
  placeholder?: string;
};
export default function Image({ priority, preload, placeholder, ...rest }: Props) {
  void placeholder;
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...rest} fetchPriority={priority || preload ? "high" : rest.fetchPriority} />;
}

/** Comme next/image : les attributs d'une <img> (ici sans optimisation, l'image d'origine). */
export function getImageProps({ priority, preload, placeholder, ...rest }: Props) {
  void placeholder;
  const src = String(rest.src ?? "");
  return {
    props: {
      ...rest,
      src,
      srcSet: src,
      fetchPriority: priority || preload ? ("high" as const) : rest.fetchPriority,
    },
  };
}
