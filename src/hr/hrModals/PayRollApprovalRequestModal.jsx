
import { useEffect, useState } from "react";
import {
  UserRound,
  Building2,
  FileText,
  CalendarDays,
  MessageSquare,
  ArrowUpRight,
  XCircle,
} from "lucide-react";

import Modal from "../../UI/Modal";

const PayrollApprovalRequestModal = ({
  isOpen,
  onClose,
  request,
  onAction,
  formatCurrency,
  formatDate,
}) => {
  const [remarks, setRemarks] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen && request) {
      setRemarks(request.remarks || "");
      setError("");
    }
  }, [isOpen, request]);

  if (!request) return null;

  const statusStyle = (status) => {
    switch (status) {
      case "Pending HR":
        return "bg-gray-100 text-black border-gray-300";
      case "Sent to Admin":
        return "bg-white text-gray-700 border-gray-400";
      case "Approved":
        return "bg-black text-white border-black";
      case "Rejected":
        return "bg-white text-gray-500 border-gray-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const handleAction = (status) => {
    if (!remarks.trim()) {
      setError("Please add HR remarks before continuing.");
      return;
    }

    onAction(request.id, status, remarks.trim());
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Review Payroll Request"
      size="lg"
    >
      {/* Request Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <p className="text-xs text-gray-500">
            REQUEST ID
          </p>

          <h3 className="font-bold text-lg mt-1">
            {request.id}
          </h3>
        </div>

        <span
          className={`w-fit px-3 py-1.5 rounded-full text-xs border ${statusStyle(
            request.status
          )}`}
        >
          {request.status}
        </span>
      </div>

      {/* Employee Information */}
      <div className="border border-gray-200 rounded-xl p-4 mb-5">
        <h3 className="font-semibold mb-4">
          Employee Information
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-start gap-2">
            <UserRound
              size={17}
              className="text-gray-500 mt-0.5"
            />

            <div>
              <p className="text-xs text-gray-500">
                Employee Name
              </p>

              <p className="text-sm font-semibold mt-1">
                {request.employee}
              </p>

              <p className="text-xs text-gray-500 mt-1">
                {request.employeeId}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Building2
              size={17}
              className="text-gray-500 mt-0.5"
            />

            <div>
              <p className="text-xs text-gray-500">
                Department
              </p>

              <p className="text-sm font-semibold mt-1">
                {request.department}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <FileText
              size={17}
              className="text-gray-500 mt-0.5"
            />

            <div>
              <p className="text-xs text-gray-500">
                Request Type
              </p>

              <p className="text-sm font-semibold mt-1">
                {request.type}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <CalendarDays
              size={17}
              className="text-gray-500 mt-0.5"
            />

            <div>
              <p className="text-xs text-gray-500">
                Request Date
              </p>

              <p className="text-sm font-semibold mt-1">
                {formatDate(request.date)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Requested Amount */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-5">
        <p className="text-xs text-gray-500">
          Requested Amount
        </p>

        <h2 className="text-2xl font-bold mt-2">
          {formatCurrency(request.amount)}
        </h2>
      </div>

      {/* Employee Reason */}
      <div className="mb-5">
        <h3 className="text-sm font-semibold mb-2">
          Reason for Request
        </h3>

        <div className="border border-gray-200 rounded-xl p-4 text-sm text-gray-600">
          {request.reason}
        </div>
      </div>

      {/* HR Remarks */}
      <div className="mb-5">
        <label className="text-sm font-semibold flex items-center gap-2 mb-2">
          <MessageSquare size={16} />
          HR Review Remarks
        </label>

        <textarea
          value={remarks}
          onChange={(e) => {
            setRemarks(e.target.value);
            setError("");
          }}
          rows={3}
          disabled={request.status !== "Pending HR"}
          placeholder="Write your review remarks here..."
          className="w-full border border-gray-300 rounded-lg p-3 text-sm outline-none focus:border-black resize-none disabled:bg-gray-50"
        />

        {error && (
          <p className="text-xs text-red-600 mt-2">
            {error}
          </p>
        )}
      </div>

      {/* Previous Remarks */}
      {request.status !== "Pending HR" && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-5">
          <p className="text-xs text-gray-500 mb-1">
            Previous HR Remarks
          </p>

          <p className="text-sm">
            {request.remarks || "No remarks available."}
          </p>
        </div>
      )}

      {/* Footer Actions */}
      <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4 border-t border-gray-100">
        <button
          onClick={onClose}
          className="border border-gray-300 rounded-lg px-4 py-2.5 text-sm hover:bg-gray-100"
        >
          Close
        </button>

        {request.status === "Pending HR" && (
          <>
            <button
              onClick={() => handleAction("Rejected")}
              className="flex items-center justify-center gap-2 border border-gray-300 rounded-lg px-4 py-2.5 text-sm hover:bg-gray-100"
            >
              <XCircle size={16} />
              Reject Request
            </button>

            <button
              onClick={() => handleAction("Sent to Admin")}
              className="flex items-center justify-center gap-2 bg-black text-white rounded-lg px-4 py-2.5 text-sm hover:bg-gray-800"
            >
              <ArrowUpRight size={16} />
              Forward to Admin
            </button>
          </>
        )}
      </div>
    </Modal>
  );
};

export default PayrollApprovalRequestModal;
