import Image from "next/image";
import { Check, CreditCard, FileText, RefreshCw, Truck } from "lucide-react";

const steps = [
  {
    title: "You send a request",
    text: "Choose your materials, estimate the weight and pick a date.",
    icon: FileText,
  },
  {
    title: "We approve it",
    text: "An admin checks the details and assigns an operator.",
    icon: Check,
  },
  {
    title: "We collect and weigh",
    text: "Your operator confirms the time, picks it up and weighs each material.",
    icon: Truck,
  },
  {
    title: "You pay the final fee",
    text: "The fee uses the real weight. Pay it online by card.",
    icon: CreditCard,
  },
  {
    title: "It gets sorted and recycled",
    text: "We record what could be recycled and share the result with you.",
    icon: RefreshCw,
  },
];

export default function HowItWorks() {
  return (
    <section className="container-page grid gap-11 py-18 md:grid-cols-2 md:gap-18 md:py-30">
      <div className="relative min-h-[380px] overflow-hidden rounded-3xl">
        <Image
          src="/images/collection-crew.jpg"
          alt="A smiling collector in an orange jacket beside a blue recycling bin"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-[74%_50%]"
        />
      </div>

      <div>
        <h2 className="mb-9 text-[clamp(31px,3.7vw,52px)]">
          From your door to its next life
        </h2>
        <ol>
          {steps.map((step, index) => (
            <li key={step.title} className="group relative flex gap-5 pb-7 last:pb-0">
              <span className="absolute top-14 bottom-0 left-[26px] w-1.5 bg-lime group-last:hidden" />
              <span className="relative flex size-[58px] shrink-0 items-center justify-center rounded-full bg-forest text-lime">
                <step.icon size={25} />
              </span>
              <div className="pt-0.5">
                <h3 className="text-[21px] leading-snug">
                  {index + 1}. {step.title}
                </h3>
                <p className="mt-1 text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
