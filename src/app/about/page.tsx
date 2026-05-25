import { Collage } from "@/components/collage";
import { Container } from "@/components/container";
import { Heading } from "@/components/heading";
import { Scales } from "@/components/Scales";
import { SectionHeading } from "@/components/section-heading";
import { Subheading } from "@/components/subheading";
import { TimeLine } from "@/components/timeline";

export default function aboutPage() {
  return (
    <div className="flex min-h-screen items-start justify-start">
      <Container className="min-h-screen md:pt-20 md:pb-10">
        <Scales />
        <Heading>About me</Heading>
        <Subheading>
          I&apos;m a software engineer with a passion for building scalble and
          efficient system, I&apos;m currently working as software engineer at
          Google
        </Subheading>
        <Collage />
        <SectionHeading className="text-secondary max-w-lg pt-10 text-sm md:text-base">
          Here&apos;s a time line of my life achievements
        </SectionHeading>
        <TimeLine />
      </Container>
    </div>
  );
}
