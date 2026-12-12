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

export function RegionProvider({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const urlRegion = pathname && pathname.startsWith("/uk") ? "UK" : null;
  const [prefRegion, setPrefRegion] = useState("NG");

  useEffect(() => {
    if (urlRegion) {
      localStorage.setItem("vp_region", "UK");
      return;
    }
    const saved = localStorage.getItem("vp_region");
    if (saved === "UK") {
      const target = pathname === "/" ? "/uk" : `/uk${pathname}`;
      router.replace(target);
    }
  }, [urlRegion, pathname, router]);

  const region = urlRegion || prefRegion;

  const changeRegion = (newRegion) => {
    localStorage.setItem("vp_region", newRegion);
    setPrefRegion(newRegion);
    const path = pathname || "/";
    const base = path.startsWith("/uk") ? path.slice(3) || "/" : path;
    const target =
      newRegion === "UK" ? (base === "/" ? "/uk" : `/uk${base}`) : base;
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
