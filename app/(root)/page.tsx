import React from "react";
import type { Metadata } from "next";
import HomeIndex from "@/components/module/root/home";

export const metadata: Metadata = {
  title: "Home",
};

function page() {
  return (
    <div className="w-full py-5">
      <HomeIndex />
    </div>
  );
}

export default page;
