import { Profile } from "@/utils/image";
import Image from "next/image";
import React from "react";
import SaldoCard from "./SaldoCard";
import { useProfile } from "@/data/auth";

export default function ProfileSaldo() {
  const { profileItems } = useProfile();
  return (
    <div className="flex md:justify-center md:items-center md:flex-row flex-col md:gap-[230px] gap-6">
      <div className="flex flex-col gap-4">
        <div className="w-[50px] h-[50px] overflow-hidden rounded-full">
          <Image
            src={profileItems?.profile_image || Profile}
            alt="profile"
            width={300}
            height={300}
            className="size-full"
          />
        </div>
        <div className="flex flex-col ">
          <p className="text-[18px]">Selamat Datang,</p>
          <p className="text-[20px] font-semibold">
            {profileItems?.first_name} {profileItems?.last_name}
          </p>
        </div>
      </div>
      <SaldoCard />
    </div>
  );
}
