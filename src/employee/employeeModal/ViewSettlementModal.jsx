
import { FileText, CalendarDays, IndianRupee } from "lucide-react";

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

const ViewSettlementModal = ({ settlement }) => {
  if (!settlement) return null;

  const totalEarnings = Object.values(settlement.earnings).reduce(
    (sum, amount) => sum + amount,
    0
  );

  const totalDeductions = Object.values(settlement.deductions).reduce(
    (sum, amount) => sum + amount,
    0
  );

  const finalAmount = totalEarnings - totalDeductions;

  const earningItems = [
    ["Pending Salary", settlement.earnings.pendingSalary],
    ["Leave Encashment", settlement.earnings.leaveEncashment],
    ["Other Earnings", settlement.earnings.otherEarnings],
  ];

  const deductionItems = [
    ["LOP Deduction", settlement.deductions.lopDeduction],
    ["Notice Period Recovery", settlement.deductions.noticePeriodRecovery],
    ["Loan Recovery", settlement.deductions.loanRecovery],
    ["Other Deductions", settlement.deductions.otherDeductions],
  ];

  return (
    <div className="space-y-5">
      {/* Employee Details */}
      <div className="rounded-xl bg-gray-50 p-4">
        <h3 className="mb-3 text-sm font-semibold text-gray-900">
          Employee Details
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-500">Employee Name</p>
            <p className="mt-1 text-sm font-semibold text-gray-900">
              {settlement.employeeName}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Employee ID</p>
            <p className="mt-1 text-sm font-semibold text-gray-900">
              {settlement.employeeId}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Resignation Date</p>
            <p className="mt-1 text-sm font-medium text-gray-900">
              {formatDate(settlement.resignationDate)}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Last Working Date</p>
            <p className="mt-1 text-sm font-medium text-gray-900">
              {formatDate(settlement.lastWorkingDate)}
            </p>
          </div>
        </div>
      </div>

      {/* Earnings */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-gray-900">
          Earnings
        </h3>

        <div className="space-y-3">
          {earningItems.map(([label, amount]) => (
            <div
              key={label}
              className="flex justify-between gap-3 text-sm"
            >
              <span className="text-gray-600">{label}</span>
              <span className="font-medium text-gray-900">
                {formatCurrency(amount)}
              </span>
            </div>
          ))}

          <div className="flex justify-between border-t border-gray-200 pt-3 text-sm font-semibold">
            <span>Total Earnings</span>
            <span className="text-green-700">
              {formatCurrency(totalEarnings)}
            </span>
          </div>
        </div>
      </div>

      {/* Deductions */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-gray-900">
          Deductions & Recoveries
        </h3>

        <div className="space-y-3">
          {deductionItems.map(([label, amount]) => (
            <div
              key={label}
              className="flex justify-between gap-3 text-sm"
            >
              <span className="text-gray-600">{label}</span>
              <span className="font-medium text-gray-900">
                {formatCurrency(amount)}
              </span>
            </div>
          ))}

          <div className="flex justify-between border-t border-gray-200 pt-3 text-sm font-semibold">
            <span>Total Deductions</span>
            <span className="text-red-600">
              {formatCurrency(totalDeductions)}
            </span>
          </div>
        </div>
      </div>

      {/* Final Amount */}
      <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
        <p className="text-sm text-gray-500">
          Net Final Settlement Amount
        </p>

        <h2 className="mt-2 text-2xl font-bold text-gray-900">
          {formatCurrency(finalAmount)}
        </h2>

        <p className="mt-1 text-xs text-gray-500">
          Total earnings minus total deductions
        </p>
      </div>

      {/* Status */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-lg border border-gray-200 p-3">
          <p className="text-xs text-gray-500">Settlement Status</p>
          <p className="mt-2 text-sm font-semibold text-gray-900">
            {settlement.status}
          </p>
        </div>

        <div className="rounded-lg border border-gray-200 p-3">
          <p className="text-xs text-gray-500">Payment Status</p>
          <p className="mt-2 text-sm font-semibold text-gray-900">
            {settlement.paymentStatus}
          </p>
        </div>
      </div>

      <div className="rounded-lg bg-gray-50 p-3">
        <p className="text-xs leading-5 text-gray-600">
          This statement is for employee reference. The final amount
          and payment are subject to HR/Finance verification and
          company settlement policy.
        </p>
      </div>
    </div>
  );
};

export default ViewSettlementModal;
