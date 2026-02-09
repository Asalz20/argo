import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies — Argo",
  description: "How Argo has helped operations teams automate the work between decisions.",
};

export default function CaseStudiesIndex() {
  return (
    <section className="bg-charcoal px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="font-display text-4xl font-semibold">Case Studies</h1>
        <p className="mt-4 text-stone">Coming soon.</p>
      </div>
    </section>
  );
}
