"use client";
"use client";

import { useEffect, useMemo, useState } from "react";

import {
  AlertCircle,
  Webhook,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Unplug,
} from "lucide-react";

import { toast } from "sonner";

import { facebookApi } from "@/lib/api/facebook.api";

import { useEnquirySources } from "@/features/masters/enquiry-sources/hooks/use-enquiry-sources";

import {
  useConnectFacebookPage,
  useDisconnectFacebook,
  useFacebookIntegrations,
  useFacebookPages,
} from "@/features/integrations/facebook/hooks/use-facebook-integration";

import type {
  FacebookPage,
  LeadIntegration,
} from "@/features/integrations/facebook/types/facebook.types";

function getErrorMessage(error: unknown): string {
  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error
  ) {
    const axiosError = error as {
      response?: {
        data?: {
          message?: string | string[];
        };
      };
    };

    const message = axiosError.response?.data?.message;

    if (Array.isArray(message)) {
      return message.join(", ");
    }

    if (message) {
      return message;
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    ACTIVE: "bg-green-50 text-green-700 border-green-200",
    INACTIVE: "bg-gray-100 text-gray-600 border-gray-200",
    ERROR: "bg-red-50 text-red-700 border-red-200",
    PENDING: "bg-orange-50 text-orange-700 border-orange-200",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${
        styles[status] ?? styles.INACTIVE
      }`}
    >
      {status}
    </span>
  );
}

function ConnectedFacebookCard({
  integration,
  sourceName,
  onDisconnect,
  disconnecting,
}: {
  integration: LeadIntegration;
  sourceName: string;
  onDisconnect: (id: string) => void;
  disconnecting: boolean;
}) {
  const isActive = integration.status === "ACTIVE";

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50">
           <Webhook className="h-6 w-6 text-[#1877F2]" />
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              {integration.externalAccountName || integration.name}
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Facebook Page
            </p>

            <p className="mt-1 break-all text-xs text-gray-400">
              Page ID: {integration.externalAccountId || "Not available"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <StatusBadge status={integration.status} />

          {isActive && (
            <button
              type="button"
              disabled={disconnecting}
              onClick={() => onDisconnect(integration.id)}
              className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {disconnecting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Unplug className="h-4 w-4" />
              )}
              Disconnect
            </button>
          )}
        </div>
      </div>

      <div className="mt-5 grid gap-4 border-t border-gray-100 pt-4 sm:grid-cols-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
            Enquiry source
          </p>
          <p className="mt-1 text-sm font-medium text-gray-800">
            {sourceName || "Not available"}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
            Last synced
          </p>
          <p className="mt-1 text-sm font-medium text-gray-800">
            {integration.lastSyncedAt
              ? new Date(integration.lastSyncedAt).toLocaleString()
              : "No sync recorded"}
          </p>
        </div>
      </div>

      {integration.lastError && (
        <div className="mt-4 flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{integration.lastError}</p>
        </div>
      )}

      {isActive && (
        <div className="mt-4 flex items-center gap-2 text-xs text-green-700">
          <ShieldCheck className="h-4 w-4" />
          Facebook integration is active.
        </div>
      )}
    </div>
  );
}

export default function FacebookIntegrationPage() {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [oauthError, setOauthError] = useState<string | null>(null);

  const [selectedPageId, setSelectedPageId] = useState("");
  const [selectedSourceId, setSelectedSourceId] = useState("");

  const [startingOAuth, setStartingOAuth] = useState(false);

  // Read the OAuth callback query parameters.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const callbackSessionId = params.get("oauthSessionId");
    const callbackError = params.get("oauthError");

    if (callbackSessionId) {
      setSessionId(callbackSessionId);
      setOauthError(null);
      setSelectedPageId("");
    }

    if (callbackError) {
      setOauthError(callbackError);
      toast.error(callbackError);
    }

    if (callbackSessionId || callbackError) {
      window.history.replaceState(
        {},
        "",
        window.location.pathname,
      );
    }
  }, []);

  const {
    data: integrations = [],
    isLoading: integrationsLoading,
    isError: integrationsError,
    refetch: refetchIntegrations,
  } = useFacebookIntegrations();

  const {
    data: pagesResponse,
    isLoading: pagesLoading,
    isError: pagesError,
    error: pagesQueryError,
    refetch: refetchPages,
  } = useFacebookPages(sessionId);

  const {
    data: sourceResponse,
    isLoading: sourcesLoading,
  } = useEnquirySources({
    isActive: true,
    page: 1,
    limit: 100,
  });

  const connectPageMutation = useConnectFacebookPage();
  const disconnectMutation = useDisconnectFacebook();

  const pages = pagesResponse?.pages ?? [];
  const sources = sourceResponse?.data ?? [];

  const selectedPage = useMemo(
    () => pages.find((page) => page.id === selectedPageId),
    [pages, selectedPageId],
  );

  const sourceNames = useMemo(() => {
    return new Map(sources.map((source) => [source.id, source.name]));
  }, [sources]);

  const activeIntegrations = integrations.filter(
    (integration) => integration.status === "ACTIVE",
  );

  // Preselect the Facebook enquiry source when available.
  useEffect(() => {
    if (!selectedSourceId && sources.length > 0) {
      const facebookSource = sources.find((source) =>
        source.name.toLowerCase().includes("facebook"),
      );

      if (facebookSource) {
        setSelectedSourceId(facebookSource.id);
      }
    }
  }, [sources, selectedSourceId]);

  const handleConnectFacebook = async () => {
    try {
      setStartingOAuth(true);

      const response = await facebookApi.connect();

      if (!response.authorizationUrl) {
        throw new Error("Facebook authorization URL was not returned.");
      }

      window.location.assign(response.authorizationUrl);
    } catch (error) {
      toast.error(getErrorMessage(error));
      setStartingOAuth(false);
    }
  };

  const handleSelectPage = () => {
    if (!sessionId || !selectedPageId || !selectedSourceId) {
      toast.error("Please select a Facebook Page and enquiry source.");
      return;
    }

    connectPageMutation.mutate(
      {
        sessionId,
        pageId: selectedPageId,
        enquirySourceId: selectedSourceId,
        name: selectedPage?.name,
      },
      {
        onSuccess: () => {
          setSessionId(null);
          setSelectedPageId("");
          setOauthError(null);

          window.history.replaceState(
            {},
            "",
            window.location.pathname,
          );
        },
      },
    );
  };

  const handleDisconnect = (integrationId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to disconnect this Facebook Page? New leads will no longer be imported through this integration.",
    );

    if (!confirmed) return;

    disconnectMutation.mutate(integrationId);
  };

  const handleCancelPageSelection = () => {
    setSessionId(null);
    setSelectedPageId("");
    setOauthError(null);

    window.history.replaceState(
      {},
      "",
      window.location.pathname,
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Facebook Integration
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Connect your Facebook Page to automatically capture leads as enquiries.
          </p>
        </div>

        <button
          type="button"
          onClick={handleConnectFacebook}
          disabled={startingOAuth}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0879bd] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#06669f] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {startingOAuth ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
           <Webhook className="h-6 w-6 text-[#1877F2]" />
          )}

          Connect Facebook
        </button>
      </div>

      {/* OAuth error */}
      {oauthError && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />

          <div>
            <p className="font-semibold">
              Facebook authorization failed
            </p>

            <p className="mt-1 break-words">{oauthError}</p>

            <button
              type="button"
              onClick={() => setOauthError(null)}
              className="mt-2 font-semibold underline"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Page selection after OAuth */}
      {sessionId && (
        <div className="rounded-xl border border-blue-200 bg-white p-5 shadow-sm">
          <div className="mb-5">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
              <Webhook className="h-6 w-6 text-[#1877F2]" />
              </div>

              <div>
                <h2 className="font-semibold text-gray-900">
                  Select Facebook Page
                </h2>

                <p className="text-sm text-gray-500">
                  Choose the Page from which you want to receive leads.
                </p>
              </div>
            </div>
          </div>

          {pagesLoading ? (
            <div className="flex items-center gap-2 py-8 text-sm text-gray-500">
              <Loader2 className="h-5 w-5 animate-spin" />
              Fetching your Facebook Pages...
            </div>
          ) : pagesError ? (
            <div className="rounded-lg bg-red-50 p-4">
              <div className="flex items-start gap-2 text-sm text-red-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />

                <div>
                  <p className="font-semibold">
                    Unable to fetch Facebook Pages
                  </p>

                  <p className="mt-1">
                    {getErrorMessage(pagesQueryError)}
                  </p>

                  <button
                    type="button"
                    onClick={() => refetchPages()}
                    className="mt-3 inline-flex items-center gap-2 font-semibold underline"
                  >
                    <RefreshCw className="h-4 w-4" />
                    Retry
                  </button>
                </div>
              </div>
            </div>
          ) : pages.length === 0 ? (
            <div className="rounded-lg bg-orange-50 p-4 text-sm text-orange-700">
              No Facebook Pages were found for this account.
            </div>
          ) : (
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="facebook-page"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Facebook Page
                </label>

                <select
                  id="facebook-page"
                  value={selectedPageId}
                  onChange={(event) =>
                    setSelectedPageId(event.target.value)
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#0879bd] focus:ring-2 focus:ring-[#0879bd]/10"
                >
                  <option value="">Select a Facebook Page</option>

                  {pages.map((page: FacebookPage) => (
                    <option key={page.id} value={page.id}>
                      {page.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="facebook-source"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Enquiry Source
                </label>

                <select
                  id="facebook-source"
                  value={selectedSourceId}
                  onChange={(event) =>
                    setSelectedSourceId(event.target.value)
                  }
                  disabled={sourcesLoading}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#0879bd] focus:ring-2 focus:ring-[#0879bd]/10 disabled:bg-gray-100"
                >
                  <option value="">
                    {sourcesLoading
                      ? "Loading enquiry sources..."
                      : "Select an enquiry source"}
                  </option>

                  {sources.map((source) => (
                    <option key={source.id} value={source.id}>
                      {source.name}
                    </option>
                  ))}
                </select>

                <p className="mt-1.5 text-xs text-gray-400">
                  Imported Facebook leads will use this enquiry source.
                </p>
              </div>

              {selectedPage && (
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                  <p className="text-sm font-semibold text-gray-800">
                    {selectedPage.name}
                  </p>

                  <p className="mt-1 break-all text-xs text-gray-500">
                    Page ID: {selectedPage.id}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedPage.tasks.map((task) => (
                      <span
                        key={task}
                        className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700"
                      >
                        {task}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={handleCancelPageSelection}
                  disabled={connectPageMutation.isPending}
                  className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleSelectPage}
                  disabled={
                    !selectedPageId ||
                    !selectedSourceId ||
                    connectPageMutation.isPending ||
                    sourcesLoading
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0879bd] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#06669f] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {connectPageMutation.isPending && (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  )}

                  Connect Page
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Existing integrations */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Connected Facebook Pages
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Manage the Facebook Pages connected to your CRM.
            </p>
          </div>

          <button
            type="button"
            onClick={() => refetchIntegrations()}
            disabled={integrationsLoading}
            title="Refresh integrations"
            className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw
              className={`h-4 w-4 ${
                integrationsLoading ? "animate-spin" : ""
              }`}
            />
          </button>
        </div>

        {integrationsLoading ? (
          <div className="flex items-center justify-center rounded-xl border border-gray-200 bg-white py-12 text-sm text-gray-500">
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Loading Facebook integrations...
          </div>
        ) : integrationsError ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            Unable to load integrations. Please refresh and try again.
          </div>
        ) : integrations.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
             <Webhook className="h-6 w-6 text-[#1877F2]" />
            </div>

            <h3 className="mt-4 font-semibold text-gray-900">
              No Facebook Pages connected
            </h3>

            <p className="mx-auto mt-1 max-w-md text-sm text-gray-500">
              Connect your Facebook account to start receiving leads directly in your enquiries.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {integrations.map((integration) => (
              <ConnectedFacebookCard
                key={integration.id}
                integration={integration}
                sourceName={
                  sourceNames.get(integration.enquirySourceId) ?? ""
                }
                onDisconnect={handleDisconnect}
                disconnecting={
                  disconnectMutation.isPending &&
                  disconnectMutation.variables === integration.id
                }
              />
            ))}
          </div>
        )}
      </div>

      {/* Information */}
      <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#ff851b]" />

          <div>
            <h3 className="text-sm font-semibold text-gray-800">
              How Facebook lead capture works
            </h3>

            <p className="mt-1 text-sm leading-6 text-gray-600">
              Once connected, new leads submitted through your Facebook Lead Ads
              forms will be received through Meta Webhooks and saved as enquiries
              with the selected enquiry source.
            </p>
          </div>
        </div>
      </div>

      {activeIntegrations.length > 0 && (
        <p className="text-xs text-gray-400">
          {activeIntegrations.length} active Facebook{" "}
          {activeIntegrations.length === 1 ? "Page" : "Pages"} connected.
        </p>
      )}
    </div>
  );
}