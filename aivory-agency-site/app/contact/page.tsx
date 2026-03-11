import { ContactContent } from "@/components/sections/contact-content";
import { PageHeader } from "@/components/sections/page-header";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Start the conversation and tell us what your website needs"
        description="Whether you need a new build, a redesign, support, maintenance, or a more premium online presence, this is the best place to reach out."
      />
      <ContactContent />
    </>
  );
}
