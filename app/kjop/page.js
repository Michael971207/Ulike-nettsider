import { Suspense } from "react";
import KjopClient from "./KjopClient";

export default async function KjopPage({ searchParams }) {
  const params = await searchParams;
  const slug =
    typeof params?.package === "string" && params.package.trim()
      ? params.package
      : "startup-business";

  return (
    <Suspense fallback={null}>
      <KjopClient slug={slug} />
    </Suspense>
  );
}