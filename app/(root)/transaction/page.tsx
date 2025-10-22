import React from "react";
import type { Metadata } from "next";
import Transaction from "@/components/module/root/transaction";

export const metadata: Metadata = {
  title: "Transaction",
};

export default function page() {
  return (
    <div className="w-full py-5">
      <Transaction />
    </div>
  );
}
