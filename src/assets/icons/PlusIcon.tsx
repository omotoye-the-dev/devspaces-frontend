import type { JSX, SVGProps } from "react";

export function PlusIcon(props: SVGProps<SVGSVGElement>): JSX.Element {
  return (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
  );
}
