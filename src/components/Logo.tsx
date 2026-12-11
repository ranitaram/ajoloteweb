import Image from "next/image";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Ajoloteweb"
      className={`inline-block ${className}`}
    >
      <Image
        src="/image/ajoloteweb-logo.svg"
        alt=""
        width={84}
        height={57}
        priority
        className="logo-light h-12 w-auto sm:h-14"
      />
      <Image
        src="/image/ajoloteweb-logo-light.svg"
        alt=""
        width={84}
        height={57}
        priority
        className="logo-dark h-12 w-auto sm:h-14"
      />
    </span>
  );
}
