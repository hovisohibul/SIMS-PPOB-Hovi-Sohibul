import { useBalance } from "@/data/balance";
import { Background } from "@/utils/image";
import Image from "next/image";
import React, { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

export default function SaldoCard() {
  const [isShow, setIsShow] = useState<boolean>(false);
  const { balanceItems } = useBalance();

  return (
    <div className="relative">
      <div className="z-[2] md:w-[500px] md:h-[150px] w-full h-[150px]">
        <Image
          src={Background}
          alt="background"
          width={400}
          height={400}
          className="size-full"
        />
      </div>
      <div className="absolute top-4 left-4 z-[3] flex flex-col gap-3">
        <p className="text-white">Saldo anda</p>
        <p className="text-[28px] font-semibold text-white">
          Rp {isShow ? balanceItems?.balance : "•••••••"}
        </p>
        <div className="text-white flex items-center gap-1">
          <p>Lihat Saldo</p>
          <div>
            {isShow ? (
              <FiEye
                className="text-white font-semibold cursor-pointer"
                onClick={() => setIsShow(false)}
              />
            ) : (
              <FiEyeOff
                className="text-white font-semibold cursor-pointer"
                onClick={() => setIsShow(true)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
