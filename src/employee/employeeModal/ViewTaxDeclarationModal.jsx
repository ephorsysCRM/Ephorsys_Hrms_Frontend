
import {
  FileText,
  CalendarDays,
  IndianRupee,
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle,
} from "lucide-react";

const ViewTaxDeclarationModal = ({ declaration }) => {
  if (!declaration) return null;

  const statusConfig = {
    Approved: {
      icon: CheckCircle,
      style: "bg-green-50 text-green-700 border-green-200",
      message: "Your declaration has been approved by HR/Admin.",
    },
    Pending: {
      icon: Clock,
      style: "bg-yellow-50 text-yellow-700 border-yellow-200",
      message: "Your declaration is waiting for HR/Admin verification.",
    },
    Rejected: {
      icon: XCircle,
      style: "bg-red-50 text-red-700 border-red-200",
      message: "Your declaration was rejected. Contact HR for clarification.",
    },
  };

  const status = statusConfig[declaration.status] || {
    icon: AlertCircle,
    style: "bg-gray-50 text-gray-600 border-gray-200",
    message: "Status information is currently unavailable.",
  };

  const StatusIcon = status.icon;

  const details = [
    {
      label: "Declaration Type",
      value: declaration.declarationType,
    },
    {
      label: "Financial Year",
      value: declaration.financialYear,
    },
    {
      label: "Declared Amount",
      value: `₹${Number(declaration.amount).toLocaleString("en-IN")}`,
    },
    {
      label: "Submitted Date",
      value: declaration.submittedDate,
    },
    {
      label: "Description",
      value: declaration.description || "No description provided",
    },
  ];

  return (
    <div className="space-y-6">

      {/* Status */}
      <div className={`rounded-xl border p-4 ${status.style}`}>
        <div className="flex items-center gap-2 font-semibold">
          <StatusIcon size={19} />
          {declaration.status}
        </div>

        <p className="mt-2 text-sm">
          {status.message}
        </p>
      </div>

      {/* Declaration Details */}
      <div>
        <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-gray-500">
          Declaration Information
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {details.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-gray-200 bg-gray-50 p-4"
            >
              <p className="text-xs font-medium text-gray-500">
                {item.label}
              </p>

              <p className="mt-2 break-words text-sm font-semibold text-gray-900">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Supporting Document */}
      <div>
        <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-gray-500">
          Supporting Document
        </h3>

        <div className="flex items-center gap-3 rounded-xl border border-gray-200 p-4">

          <div className="rounded-lg bg-gray-100 p-3">
            <FileText size={22} className="text-gray-700" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="break-all text-sm font-semibold text-gray-900">
              {declaration.documentName || "No document uploaded"}
            </p>

            <p className="mt-1 text-xs text-gray-500">
              Supporting document
            </p>
          </div>

        </div>
      </div>

      {/* Information Note */}
      <div className="flex items-start gap-2 rounded-xl bg-gray-50 p-4 text-sm text-gray-600">
        <AlertCircle size={18} className="mt-0.5 shrink-0" />

        <p>
          This information is displayed from your submitted tax declaration.
          For corrections or clarification, contact HR/Admin.
        </p>
      </div>

    </div>
  );
};

export default ViewTaxDeclarationModal;
