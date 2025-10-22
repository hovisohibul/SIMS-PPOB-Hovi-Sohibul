"use client";
import React, { useEffect, useRef } from "react";
import Loading3 from "../loading";
import { useDispatch, useSelector } from "react-redux";
import { usePathname } from "next/navigation";
import { setIsLoading } from "@/store/loadingSlice";
import { IRootState } from "@/store";

export default function GlobalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoading } = useSelector((state: IRootState) => state.loadingSlice);
  const dispatch = useDispatch();
  const pathname = usePathname();
  const prevPathname = useRef<string | null>(null);

  useEffect(() => {
    // Jika pertama kali render atau path tetap sama → matikan loading
    if (prevPathname.current === null || prevPathname.current === pathname) {
      dispatch(setIsLoading({ isLoading: false }));
    } else {
      // Jika path berubah, update path dan matikan loading setelah selesai transisi
      dispatch(setIsLoading({ isLoading: false }));
    }

    // Update path sebelumnya setiap kali efek dijalankan
    prevPathname.current = pathname;
  }, [pathname, dispatch]);

  return (
    <>
      {isLoading && <Loading3 />}
      {children}
    </>
  );
}
