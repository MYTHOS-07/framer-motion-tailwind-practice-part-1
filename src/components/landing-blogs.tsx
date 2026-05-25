import { getBlogs } from "@/utils/mdx";
import { Link } from "next-view-transitions";
import React from "react";
import { SectionHeading } from "./section-heading";
import { MotionDiv } from "./motion-div";

export const LandingBlogs = async () => {
  const allBlogs = await getBlogs();

  const truncate = (str: string, length: number) => {
    return str.length > length ? str.substring(0, length) + "..." : str;
  };

  return (
    <div className=" ">
      <SectionHeading delay={0.2} className="p-4">
        I love writing Things down
      </SectionHeading>

      <div className="flex flex-col gap-4">
        {allBlogs.map((blog, idx) => (
          <MotionDiv
            key={idx}
            initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
          >
            <Link href={`/blog/${blog.slug}`}>
              <div className="flex items-center justify-between">
                <h2 className="text-primary text-base font-bold tracking-tight">
                  {blog.frontmatter?.title}
                </h2>
                <p className="text-secondary text-sm">
                  {blog.frontmatter?.date &&
                    new Date(blog.frontmatter.date).toLocaleDateString(
                      "en-US",
                      {
                        weekday: "long",
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      },
                    )}
                </p>
              </div>
              <p className="text-secondary max-w-lg pt-4 text-sm md:text-sm">
                {truncate(blog.frontmatter?.description || "", 100)}
              </p>
            </Link>
          </MotionDiv>
        ))}
      </div>
    </div>
  );
};
