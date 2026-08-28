import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60dvh] flex-col items-start justify-center gap-6 pt-[calc(var(--header-height)+6rem)] pb-24">
      <span className="type-label text-accent">Error 404</span>
      <h1 className="type-h1 max-w-xl text-text">
        This page isn&rsquo;t in the collection.
      </h1>
      <p className="type-body max-w-md text-muted">
        The page you were looking for has moved or never existed. The collections are a
        good place to pick the thread back up.
      </p>
      <div className="flex flex-wrap gap-4">
        <Button href="/" variant="primary">
          Return Home
        </Button>
        <Button href="/collections" variant="secondary">
          View Collections
        </Button>
      </div>
    </Container>
  );
}
