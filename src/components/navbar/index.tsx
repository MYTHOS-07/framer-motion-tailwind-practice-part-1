"use client";

import React, { useState } from "react";
import { Container } from "../container";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { Link } from "next-view-transitions";

type Navitems = {
  title: string;
  href: string;
};

export const NavBar = () => {
  const navItems: Navitems[] = [
    {
      title: "About",
      href: "/about",
    },
    {
      title: "Project",
      href: "/projects",
    },
    {
      title: "Contact",
      href: "/contact",
    },
    {
      title: "Blog",
      href: "/blog",
    },
  ];

  const [hovered, setHovered] = useState<null | number>(null);
  const { scrollY } = useScroll();

  const [scrolled, setScrolled] = useState<boolean>(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 20) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  });

  return (
    <Container className="relative">
      <motion.nav
        animate={{
          boxShadow: scrolled ? "var(--shadow-aceternity)" : "none",
          scale: scrolled ? 0.9 : 1,
          y: scrolled ? 10 : 0,
        }}
        transition={{
          duration: 0.25,
          ease: "linear",
        }}
        className="fixed inset-x-0 top-0 z-50 mx-auto flex max-w-4xl items-center justify-between rounded-full bg-white px-4 py-2 dark:bg-neutral-900"
      >
        <Link href={"/"}>
          <Image
            src={"/avatar.webp"}
            height={100}
            width={100}
            alt="image"
            className="h-10 w-10 rounded-full"
          />
        </Link>
        <div className="flex items-center">
          {navItems.map((item, idx) => (
            <Link
              className="relative px-2 py-1 text-sm"
              key={idx}
              href={item.href}
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
            >
              {hovered === idx && (
                <motion.span
                  layoutId="hovered-span"
                  className="absolute inset-0 h-full w-full rounded-md bg-neutral-100 dark:bg-neutral-800"
                />
              )}
              <span className="relative z-10"> {item.title}</span>
            </Link>
          ))}
        </div>
      </motion.nav>
    </Container>
  );
};
