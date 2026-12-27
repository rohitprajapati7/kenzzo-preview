import { isRouteErrorResponse, useRouteError } from 'react-router';
import { RotateCcw } from 'lucide-react';
import { paths } from '@/config/site';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

/** Branded fallback for unexpected errors (render errors, failed chunk loads). */
export function RouteError() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  if (import.meta.env.DEV) console.error(error);

  return (
    <main id="main" className="flex min-h-svh items-center bg-ink-950 text-bone">
      <title>Something went wrong</title>
      <Container size="narrow" className="py-24">
        <p className="eyebrow text-accent">{notFound ? 'Error 404' : 'Unexpected error'}</p>
        <h1 className="font-display-tight mt-5 text-display-lg">
          {notFound ? 'Page not found.' : 'Something went wrong.'}
        </h1>
        <p className="mt-6 max-w-md leading-relaxed text-mute">
          {notFound
            ? 'The page you are looking for does not exist.'
            : 'Please try again. If the problem continues, refresh the page or come back later.'}
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button onClick={() => window.location.reload()} icon={<RotateCcw aria-hidden="true" className="size-4" />}>
            Reload page
          </Button>
          <ButtonLink to={paths.home} variant="secondary" reloadDocument>
            Go to home
          </ButtonLink>
        </div>
      </Container>
    </main>
  );
}
