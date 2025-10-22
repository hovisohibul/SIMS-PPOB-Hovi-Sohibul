import { navbarItems } from "@/content";
import { setIsLoading } from "@/store/loadingSlice";
import { cn } from "@/utils/hooks";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { useDispatch } from "react-redux";

export default function NavbarBody() {
  const pathname = usePathname();
  const dispatch = useDispatch();

  return (
    <div className="flex items-center gap-5 md:mr-[200px]">
      {navbarItems.map((item, idx) => {
        const isActive =
          pathname === item.link || pathname.startsWith(item.link);
        return (
          <Link
            href={item.link}
            key={idx}
            className={cn(
              "cursor-pointer hover:text-red-500 font-semibold",
              isActive && "text-red-500",
            )}
            onClick={() => dispatch(setIsLoading({ isLoading: true }))}
          >
            {item.title}
          </Link>
        );
      })}
    </div>
  );
}
