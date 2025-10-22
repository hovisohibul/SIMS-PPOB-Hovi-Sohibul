"use client";
import { Logo } from "@/utils/image";
import Image from "next/image";
import React from "react";
import NavbarBody from "./NavbarBody";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setIsLoading } from "@/store/loadingSlice";

export default function Navbar() {
  const { push } = useRouter();
  const dispatch = useDispatch();
  return (
    <div className="py-4 px-3 flex items-center justify-between sticky top-0 left-0 shadow-md z-20 bg-white">
      <div className="md:ml-[200px]">
        <div
          className="w-8 h-8 overflow-hidden rounded-full cursor-pointer"
          onClick={() => {
            push("/");
            dispatch(setIsLoading({ isLoading: true }));
          }}
        >
          <Image
            src={Logo}
            alt="logo-icon"
            width={200}
            height={200}
            className="size-full"
          />
        </div>
      </div>
      <NavbarBody />
    </div>
  );
}
