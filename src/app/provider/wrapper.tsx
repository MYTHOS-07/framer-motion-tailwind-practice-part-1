import { NavBar } from "@/components/navbar";
import React from "react";

export const Wrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <NavBar />
      {children}
    </>
  );
};
