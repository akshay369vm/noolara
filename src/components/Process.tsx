import { steps } from "@/data/process";

export function Process() {
  return (
    <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map(({ title, text }, i) => (
        <li key={title}>
          <div className="flex items-center gap-3">
            <span className="text-2xl font-semibold tabular-nums">{i + 1}</span>
            <span className="stitch flex-1" />
          </div>
          <h3 className="mt-3">{title}</h3>
          <p className="mt-1 text-base">{text}</p>
        </li>
      ))}
    </ol>
  );
}
