import { Login, Logo } from "@/utils/image";
import Image from "next/image";
import React from "react";
import Button from "../button/Button";

export default function AuthContainer({
  children,
  handleSubmit,
  title,
  textSubmit,
  textContent,
}: {
  children: React.ReactNode;
  handleSubmit: any;
  title: string;
  textSubmit: string;
  textContent?: React.ReactNode;
}) {
  return (
    <div className="flex">
      <div className="flex flex-col justify-center items-center md:w-1/2 w-full min-h-screen">
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-2">
                <div className="overflow-hidden w-8 h-8 rounded-full">
                  <Image
                    src={Logo}
                    alt="icon"
                    width={300}
                    height={300}
                    className="size-full"
                  />
                </div>
                <p>SIMS PPOB</p>
              </div>
              <p className="text-[20px] leading-[18px]">{title}</p>
            </div>
            {children}
            <Button
              className="py-2 w-full rounded-lg text-center bg-red-500 text-white"
              type="submit"
            >
              {textSubmit}
            </Button>
            {textContent && <div className="text-center">{textContent}</div>}
          </div>
        </form>
      </div>
      <div className="min-h-screen overflow-hidden w-1/2 md:block hidden">
        <div className="h-screen">
          <Image
            src={Login}
            alt=""
            width={400}
            height={400}
            className="size-full"
          />
        </div>
      </div>
    </div>
  );
}
