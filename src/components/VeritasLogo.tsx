import Image from "next/image";

/** Full horizontal logo — shield + VERITAS CONSULTANCY wordmark */
export default function VeritasLogo({ className }: { className?: string }) {
  return (
    <Image
      src="/veritas-logo-full.svg"
      alt="Veritas Consultancy"
      width={238}
      height={98}
      className={className ?? "h-10 w-auto object-contain"}
      priority
    />
  );
}

/** Shield icon only — for favicons, compact placements */
export function VeritasLogoIcon({ className }: { className?: string }) {
  return (
    <Image
      src="/veritas-logo-icon.svg"
      alt="Veritas Consultancy"
      width={84}
      height={98}
      className={className ?? "h-10 w-auto object-contain"}
      priority
    />
  );
}
