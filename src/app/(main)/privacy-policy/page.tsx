import type { Metadata } from "next";
import LegalPage from "@/components/shared/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

const sections = [
  {
    title: "What we collect",
    text: "Your name, email, phone number and profile photo, the pickup addresses you enter, your collection requests, the photos you add and your payment records.",
  },
  {
    title: "How we use it",
    text: "To manage your account, arrange pickups, work out fees, send in-app notifications and show your recycling results.",
  },
  {
    title: "Who can see it",
    text: "Admins can see requests and customer details. An operator only sees the requests assigned to them, including your name, phone number and pickup address.",
  },
  {
    title: "Payments",
    text: "Stripe handles card payments. We never see or store your full card number.",
  },
  {
    title: "The recycling assistant",
    text: "Messages you send are processed by Google Gemini to write a reply. The assistant cannot see your account.",
  },
  {
    title: "Your choices",
    text: "Update your details from your profile. Contact us to ask for a copy of your data or to remove your account.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This page explains what PickCycle stores about you and why."
      sections={sections}
    />
  );
}
