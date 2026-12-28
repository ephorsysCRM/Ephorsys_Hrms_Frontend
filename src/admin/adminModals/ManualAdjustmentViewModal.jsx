
import {
  CalendarDays,
  FileText,
  IndianRupee,
  User,
} from "lucide-react";

import Modal from "../../UI/Modal";

export default function ManualAdjustmentViewModal({
  isOpen,
  onClose,
  adjustment,
  currency,
}) {
  if (!adjustment) return null;

  const details = [
    {
      label: "Employee Name",
      value: adjustment.employeeName,
      icon: User,
    },
    {
      label: "Employee ID",
      value: adjustment.employeeId,
      icon: User,
    },
    {
      label: "Adjustment Type",
      value:
        adjustment.type === "earning"
          ? "Additional Earning"
          : "Additional Deduction",
      icon: FileText,
    },
    {
      label: "Amount",
      value: currency(adjustment.amount),
      icon: IndianRupee,
    },
    {
      label: "Entered By",
      value: adjustment.enteredBy || "—",
      icon: User,
    },
    {
      label: "Date",
      value: adjustment.date || "—",
      icon: CalendarDays,
    },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Manual Adjustment Details"
      size="lg"
    >
      <div className="space-y-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {details.map((detail) => {
            const Icon = detail.icon;

            return (
              <div
                key={detail.label}
                className="rounded-xl border border-gray-200 p-4"
              >
                <div className="mb-2 flex items-center gap-2 text-gray-500">
                  <Icon size={15} />
                  <span className="text-xs font-medium">
                    {detail.label}
                  </span>
                </div>

                <p className="text-sm font-semibold text-gray-900">
                  {detail.value}
                </p>
              </div>
            );
          })}
        </div>

        <div className="rounded-xl border border-gray-200 p-4">
          <p className="mb-2 text-xs font-medium text-gray-500">
            Reason / Description
          </p>

          <p className="text-sm leading-6 text-gray-800">
            {adjustment.reason}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <div>
            <p className="text-xs text-gray-500">
              Approval Status
            </p>

            <span
              className={`mt-1 inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                adjustment.status === "Approved"
                  ? "bg-green-50 text-green-700"
                  : adjustment.status === "Rejected"
                  ? "bg-red-50 text-red-700"
                  : "bg-amber-50 text-amber-700"
              }`}
            >
              {adjustment.status}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
}
