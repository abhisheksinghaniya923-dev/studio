import type { SVGProps } from "react";

export default function AppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <title>CryptoTrack Pro Icon</title>
      <path d="M12 2a10 10 0 1 0 10 10" />
      <path d="M12 18a6 6 0 1 0 0-12" />
      <path d="m9 15 3-3 3 3" />
      <path d="m9 9 3 3 3-3" />
    </svg>
  );
}
