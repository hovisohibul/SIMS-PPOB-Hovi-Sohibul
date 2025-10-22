import React from "react";

export default function Loading3() {
  return (
    <div className="fixed inset-0 z-[50] w-full h-screen flex justify-center items-center bg-neutral-400/55">
      <span className="loader"></span>
    </div>
  );
}
