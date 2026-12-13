"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function RegionAwareLink({ href, children, className, ...rest }) {
  const pathname = usePathname();
  const isUK = pathname?.startsWith("/uk");
  const resolved =
    isUK && href.startsWith("/") && !href.startsWith("/uk")
      ? `/uk${href === "/" ? "" : href}` || "/uk"
      : href;

  return (
    <Link href={resolved} className={className} {...rest}>
      {children}
    </Link>
  );
}
