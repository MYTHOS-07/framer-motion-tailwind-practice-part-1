import { getBlogs } from "@/utils/mdx";
import { Link } from "next-view-transitions";
import React from "react";

export const LandingBlogs = async () => {
  const allBlogs = await getBlogs();

  const truncate = (str: string, length: number) => {
    return str.length > length ? str.substring(0, length) + "..." : str;
  };

  return (
    <div className="">
      <p className="text-secondary max-w-lg pt-4 text-sm md:text-sm mb-12">
        I love writing Things down
      </p>

      <div className="flex flex-col gap-4">
        {allBlogs.map((blog, idx) => (
          <Link href={`/blog/${blog.slug}`} key={idx}>
            <div className="flex items-center justify-between">
              <h2 className="text-primary text-base font-bold tracking-tight">
                {blog.frontmatter?.title}
              </h2>
              <p className="text-secondary text-sm">
                {blog.frontmatter?.date &&
                  new Date(blog.frontmatter.date).toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
              </p>
            </div>
            <p className="text-secondary max-w-lg pt-4 text-sm md:text-sm">
              {truncate(blog.frontmatter?.description || "", 100)}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};
