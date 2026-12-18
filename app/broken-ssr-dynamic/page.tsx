'use client';
import dynamic from "next/dynamic";

const ClientOnlyWidget = dynamic(
  () => import("../../src/build/bld06-missing-css")
);

export default function BrokenSsrDynamicPage() {
  return <ClientOnlyWidget />;
}