// [ERR-BLD-03] Build Error: Using client-only React hook useState in a Server Component without "use client"
import { useState } from "react";

export default function BrokenServerPage() {
  const [count, setCount] = useState(0);
  return (
    <button type="button" onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
