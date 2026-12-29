import { useMemo, useState } from "react";
import ManualAdjustmentModal from "../../admin//adminModals/ManualAdjustmentModal";
import ManualAdjustmentViewModal from "../../admin/adminModals/ManualAdjustmentViewModal";
import {
  Search,
  Plus,
  Download,
  Clock3,
  CalendarDays,
  IndianRupee,
  Users,
  AlertCircle,
  CheckCircle2,
  XCircle,
  MoreVertical,
  Eye,
  Pencil,
  TrendingUp,
} from "lucide-react";

const initialRecords = [
  {
    id: 1,
    employeeId: "EMP001",
    name: "Rahul Sharma",
    department: "Engineering",
    month: "December 2026",
    workingDays: 26,
    presentDays: 24,
    absentDays: 2,
    paidLeave: 0,
    unpaidLeave: 1,
    lopDays: 1,
    dailySalary: 1800,
    overtimeHours: 8,
    overtimeRate: 150,
  },
  {
    id: 2,
    employeeId: "EMP002",
    name: "Priya Das",
    department: "Human Resources",
    month: "December 2026",
    workingDays: 26,
    presentDays: 25,
    absentDays: 1,
    paidLeave: 1,
    unpaidLeave: 0,
    lopDays: 0,
    dailySalary: 1500,
    overtimeHours: 5,
    overtimeRate: 150,
  },
  {
    id: 3,
    employeeId: "EMP003",
    name: "Amit Kumar",
    department: "Finance",
    month: "December 2026",
    workingDays: 26,
    presentDays: 22,
    absentDays: 4,
    paidLeave: 1,
    unpaidLeave: 2,
    lopDays: 2,
    dailySalary: 1600,
    overtimeHours: 3,
    overtimeRate: 150,
  },
  {
    id: 4,
    employeeId: "EMP004",
    name: "Sneha Patel",
    department: "Marketing",
    month: "December 2026",
    workingDays: 26,
    presentDays: 26,
    absentDays: 0,
    paidLeave: 0,
    unpaidLeave: 0,
    lopDays: 0,
    dailySalary: 1400,
    overtimeHours: 0,
    overtimeRate: 150,
  },
  {
    id: 5,
    employeeId: "EMP005",
    name: "Vikash Singh",
    department: "Engineering",
    month: "December 2026",
    workingDays: 26,
    presentDays: 23,
    absentDays: 3,
    paidLeave: 1,
    unpaidLeave: 1,
    lopDays: 1,
    dailySalary: 2000,
    overtimeHours: 12,
    overtimeRate: 150,
  },
];

const initialAdjustments = [
  {
    id: 1,
    employeeId: "EMP001",
    employeeName: "Rahul Sharma",
    type: "earning",
    amount: 1000,
    reason: "Project completion incentive",
    enteredBy: "HR Admin",
    date: "2026-12-20",
    status: "Approved",
  },
  {
    id: 2,
    employeeId: "EMP003",
    employeeName: "Amit Kumar",
    type: "deduction",
    amount: 500,
    reason: "Equipment damage recovery",
    enteredBy: "HR Admin",
    date: "2026-12-21",
    status: "Pending",
  },
  {
    id: 3,
    employeeId: "EMP005",
    employeeName: "Vikash Singh",
    type: "earning",
    amount: 1500,
    reason: "Additional work incentive",
    enteredBy: "HR Admin",
    date: "2026-12-22",
    status: "Approved",
  },
];

const currency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none transition focus:border-black";

const buttonClass =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50";

