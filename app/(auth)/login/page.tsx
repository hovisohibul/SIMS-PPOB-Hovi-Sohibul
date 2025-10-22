import React from "react";
import type { Metadata } from "next";
import LoginIndex from "@/components/module/auth/login";
// import LoginIndex from "@/component/module/auth/login";

export const metadata: Metadata = {
  title: "SIMS PPOB",
};

function page() {
  return (
    <div className="h-screen w-full">
      <LoginIndex />
    </div>
  );
}

export default page;
