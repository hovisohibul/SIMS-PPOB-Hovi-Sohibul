"use client";
import React from "react";
import Navbar from "../navbar";

function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full relative">
      <Navbar />
      {children}
    </div>
  );
}

export default UserLayout;
