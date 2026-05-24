import { Container } from "@/components/container";
import {  getBlogs } from "@/utils/mdx";
import type { Metadata } from "next";
import { Link } from "next-view-transitions";

export const metadata: Metadata = {
  title: "All blogs",
  description: "All blogs",
};

export default async function BlogsPage() {
  const allBlogs = await getBlogs();

  const truncate = (str: string, length: number) => {
    return str.length > length ? str.substring(0, length) + "..." : str;
  };

  return (
    <div className="flex min-h-screen items-start justify-start">
      <Container className="min-h-[200vh] px-10 md:pt-20 md:pb-10">
        <h1 className="text-primary text-2xl font-bold tracking-tight md:text-4xl">
          All blogs
        </h1>
        <p className="text-secondary max-w-lg pt-4 text-sm md:text-sm">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Autem cumque
          accusantium, vel pariatur repudiandae expedita neque? Vero enim
          dignissimos fugiat earum explicabo? Unde, iste. Deserunt voluptas
          consectetur voluptate quas porro!
        </p>
        <div className="flex flex-col gap-4 py-10">
          {allBlogs.map((blog, idx) => (
            <Link href={`/blog/${blog.slug}`} key={idx}>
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
              <p className="text-secondary max-w-lg pt-2 text-sm md:text-sm">
                {truncate(blog.frontmatter?.description || "", 100)}
              </p>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
