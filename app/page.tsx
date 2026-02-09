export default function Home() {
  return (
    <>
      {/* ════════════════════════════════════════════
          1. HERO
      ════════════════════════════════════════════ */}
      <section className="bg-charcoal px-6 py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-5">
          {/* Left — copy */}
          <div className="md:col-span-3 flex flex-col justify-center">
            <h1 className="font-display text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl">
              We automate the work
              <br />
              between decisions.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone">
              Argo designs and runs operational automations that replace manual,
              fragile workflows with structured, reliable systems. So your team
              can focus on judgment, not copy-and-paste.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#cta"
                className="rounded border border-bronze bg-bronze px-6 py-3 text-sm font-medium text-charcoal transition-colors hover:bg-transparent hover:text-bronze"
              >
                Request an automation audit
              </a>
              <a
                href="#how"
                className="text-sm text-stone underline underline-offset-4 transition-colors hover:text-limestone"
              >
                See how we work
              </a>
            </div>

            <p className="mt-6 text-sm text-stone/70">
              For teams handling complex operations: orders, vendors, logistics,
              and internal workflows.
            </p>
          </div>

          {/* Right — "Designed for" card */}
          <div className="md:col-span-2 flex items-start">
            <div className="w-full rounded border border-slateDeep bg-slateDeep/50 p-8">
              <h2 className="text-xs font-medium uppercase tracking-widest text-bronze">
                Designed for
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-limestone/90">
                <li className="border-l-2 border-bronze/40 pl-3">
                  Distributors &amp; middlemen
                </li>
                <li className="border-l-2 border-bronze/40 pl-3">
                  High-volume e-commerce
                </li>
                <li className="border-l-2 border-bronze/40 pl-3">
                  Operations-heavy B2B teams
                </li>
              </ul>
              <p className="mt-6 text-xs italic text-stone/60">
                &ldquo;We&rsquo;ve been doing this longer than you think.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          2. PROBLEM
      ════════════════════════════════════════════ */}
      <section className="bg-limestone px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-3xl font-semibold text-charcoal md:text-4xl">
            Your systems are growing. Your workflows are still manual.
          </h2>

          <p className="mt-4 max-w-2xl text-stone">
            You scaled the product, the catalog, the customer base. But the
            processes that move orders from A to B? They still live in
            spreadsheets, inboxes, and one person&rsquo;s memory.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {/* Today */}
            <div className="rounded border border-charcoal/10 bg-white p-8">
              <h3 className="text-xs font-medium uppercase tracking-widest text-stone">
                Today
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-charcoal/80">
                <li className="border-l-2 border-charcoal/20 pl-3">
                  Orders copied manually between systems.
                </li>
                <li className="border-l-2 border-charcoal/20 pl-3">
                  Tracking data pulled late or not at all.
                </li>
                <li className="border-l-2 border-charcoal/20 pl-3">
                  Exceptions hidden until they become fires.
                </li>
                <li className="border-l-2 border-charcoal/20 pl-3">
                  Processes live in one person&rsquo;s head.
                </li>
              </ul>
            </div>

            {/* With Argo */}
            <div className="rounded border border-bronze/30 bg-white p-8">
              <h3 className="text-xs font-medium uppercase tracking-widest text-bronze">
                With Argo
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-charcoal/80">
                <li className="border-l-2 border-bronze/40 pl-3">
                  Automated order flow from intake to fulfillment.
                </li>
                <li className="border-l-2 border-bronze/40 pl-3">
                  Single source of truth for vendor and carrier data.
                </li>
                <li className="border-l-2 border-bronze/40 pl-3">
                  Structured exception queue — nothing falls through.
                </li>
                <li className="border-l-2 border-bronze/40 pl-3">
                  Processes mapped, monitored, and repeatable.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          3. OUTCOME
      ════════════════════════════════════════════ */}
      <section className="bg-charcoal px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-3xl font-semibold md:text-4xl">
            From manual processes to operational flow.
          </h2>

          <p className="mt-4 max-w-2xl text-stone">
            Argo connects the systems you already use and designs the automation
            layer between them. No rip-and-replace. No new dashboards to learn.
            Just fewer manual steps and more reliable outcomes.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {[
              {
                title: "Less manual work",
                body: "Repetitive data entry, status checks, and copy-paste tasks are handled automatically.",
              },
              {
                title: "Fewer errors",
                body: "Structured flows catch exceptions early and eliminate transcription mistakes.",
              },
              {
                title: "More capacity",
                body: "Your team handles higher volume without adding headcount or burning out.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded border border-slateDeep bg-slateDeep/30 p-8"
              >
                <div className="mb-4 h-0.5 w-10 bg-bronze" />
                <h3 className="text-lg font-medium">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          4. PROCESS (id="how")
      ════════════════════════════════════════════ */}
      <section id="how" className="bg-slateDeep px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-3xl font-semibold md:text-4xl">
            Built for scale. Proven in motion.
          </h2>

          <p className="mt-4 max-w-2xl text-stone">
            Every engagement follows the same structure. No black boxes. No
            mystery dashboards. Just clear steps and clear ownership.
          </p>

          <p className="mt-8 text-xs font-medium uppercase tracking-widest text-bronze">
            Audit &rarr; Design &rarr; Run
          </p>

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Map the real process",
                subtitle: "Automation Audit",
                body: "We document what actually happens — not what the diagram says. Every handoff, every workaround, every bottleneck.",
              },
              {
                step: "2",
                title: "Design the automation layer",
                subtitle: "Solution Design",
                body: "We define what gets automated, what stays manual, and how the two interact. Clear specs, clear boundaries.",
              },
              {
                step: "3",
                title: "Build, monitor, and iterate",
                subtitle: "Implementation",
                body: "We build the integrations, deploy the automations, and monitor them in production. Then we improve.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded border border-limestone/10 bg-charcoal/40 p-8"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-bronze text-sm font-medium text-bronze">
                  {item.step}
                </div>
                <h3 className="text-lg font-medium">{item.title}</h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-widest text-bronze/70">
                  {item.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-stone">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          5. USE CASES (id="use-cases")
      ════════════════════════════════════════════ */}
      <section id="use-cases" className="bg-limestone px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-3xl font-semibold text-charcoal md:text-4xl">
            Where Argo fits.
          </h2>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {[
              {
                title: "Distributors & middlemen",
                body: "You sit between suppliers and customers. Orders, inventory, and tracking flow through you — mostly by hand. Argo automates the relay.",
              },
              {
                title: "High-volume e-commerce",
                body: "Your storefront scales, but your back office doesn't. Argo connects order management, fulfillment, and vendor coordination into one flow.",
              },
              {
                title: "Operations-heavy B2B teams",
                body: "Your team runs on spreadsheets, emails, and tribal knowledge. Argo maps those processes and replaces the fragile parts with reliable automation.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded border border-charcoal/10 bg-white p-8"
              >
                <div className="mb-4 h-0.5 w-10 bg-bronze" />
                <h3 className="text-lg font-medium text-charcoal">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          6. RESULTS
      ════════════════════════════════════════════ */}
      <section className="bg-slateDeep px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-3xl font-semibold md:text-4xl">
            What this looks like in numbers.
          </h2>

          <p className="mt-4 max-w-2xl text-stone">
            Early results vary by client. The direction does not.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {[
              {
                metric: "60-80%",
                label: "Reduction in manual order handling time",
              },
              {
                metric: "2\u00D7",
                label: "Increase in volume supported by the same team",
              },
              {
                metric: "50%+",
                label: 'Fewer "where is my order?" internal follow-ups',
              },
            ].map((item) => (
              <div
                key={item.metric}
                className="rounded border border-limestone/10 bg-charcoal/40 p-8 text-center"
              >
                <p className="font-display text-4xl font-semibold text-bronze">
                  {item.metric}
                </p>
                <p className="mt-3 text-sm text-stone">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          7. ABOUT (id="about")
      ════════════════════════════════════════════ */}
      <section id="about" className="bg-charcoal px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl font-semibold md:text-4xl">
            About Argo
          </h2>

          <div className="mt-8 space-y-6 text-stone leading-relaxed">
            <p>
              Argo is the operational backbone you didn&rsquo;t know you were
              missing. We sit between strategy and execution — between the
              decisions your team makes and the outcomes your systems deliver.
              We&rsquo;re not a platform. We&rsquo;re not a tool vendor.
              We&rsquo;re the team that makes your existing tools actually work
              together.
            </p>

            <p>
              The name: Petra is the city. Cale is the port. Argo is the ship.
              We move what matters between the places that matter.
            </p>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          8. FINAL CTA (id="cta")
      ════════════════════════════════════════════ */}
      <section id="cta" className="bg-slateDeep px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-semibold md:text-4xl">
            Ready to see where your operations are leaking time?
          </h2>

          <p className="mt-4 text-stone">
            We start every engagement with an Automation Audit — a clear-eyed
            look at your current workflows, where time is lost, and where
            automation fits. No pitch deck. No demo of features you don&rsquo;t
            need. Just a map of what&rsquo;s happening and what could be better.
          </p>

          <div className="mt-8">
            <a
              href="mailto:hello@argo.systems?subject=Automation%20Audit%20Request"
              className="inline-block rounded border border-bronze bg-bronze px-8 py-4 text-sm font-medium text-charcoal transition-colors hover:bg-transparent hover:text-bronze"
            >
              Request an automation audit
            </a>
          </div>

          <p className="mt-4 text-sm text-stone/70">
            Or share your current workflow docs and we&rsquo;ll review them.
          </p>
        </div>
      </section>
    </>
  );
}
