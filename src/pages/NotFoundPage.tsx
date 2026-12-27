import { paths } from '@/config/site';
import { Seo } from '@/components/common/Seo';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

export default function NotFoundPage() {
  return (
    <>
      <Seo title="Page not found" noIndex />
      <section
        aria-labelledby="not-found-title"
        className="relative flex min-h-[90svh] items-center overflow-hidden pt-24"
      >
        <p
          aria-hidden="true"
          className="font-display-tight pointer-events-none absolute -right-4 bottom-0 select-none text-[clamp(10rem,42vw,34rem)] leading-[0.75] text-outline opacity-20"
        >
          404
        </p>
        <Container className="relative py-20">
          <p className="eyebrow text-accent">Error 404</p>
          <h1 id="not-found-title" className="font-display-tight mt-6 max-w-3xl text-display-xl">
            Missed the rep.
            <span className="block text-mute">This page doesn’t exist.</span>
          </h1>
          <p className="mt-6 max-w-md leading-relaxed text-mute">
            The link may be broken or the page may have moved. Let’s get you back to training.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to={paths.home} size="lg" arrow>
              Back to home
            </ButtonLink>
            <ButtonLink to={paths.programs} size="lg" variant="secondary">
              Explore programs
            </ButtonLink>
            <ButtonLink to={paths.contact} size="lg" variant="ghost">
              Contact us
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
