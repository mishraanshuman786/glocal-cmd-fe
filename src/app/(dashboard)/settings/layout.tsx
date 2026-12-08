
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const settingsTabs = [
  { label: "General", slug: "general" },
  { label: "Integrations", slug: "integrations" },
];

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-bold text-[#10243a]">
          Settings
        </h1>

        <p className="text-sm text-[#718096]">
          Manage your CRM settings and external integrations.
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {settingsTabs.map((tab) => {
          const active = pathname.startsWith(
            `/settings/${tab.slug}`,
          );

          return (
            <Link
              key={tab.slug}
              href={`/settings/${tab.slug}`}
              className={`
                shrink-0 rounded-full px-5 py-2.5 text-sm font-medium
                shadow-sm transition-colors
                ${
                  active
                    ? "bg-[#0879bd] text-white"
                    : "bg-white text-[#263746] hover:bg-slate-100"
                }
              `}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      {children}
    </div>
  );
}
