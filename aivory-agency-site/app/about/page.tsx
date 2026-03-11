import Link from "next/link";
import { AboutContent } from "@/components/sections/about-content";
import { PageHeader } from "@/components/sections/page-header";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="We build websites that look premium, perform well, and stay useful over time"
        description="Aivory Studio is positioned for businesses that want a more polished online presence, a more credible brand presentation, and support that continues after launch."
        actions={
          <>
            <Link href="/contact" className="btn-primary">
              Start Your Project
            </Link>
            <Link href="/support" className="btn-secondary">
              View Support
            </Link>
          </>
        }
      />
      <AboutContent />
    </>
  );
}
