import Link from "next/link";
import { PageHeader } from "@/components/sections/page-header";
import { SupportContent } from "@/components/sections/support-content";

export default function SupportPage() {
  return (
    <>
      <PageHeader
        eyebrow="Support"
        title="Reliable help for updates, maintenance, troubleshooting, and long-term website health"
        description="Our support page is built for businesses that want practical website help without confusion. We handle the technical side so your website keeps working properly."
        actions={
          <>
            <Link href="/contact" className="btn-primary">
              Request Support
            </Link>
            <Link href="/contact" className="btn-secondary">
              Ask About Plans
            </Link>
          </>
        }
      />
      <SupportContent />
    </>
  );
}
