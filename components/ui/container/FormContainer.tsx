import { cn } from "@/utils/hooks";
import Image from "next/image";
import React from "react";

export default function FormContainer({
  handleSubmit,
  subtitle,
  isTitleImage = false,
  title,
  image,
  isSide,
  sideContent,
  formContent,
}: {
  handleSubmit: any;
  subtitle: string;
  isTitleImage?: boolean;
  title?: string;
  image?: any;
  isSide?: boolean;
  sideContent?: React.ReactNode;
  formContent?: React.ReactNode;
}) {
  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col items-center">
          <div className="flex flex-col gap-7 w-[900px] max-w-full">
            <div className="flex flex-col gap-1">
              <p className="text-[18px]">{subtitle}</p>
              {isTitleImage ? (
                <div className="flex items-center gap-2">
                  {image && (
                    <div className="aspect-square overflow-hidden w-10 h-10 rounded-lg">
                      <Image
                        src={image}
                        alt="image"
                        width={400}
                        height={400}
                        className="size-full"
                      />
                    </div>
                  )}
                  {title && (
                    <p className="text-[14px] font-semibold">{title}</p>
                  )}
                </div>
              ) : (
                <p className="text-[20px] font-semibold">{title}</p>
              )}
            </div>
            <div
              className={cn(isSide && "grid md:grid-cols-2 gap-2 grid-cols-1")}
            >
              {formContent && (
                <div className="flex flex-col gap-4">{formContent}</div>
              )}
              {isSide && sideContent && (
                <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-2">
                  {sideContent}
                </div>
              )}
            </div>
          </div>
        </div>
      </form>
    </>
  );
}
