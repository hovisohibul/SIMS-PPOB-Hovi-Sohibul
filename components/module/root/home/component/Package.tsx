import { useAllService } from "@/data/service";
import { setIsLoading } from "@/store/loadingSlice";
import { setService } from "@/store/serviceSlice";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { useDispatch } from "react-redux";

export default function Package() {
  const { serviceItems } = useAllService();
  const dispatch = useDispatch();

  const goToRoute = (amount: number, name: string, icon: string) => {
    dispatch(setIsLoading({ isLoading: true }));
    dispatch(
      setService({
        amount,
        name,
        icon,
      }),
    );
  };

  return (
    <div className="flex justify-center flex-wrap gap-4">
      {serviceItems?.map((item, idx) => (
        <Link
          key={idx}
          href={`./service/${item?.service_code}`}
          className="flex flex-col items-center gap-1"
          onClick={() =>
            goToRoute(
              item?.service_tariff,
              item?.service_name,
              item?.service_icon,
            )
          }
        >
          <div className="aspect-square overflow-hidden w-[70px] h-[70px] rounded-lg">
            <Image
              src={item?.service_icon}
              alt={item?.service_code}
              width={600}
              height={600}
              className="size-full"
            />
          </div>
          <p className="text-[12px]">{item?.service_name}</p>
        </Link>
      ))}
    </div>
  );
}
