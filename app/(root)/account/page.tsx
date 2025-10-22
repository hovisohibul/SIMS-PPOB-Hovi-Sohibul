import React from "react";
import type { Metadata } from "next";
import Account from "@/components/module/root/profile";

export const metadata: Metadata = {
  title: "Account",
};

export default function page() {
  return (
    <div className="w-full py-5">
      <Account />
    </div>
  );
}
