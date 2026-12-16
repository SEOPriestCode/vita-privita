"use client";

import Link from "next/link";
import { useRegion } from "@/context/RegionContext";

export default function RegionAwareLink({ href, children, className, ...rest }) {
  const { previewPrefix } = useRegion();
  const resolved =
    previewPrefix && href.startsWith("/") && !href.startsWith("/uk")
      ? `${previewPrefix}${href === "/" ? "" : href}` || "/uk"
      : href;

  return (
    <Link href={resolved} className={className} {...rest}>
      {children}
    </Link>
  );
}
