
import {
  IndianRupee,
  TrendingUp,
  TrendingDown,
  Tag,
} from "lucide-react";

import type { PricingActivity } from "@/data/monitoring/monitoringTypes";

interface PricingStatsProps {
  activities: PricingActivity[];
}

export default function PricingStats({
  activities,
}: PricingStatsProps) {
  const totalChanges = activities.length;

  const priceIncreases = activities.filter(
    (item) => item.changeType === "Price Increase"
  ).length;

  const priceDecreases = activities.filter(
    (item) => item.changeType === "Price Decrease"
  ).length;

  const newOffers = activities.filter(
    (item) => item.changeType === "New Offer"
  ).length;

  const stats = [
    {
      id: 1,
      title: "Total Price Changes",
      value: totalChanges,
      description: "Total pricing updates detected",
      icon: IndianRupee,
    },
    {
      id: 2,
      title: "Price Increases",
      value: priceIncreases,
      description: "Products or services becoming costlier",
      icon: TrendingUp,
    },
    {
      id: 3,
      title: "Price Decreases",
      value: priceDecreases,
      description: "Products or services becoming cheaper",
      icon: TrendingDown,
    },
    {
      id: 4,
      title: "New Offers",
      value: newOffers,
      description: "New discounts and promotions detected",
      icon: Tag,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.id}
            className="rounded-2xl border border-emerald-500/20 bg-[#05170d] p-5 transition hover:border-emerald-500/40 hover:bg-[#082012] hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-emerald-500/10 p-3">
                <Icon size={20} className="text-emerald-400" />
              </div>
            </div>

            <div className="mt-5">
              <p className="text-sm text-slate-400">
                {stat.title}
              </p>

              <h3 className="mt-2 text-3xl font-bold text-white">
                {stat.value.toString().padStart(2, "0")}
              </h3>

              <p className="mt-2 text-xs text-slate-500">
                {stat.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
