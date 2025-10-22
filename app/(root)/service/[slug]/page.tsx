import React from "react";
import type { Metadata } from "next";
import Service from "@/components/module/root/service";

export const metadata: Metadata = {
  title: "Service",
};

export default async function page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <div className="w-full py-5">
      <Service slug={slug} />
    </div>
  );
}
