const features = [
  {
    title: "Bulk CSV import",
    description: "Bring your existing employee list in one file. No manual re-entry, row by row.",
  },
  {
    title: "Permission groups",
    description:
      "Assign employees to groups like HR, Manager, or Employee — each scoped to exactly the permissions that role needs.",
  },
  {
    title: "Employee profiles",
    description: "Designation, department, salary, and contact details, all in one place per person.",
  },
  {
    title: "Search & filters",
    description: "Find any employee in your organization in seconds, no matter how large your team grows.",
  },
];

export function FeatureGrid() {
  return (
    <section className="border-t border-[#DCDED6] py-20">
      <div className="mx-auto max-w-5xl px-6">
        <h2
          className="mb-12 text-3xl text-[#16241D]"
          style={{ fontFamily: "Newsreader, serif" }}
        >
          What you get on day one
        </h2>

        <div className="grid gap-px overflow-hidden rounded-lg border border-[#DCDED6] bg-[#DCDED6] sm:grid-cols-2">
          {features.map((feature) => (
            <div key={feature.title} className="bg-[#F4F5F1] p-8">
              <h3 className="mb-2 text-base font-medium text-[#16241D]">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-[#5C665F]">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}