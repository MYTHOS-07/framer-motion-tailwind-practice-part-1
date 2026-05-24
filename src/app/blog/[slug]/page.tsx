import type { Metadata } from "next";
import { Container } from "@/components/container";
import Image from "next/image";
import { getBlogFrontMatterBySlug, getSingleBlog } from "@/utils/mdx";
import { redirect } from "next/navigation";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const blog = await getBlogFrontMatterBySlug(slug);

  if (!blog) {
    return {
      title: "Blog Not Found",
      description: "The blog could not be found.",
    };
  }

  return {
    title: blog.frontmatter.title,
    description: blog.frontmatter.description,
  };
}

export default async function SingleBlogPage({ params }: Props) {
  const { slug } = await params;

  const blog = await getSingleBlog(slug);

  if (!blog) {
    redirect("/blog");
  }

  const { content, frontmatter } = blog;

  return (
    <div className="flex min-h-screen items-start justify-start">
      <Container className="min-h-screen p-4 md:pt-20 md:pb-10">
        <article className="prose dark:prose-invert mx-auto">
          <header className="not-prose mb-10 space-y-4">
            <p className="text-sm text-neutral-500">{frontmatter.date}</p>

            <h1 className="text-3xl font-bold tracking-tight text-neutral-900 md:text-5xl dark:text-white">
              {frontmatter.title}
            </h1>

            <p className="max-w-2xl text-base text-neutral-600 md:text-lg dark:text-neutral-400">
              {frontmatter.description}
            </p>

            {frontmatter.image && (
              <Image
                src={frontmatter.image}
                alt={frontmatter.title}
                width={1200}
                height={675}
                priority
                className="h-auto w-full rounded-2xl border border-neutral-200 object-cover dark:border-neutral-800"
              />
            )}
          </header>

          {content}
        </article>
      </Container>
    </div>
  );
}
