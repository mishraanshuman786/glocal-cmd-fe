export default function WebsiteIntegrationPage() {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-semibold text-[#10243a]">
          Website Integration
        </h3>

        <p className="mt-1 text-sm text-[#718096]">
          Connect your website forms to automatically capture enquiries
          in your CRM.
        </p>
      </div>

      <div className="rounded-[20px] border border-gray-100 bg-white p-10 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
          <span className="text-xl font-bold text-[#0879bd]">&lt;/&gt;</span>
        </div>

        <h4 className="mt-4 font-semibold text-[#263746]">
          Website integration is coming soon
        </h4>

        <p className="mt-2 text-sm text-[#718096]">
          You will be able to configure your website enquiry forms
          and automatically send submissions to your CRM.
        </p>
      </div>
    </div>
  );
}