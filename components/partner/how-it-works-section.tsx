import React from "react";
import Link from "next/link";
import { ArrowRight, Eye, Megaphone, Monitor, Trophy } from "lucide-react";

const steps = [
  {
    icon: Megaphone,
    number: "01",
    title: "Players Discover Your Camp",
    description: "Golafly promotes camps globally, bringing international visibility and attracting quality player registrations.",
  },
  {
    icon: Monitor,
    number: "02",
    title: "Register & Pay via Golafly",
    description: "Players register and pay through the Golafly platform — we handle all registrations, payments, and communication.",
  },
  {
    icon: Trophy,
    number: "03",
    title: "You Run the Camp Locally",
    description: "You organize and execute the camp — secure pitch, coaches, and logistics. Coordinate players on the ground.",
  },
  {
    icon: Eye,
    number: "04",
    title: "Scouts Evaluate & Connect",
    description: "A minimum of 3 scouts attend every camp. Top players get real opportunities — trials, placements, and connections.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-brand-green-main py-20 lg:py-24 relative w-full overflow-hidden">
      <div className="container-custom px-custom">
        <div className="flex flex-col gap-[48px] items-center">
          <div className="text-center">
            <p className="text-brand-gold-main text-[11px] tracking-[0.35em] uppercase mb-3">
              Simple & Scalable
            </p>
            <h2 className="font-bold text-white text-[34px] lg:text-[52px] uppercase">
              How the Model Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 w-full">
            {steps.map((step, index) => (
              <div key={index} className="text-center px-4">
                <div className="size-20 mx-auto mb-5 border border-brand-gold-main/40 bg-lp-bg-card/10 relative flex items-center justify-center">
                  <span className="text-brand-gold-main font-bold text-2xl">{step.number}</span>
                  <div className="absolute -top-2 -right-2 size-6 bg-brand-gold-main flex items-center justify-center">
                    <step.icon className="size-3.5 text-brand-green-main" />
                  </div>
                </div>
                <h3 className="font-semibold text-white text-sm uppercase tracking-[0.08em] mb-2">
                  {step.title}
                </h3>
                <p className="text-lp-text-muted text-[13px] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <Link href="/partner/apply-now" className="btn-primary">
            Apply Now <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
