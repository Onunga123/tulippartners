// components/ProcessSteps.tsx
// 4-step methodology per Build Spec §6: Diagnose, Decide, Deploy, Defend.
// Pass a custom `steps` array to give each page its own one-line variants.
// Default copy is placeholder wording until B1 (methodology sign-off).

interface ProcessStep {
  title: string;
  description: string;
}

interface ProcessStepsProps {
  heading?: string;
  steps?: ProcessStep[];
}

const DEFAULT_STEPS: ProcessStep[] = [
  {
    title: "Diagnose",
    description: "We examine how your people and workflows actually operate.",
  },
  {
    title: "Decide",
    description: "We prioritise the areas where AI genuinely pays off, with the expected ROI.",
  },
  {
    title: "Deploy",
    description: "We train your teams and build systems that run in daily use.",
  },
  {
    title: "Defend",
    description: "We put policy, data protection and controls in place.",
  },
];

export default function ProcessSteps({
  heading = "How we work",
  steps = DEFAULT_STEPS,
}: ProcessStepsProps) {
  return (
    <section className="w-full">
      <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col gap-8">
        <h2 className="text-h2 font-semibold text-neutral-900">{heading}</h2>
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="flex min-w-0 flex-col gap-3">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-body font-semibold text-brand-600"
              >
                {index + 1}
              </span>
              <h3 className="text-h3 font-semibold text-neutral-900">
                {step.title}
              </h3>
              <p className="text-small text-neutral-600">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
