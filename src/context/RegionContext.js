"use client";

import { createContext, useContext } from "react";
import { usePathname, useRouter } from "next/navigation";
import * as ngContent from "@/data/ng/content";
import * as ukContent from "@/data/uk/content";

const RegionContext = createContext();

const contentMap = {
  NG: ngContent,
  UK: ukContent,
};

const REGION_DOMAINS = {
  NG: "https://vitaprivita.com.ng",
  UK: "https://vitaprivita.co.uk",
};

const PROD_HOSTS = new Set([
  "vitaprivita.com.ng",
  "www.vitaprivita.com.ng",
  "vitaprivita.co.uk",
  "www.vitaprivita.co.uk",
]);

export function RegionProvider({
  children,
  initialRegion = "NG",
  initialPreviewPrefix = "",
}) {
  const pathname = usePathname() || "/";
  const router = useRouter();

  const isLocalUkPath = pathname === "/uk" || pathname.startsWith("/uk/");
  const region = isLocalUkPath ? "UK" : initialRegion;
  const previewPrefix = isLocalUkPath ? "/uk" : initialPreviewPrefix;

  const basePath = isLocalUkPath
    ? pathname.slice(3) || "/"
    : pathname;

  const changeRegion = (newRegion) => {
    if (newRegion === region) return;

    const host =
      typeof window !== "undefined" ? window.location.hostname.toLowerCase() : "";

    if (PROD_HOSTS.has(host)) {
      const targetUrl = `${REGION_DOMAINS[newRegion]}${basePath === "/" ? "" : basePath}`;
      window.location.href = targetUrl;
      return;
    }

    // Localhost / preview environment: toggle /uk prefix via router
    const targetPath =
      newRegion === "UK"
        ? basePath === "/"
          ? "/uk"
          : `/uk${basePath}`
        : basePath;
    router.push(targetPath);
  };

  return (
    <RegionContext.Provider
      value={{
        region,
        previewPrefix,
        changeRegion,
        ...contentMap[region],
      }}
    >
      {children}
    </RegionContext.Provider>
  );
}

export function useRegion() {
  return useContext(RegionContext);
}
