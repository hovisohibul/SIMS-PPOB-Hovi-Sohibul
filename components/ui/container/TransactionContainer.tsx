import React from "react";
import Button from "../button/Button";

export default function TransactionContainer({
  title,
  content,
  handleClick,
  isFetch,
}: {
  title: string;
  content?: React.ReactNode;
  handleClick: VoidFunction;
  isFetch?: boolean;
}) {
  return (
    <div className="flex flex-col w-[890px] max-w-full gap-3">
      <p className="text-[14px] font-semibold">{title}</p>
      {content && <div className="flex flex-col gap-4">{content}</div>}
      <div className="flex items-center justify-center">
        <Button
          className="bg-transparent text-red-500 font-medium"
          onClick={handleClick}
        >
          {isFetch ? "Loading..." : "Show More"}
        </Button>
      </div>
    </div>
  );
}
