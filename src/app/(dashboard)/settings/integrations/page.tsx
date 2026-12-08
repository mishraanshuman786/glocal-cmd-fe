
"use client";

import { useState } from "react";
import {
  Webhook,
  Globe,
  Megaphone,
} from "lucide-react";

import FacebookIntegrationPage from "@/features/integrations/facebook/components/facebook-integration-page";

type IntegrationTab = "facebook" | "google-ads" | "website";

const tabs = [
  {
    id: "facebook" as const,
    label: "Facebook",
    icon: Webhook,
  },
  {
    id: "google-ads" as const,
    label: "Google Ads",
    icon: Megaphone,
  },
  {
    id: "website" as const,
    label: "Website",
    icon: Globe,
  },
];

export default function IntegrationsPage() {
  const [activeTab, setActiveTab] =
    useState<IntegrationTab>("facebook");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">
          Integrations
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage external platforms connected to your CRM.
        </p>
      </div>

      <div className="border-b border-gray-200">
        <div className="flex flex-wrap gap-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 border-b-2 px-1 pb-3 text-sm font-medium transition ${
                  isActive
                    ? "border-[#0879bd] text-[#0879bd]"
                    : "border-transparent text-gray-500 hover:text-gray-800"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === "facebook" && (
        <FacebookIntegrationPage />
      )}

      {activeTab === "google-ads" && (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
          <Megaphone className="mx-auto h-10 w-10 text-gray-400" />

          <h2 className="mt-4 font-semibold text-gray-900">
            Google Ads Integration
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Google Ads lead integration will be available here.
          </p>
        </div>
      )}

      {activeTab === "website" && (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
          <Globe className="mx-auto h-10 w-10 text-gray-400" />

          <h2 className="mt-4 font-semibold text-gray-900">
            Website Integration
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Website enquiry integration will be available here.
          </p>
        </div>
      )}
    </div>
  );
}
