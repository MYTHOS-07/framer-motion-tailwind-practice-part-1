"use client";
import { MotionProps, motion } from "framer-motion";
import React from "react";

export const MotionDiv = ({
  children,
  ...props
}: MotionProps & { children?: React.ReactNode }) => {
  return <motion.div {...props}>{children}</motion.div>;
};
