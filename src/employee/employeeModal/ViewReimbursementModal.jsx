
import {
  FileText,
  CalendarDays,
  IndianRupee,
  Receipt,
} from "lucide-react";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);

const formatDate = (date) => {
  if (!date || date === "-") return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

const ViewReimbursementModal = ({ request }) => {
  if (!request) return null;

  const statusColors = {
    Approved: "bg-green-50 text-green-700",
    Pending: "bg-amber-50 text-amber-700",
    Rejected: "bg-red-50 text-red-600",
  };

  const paymentColors = {
    Paid: "bg-green-50 text-green-700",
    Pending: "bg-amber-50 text-amber-700",
    "Not Paid": "bg-gray-100 text-gray-600",
  };

  return (
    <div className="space-y-5">
      {/* Claim ID and Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-gray-50 p-4">
        <div>
          <p className="text-xs text-gray-500">Claim Reference</p>
          <h3 className="mt-1 font-semibold text-gray-900">
            {request.id}
          </h3>
        </div>

        <span
          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusColors[request.status]}`}
        >
          {request.status}
        </span>
      </div>

      {/* Claim Details */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-gray-900">
          Claim Information
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-gray-200 p-3">
            <div className="flex items-center gap-2 text-gray-500">
              <Receipt size={16} />
              <span className="text-xs">Claim Type</span>
            </div>
            <p className="mt-2 text-sm font-semibold text-gray-900">
              {request.type}
            </p>
          </div>

          <div className="rounded-lg border border-gray-200 p-3">
            <div className="flex items-center gap-2 text-gray-500">
              <CalendarDays size={16} />
              <span className="text-xs">Expense Date</span>
            </div>
            <p className="mt-2 text-sm font-semibold text-gray-900">
              {formatDate(request.date)}
            </p>
          </div>

          <div className="rounded-lg border border-gray-200 p-3">
            <div className="flex items-center gap-2 text-gray-500">
              <IndianRupee size={16} />
              <span className="text-xs">Requested Amount</span>
            </div>
            <p className="mt-2 text-sm font-semibold text-gray-900">
              {formatCurrency(request.requestedAmount)}
            </p>
          </div>

          <div className="rounded-lg border border-gray-200 p-3">
            <div className="flex items-center gap-2 text-gray-500">
              <IndianRupee size={16} />
              <span className="text-xs">Approved Amount</span>
            </div>
            <p className="mt-2 text-sm font-semibold text-gray-900">
              {request.status === "Approved"
                ? formatCurrency(request.approvedAmount)
                : "Not approved yet"}
            </p>
          </div>
        </div>
      </div>

      {/* Description */}
      <div>
        <h3 className="mb-2 text-sm font-semibold text-gray-900">
          Description
        </h3>
        <p className="rounded-lg border border-gray-200 p-3 text-sm leading-6 text-gray-600">
          {request.description}
        </p>
      </div>

      {/* Receipt */}
      <div>
        <h3 className="mb-2 text-sm font-semibold text-gray-900">
          Supporting Document
        </h3>

        <div className="flex items-center gap-3 rounded-lg border border-gray-200 p-3">
          <div className="rounded-lg bg-gray-100 p-2">
            <FileText size={20} className="text-gray-600" />
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-gray-800">
              {request.receiptName || "No receipt attached"}
            </p>
            <p className="mt-0.5 text-xs text-gray-500">
              Receipt / Bill attachment
            </p>
          </div>
        </div>
      </div>

      {/* Payment Details */}
      <div>
        <h3 className="mb-2 text-sm font-semibold text-gray-900">
          Payment Information
        </h3>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-gray-200 p-3">
          <div>
            <p className="text-xs text-gray-500">Payment Status</p>
            <span
              className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${paymentColors[request.paymentStatus] || paymentColors.Pending}`}
            >
              {request.paymentStatus}
            </span>
          </div>

          <div className="text-right">
            <p className="text-xs text-gray-500">Payment Date</p>
            <p className="mt-2 text-sm font-medium text-gray-800">
              {formatDate(request.paymentDate)}
            </p>
          </div>
        </div>
      </div>

      <p className="rounded-lg bg-gray-50 p-3 text-xs leading-5 text-gray-500">
        Reimbursement approval and payment are handled by HR/Admin
        according to company policy.
      </p>
    </div>
  );
};

export default ViewReimbursementModal;
