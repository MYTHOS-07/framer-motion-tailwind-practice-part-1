import { Container } from "@/components/container";

export default function aboutPage() {
  return (
    <div className="flex min-h-screen items-start justify-start">
      <Container className="min-h-[200vh] p-4 md:pt-20 md:pb-10">
        <h1 className="text-primary text-2xl font-bold tracking-tight md:text-4xl">
          About me
        </h1>
        <p className="text-secondary max-w-lg pt-10 text-sm md:text-base">
          I&apos;m a software engineer with a passion for building scalble and
          efficient system, I&apos;m currently working as software engineer at
          Google
        </p>
      </Container>
    </div>
  );
}
