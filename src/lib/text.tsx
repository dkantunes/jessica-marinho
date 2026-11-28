import { Fragment, type ReactNode } from "react";

/** Evita que "E-commerce" quebre no hífen em telas estreitas. */
export function keepTogether(text: string): ReactNode {
  const parts = text.split(/(e-commerce)/i);
  if (parts.length === 1) return text;
  return parts.map((part, index) =>
    /^e-commerce$/i.test(part) ? (
      <span key={index} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}
