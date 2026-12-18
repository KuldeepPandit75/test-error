// [ERR-BLD-07] Build Error: `ssr: false` is not allowed with `next/dynamic` inside Server Components
'use client';
import dynamic from "next/dynamic";

const ClientOnlyWidget = dynamic(
  () => import("../../src/build/bld06-missing-css"),
  { ssr: false }
);

export default function BrokenSsrDynamicPage() {
  return <ClientOnlyWidget />;
}
