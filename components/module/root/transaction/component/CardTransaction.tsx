import { useFormatDate, useFormatToRp } from "@/utils/hooks";
import React from "react";

export default function CardTransaction({
  description,
  amount,
  date,
}: {
  description: string;
  amount: number;
  date: string;
}) {
  return (
    <div className="px-3 py-2 border rounded-lg flex items-start justify-between">
      <div className="flex flex-col gap-2">
        <p className="text-[18px] font-semibold">{useFormatToRp(amount)}</p>
        <p className="text-[12px]">{useFormatDate(date)}</p>
      </div>
      <p className="text-[14px]">{description}</p>
    </div>
  );
}
