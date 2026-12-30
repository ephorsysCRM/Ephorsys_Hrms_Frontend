import { useMemo, useState } from "react";
import {
  Clock3,
  CalendarDays,
  AlertCircle,
  CheckCircle2,
  IndianRupee,
  Timer,
  Search,
  Filter,
  TrendingUp,
  Info,
} from "lucide-react";

const PayrollLop = () => {
  const [selectedMonth, setSelectedMonth] = useState("December");
  const [selectedYear, setSelectedYear] = useState("2026");
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const lopRecords = [
    {
      id: 1,
      date: "05 Dec 2026",
      type: "LOP",
      reason: "Unapproved Leave",
      days: 1,
      amount: 1500,
      status: "Deducted",
    },
    {
      id: 2,
      date: "12 Dec 2026",
      type: "LOP",
      reason: "Insufficient Leave Balance",
      days: 0.5,
      amount: 750,
      status: "Deducted",
    },
  ];

  const overtimeRecords = [
    {
      id: 3,
      date: "08 Dec 2026",
      type: "Overtime",
      reason: "Project Deadline",
      hours: 3,
      amount: 600,
      status: "Approved",
    },
    {
      id: 4,
      date: "15 Dec 2026",
      type: "Overtime",
      reason: "Client Support",
      hours: 2,
      amount: 400,
      status: "Approved",
    },
    {
      id: 5,
      date: "20 Dec 2026",
      type: "Overtime",
      reason: "Weekend Work",
      hours: 4,
      amount: 800,
      status: "Pending",
    },
  ];

  const records = [...lopRecords, ...overtimeRecords];

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesTab =
        activeTab === "All" ||
        (activeTab === "LOP" && record.type === "LOP") ||
        (activeTab === "Overtime" && record.type === "Overtime");

      const matchesSearch =
        record.reason.toLowerCase().includes(search.toLowerCase()) ||
        record.date.toLowerCase().includes(search.toLowerCase()) ||
        record.type.toLowerCase().includes(search.toLowerCase());

      return matchesTab && matchesSearch;
    });
  }, [activeTab, search]);

  const totalLopDays = lopRecords.reduce(
    (total, item) => total + item.days,
    0
  );

  const totalLopAmount = lopRecords.reduce(
    (total, item) => total + item.amount,
    0
  );

  const totalOvertimeHours = overtimeRecords.reduce(
    (total, item) => total + item.hours,
    0
  );

  const approvedOvertimeAmount = overtimeRecords
    .filter((item) => item.status === "Approved")
    .reduce((total, item) => total + item.amount, 0);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const getStatusStyle = (status) => {
    switch (status) {
      case "Approved":
        return "bg-gray-100 text-gray-700";
      case "Deducted":
        return "bg-gray-100 text-gray-700";
      case "Pending":
        return "bg-gray-50 text-gray-600";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusIcon = (status) => {
    if (status === "Approved" || status === "Deducted") {
      return <CheckCircle2 size={13} />;
    }
    return <Clock3 size={13} />;
  };

  return (
    <div className="min-h-screen bg-gray-50 px-3 py-4 sm:px-5 sm:py-6 lg:px-7 lg:py-7">
      <div className="mx-auto max-w-7xl space-y-5 sm:space-y-6">

        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              LOP & Overtime
            </h1>
            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              Track your loss of pay and overtime details.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2.5">
            <CalendarDays size={17} className="text-gray-500" />
            <span className="text-sm font-medium text-gray-700">
              {selectedMonth} {selectedYear}
            </span>
          </div>
        </div>

        {/* Month and Year Filter */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
          <div className="mb-3 flex items-center gap-2">
            <CalendarDays size={18} className="text-gray-600" />
            <h2 className="text-sm font-semibold text-gray-900">
              Select Period
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-gray-600">
                Month
              </label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-gray-400"
              >
                {[
                  "January", "February", "March", "April",
                  "May", "June", "July", "August",
                  "September", "October", "November", "December",
                ].map((month) => (
                  <option key={month} value={month}>
                    {month}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-gray-600">
                Year
              </label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-gray-400"
              >
                {["2026", "2025", "2024"].map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">

          <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-3 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-gray-500 sm:text-sm">
                Total LOP Days
              </p>
              <CalendarDays size={18} className="shrink-0 text-gray-500" />
            </div>
            <h3 className="mt-3 text-xl font-semibold text-gray-900 sm:text-2xl">
              {totalLopDays}
            </h3>
            <p className="mt-1 text-[11px] text-gray-400 sm:text-xs">
              Days deducted
            </p>
          </div>

          <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-3 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-gray-500 sm:text-sm">
                LOP Deduction
              </p>
              <IndianRupee size={18} className="shrink-0 text-gray-500" />
            </div>
            <h3 className="mt-3 wrap-break-word text-lg font-semibold text-gray-900 sm:text-2xl">
              {formatCurrency(totalLopAmount)}
            </h3>
            <p className="mt-1 text-[11px] text-gray-400 sm:text-xs">
              Salary deduction
            </p>
          </div>

          <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-3 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-gray-500 sm:text-sm">
                Overtime Hours
              </p>
              <Timer size={18} className="shrink-0 text-gray-500" />
            </div>
            <h3 className="mt-3 text-xl font-semibold text-gray-900 sm:text-2xl">
              {totalOvertimeHours} hrs
            </h3>
            <p className="mt-1 text-[11px] text-gray-400 sm:text-xs">
              Total recorded hours
            </p>
          </div>

          <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-3 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-gray-500 sm:text-sm">
                Approved OT Pay
              </p>
              <TrendingUp size={18} className="shrink-0 text-gray-500" />
            </div>
            <h3 className="mt-3 wrap-break-word text-lg font-semibold text-gray-900 sm:text-2xl">
              {formatCurrency(approvedOvertimeAmount)}
            </h3>
            <p className="mt-1 text-[11px] text-gray-400 sm:text-xs">
              Approved overtime amount
            </p>
          </div>
        </div>

        {/* Information Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

          <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-gray-100 p-2.5">
                <AlertCircle size={19} className="text-gray-700" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Loss of Pay (LOP)
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Unpaid leave and salary deductions
                </p>
              </div>
            </div>

            <div className="mt-4 border-t border-gray-100 pt-4">
              <p className="text-xs leading-relaxed text-gray-500">
                LOP is recorded when leave taken exceeds the available paid
                leave balance or when an absence is marked as unpaid.
                Please contact HR if you notice an incorrect deduction.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-gray-100 p-2.5">
                <Clock3 size={19} className="text-gray-700" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Overtime
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Additional working hours
                </p>
              </div>
            </div>

            <div className="mt-4 border-t border-gray-100 pt-4">
              <p className="text-xs leading-relaxed text-gray-500">
                Overtime hours are subject to company policy and approval.
                Approved overtime payments are reflected in your applicable
                payroll cycle.
              </p>
            </div>
          </div>
        </div>

        {/* Records Section */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">

          {/* Section Header */}
          <div className="flex flex-col gap-3 border-b border-gray-100 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-sm font-semibold text-gray-900 sm:text-base">
                LOP & Overtime History
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                View your monthly LOP and overtime records.
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search records..."
                  className="w-full rounded-lg border border-gray-200 py-2 pl-9 pr-3 text-xs outline-none focus:border-gray-400 sm:w-52 sm:text-sm"
                />
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 overflow-x-auto border-b border-gray-100 px-4 py-3 sm:px-5">
            {["All", "LOP", "Overtime"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 rounded-lg px-4 py-2 text-xs font-medium transition sm:text-sm ${
                  activeTab === tab
                    ? "bg-black text-white"
                    : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full min-w-212.5 text-left">
              <thead className="bg-gray-50">
                <tr className="text-xs font-medium text-gray-500">
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3">Type</th>
                  <th className="px-5 py-3">Reason</th>
                  <th className="px-5 py-3">Days / Hours</th>
                  <th className="px-5 py-3">Amount</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredRecords.length > 0 ? (
                  filteredRecords.map((record) => (
                    <tr key={record.id} className="text-sm hover:bg-gray-50">
                      <td className="px-5 py-4 text-gray-700">
                        {record.date}
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">
                          {record.type}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {record.reason}
                      </td>

                      <td className="px-5 py-4 text-gray-700">
                        {record.type === "LOP"
                          ? `${record.days} Days`
                          : `${record.hours} Hours`}
                      </td>

                      <td className="px-5 py-4 font-medium text-gray-900">
                        {formatCurrency(record.amount)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${getStatusStyle(
                            record.status
                          )}`}
                        >
                          {getStatusIcon(record.status)}
                          {record.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-5 py-10 text-center text-sm text-gray-500"
                    >
                      No records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="space-y-3 p-3 sm:hidden">
            {filteredRecords.length > 0 ? (
              filteredRecords.map((record) => (
                <div
                  key={record.id}
                  className="rounded-lg border border-gray-200 p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900">
                        {record.type}
                      </p>
                      <p className="mt-1 text-[11px] text-gray-500">
                        {record.date}
                      </p>
                    </div>

                    <span
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[10px] font-medium ${getStatusStyle(
                        record.status
                      )}`}
                    >
                      {getStatusIcon(record.status)}
                      {record.status}
                    </span>
                  </div>

                  <p className="mt-3 text-xs text-gray-600">
                    {record.reason}
                  </p>

                  <div className="mt-3 grid grid-cols-2 gap-3 border-t border-gray-100 pt-3">
                    <div>
                      <p className="text-[11px] text-gray-500">
                        {record.type === "LOP" ? "LOP Days" : "OT Hours"}
                      </p>
                      <p className="mt-1 text-sm font-medium text-gray-800">
                        {record.type === "LOP"
                          ? `${record.days} Days`
                          : `${record.hours} Hours`}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] text-gray-500">Amount</p>
                      <p className="mt-1 text-sm font-semibold text-gray-900">
                        {formatCurrency(record.amount)}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-sm text-gray-500">
                No records found.
              </div>
            )}
          </div>
        </div>

        {/* Footer Note */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <Info size={18} className="mt-0.5 shrink-0 text-gray-500" />
            <div>
              <h3 className="text-xs font-semibold text-gray-800 sm:text-sm">
                Important Information
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-500">
                LOP deductions and overtime payments are calculated according
                to company attendance and payroll policies. For corrections
                or clarification, please contact your HR or payroll team.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PayrollLop;