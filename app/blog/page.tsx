import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — Argo",
  description: "Thoughts on operations, automation, and the work between decisions.",
};

export default function BlogIndex() {
  return (
    <section className="bg-charcoal px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="font-display text-4xl font-semibold">Blog</h1>
        <p className="mt-4 text-stone">Coming soon.</p>
      </div>
    </section>
  );
}
