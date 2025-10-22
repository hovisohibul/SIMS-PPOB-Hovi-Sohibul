import React from "react";
import type { Metadata } from "next";
import SignUp from "@/components/module/auth/sign-up";

export const metadata: Metadata = {
  title: "SIMS PPOB",
};

function page() {
  return (
    <div className="h-screen w-full">
      <SignUp />
    </div>
  );
}

export default page;
