"use client";

import { createContext, useState, useContext, useEffect } from "react";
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

const DOMAIN_HOSTS = {
  "vitaprivita.com.ng": "NG",
  "www.vitaprivita.com.ng": "NG",
  "vitaprivita.co.uk": "UK",
  "www.vitaprivita.co.uk": "UK",
};

export function RegionProvider({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const urlRegion = pathname && pathname.startsWith("/uk") ? "UK" : null;
  const [prefRegion, setPrefRegion] = useState("NG");

  const host = typeof window !== "undefined" ? window.location.hostname : "";
  const domainRegion = DOMAIN_HOSTS[host] || null;

  useEffect(() => {
    if (domainRegion) {
      localStorage.setItem("vp_region", domainRegion);
      if (domainRegion === "UK" && pathname && !pathname.startsWith("/uk")) {
        const target = pathname === "/" ? "/uk" : `/uk${pathname}`;
        router.replace(target);
        return;
      }
      if (domainRegion === "NG" && pathname && pathname.startsWith("/uk")) {
        const base = pathname.slice(3) || "/";
        router.replace(base);
        return;
      }
    }
    if (urlRegion) {
      localStorage.setItem("vp_region", "UK");
      return;
    }
    const saved = localStorage.getItem("vp_region");
    if (saved === "UK") {
      const target = pathname === "/" ? "/uk" : `/uk${pathname}`;
      router.replace(target);
    }
  }, [urlRegion, domainRegion, pathname, router]);

  const region = domainRegion || urlRegion || prefRegion;

  const changeRegion = (newRegion) => {
    localStorage.setItem("vp_region", newRegion);
    setPrefRegion(newRegion);
    const path = pathname || "/";
    const base = path.startsWith("/uk") ? path.slice(3) || "/" : path;
    const target =
      newRegion === "UK" ? (base === "/" ? "/uk" : `/uk${base}`) : base;
    const expectedHost =
      newRegion === "UK" ? "vitaprivita.co.uk" : "vitaprivita.com.ng";
    if (host !== expectedHost) {
      window.location.href = `${REGION_DOMAINS[newRegion]}${target}`;
      return;
    }
    if (target !== path) {
      router.push(target);
    }
  };

  return (
    <RegionContext.Provider value={{ region, changeRegion, ...contentMap[region] }}>
      {children}
    </RegionContext.Provider>
  );
}

export function useRegion() {
  return useContext(RegionContext);
}
