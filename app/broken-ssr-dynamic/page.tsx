'use client';
import dynamic from "next/dynamic";
import React from "react";

const Widget = () => <div>Widget</div>;

const ClientOnlyWidget = dynamic(() => Promise.resolve({ default: Widget }));

export default function BrokenSsrDynamicPage() {
  return <ClientOnlyWidget />;
}