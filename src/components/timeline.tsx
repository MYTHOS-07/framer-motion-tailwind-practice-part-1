"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { IconCircleCheckFilled } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

type Data = {
  title: string;
  content: {
    title: string;
    description: string | React.ReactNode;
  }[];
};

export const TimeLine: React.FC = () => {
  const data: Data[] = [
    {
      title: "2025",
      content: [
        {
          title: "Reached $20k MRR with my VSCode fork",
          description: "Reached $20k MRR with my VSCode fork",
        },
      ],
    },
    {
      title: "2024",
      content: [
        {
          title: "Launched the first public beta",
          description: "Launched the first public beta",
        },
      ],
    },
    {
      title: "2023",
      content: [
        {
          title: "Built the MVP in a weekend",
          description: "Built the MVP in a weekend",
        },
      ],
    },
    {
      title: "2022",
      content: [
        {
          title: "Started the project with a small prototype",
          description: "Started the project with a small prototype",
        },
      ],
    },
    {
      title: "2021",
      content: [
        {
          title: "Learned Framer Motion and React animation patterns",
          description: "Learned Framer Motion and React animation patterns",
        },
      ],
    },
    {
      title: "2020",
      content: [
        {
          title: "Explored product ideas and validated the concept",
          description: "Explored product ideas and validated the concept",
        },
      ],
    },
  ];

  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });

  return (
    <div ref={ref} className="py-10">
      {data.map((year, index) => (
        <div key={year.title} className="mb-4">
          <motion.h2
            animate={{
              filter: isInView ? "blur(0px)" : "blur(10px)",
              opacity: isInView ? 1 : 0,
            }}
            transition={{
              ease: "easeInOut",
              duration: 0.3,
              delay: 0.1 * index,
            }}
            className="font-bold text-black px-2 py-0.5 rounded-md shadow-aceternity mb-2 w-fit"
          >
            {year.title}
          </motion.h2>

          <div className="flex flex-col gap-4">
            {year.content.map((item, idx) => (
              <div key={item.title} className="pl-4">
                <Step isInView={isInView} idx={idx}>
                  <motion.h3
                    animate={{
                      opacity: isInView ? 1 : 0,
                      y: isInView ? 0 : -10,
                    }}
                    transition={{
                      ease: "easeInOut",
                      duration: 0.3,
                      delay: 0.2 * idx,
                    }}
                    className="text-neutral-600"
                  >
                    {item.title}
                  </motion.h3>
                </Step>
                {item.description && (
                  <motion.p
                    animate={{
                      opacity: isInView ? 1 : 0,
                      y: isInView ? 0 : -10,
                    }}
                    transition={{
                      ease: "easeInOut",
                      duration: 0.3,
                      delay: 0.3 * idx,
                    }}
                    className="pt-1 pl-4 text-sm text-neutral-400"
                  >
                    {item.description}
                  </motion.p>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const Step = ({
  children,
  className,
  isInView,
  idx,
}: {
  children?: React.ReactNode;
  className?: string;
  isInView?: boolean;
  idx?: number;
}) => {
  return (
    <motion.div
      animate={{
        opacity: isInView ? 1 : 0,
        y: isInView ? 0 : -10,
      }}
      className={cn("flex items-center gap-2", className)}
    >
      <IconCircleCheckFilled className="mt-1 h-4 w-4 text-neutral-500" />
      {children}
    </motion.div>
  );
};
