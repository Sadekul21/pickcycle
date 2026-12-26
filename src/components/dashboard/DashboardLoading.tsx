"use client";

import { usePathname } from "next/navigation";
import PageTitle from "./PageTitle";
import { sidebarLinks } from "./sidebarLinks";
import { DetailsSkeleton, OverviewSkeleton, TableSkeleton } from "./Skeletons";

const links = Object.values(sidebarLinks).flat();

const longTitles: Record<string, string> = {
  "/dashboard/request-pickup": "Request a pickup",
  "/admin/requests": "Collection requests",
  "/admin/categories": "Waste categories",
  "/admin/areas": "Service areas",
};

export default function DashboardLoading() {
  const pathname = usePathname();
  const name = links.find(({ href }) => href === pathname)?.name;

  const getSkeleton = () => {
    if (name === "Overview" || name === "Reports") return <OverviewSkeleton />;
    if (!name || name === "Request pickup" || name === "Profile") {
      return <DetailsSkeleton />;
    }
    return <TableSkeleton />;
  };

  return (
    <>
      <PageTitle>
        {longTitles[pathname] ?? name ?? (
          <span className="h-8 w-52 animate-pulse rounded-lg bg-line motion-reduce:animate-none" />
        )}
      </PageTitle>
      <div
        role="status"
        aria-label="Loading"
        className="animate-pulse motion-reduce:animate-none"
      >
        {getSkeleton()}
      </div>
    </>
  );
}
