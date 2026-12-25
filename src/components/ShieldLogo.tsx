import type { SVGProps } from 'react';

export function ShieldLogo({ className = 'h-8 w-8', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        fill="#415F91"
        d="M12,2 L3,6 L3,12 C3,17 7,21 12,23 C17,21 21,17 21,12 L21,6 Z"
      />
      <path
        fill="#FFFFFF"
        d="M7,11 L10,14 L17,7 L19,9 L10,18 L5,13 Z"
      />
    </svg>
  );
}
