
import { useState } from "react";
import {
  IndianRupee,
  Wallet,
  TrendingUp,
  CalendarDays,
  Download,
  FileText,
  Eye,
  ChevronDown,
  BriefcaseBusiness,
  CircleCheck,
} from "lucide-react";

import Modal from "../../UI/Modal";
import ViewSalaryModal from "../employeeModal/ViewSalaryModal";

const PayrollMySalary = () => {
  const [selectedMonth, setSelectedMonth] = useState("December");
  const [selectedYear, setSelectedYear] = useState("2026");

  // View Modal States
  const [viewOpen, setViewOpen] = useState(false);
  const [selectedPayslip, setSelectedPayslip] = useState(null);

  const employee = {
    name: "Employee Name",
    employeeId: "EMP001",
    designation: "HR Executive",
    department: "Human Resources",
  };

  const salaryDetails = {
    basicSalary: 25000,
    hra: 10000,
    conveyance: 2000,
    medicalAllowance: 1500,
    specialAllowance: 6500,
    pf: 3000,
    professionalTax: 200,
    tds: 1800,
  };

  const totalEarnings =
    salaryDetails.basicSalary +
    salaryDetails.hra +
    salaryDetails.conveyance +
    salaryDetails.medicalAllowance +
    salaryDetails.specialAllowance;

  const totalDeductions =
    salaryDetails.pf +
    salaryDetails.professionalTax +
    salaryDetails.tds;

  const netSalary = totalEarnings - totalDeductions;

  const payslips = [
    {
      id: 1,
      month: "December",
      year: "2026",
      date: "30 Dec 2026",
      amount: netSalary,
      status: "Paid",
    },
    {
      id: 2,
      month: "November",
      year: "2026",
      date: "30 Nov 2026",
      amount: netSalary,
      status: "Paid",
    },
    {
      id: 3,
      month: "October",
      year: "2026",
      date: "30 Oct 2026",
      amount: netSalary,
      status: "Paid",
    },
    {
      id: 4,
      month: "September",
      year: "2026",
      date: "30 Sep 2026",
      amount: netSalary,
      status: "Paid",
    },
  ];

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const filteredPayslips = payslips.filter(
    (item) =>
      item.month === selectedMonth &&
      item.year === selectedYear
  );

  // Open View Salary Modal
  const handleView = (item) => {
    setSelectedPayslip(item);
    setViewOpen(true);
  };

  // Close View Salary Modal
  const handleCloseView = () => {
    setViewOpen(false);
    setSelectedPayslip(null);
  };

  const handleDownload = (item) => {
    // Connect your payslip download API here.
    console.log("Download payslip:", item);
  };

  const earnings = [
    { label: "Basic Salary", amount: salaryDetails.basicSalary },
    { label: "House Rent Allowance (HRA)", amount: salaryDetails.hra },
    { label: "Conveyance Allowance", amount: salaryDetails.conveyance },
    { label: "Medical Allowance", amount: salaryDetails.medicalAllowance },
    { label: "Special Allowance", amount: salaryDetails.specialAllowance },
  ];

  const deductions = [
    { label: "Provident Fund (PF)", amount: salaryDetails.pf },
    { label: "Professional Tax", amount: salaryDetails.professionalTax },
    { label: "TDS", amount: salaryDetails.tds },
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-3 py-4 sm:px-5 sm:py-6 lg:px-7 lg:py-7">

      <div className="mx-auto max-w-7xl space-y-5 sm:space-y-6">

        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              My Salary Details
            </h1>

            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              View your salary information, earnings and deductions.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2.5">
            <CalendarDays size={17} className="shrink-0 text-gray-500" />

            <span className="text-sm font-medium text-gray-700">
              Salary Overview
            </span>
          </div>
        </div>

        {/* Employee Information */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-100">
                <BriefcaseBusiness size={21} className="text-gray-700" />
              </div>

              <div className="min-w-0">
                <h2 className="truncate text-sm font-semibold text-gray-900 sm:text-base">
                  Employee Salary Information
                </h2>

                <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                  Employee ID: {employee.employeeId}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-gray-500 sm:text-sm">
              <p>
                Designation:{" "}
                <span className="font-medium text-gray-800">
                  {employee.designation}
                </span>
              </p>

              <p>
                Department:{" "}
                <span className="font-medium text-gray-800">
                  {employee.department}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Salary Summary Cards */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">

          <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-3 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-gray-500 sm:text-sm">
                Monthly CTC
              </p>
              <Wallet size={18} className="shrink-0 text-gray-500" />
            </div>

            <h3 className="mt-3 wrap-break-word text-lg font-semibold text-gray-900 sm:text-2xl">
              {formatCurrency(totalEarnings)}
            </h3>

            <p className="mt-1 text-[11px] text-gray-400 sm:text-xs">
              Total monthly earnings
            </p>
          </div>

          <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-3 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-gray-500 sm:text-sm">
                Total Earnings
              </p>
              <TrendingUp size={18} className="shrink-0 text-gray-500" />
            </div>

            <h3 className="mt-3 wrap-break-word text-lg font-semibold text-gray-900 sm:text-2xl">
              {formatCurrency(totalEarnings)}
            </h3>

            <p className="mt-1 text-[11px] text-gray-400 sm:text-xs">
              Before deductions
            </p>
          </div>

          <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-3 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-gray-500 sm:text-sm">
                Total Deductions
              </p>
              <IndianRupee size={18} className="shrink-0 text-gray-500" />
            </div>

            <h3 className="mt-3 wrap-break-word text-lg font-semibold text-gray-900 sm:text-2xl">
              {formatCurrency(totalDeductions)}
            </h3>

            <p className="mt-1 text-[11px] text-gray-400 sm:text-xs">
              Tax and other deductions
            </p>
          </div>

          <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-3 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-gray-500 sm:text-sm">
                Net Salary
              </p>
              <Wallet size={18} className="shrink-0 text-gray-500" />
            </div>

            <h3 className="mt-3 wrap-break-word text-lg font-semibold text-gray-900 sm:text-2xl">
              {formatCurrency(netSalary)}
            </h3>

            <p className="mt-1 text-[11px] text-gray-400 sm:text-xs">
              Take-home salary
            </p>
          </div>

        </div>

        {/* Salary Breakdown */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

          {/* Earnings */}
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">

            <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4 sm:px-5">
              <div>
                <h2 className="text-sm font-semibold text-gray-900 sm:text-base">
                  Earnings
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Monthly salary components
                </p>
              </div>

              <TrendingUp size={19} className="text-gray-500" />
            </div>

            <div className="space-y-4 p-4 sm:p-5">
              {earnings.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start justify-between gap-3 text-sm"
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

            <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4 sm:px-5">
              <div>
                <h2 className="text-sm font-semibold text-gray-900 sm:text-base">
                  Deductions
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Monthly deductions from salary
                </p>
              </div>

              <IndianRupee size={19} className="text-gray-500" />
            </div>

            <div className="space-y-4 p-4 sm:p-5">
              {deductions.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start justify-between gap-3 text-sm"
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

        {/* Net Salary Highlight */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium text-gray-500 sm:text-sm">
                Final Take-Home Salary
              </p>

              <h2 className="mt-1 text-2xl font-semibold text-gray-900 sm:text-3xl">
                {formatCurrency(netSalary)}
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Total earnings minus total deductions
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-lg border border-gray-200 bg-gray-50 px-3 py-2">
              <CircleCheck size={17} className="text-gray-700" />

              <span className="text-xs font-medium text-gray-700">
                Salary Calculated
              </span>
            </div>
          </div>

        </div>

        {/* Payslip History */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">

          <div className="flex flex-col gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">

            <div>
              <h2 className="text-sm font-semibold text-gray-900 sm:text-base">
                Payslip History
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                View and download your monthly payslips.
              </p>
            </div>

            {/* Month and Year Filters */}
            <div className="grid grid-cols-2 gap-2 sm:flex">

              <div className="relative">
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-2 pl-3 pr-8 text-xs text-gray-700 outline-none focus:border-gray-400 sm:text-sm"
                >
                  {[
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
                  ].map((month) => (
                    <option key={month} value={month}>
                      {month}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  size={14}
                  className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500"
                />
              </div>

              <div className="relative">
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-2 pl-3 pr-8 text-xs text-gray-700 outline-none focus:border-gray-400 sm:text-sm"
                >
                  {["2026", "2025", "2024"].map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  size={14}
                  className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500"
                />
              </div>

            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full min-w-150 text-left">

              <thead className="bg-gray-50">
                <tr className="text-xs font-medium text-gray-500">
                  <th className="px-5 py-3">Month</th>
                  <th className="px-5 py-3">Payment Date</th>
                  <th className="px-5 py-3">Net Salary</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {filteredPayslips.length > 0 ? (
                  filteredPayslips.map((item) => (
                    <tr key={item.id} className="text-sm hover:bg-gray-50">

                      <td className="px-5 py-4 font-medium text-gray-800">
                        {item.month} {item.year}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {item.date}
                      </td>

                      <td className="px-5 py-4 font-medium text-gray-900">
                        {formatCurrency(item.amount)}
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">
                          <CircleCheck size={13} />
                          {item.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">

                          {/* View Button */}
                          <button
                            type="button"
                            onClick={() => handleView(item)}
                            className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
                            title="View Payslip"
                          >
                            <Eye size={16} />
                          </button>

                          {/* Download Button */}
                          <button
                            type="button"
                            onClick={() => handleDownload(item)}
                            className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-100"
                            title="Download Payslip"
                          >
                            <Download size={16} />
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-5 py-10 text-center text-sm text-gray-500"
                    >
                      No payslip found for selected month.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

          {/* Mobile Payslip Cards */}
          <div className="space-y-3 p-3 sm:hidden">

            {filteredPayslips.length > 0 ? (
              filteredPayslips.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-gray-200 p-3"
                >

                  <div className="flex items-start justify-between gap-2">

                    <div className="flex min-w-0 items-center gap-2">
                      <div className="rounded-lg bg-gray-100 p-2">
                        <FileText size={17} className="text-gray-600" />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-gray-900">
                          {item.month} {item.year}
                        </p>

                        <p className="mt-0.5 text-[11px] text-gray-500">
                          {item.date}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gray-100 px-2 py-1 text-[10px] font-medium text-gray-700">
                      <CircleCheck size={12} />
                      {item.status}
                    </span>

                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">

                    <div>
                      <p className="text-[11px] text-gray-500">
                        Net Salary
                      </p>

                      <p className="mt-1 text-sm font-semibold text-gray-900">
                        {formatCurrency(item.amount)}
                      </p>
                    </div>

                    <div className="flex gap-2">

                      {/* Mobile View Button */}
                      <button
                        type="button"
                        onClick={() => handleView(item)}
                        className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-50"
                        title="View Payslip"
                      >
                        <Eye size={16} />
                      </button>

                      {/* Mobile Download Button */}
                      <button
                        type="button"
                        onClick={() => handleDownload(item)}
                        className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                        title="Download Payslip"
                      >
                        <Download size={16} />
                      </button>

                    </div>

                  </div>

                </div>
              ))
            ) : (
              <div className="py-8 text-center text-sm text-gray-500">
                No payslip found for selected month.
              </div>
            )}

          </div>

        </div>

        {/* Footer Note */}
        <div className="rounded-xl border border-gray-200 bg-white p-4">

          <div className="flex items-start gap-3">
            <FileText size={18} className="mt-0.5 shrink-0 text-gray-500" />

            <div>
              <h3 className="text-xs font-semibold text-gray-800 sm:text-sm">
                Salary Information
              </h3>

              <p className="mt-1 text-xs leading-relaxed text-gray-500">
                If you have any questions regarding your salary, deductions,
                or payslip details, please contact your HR or payroll
                administrator.
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* View Salary Modal */}
      <Modal
        isOpen={viewOpen}
        onClose={handleCloseView}
        title="Salary Payslip Details"
        size="lg"
      >
        <ViewSalaryModal
          payslip={selectedPayslip}
          salaryDetails={salaryDetails}
          employee={employee}
        />
      </Modal>

    </div>
  );
};

export default PayrollMySalary;
