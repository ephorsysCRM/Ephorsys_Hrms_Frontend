
import { useState } from "react";
import {
  Eye,
  Wallet,
  CalendarDays,
  FileText,
  IndianRupee,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import Modal from "../../UI/Modal";
import ViewSettlementModal from "../employeeModal/ViewSettlementModal";

const settlementData = {
  settlementId: "FNF-2026-001",
  employeeId: "EMP-1025",
  employeeName: "Ananya Sharma",
  department: "Development",
  designation: "Software Developer",
  resignationDate: "2026-11-15",
  lastWorkingDate: "2026-12-15",
  settlementDate: "-",
  status: "Processing",
  paymentStatus: "Pending",

  earnings: {
    pendingSalary: 25000,
    leaveEncashment: 6000,
    otherEarnings: 2000,
  },

  deductions: {
    lopDeduction: 1500,
    noticePeriodRecovery: 0,
    loanRecovery: 3000,
    otherDeductions: 500,
  },

  remarks:
    "Your full and final settlement is currently being reviewed by the HR and Finance departments.",
};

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
    month: "short",
    year: "numeric",
  });
};

const MyFullAndFinalSettlement = () => {
  const [selectedSettlement, setSelectedSettlement] = useState(null);

  const totalEarnings = Object.values(
    settlementData.earnings
  ).reduce((total, amount) => total + amount, 0);

  const totalDeductions = Object.values(
    settlementData.deductions
  ).reduce((total, amount) => total + amount, 0);

  const finalAmount = totalEarnings - totalDeductions;

  const statusStyles = {
    Processing: "bg-amber-50 text-amber-700",
    Pending: "bg-gray-100 text-gray-700",
    Completed: "bg-green-50 text-green-700",
    Paid: "bg-green-50 text-green-700",
  };

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            My Full & Final Settlement
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            View your final salary calculation and settlement status.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSelectedSettlement(settlementData)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
        >
          <Eye size={17} />
          View Settlement
        </button>
      </div>

      {/* Information Notice */}
      <div className="flex gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4">
        <AlertCircle size={20} className="mt-0.5 shrink-0 text-gray-600" />

        <div>
          <p className="text-sm font-semibold text-gray-800">
            Full & Final Settlement Information
          </p>
          <p className="mt-1 text-sm leading-6 text-gray-600">
            This page displays your final salary, eligible leave
            encashment, pending dues and applicable deductions when
            leaving the organisation.
          </p>
        </div>
      </div>

      {/* Employee Information */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="mb-4 text-base font-semibold text-gray-900">
          Employee Information
        </h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-xs text-gray-500">Employee Name</p>
            <p className="mt-1 text-sm font-semibold text-gray-900">
              {settlementData.employeeName}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Employee ID</p>
            <p className="mt-1 text-sm font-semibold text-gray-900">
              {settlementData.employeeId}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Department</p>
            <p className="mt-1 text-sm font-semibold text-gray-900">
              {settlementData.department}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Designation</p>
            <p className="mt-1 text-sm font-semibold text-gray-900">
              {settlementData.designation}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Resignation Date</p>
            <p className="mt-1 text-sm font-semibold text-gray-900">
              {formatDate(settlementData.resignationDate)}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Last Working Date</p>
            <p className="mt-1 text-sm font-semibold text-gray-900">
              {formatDate(settlementData.lastWorkingDate)}
            </p>
          </div>
        </div>
      </div>

      {/* Settlement Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Earnings</p>
              <h2 className="mt-2 text-xl font-bold text-gray-900">
                {formatCurrency(totalEarnings)}
              </h2>
            </div>

            <div className="rounded-xl bg-green-50 p-3">
              <Wallet size={22} className="text-green-600" />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Deductions</p>
              <h2 className="mt-2 text-xl font-bold text-gray-900">
                {formatCurrency(totalDeductions)}
              </h2>
            </div>

            <div className="rounded-xl bg-red-50 p-3">
              <IndianRupee size={22} className="text-red-600" />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">
                Estimated Final Amount
              </p>
              <h2 className="mt-2 text-xl font-bold text-gray-900">
                {formatCurrency(finalAmount)}
              </h2>
            </div>

            <div className="rounded-xl bg-gray-100 p-3">
              <IndianRupee size={22} className="text-gray-700" />
            </div>
          </div>
        </div>
      </div>

      {/* Settlement Details */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Earnings */}
        <div className="rounded-xl border border-gray-200 bg-white">
          <div className="border-b border-gray-200 px-5 py-4">
            <h2 className="font-semibold text-gray-900">
              Earnings
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Amount payable to the employee
            </p>
          </div>

          <div className="space-y-4 p-5">
            <div className="flex justify-between gap-3 text-sm">
              <span className="text-gray-600">Pending Salary</span>
              <span className="font-medium text-gray-900">
                {formatCurrency(settlementData.earnings.pendingSalary)}
              </span>
            </div>

            <div className="flex justify-between gap-3 text-sm">
              <span className="text-gray-600">Leave Encashment</span>
              <span className="font-medium text-gray-900">
                {formatCurrency(settlementData.earnings.leaveEncashment)}
              </span>
            </div>

            <div className="flex justify-between gap-3 text-sm">
              <span className="text-gray-600">Other Earnings</span>
              <span className="font-medium text-gray-900">
                {formatCurrency(settlementData.earnings.otherEarnings)}
              </span>
            </div>

            <div className="flex justify-between border-t border-gray-200 pt-4 text-sm font-semibold">
              <span className="text-gray-900">Total Earnings</span>
              <span className="text-green-700">
                {formatCurrency(totalEarnings)}
              </span>
            </div>
          </div>
        </div>

        {/* Deductions */}
        <div className="rounded-xl border border-gray-200 bg-white">
          <div className="border-b border-gray-200 px-5 py-4">
            <h2 className="font-semibold text-gray-900">
              Deductions & Recoveries
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Applicable amounts deducted from settlement
            </p>
          </div>

          <div className="space-y-4 p-5">
            <div className="flex justify-between gap-3 text-sm">
              <span className="text-gray-600">LOP Deduction</span>
              <span className="font-medium text-gray-900">
                {formatCurrency(settlementData.deductions.lopDeduction)}
              </span>
            </div>

            <div className="flex justify-between gap-3 text-sm">
              <span className="text-gray-600">
                Notice Period Recovery
              </span>
              <span className="font-medium text-gray-900">
                {formatCurrency(settlementData.deductions.noticePeriodRecovery)}
              </span>
            </div>

            <div className="flex justify-between gap-3 text-sm">
              <span className="text-gray-600">Loan Recovery</span>
              <span className="font-medium text-gray-900">
                {formatCurrency(settlementData.deductions.loanRecovery)}
              </span>
            </div>

            <div className="flex justify-between gap-3 text-sm">
              <span className="text-gray-600">Other Deductions</span>
              <span className="font-medium text-gray-900">
                {formatCurrency(settlementData.deductions.otherDeductions)}
              </span>
            </div>

            <div className="flex justify-between border-t border-gray-200 pt-4 text-sm font-semibold">
              <span className="text-gray-900">Total Deductions</span>
              <span className="text-red-600">
                {formatCurrency(totalDeductions)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Final Settlement Amount */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-gray-500">
              Final Settlement Amount
            </p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900">
              {formatCurrency(finalAmount)}
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Total earnings minus total deductions
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSelectedSettlement(settlementData)}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <FileText size={17} />
            View Full Statement
          </button>
        </div>
      </div>

      {/* Settlement Status */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="mb-4 font-semibold text-gray-900">
          Settlement Status
        </h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-amber-50 p-3">
              <Clock size={20} className="text-amber-600" />
            </div>

            <div>
              <p className="text-xs text-gray-500">
                Settlement Processing
              </p>
              <span
                className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[settlementData.status]}`}
              >
                {settlementData.status}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-gray-100 p-3">
              <IndianRupee size={20} className="text-gray-600" />
            </div>

            <div>
              <p className="text-xs text-gray-500">Payment Status</p>
              <span
                className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[settlementData.paymentStatus]}`}
              >
                {settlementData.paymentStatus}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-lg bg-gray-50 p-3">
          <p className="text-sm text-gray-600">
            {settlementData.remarks}
          </p>
        </div>
      </div>

      {/* View Settlement Modal */}
      <Modal
        isOpen={!!selectedSettlement}
        onClose={() => setSelectedSettlement(null)}
        title="Full & Final Settlement Statement"
        size="lg"
      >
        <ViewSettlementModal settlement={selectedSettlement} />
      </Modal>
    </div>
  );
};

export default MyFullAndFinalSettlement;