function StatusBadge({ status }) {
  const styles = {
    Approved: "bg-green-50 text-green-700",
    Pending: "bg-amber-50 text-amber-700",
    Rejected: "bg-red-50 text-red-700",
  };

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
        styles[status] || "bg-gray-100 text-gray-600"
      }`}
    >
      {status}
    </span>
  );
}

function SummaryCard({ title, value, subtitle, icon: Icon }) {
  return (
    <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-3 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-gray-500 sm:text-sm">{title}</p>
        <div className="shrink-0 rounded-lg bg-gray-100 p-1.5 sm:p-2">
          <Icon size={17} className="text-gray-700 sm:h-4.75 sm:w-4.75" />
        </div>
      </div>
      <h3 className="mt-3 wrap-break-word text-lg font-semibold text-gray-900 sm:text-2xl">
        {value}
      </h3>
      <p className="mt-1 text-[10px] leading-4 text-gray-500 sm:text-xs">
        {subtitle}
      </p>
    </div>
  );
}

export default function LOPOvertimeManagement() {
  const [records, setRecords] = useState(initialRecords);
  const [adjustments, setAdjustments] = useState(initialAdjustments);

  const [search, setSearch] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("December 2026");
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const [activeTab, setActiveTab] = useState("attendance");

  const [showAdjustmentModal, setShowAdjustmentModal] = useState(false);
  const [editingAdjustment, setEditingAdjustment] = useState(null);
  const [selectedAdjustment, setSelectedAdjustment] = useState(null);
  const [showViewAdjustmentModal, setShowViewAdjustmentModal] =
    useState(false);
  const [openMenuId, setOpenMenuId] = useState(null);

  const [form, setForm] = useState({
    employeeId: "",
    type: "earning",
    amount: "",
    reason: "",
  });

  const departments = [
    "All",
    ...new Set(records.map((record) => record.department)),
  ];

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesSearch =
        record.name.toLowerCase().includes(search.toLowerCase()) ||
        record.employeeId.toLowerCase().includes(search.toLowerCase());

      const matchesMonth =
        selectedMonth === "All" || record.month === selectedMonth;

      const matchesDepartment =
        selectedDepartment === "All" ||
        record.department === selectedDepartment;

      return matchesSearch && matchesMonth && matchesDepartment;
    });
  }, [records, search, selectedMonth, selectedDepartment]);

  const filteredAdjustments = useMemo(() => {
    return adjustments.filter((item) => {
      const matchesSearch =
        item.employeeName.toLowerCase().includes(search.toLowerCase()) ||
        item.employeeId.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        selectedStatus === "All" || item.status === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [adjustments, search, selectedStatus]);

  const totalLopDays = filteredRecords.reduce(
    (sum, record) => sum + record.lopDays,
    0
  );

  const totalLopAmount = filteredRecords.reduce(
    (sum, record) =>
      sum +
      (record.workingDays > 0
        ? (record.dailySalary / record.workingDays) * record.lopDays
        : 0),
    0
  );

  const totalOvertimeHours = filteredRecords.reduce(
    (sum, record) => sum + record.overtimeHours,
    0
  );

  const totalOvertimeAmount = filteredRecords.reduce(
    (sum, record) =>
      sum + record.overtimeHours * record.overtimeRate,
    0
  );

  const pendingAdjustments = adjustments.filter(
    (item) => item.status === "Pending"
  ).length;

  const approvedAdjustments = adjustments.filter(
    (item) => item.status === "Approved"
  ).length;

  const openAdjustmentModal = (adjustment = null) => {
    setEditingAdjustment(adjustment);

    if (adjustment) {
      setForm({
        employeeId: adjustment.employeeId,
        type: adjustment.type,
        amount: String(adjustment.amount),
        reason: adjustment.reason,
      });
    } else {
      setForm({
        employeeId: "",
        type: "earning",
        amount: "",
        reason: "",
      });
    }

    setShowAdjustmentModal(true);
  };

  const openViewAdjustmentModal = (adjustment) => {
    setSelectedAdjustment(adjustment);
    setOpenMenuId(null);
    setShowViewAdjustmentModal(true);
  };

  const saveAdjustment = (e) => {
    e.preventDefault();

    const employee = records.find(
      (record) => record.employeeId === form.employeeId
    );

    if (!employee || !form.amount || Number(form.amount) <= 0) {
      alert("Please select an employee and enter a valid amount.");
      return;
    }

    if (!form.reason.trim()) {
      alert("Please enter a reason for this adjustment.");
      return;
    }

    if (editingAdjustment) {
      setAdjustments((previous) =>
        previous.map((item) =>
          item.id === editingAdjustment.id
            ? {
                ...item,
                employeeId: employee.employeeId,
                employeeName: employee.name,
                type: form.type,
                amount: Number(form.amount),
                reason: form.reason.trim(),
                status: "Pending",
                date: new Date().toISOString().slice(0, 10),
              }
            : item
        )
      );
    } else {
      setAdjustments((previous) => [
        {
          id: Date.now(),
          employeeId: employee.employeeId,
          employeeName: employee.name,
          type: form.type,
          amount: Number(form.amount),
          reason: form.reason.trim(),
          enteredBy: "Admin",
          date: new Date().toISOString().slice(0, 10),
          status: "Pending",
        },
        ...previous,
      ]);
    }

    setShowAdjustmentModal(false);
  };

  const updateAdjustmentStatus = (id, status) => {
    const message =
      status === "Approved"
        ? "Approve this adjustment?"
        : "Reject this adjustment?";

    if (!window.confirm(message)) return;

    setAdjustments((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
    setOpenMenuId(null);
  };

  const exportAttendanceCSV = () => {
    const headers = [
      "Employee ID",
      "Employee Name",
      "Department",
      "Payroll Month",
      "Working Days",
      "Present Days",
      "Absent Days",
      "Paid Leave",
      "Unpaid Leave",
      "LOP Days",
      "LOP Deduction",
      "Overtime Hours",
      "Overtime Rate",
      "Overtime Amount",
    ];

    const rows = filteredRecords.map((record) => [
      record.employeeId,
      record.name,
      record.department,
      record.month,
      record.workingDays,
      record.presentDays,
      record.absentDays,
      record.paidLeave,
      record.unpaidLeave,
      record.lopDays,
      Math.round(
        (record.dailySalary / record.workingDays) * record.lopDays
      ),
      record.overtimeHours,
      record.overtimeRate,
      record.overtimeHours * record.overtimeRate,
    ]);

    downloadCSV("payroll-lop-overtime.csv", headers, rows);
  };

  const exportAdjustmentsCSV = () => {
    const headers = [
      "Employee ID",
      "Employee Name",
      "Type",
      "Amount",
      "Reason",
      "Entered By",
      "Date",
      "Status",
    ];

    const rows = filteredAdjustments.map((item) => [
      item.employeeId,
      item.employeeName,
      item.type,
      item.amount,
      item.reason,
      item.enteredBy,
      item.date,
      item.status,
    ]);

    downloadCSV("payroll-adjustments.csv", headers, rows);
  };

  const monthOptions = [
    "All",
    ...new Set(records.map((record) => record.month)),
  ];

  return (
    <div className="min-h-screen w-full bg-gray-50 px-3 py-4 sm:px-5 sm:py-6 lg:px-7 lg:py-7">
      {/* Page heading */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-7 lg:flex-row lg:items-center">
        <div className="min-w-0">
          <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
            LOP & Overtime Management
          </h1>

          <p className="mt-1 text-xs leading-5 text-gray-500 sm:text-sm">
            Review attendance deductions, overtime earnings and salary
            adjustments.
          </p>
        </div>

        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <button
            onClick={
              activeTab === "attendance"
                ? exportAttendanceCSV
                : exportAdjustmentsCSV
            }
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-xs font-medium text-gray-700 hover:bg-gray-100 sm:flex-none sm:px-4 sm:text-sm"
          >
            <Download size={16} />
            Export CSV
          </button>

          {activeTab === "adjustments" && (
            <button
              onClick={() => openAdjustmentModal()}
              className={`${buttonClass} flex-1 px-3 py-2.5 text-xs sm:flex-none sm:px-4 sm:text-sm`}
            >
              <Plus size={16} />
              Add Adjustment
            </button>
          )}
        </div>
      </div>

      {/* Summary cards */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:mb-7 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
        <SummaryCard
          title="Total LOP Days"
          value={totalLopDays}
          subtitle="Unpaid days in selected records"
          icon={CalendarDays}
        />

        <SummaryCard
          title="Total LOP Deduction"
          value={currency(totalLopAmount)}
          subtitle="Estimated salary deduction"
          icon={IndianRupee}
        />

        <SummaryCard
          title="Overtime Hours"
          value={`${totalOvertimeHours} hrs`}
          subtitle="Approved overtime input in sample data"
          icon={Clock3}
        />

        <SummaryCard
          title="Overtime Amount"
          value={currency(totalOvertimeAmount)}
          subtitle="Calculated overtime earnings"
          icon={TrendingUp}
        />
      </div>

      {/* Adjustment summary */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:mb-7 sm:grid-cols-3 sm:gap-4">
        <div className="flex min-w-0 items-center gap-2 rounded-xl border border-gray-200 bg-white p-3 sm:gap-3 sm:p-4">
          <div className="shrink-0 rounded-lg bg-gray-100 p-2 sm:p-3">
            <Users size={18} />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] text-gray-500 sm:text-xs">
              Employees in view
            </p>
            <p className="text-lg font-semibold sm:text-xl">
              {filteredRecords.length}
            </p>
          </div>
        </div>

        <div className="flex min-w-0 items-center gap-2 rounded-xl border border-gray-200 bg-white p-3 sm:gap-3 sm:p-4">
          <div className="shrink-0 rounded-lg bg-amber-50 p-2 text-amber-700 sm:p-3">
            <AlertCircle size={18} />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] text-gray-500 sm:text-xs">
              Pending adjustments
            </p>
            <p className="text-lg font-semibold sm:text-xl">
              {pendingAdjustments}
            </p>
          </div>
        </div>

        <div className="col-span-2 flex min-w-0 items-center gap-2 rounded-xl border border-gray-200 bg-white p-3 sm:col-span-1 sm:gap-3 sm:p-4">
          <div className="shrink-0 rounded-lg bg-green-50 p-2 text-green-700 sm:p-3">
            <CheckCircle2 size={18} />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] text-gray-500 sm:text-xs">
              Approved adjustments
            </p>
            <p className="text-lg font-semibold sm:text-xl">
              {approvedAdjustments}
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-5 rounded-xl border border-gray-200 bg-white p-3 sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search employee name or ID..."
              className={`${inputClass} pl-10`}
            />
          </div>

          {activeTab === "attendance" && (
            <>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className={`${inputClass} lg:w-48`}
              >
                {monthOptions.map((month) => (
                  <option key={month}>{month}</option>
                ))}
              </select>

              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className={`${inputClass} lg:w-48`}
              >
                {departments.map((department) => (
                  <option key={department}>{department}</option>
                ))}
              </select>
            </>
          )}

          {activeTab === "adjustments" && (
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className={`${inputClass} lg:w-44`}
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-5 overflow-x-auto border-b border-gray-200">
        <div className="flex min-w-max gap-5 sm:gap-6">
          <button
            onClick={() => setActiveTab("attendance")}
            className={`shrink-0 border-b-2 pb-3 text-xs font-medium sm:text-sm ${
              activeTab === "attendance"
                ? "border-black text-black"
                : "border-transparent text-gray-500 hover:text-gray-800"
            }`}
          >
            LOP & Overtime Records
          </button>

          <button
            onClick={() => setActiveTab("adjustments")}
            className={`shrink-0 border-b-2 pb-3 text-xs font-medium sm:text-sm ${
              activeTab === "adjustments"
                ? "border-black text-black"
                : "border-transparent text-gray-500 hover:text-gray-800"
            }`}
          >
            Manual Adjustments
            {pendingAdjustments > 0 && (
              <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-700">
                {pendingAdjustments}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Attendance and LOP table */}
      {activeTab === "attendance" && (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <div className="flex flex-col justify-between gap-2 border-b border-gray-200 p-3 sm:flex-row sm:items-center sm:p-5">
            <div>
              <h2 className="text-sm font-semibold text-gray-900 sm:text-base">
                Employee LOP & Overtime Details
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Attendance and payroll inputs for the selected period.
              </p>
            </div>
            <span className="text-xs text-gray-500 sm:text-sm">
              {filteredRecords.length} employees
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-250 text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-medium">Employee</th>
                  <th className="px-4 py-4 font-medium">Working Days</th>
                  <th className="px-4 py-4 font-medium">Present</th>
                  <th className="px-4 py-4 font-medium">Absent</th>
                  <th className="px-4 py-4 font-medium">Paid Leave</th>
                  <th className="px-4 py-4 font-medium">Unpaid Leave</th>
                  <th className="px-4 py-4 font-medium">LOP Days</th>
                  <th className="px-4 py-4 font-medium">LOP Deduction</th>
                  <th className="px-4 py-4 font-medium">OT Hours</th>
                  <th className="px-4 py-4 font-medium">OT Amount</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredRecords.map((record) => {
                  const lopDeduction =
                    record.workingDays > 0
                      ? (record.dailySalary / record.workingDays) *
                        record.lopDays
                      : 0;

                  const overtimeAmount =
                    record.overtimeHours * record.overtimeRate;

                  return (
                    <tr
                      key={record.id}
                      className="transition hover:bg-gray-50"
                    >
                      <td className="px-5 py-4">
                        <p className="font-medium text-gray-900">
                          {record.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {record.employeeId} · {record.department}
                        </p>
                      </td>

                      <td className="px-4 py-4 text-gray-700">
                        {record.workingDays}
                      </td>
                      <td className="px-4 py-4 text-gray-700">
                        {record.presentDays}
                      </td>
                      <td className="px-4 py-4 text-gray-700">
                        {record.absentDays}
                      </td>
                      <td className="px-4 py-4 text-gray-700">
                        {record.paidLeave}
                      </td>
                      <td className="px-4 py-4 text-gray-700">
                        {record.unpaidLeave}
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`rounded-md px-2 py-1 text-xs font-medium ${
                            record.lopDays > 0
                              ? "bg-red-50 text-red-700"
                              : "bg-green-50 text-green-700"
                          }`}
                        >
                          {record.lopDays}
                        </span>
                      </td>
                      <td className="px-4 py-4 font-medium text-red-600">
                        {currency(lopDeduction)}
                      </td>
                      <td className="px-4 py-4 text-gray-700">
                        {record.overtimeHours} hrs
                      </td>
                      <td className="px-4 py-4 font-medium text-green-700">
                        {currency(overtimeAmount)}
                      </td>
                    </tr>
                  );
                })}

                {filteredRecords.length === 0 && (
                  <tr>
                    <td
                      colSpan="10"
                      className="px-5 py-12 text-center text-gray-500"
                    >
                      No employee records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col justify-between gap-2 border-t border-gray-200 bg-gray-50 px-3 py-4 text-xs sm:flex-row sm:px-5 sm:text-sm">
            <span className="text-gray-500">
              Totals for the filtered employee records
            </span>
            <div className="flex flex-wrap gap-4 sm:gap-5">
              <span>
                LOP:{" "}
                <strong className="text-red-600">
                  {currency(totalLopAmount)}
                </strong>
              </span>
              <span>
                Overtime:{" "}
                <strong className="text-green-700">
                  {currency(totalOvertimeAmount)}
                </strong>
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Manual adjustments table */}
      {activeTab === "adjustments" && (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <div className="flex flex-col justify-between gap-2 border-b border-gray-200 p-3 sm:flex-row sm:items-center sm:p-5">
            <div>
              <h2 className="text-sm font-semibold text-gray-900 sm:text-base">
                Manual Earning & Deduction Adjustments
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Review additional earnings and deductions before payroll
                finalization.
              </p>
            </div>
            <span className="text-xs text-gray-500 sm:text-sm">
              {filteredAdjustments.length} adjustments
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-225 text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-medium">Employee</th>
                  <th className="px-4 py-4 font-medium">Adjustment Type</th>
                  <th className="px-4 py-4 font-medium">Amount</th>
                  <th className="px-4 py-4 font-medium">Reason</th>
                  <th className="px-4 py-4 font-medium">Entered By</th>
                  <th className="px-4 py-4 font-medium">Date</th>
                  <th className="px-4 py-4 font-medium">Status</th>
                  <th className="px-4 py-4 text-right font-medium">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredAdjustments.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-900">
                        {item.employeeName}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {item.employeeId}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`rounded-md px-2 py-1 text-xs font-medium ${
                          item.type === "earning"
                            ? "bg-green-50 text-green-700"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        {item.type === "earning" ? "Earning" : "Deduction"}
                      </span>
                    </td>

                    <td
                      className={`px-4 py-4 font-semibold ${
                        item.type === "earning"
                          ? "text-green-700"
                          : "text-red-600"
                      }`}
                    >
                      {item.type === "earning" ? "+" : "-"}
                      {currency(item.amount)}
                    </td>

                    <td className="max-w-xs px-4 py-4 text-gray-600">
                      {item.reason}
                    </td>
                    <td className="px-4 py-4 text-gray-600">
                      {item.enteredBy}
                    </td>
                    <td className="px-4 py-4 text-gray-600">
                      {item.date}
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge status={item.status} />
                    </td>

                    <td className="px-4 py-4">
                      <div className="relative flex justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMenuId(
                              openMenuId === item.id ? null : item.id
                            )
                          }
                          aria-label="Adjustment actions"
                          className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
                        >
                          <MoreVertical size={19} />
                        </button>

                        {openMenuId === item.id && (
                          <div className="absolute right-9 top-0 z-30 w-44 overflow-hidden rounded-xl border border-gray-200 bg-white py-1 shadow-lg">
                            <button
                              type="button"
                              onClick={() => openViewAdjustmentModal(item)}
                              className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50"
                            >
                              <Eye size={15} />
                              View details
                            </button>

                            {item.status === "Pending" && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenMenuId(null);
                                    openAdjustmentModal(item);
                                  }}
                                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50"
                                >
                                  <Pencil size={15} />
                                  Edit
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    updateAdjustmentStatus(item.id, "Approved")
                                  }
                                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-green-700 hover:bg-green-50"
                                >
                                  <CheckCircle2 size={15} />
                                  Approve
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    updateAdjustmentStatus(item.id, "Rejected")
                                  }
                                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50"
                                >
                                  <XCircle size={15} />
                                  Reject
                                </button>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredAdjustments.length === 0 && (
                  <tr>
                    <td
                      colSpan="8"
                      className="px-5 py-12 text-center text-gray-500"
                    >
                      No adjustments found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Manual adjustment modals */}
      <ManualAdjustmentModal
        isOpen={showAdjustmentModal}
        onClose={() => setShowAdjustmentModal(false)}
        onSubmit={saveAdjustment}
        records={records}
        form={form}
        setForm={setForm}
        editingAdjustment={editingAdjustment}
        inputClass={inputClass}
        buttonClass={buttonClass}
      />

      <ManualAdjustmentViewModal
        isOpen={showViewAdjustmentModal}
        onClose={() => setShowViewAdjustmentModal(false)}
        adjustment={selectedAdjustment}
        currency={currency}
      />

      <div className="mt-5 flex items-start gap-2 rounded-xl border border-gray-200 bg-white p-3 text-xs leading-5 text-gray-500 sm:p-4">
        <AlertCircle size={17} className="mt-0.5 shrink-0" />
        <p>
          <strong className="text-gray-700">Calculation note:</strong> The
          displayed LOP deduction uses daily salary divided by working days,
          multiplied by LOP days. Overtime uses the sample configured hourly
          rate. Actual rates and calculation rules must come from Payroll
          Settings and approved HRMS attendance/payroll data.
        </p>
      </div>
    </div>
  );
}

function downloadCSV(filename, headers, rows) {
  const escapeCell = (value) =>
    `"${String(value ?? "").replace(/"/g, '""')}"`;

  const csv = [
    headers.map(escapeCell).join(","),
    ...rows.map((row) => row.map(escapeCell).join(",")),
  ].join("\n");

  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}