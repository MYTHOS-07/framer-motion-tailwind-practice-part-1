import React from "react";
import { Container } from "./container";
import { Link } from "next-view-transitions";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
} from "@tabler/icons-react";

export const Footer = () => {
  return (
    <Container className="flex justify-between border-t border-neutral-100 py-3 px-6">
      <p className="text-xs text-neutral-500">Built with love by Manu Arora</p>
      <div className="flex items-center justify-center gap-4">
        <Link href="https://x.com/mannupaaji">
          <IconBrandX className="size-4 text-neutral-500 hover:text-neutral-700" />
        </Link>
        <Link href="https://linkedin.com/in/manuarora28">
          <IconBrandLinkedin className="size-4 text-neutral-500 hover:text-neutral-700" />
        </Link>
        <Link href="https://github.com/manuarora700">
          <IconBrandGithub className="size-4 text-neutral-500 hover:text-neutral-700" />
        </Link>
      </div>
    </Container>
  );
};
