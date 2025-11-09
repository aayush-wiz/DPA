import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found My App",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "4rem 1rem" }}>
      <h1>404 &minus; Page Not Found</h1>
      <p>Sorry, we couldn&apos;t find the page you&apos;re looking for.</p>
      <Link href="/" className="hover:underline text-gray-400">
        ← Back to Home
      </Link>
    </div>
  );
}
