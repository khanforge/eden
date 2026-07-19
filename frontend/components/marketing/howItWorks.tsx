const steps = [
  {
    number: "01",
    title: "Register your company",
    description:
      "Give us your company name and your details. No sales call, no waiting on approval — your organization exists the moment you submit the form.",
  },
  {
    number: "02",
    title: "You're Super Admin",
    description:
      "Full administrative access is granted to your account immediately. You can create permission groups, manage employees, and control who sees what.",
  },
  {
    number: "03",
    title: "Build your team",
    description:
      "Add employees one at a time, or upload a CSV to bring your whole roster in at once. Assign each person to a group so they see exactly what their role needs.",
  },
];

export function HowItWorks() {
  return (
    <section className="border-t border-[#DCDED6] py-20">
      <div className="mx-auto max-w-5xl px-6">
        <h2
          className="mb-12 text-3xl text-[#16241D]"
          style={{ fontFamily: "Newsreader, serif" }}
        >
          How it works
        </h2>

        <div className="grid gap-10 sm:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number}>
              <span
                className="mb-3 block text-sm text-[#B98A2E]"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {step.number}
              </span>
              <h3 className="mb-2 text-lg font-medium text-[#16241D]">{step.title}</h3>
              <p className="text-sm leading-relaxed text-[#5C665F]">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}