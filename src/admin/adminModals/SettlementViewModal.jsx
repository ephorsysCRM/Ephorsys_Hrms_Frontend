import {
  User,
  CalendarDays,
  IndianRupee,
  FileText,
} from "lucide-react";

import Modal from "../../UI/Modal";

export default function SettlementViewModal({
  isOpen,
  onClose,
  settlement,
  money,
  calculateSettlement,
}) {
  if (!settlement) return null;

  const calculation = calculateSettlement(settlement);

  const earnings = [
    ["Pending Salary", settlement.pendingSalary],
    ["Leave Encashment", settlement.leaveEncashment],
    ["Reimbursement", settlement.reimbursement],
  ];

  const recoveries = [
    ["LOP Recovery", settlement.lopRecovery],
    ["Notice Pay / Recovery", settlement.noticePay],
    ["Advance / Loan Recovery", settlement.advanceRecovery],
    ["Asset Recovery", settlement.assetRecovery],
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Settlement Details"
      size="xl"
    >
      <div className="space-y-5">
        {/* Employee details */}
        <div className="rounded-xl bg-gray-50 p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-white p-3">
              <User size={22} className="text-gray-700" />
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                {settlement.employeeName}
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                {settlement.employeeId} · {settlement.department}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                {settlement.designation}
              </p>
            </div>
          </div>
        </div>

        {/* Employment dates */}
        <div>
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900">
            <CalendarDays size={17} />
            Employment Details
          </h3>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              ["Joining Date", settlement.joiningDate],
              ["Resignation Date", settlement.resignationDate],
              ["Last Working Day", settlement.lastWorkingDate],
              ["Settlement Date", settlement.settlementDate],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-gray-100 p-3">
                <p className="text-xs text-gray-500">{label}</p>
                <p className="mt-1 text-sm font-medium text-gray-900">
                  {value || "—"}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Earnings */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-gray-900">
            Earnings
          </h3>

          <div className="overflow-hidden rounded-lg border border-gray-200">
            {earnings.map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between gap-3 border-b border-gray-100 px-4 py-3 text-sm last:border-0"
              >
                <span className="text-gray-600">{label}</span>
                <span className="font-medium text-gray-900">
                  {money(value)}
                </span>
              </div>
            ))}

            <div className="flex justify-between bg-gray-50 px-4 py-3 text-sm font-semibold">
              <span>Total Earnings</span>
              <span>{money(calculation.earnings)}</span>
            </div>
          </div>
        </div>

        {/* Recoveries */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-gray-900">
            Recoveries
          </h3>

          <div className="overflow-hidden rounded-lg border border-gray-200">
            {recoveries.map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between gap-3 border-b border-gray-100 px-4 py-3 text-sm last:border-0"
              >
                <span className="text-gray-600">{label}</span>
                <span className="font-medium text-gray-900">
                  {money(value)}
                </span>
              </div>
            ))}

            <div className="flex justify-between bg-gray-50 px-4 py-3 text-sm font-semibold">
              <span>Total Recoveries</span>
              <span>{money(calculation.recoveries)}</span>
            </div>
          </div>
        </div>

        {/* Final amount */}
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <IndianRupee size={17} />
            Final Settlement Amount
          </div>

          <p className="mt-2 text-2xl font-bold text-gray-900">
            {money(calculation.finalAmount)}
          </p>

          <p className="mt-1 text-xs text-gray-500">
            Total earnings minus total recoveries.
          </p>
        </div>

        {/* Remarks */}
        <div>
          <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-900">
            <FileText size={16} />
            Remarks
          </h3>

          <p className="rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
            {settlement.remarks || "No remarks added."}
          </p>
        </div>

        <div className="flex justify-end border-t border-gray-100 pt-4">
          <button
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