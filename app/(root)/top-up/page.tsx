import React from "react";
import type { Metadata } from "next";
import TopUp from "@/components/module/root/top-up";

export const metadata: Metadata = {
  title: "Top Up",
};

export default function page() {
  return (
    <div className="w-full py-5">
      <TopUp />
    </div>
  );
}
