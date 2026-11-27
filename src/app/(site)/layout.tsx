import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Suspense } from "react";
import { Motion } from "@/components/motion";
import { SmoothScroll } from "@/components/smooth-scroll";
import { organizationLd } from "@/lib/seo";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <JsonLd data={organizationLd()} />
      {/* Both read the route, which needs a Suspense boundary under Cache Components. */}
      <Suspense fallback={null}>
        <SmoothScroll />
        <Motion />
      </Suspense>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
