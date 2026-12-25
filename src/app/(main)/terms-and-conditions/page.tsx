import type { Metadata } from "next";
import LegalPage from "@/components/shared/LegalPage";

export const metadata: Metadata = {
  title: "Terms and Conditions",
};

const sections = [
  {
    title: "Your account",
    text: "Give correct contact details and keep your password private.",
  },
  {
    title: "Requests and pickups",
    text: "We review every request and may reject one, with a reason. Your time is confirmed when your operator schedules the pickup.",
  },
  {
    title: "What you can hand over",
    text: "Only include materials from the categories we list. Do not include chemicals, medicine, gas cylinders, medical waste or other hazardous items.",
  },
  {
    title: "Fees",
    text: "The final fee is the actual weight recorded at collection multiplied by the price per kilogram saved with your request.",
  },
  {
    title: "Cancelling",
    text: "You can cancel a request until the waste has been collected. After that, please contact us.",
  },
  {
    title: "Payment",
    text: "Payment is due after collection. A request is marked as paid only after the payment provider confirms it.",
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      intro="These terms apply when you use PickCycle to request a waste pickup."
      sections={sections}
    />
  );
}
