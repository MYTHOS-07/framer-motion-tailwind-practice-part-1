import { Container } from "@/components/container";
import { Heading } from "@/components/heading";
import { LandingBlogs } from "@/components/landing-blogs";
import { Projects } from "@/components/projects";
import { Scales } from "@/components/Scales";
import { Subheading } from "@/components/subheading";
import { Testimonials } from "@/components/testimonials";
import { projects } from "@/constants/projects";

export default function Home() {
  return (
    <div className="flex min-h-screen items-start justify-start">
      <Container className="min-h-screen md:pt-20 md:pb-10">
        <Scales />

        <Heading>Tyler Durden</Heading>

        <Subheading>
          I&apos;m a software engineer with a passion for building scalble and
          efficient system, I&apos;m currently working as software engineer at
          Google
        </Subheading>
        <Projects projects={projects.slice(0, 3)} />
        <LandingBlogs />
        <Testimonials />
      </Container>
    </div>
  );
}
