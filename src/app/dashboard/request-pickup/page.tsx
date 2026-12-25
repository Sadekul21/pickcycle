import type { Metadata } from "next";
import PageTitle from "@/components/dashboard/PageTitle";
import PickupForm from "@/components/pickup/PickupForm";
import MessageBox from "@/components/shared/MessageBox";
import RetryButton from "@/components/shared/RetryButton";
import { getAreas } from "@/lib/areas";
import { getCategories } from "@/lib/categories";
import { getTomorrow } from "@/lib/format";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = {
  title: "Request a Pickup",
};

export default async function RequestPickupPage() {
  await requireRole("customer");
  const [categories, areas] = await Promise.all([getCategories(), getAreas()]);

  return (
    <>
      <PageTitle>Request a pickup</PageTitle>
      {!categories || !areas ? (
        <MessageBox
          title="The form didn’t load"
          text="Check your connection and try again."
        >
          <RetryButton />
        </MessageBox>
      ) : categories.length === 0 || areas.length === 0 ? (
        <MessageBox
          title="Pickups are paused"
          text="We aren’t taking new requests right now. Please check back soon."
        />
      ) : (
        <PickupForm
          categories={categories}
          areas={areas}
          minDate={getTomorrow()}
        />
      )}
    </>
  );
}
