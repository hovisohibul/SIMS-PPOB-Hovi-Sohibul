"use client";
import ProfileSaldo from "@/components/ui/saldo-card/ProfileSaldo";
import React from "react";
import Package from "./component/Package";
import Slider from "./component/Slider";

export default function HomeIndex() {
  return (
    <div className="w-full flex flex-col gap-6">
      <ProfileSaldo />
      <Package />
      <Slider />
    </div>
  );
}
