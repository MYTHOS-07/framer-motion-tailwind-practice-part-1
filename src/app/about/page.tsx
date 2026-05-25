import { Collage } from "@/components/collage";
import { Container } from "@/components/container";
import { Heading } from "@/components/heading";
import { Subheading } from "@/components/subheading";
import { TimeLine } from "@/components/timeline";

export default function aboutPage() {
  return (
    <div className="flex min-h-screen items-start justify-start">
      <Container className="min-h-[200vh] p-4 md:pt-20 md:pb-10">
        <Heading>About me</Heading>
        <Subheading>
          I&apos;m a software engineer with a passion for building scalble and
          efficient system, I&apos;m currently working as software engineer at
          Google
        </Subheading>
        <Collage />
        <p className="text-secondary max-w-lg pt-10 text-sm md:text-base">
          Here&apos;s a time line of my life achievements
        </p>
        <TimeLine />
      </Container>
    </div>
  );
}
