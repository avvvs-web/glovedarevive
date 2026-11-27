import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="on-ink grid min-h-dvh place-items-center px-6 text-center">
      <div className="grid justify-items-center gap-6">
        <h1 className="text-on-ink">This page has moved or never existed</h1>
        <p className="lead text-on-ink-muted">Try the treatment menu, or find your nearest clinic.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href="/treatments" variant="on-ink">
            Treatments
          </ButtonLink>
          <ButtonLink href="/clinics" variant="on-ink-quiet">
            Clinics
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
