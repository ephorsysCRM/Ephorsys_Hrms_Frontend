import { useState } from "react";
import {
  FileText,
  Eye,
  CalendarDays,
  IndianRupee,
  CheckCircle2,
  Building2,
  Wallet,
  ChevronDown,
} from "lucide-react";
import PayslipPreviewModal from "../employeeModal/PaySlipPreviewModal";

const PayrollSalarySlip = () => {
  const [selectedMonth, setSelectedMonth] = useState("December");
  const [selectedYear, setSelectedYear] = useState("2026");
  const [showPayslip, setShowPayslip] = useState(false);

  const employee = {
    name: "Rahul Sharma",
    employeeId: "EMP001",
    designation: "HR Executive",
    department: "Human Resources",
    joiningDate: "15 January 2024",
    bankName: "State Bank of India",
    accountNumber: "XXXX XXXX 4521",
    panNumber: "ABCDE1234F",
  };

  const salary = {
    basic: 25000,
    hra: 10000,
    conveyance: 2000,
    medical: 1500,
    special: 6500,
    pf: 3000,
    professionalTax: 200,
    tds: 1800,
  };

  const earnings = [
    { label: "Basic Salary", amount: salary.basic },
    { label: "House Rent Allowance", amount: salary.hra },
    { label: "Conveyance Allowance", amount: salary.conveyance },
    { label: "Medical Allowance", amount: salary.medical },
    { label: "Special Allowance", amount: salary.special },
  ];

  const deductions = [
    { label: "Provident Fund (PF)", amount: salary.pf },
    { label: "Professional Tax", amount: salary.professionalTax },
    { label: "TDS", amount: salary.tds },
  ];

  const totalEarnings = earnings.reduce(
    (total, item) => total + item.amount,
    0
  );

  const totalDeductions = deductions.reduce(
    (total, item) => total + item.amount,
    0
  );

  const netSalary = totalEarnings - totalDeductions;

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const monthOptions = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const handleView = () => {
    setShowPayslip(true);
  };

  const handleClose = () => {
    setShowPayslip(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-3 py-4 sm:px-5 sm:py-6 lg:px-7 lg:py-7">
      <div className="mx-auto max-w-7xl space-y-5 sm:space-y-6">

        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              My Payslip
            </h1>
            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              View your monthly salary slip.
            </p>
          </div>
        </div>

        {/* Month and Year Filter */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
          <div className="mb-3 flex items-center gap-2">
            <CalendarDays size={18} className="text-gray-600" />
            <h2 className="text-sm font-semibold text-gray-900">
              Select Salary Period
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {/* Month */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-gray-600">
                Month
              </label>

              <div className="relative">
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="w-full appearance-none rounded-lg border border-gray-200 bg-white px-3 py-2.5 pr-9 text-sm text-gray-700 outline-none focus:border-gray-400"
                >
                  {monthOptions.map((month) => (
                    <option key={month} value={month}>
                      {month}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                />
              </div>
            </div>

            {/* Year */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-gray-600">
                Year
              </label>

              <div className="relative">
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="w-full appearance-none rounded-lg border border-gray-200 bg-white px-3 py-2.5 pr-9 text-sm text-gray-700 outline-none focus:border-gray-400"
                >
                  {["2026", "2025", "2024"].map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Salary Summary */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          {[
            {
              label: "Gross Earnings",
              amount: totalEarnings,
              icon: Wallet,
            },
            {
              label: "Total Deductions",
              amount: totalDeductions,
              icon: IndianRupee,
            },
            {
              label: "Net Salary",
              amount: netSalary,
              icon: FileText,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="min-w-0 rounded-xl border border-gray-200 bg-white p-3 sm:p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-gray-500 sm:text-sm">
                    {item.label}
                  </p>

                  <Icon size={18} className="shrink-0 text-gray-500" />
                </div>

                <h3 className="mt-3 wrap-break-word text-lg font-semibold text-gray-900 sm:text-2xl">
                  {formatCurrency(item.amount)}
                </h3>
              </div>
            );
          })}

          {/* Payment Status */}
          <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-3 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-gray-500 sm:text-sm">
                Payment Status
              </p>

              <CheckCircle2 size={18} className="shrink-0 text-gray-500" />
            </div>

            <div className="mt-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700">
                <CheckCircle2 size={14} />
                Paid
              </span>
            </div>
          </div>
        </div>

        {/* Employee Details */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <div className="border-b border-gray-100 px-4 py-4 sm:px-5">
            <h2 className="text-sm font-semibold text-gray-900 sm:text-base">
              Employee Information
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-3">
            {[
              ["Employee Name", employee.name],
              ["Employee ID", employee.employeeId],
              ["Designation", employee.designation],
              ["Department", employee.department],
              ["Date of Joining", employee.joiningDate],
              ["Salary Period", `${selectedMonth} ${selectedYear}`],
            ].map(([label, value]) => (
              <div key={label} className="min-w-0">
                <p className="text-xs text-gray-500">{label}</p>

                <p className="mt-1 wrap-break-word text-sm font-medium text-gray-800">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Earnings and Deductions */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

          {/* Earnings */}
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="border-b border-gray-100 px-4 py-4 sm:px-5">
              <h2 className="text-sm font-semibold text-gray-900 sm:text-base">
                Earnings
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Salary components for this month
              </p>
            </div>

            <div className="space-y-4 p-4 sm:p-5">
              {earnings.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start justify-between gap-3"
                >
                  <span className="min-w-0 text-xs text-gray-600 sm:text-sm">
                    {item.label}
                  </span>

                  <span className="shrink-0 text-xs font-medium text-gray-900 sm:text-sm">
                    {formatCurrency(item.amount)}
                  </span>
                </div>
              ))}

              <div className="flex items-center justify-between gap-3 border-t border-gray-200 pt-4">
                <span className="text-sm font-semibold text-gray-900">
                  Total Earnings
                </span>

                <span className="text-sm font-semibold text-gray-900">
                  {formatCurrency(totalEarnings)}
                </span>
              </div>
            </div>
          </div>

          {/* Deductions */}
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="border-b border-gray-100 px-4 py-4 sm:px-5">
              <h2 className="text-sm font-semibold text-gray-900 sm:text-base">
                Deductions
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Statutory and other deductions
              </p>
            </div>

            <div className="space-y-4 p-4 sm:p-5">
              {deductions.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start justify-between gap-3"
                >
                  <span className="min-w-0 text-xs text-gray-600 sm:text-sm">
                    {item.label}
                  </span>

                  <span className="shrink-0 text-xs font-medium text-gray-900 sm:text-sm">
                    {formatCurrency(item.amount)}
                  </span>
                </div>
              ))}

              <div className="flex items-center justify-between gap-3 border-t border-gray-200 pt-4">
                <span className="text-sm font-semibold text-gray-900">
                  Total Deductions
                </span>

                <span className="text-sm font-semibold text-gray-900">
                  {formatCurrency(totalDeductions)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Net Pay */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium text-gray-500 sm:text-sm">
                Net Payable Salary
              </p>

              <h2 className="mt-1 text-2xl font-semibold text-gray-900 sm:text-3xl">
                {formatCurrency(netSalary)}
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Amount credited after all deductions
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-lg border border-gray-200 bg-gray-50 px-3 py-2">
              <CheckCircle2 size={17} className="text-gray-700" />

              <span className="text-xs font-medium text-gray-700">
                Payment Completed
              </span>
            </div>
          </div>
        </div>

        {/* Bank Details */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <div className="flex items-center gap-2 border-b border-gray-100 px-4 py-4 sm:px-5">
            <Building2 size={18} className="text-gray-600" />

            <h2 className="text-sm font-semibold text-gray-900 sm:text-base">
              Bank Account Details
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-3">
            {[
              ["Bank Name", employee.bankName],
              ["Account Number", employee.accountNumber],
              ["PAN Number", employee.panNumber],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-xs text-gray-500">{label}</p>

                <p className="mt-1 text-sm font-medium text-gray-800">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Payslip Actions */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-gray-100 p-3">
                <FileText size={21} className="text-gray-700" />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-900">
                  {selectedMonth} {selectedYear} Payslip
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  Your monthly salary statement
                </p>
              </div>
            </div>

            <button
              onClick={handleView}
              className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50 sm:text-sm"
            >
              <Eye size={15} />
              View Payslip
            </button>
          </div>
        </div>

      </div>

      {/* Separate Payslip Preview Modal */}
      <PayslipPreviewModal
        isOpen={showPayslip}
        onClose={handleClose}
        employee={employee}
        selectedMonth={selectedMonth}
        selectedYear={selectedYear}
        earnings={earnings}
        deductions={deductions}
        totalEarnings={totalEarnings}
        totalDeductions={totalDeductions}
        netSalary={netSalary}
        formatCurrency={formatCurrency}
      />

    </div>
  );
};

export default PayrollSalarySlip;