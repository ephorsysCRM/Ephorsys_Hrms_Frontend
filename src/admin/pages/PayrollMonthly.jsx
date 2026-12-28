
import React, { useMemo, useState } from "react";
import {
  CalendarDays,
  Search,
  Calculator,
  Users,
  IndianRupee,
  Clock,
  AlertTriangle,
  CheckCircle2,
  FileText,
  Lock,
  Unlock,
  Eye,
  X,
  Download,
  RefreshCw,
  Send,
  ShieldCheck,
} from "lucide-react";

const initialEmployees = [
  {
    id: "EMP001",
    name: "Rahul Sharma",
    department: "Engineering",
    designation: "Software Developer",
    status: "Active",
    bankDetails: true,
    salarySetup: true,
    workingDays: 26,
    presentDays: 24,
    paidLeave: 1,
    unpaidLeave: 1,
    lopDays: 1,
    overtimeHours: 5,
    basic: 25000,
    hra: 10000,
    conveyance: 1600,
    special: 8400,
    deductions: 3000,
    adjustment: 0,
  },
  {
    id: "EMP002",
    name: "Priya Das",
    department: "Human Resources",
    designation: "HR Executive",
    status: "Active",
    bankDetails: true,
    salarySetup: true,
    workingDays: 26,
    presentDays: 25,
    paidLeave: 1,
    unpaidLeave: 0,
    lopDays: 0,
    overtimeHours: 2,
    basic: 20000,
    hra: 8000,
    conveyance: 1600,
    special: 5400,
    deductions: 2400,
    adjustment: 500,
  },
  {
    id: "EMP003",
    name: "Amit Kumar",
    department: "Finance",
    designation: "Accountant",
    status: "Active",
    bankDetails: false,
    salarySetup: true,
    workingDays: 26,
    presentDays: 22,
    paidLeave: 1,
    unpaidLeave: 3,
    lopDays: 3,
    overtimeHours: 0,
    basic: 18000,
    hra: 7200,
    conveyance: 1600,
    special: 4200,
    deductions: 2160,
    adjustment: 0,
  },
  {
    id: "EMP004",
    name: "Sneha Patel",
    department: "Marketing",
    designation: "Marketing Executive",
    status: "Active",
    bankDetails: true,
    salarySetup: false,
    workingDays: 26,
    presentDays: 25,
    paidLeave: 1,
    unpaidLeave: 0,
    lopDays: 0,
    overtimeHours: 3,
    basic: 0,
    hra: 0,
    conveyance: 0,
    special: 0,
    deductions: 0,
    adjustment: 0,
  },
  {
    id: "EMP005",
    name: "Vikash Rao",
    department: "Engineering",
    designation: "UI Developer",
    status: "Active",
    bankDetails: true,
    salarySetup: true,
    workingDays: 26,
    presentDays: 26,
    paidLeave: 0,
    unpaidLeave: 0,
    lopDays: 0,
    overtimeHours: 4,
    basic: 22000,
    hra: 8800,
    conveyance: 1600,
    special: 6600,
    deductions: 2640,
    adjustment: 0,
  },
  {
    id: "EMP006",
    name: "Neha Singh",
    department: "Operations",
    designation: "Operations Executive",
    status: "Inactive",
    bankDetails: true,
    salarySetup: true,
    workingDays: 26,
    presentDays: 20,
    paidLeave: 0,
    unpaidLeave: 0,
    lopDays: 6,
    overtimeHours: 0,
    basic: 15000,
    hra: 6000,
    conveyance: 1600,
    special: 2400,
    deductions: 1800,
    adjustment: 0,
  },
];

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value || 0);

const currentDate = new Date();

const getInitialPeriod = () => ({
  month: String(currentDate.getMonth() + 1),
  year: String(currentDate.getFullYear()),
  cycle: "Monthly",
});

const calculateEmployee = (employee) => {
  const gross =
    employee.basic +
    employee.hra +
    employee.conveyance +
    employee.special;

  const dailySalary =
    employee.workingDays > 0 ? gross / employee.workingDays : 0;

  const lopDeduction = dailySalary * employee.lopDays;

  // Demonstration rate only. Actual overtime rate must come from payroll settings.
  const overtimeRate = 150;
  const overtimeAmount = employee.overtimeHours * overtimeRate;

  const totalEarnings = gross + overtimeAmount;
  const totalDeductions = employee.deductions + lopDeduction;

  const netPayable =
    totalEarnings - totalDeductions + employee.adjustment;

  return {
    gross,
    dailySalary,
    lopDeduction,
    overtimeRate,
    overtimeAmount,
    totalEarnings,
    totalDeductions,
    netPayable,
  };
};

const statusStyles = {
  Draft: "bg-gray-100 text-gray-700",
  Calculated: "bg-blue-50 text-blue-700",
  "Submitted to Admin": "bg-amber-50 text-amber-700",
  Approved: "bg-green-50 text-green-700",
  Rejected: "bg-red-50 text-red-700",
  Locked: "bg-purple-50 text-purple-700",
};

export default function PayrollMonthly() {
  const [employees] = useState(initialEmployees);
  const [period, setPeriod] = useState(getInitialPeriod);
  const [run, setRun] = useState(null);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [modal, setModal] = useState("");
  const [reopenReason, setReopenReason] = useState("");
  const [remarks, setRemarks] = useState("");
  const [history, setHistory] = useState([]);

  const activeEmployees = useMemo(
    () => employees.filter((employee) => employee.status === "Active"),
    [employees]
  );

  const departments = [
    "All",
    ...new Set(activeEmployees.map((employee) => employee.department)),
  ];

  const periodLabel = `${new Date(
    Number(period.year),
    Number(period.month) - 1
  ).toLocaleString("en-IN", { month: "long" })} ${period.year}`;

  const hasRun = Boolean(run);

  const rows = run?.employees || [];

  const filteredRows = rows.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(search.toLowerCase()) ||
      employee.id.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      departmentFilter === "All" ||
      employee.department === departmentFilter;

    return matchesSearch && matchesDepartment;
  });

  const totals = rows.reduce(
    (result, employee) => {
      const calculation = calculateEmployee(employee);

      result.gross += calculation.gross;
      result.earnings += calculation.totalEarnings;
      result.deductions += calculation.totalDeductions;
      result.lop += calculation.lopDeduction;
      result.overtime += calculation.overtimeAmount;
      result.net += calculation.netPayable;

      return result;
    },
    { gross: 0, earnings: 0, deductions: 0, lop: 0, overtime: 0, net: 0 }
  );

  const exceptions = rows.filter(
    (employee) =>
      !employee.salarySetup ||
      !employee.bankDetails ||
      employee.workingDays <= 0 ||
      employee.presentDays + employee.paidLeave + employee.unpaidLeave >
        employee.workingDays ||
      employee.lopDays < 0
  );

  const addHistory = (action, details) => {
    setHistory((previous) => [
      {
        id: Date.now(),
        action,
        details,
        date: new Date().toLocaleString("en-IN"),
      },
      ...previous,
    ]);
  };

  const createRun = () => {
    const key = `${period.year}-${period.month}-${period.cycle}`;

    if (run && run.key === key) {
      alert("A payroll run already exists for this period.");
      return;
    }

    if (
      !window.confirm(
        `Create a payroll run for ${periodLabel}? Active employees will be included.`
      )
    ) {
      return;
    }

    const eligible = activeEmployees.map((employee) => ({ ...employee }));

    setRun({
      id: `RUN-${Date.now()}`,
      key,
      period: periodLabel,
      cycle: period.cycle,
      status: "Draft",
      employees: eligible,
      snapshot: null,
      createdAt: new Date().toLocaleString("en-IN"),
      updatedAt: new Date().toLocaleString("en-IN"),
      remarks: "",
      payslipsGenerated: false,
    });

    setSearch("");
    setDepartmentFilter("All");
    setHistory([]);
    addHistory("Run created", `Payroll run created for ${periodLabel}.`);
  };

  const calculateRun = () => {
    if (!run) return;

    if (run.status === "Locked") {
      alert("Locked payroll cannot be recalculated.");
      return;
    }

    if (exceptions.length > 0) {
      alert(
        `There are ${exceptions.length} employee exception(s). Resolve them before calculating payroll.`
      );
      return;
    }

    const snapshot = run.employees.map((employee) => ({
      employeeId: employee.id,
      employeeName: employee.name,
      department: employee.department,
      attendance: {
        workingDays: employee.workingDays,
        presentDays: employee.presentDays,
        paidLeave: employee.paidLeave,
        unpaidLeave: employee.unpaidLeave,
        lopDays: employee.lopDays,
        overtimeHours: employee.overtimeHours,
      },
      salary: {
        basic: employee.basic,
        hra: employee.hra,
        conveyance: employee.conveyance,
        special: employee.special,
        deductions: employee.deductions,
        adjustment: employee.adjustment,
      },
      calculation: calculateEmployee(employee),
    }));

    setRun((previous) => ({
      ...previous,
      status: "Calculated",
      snapshot,
      updatedAt: new Date().toLocaleString("en-IN"),
      payslipsGenerated: false,
    }));

    addHistory(
      "Payroll calculated",
      `Calculated payroll for ${run.employees.length} active employees.`
    );
  };

  const saveDraft = () => {
    if (!run) return;

    if (run.status === "Locked") {
      alert("Locked payroll cannot be edited.");
      return;
    }

    setRun((previous) => ({
      ...previous,
      status: previous.snapshot ? "Calculated" : "Draft",
      updatedAt: new Date().toLocaleString("en-IN"),
    }));

    addHistory("Draft saved", `Draft saved for ${run.period}.`);
    alert("Payroll draft saved in this demo.");
  };

  const submitToAdmin = () => {
    if (!run || run.status !== "Calculated") {
      alert("Calculate payroll before submitting it.");
      return;
    }

    if (exceptions.length > 0) {
      alert("Resolve all employee exceptions before submission.");
      return;
    }

    setRun((previous) => ({
      ...previous,
      status: "Submitted to Admin",
      updatedAt: new Date().toLocaleString("en-IN"),
    }));

    addHistory("Submitted to Admin", `Payroll submitted for ${run.period}.`);
  };

  const approveRun = () => {
    if (!run || run.status !== "Submitted to Admin") return;

    setRun((previous) => ({
      ...previous,
      status: "Approved",
      remarks: remarks.trim(),
      updatedAt: new Date().toLocaleString("en-IN"),
    }));

    addHistory("Payroll approved", remarks || "Payroll approved by Admin.");
    setRemarks("");
    setModal("");
  };

  const rejectRun = () => {
    if (!run || run.status !== "Submitted to Admin") return;

    if (!remarks.trim()) {
      alert("Please enter a rejection reason.");
      return;
    }

    setRun((previous) => ({
      ...previous,
      status: "Rejected",
      remarks: remarks.trim(),
      updatedAt: new Date().toLocaleString("en-IN"),
    }));

    addHistory("Payroll rejected", remarks.trim());
    setRemarks("");
    setModal("");
  };

  const lockRun = () => {
    if (!run || run.status !== "Approved") {
      alert("Only an approved payroll can be locked.");
      return;
    }

    if (!window.confirm("Lock this payroll? Ordinary edits will be blocked.")) {
      return;
    }

    setRun((previous) => ({
      ...previous,
      status: "Locked",
      updatedAt: new Date().toLocaleString("en-IN"),
    }));

    addHistory("Payroll locked", `Payroll for ${run.period} was locked.`);
  };

  const reopenRun = (event) => {
    event.preventDefault();

    if (!reopenReason.trim()) {
      alert("A reason is required to reopen payroll.");
      return;
    }

    setRun((previous) => ({
      ...previous,
      status: "Calculated",
      snapshot: null,
      payslipsGenerated: false,
      remarks: reopenReason.trim(),
      updatedAt: new Date().toLocaleString("en-IN"),
    }));

    addHistory("Payroll reopened", reopenReason.trim());
    setReopenReason("");
    setModal("");
  };

  const generatePayslips = () => {
    if (!run || run.status !== "Locked") {
      alert("Payslips can only be generated from locked payroll.");
      return;
    }

    setRun((previous) => ({
      ...previous,
      payslipsGenerated: true,
      updatedAt: new Date().toLocaleString("en-IN"),
    }));

    addHistory(
      "Payslips generated",
      `Demo payslip generation marked complete for ${run.period}.`
    );

    alert("Payslip generation marked complete in this demo.");
  };

  const updateEmployeeInput = (employeeId, key, value) => {
    if (!run || run.status === "Locked") return;

    setRun((previous) => ({
      ...previous,
      snapshot: null,
      status: "Draft",
      employees: previous.employees.map((employee) =>
        employee.id === employeeId
          ? { ...employee, [key]: Number(value) }
          : employee
      ),
      updatedAt: new Date().toLocaleString("en-IN"),
    }));
  };

  const exportCSV = () => {
    if (!run) return;

    const headings = [
      "Employee ID",
      "Employee Name",
      "Department",
      "Working Days",
      "Present Days",
      "Paid Leave",
      "Unpaid Leave",
      "LOP Days",
      "Overtime Hours",
      "Gross",
      "LOP Deduction",
      "Overtime Amount",
      "Other Deductions",
      "Adjustment",
      "Net Payable",
    ];

    const data = rows.map((employee) => {
      const calc = calculateEmployee(employee);

      return [
        employee.id,
        employee.name,
        employee.department,
        employee.workingDays,
        employee.presentDays,
        employee.paidLeave,
        employee.unpaidLeave,
        employee.lopDays,
        employee.overtimeHours,
        calc.gross,
        calc.lopDeduction.toFixed(2),
        calc.overtimeAmount,
        employee.deductions,
        employee.adjustment,
        calc.netPayable.toFixed(2),
      ];
    });

    const csv = [headings, ...data]
      .map((row) =>
        row
          .map((value) => `"${String(value).replaceAll('"', '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `payroll-${period.year}-${period.month}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const openReview = (employee) => {
    setSelectedEmployee(employee);
    setModal("employee");
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black";

  const canEdit = run && run.status !== "Locked";

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-7">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-1 flex items-center gap-2 text-sm text-gray-500">
              <CalendarDays size={16} />
              Payroll Management
              <span>/</span>
              <span className="text-gray-900">Monthly Processing</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              Monthly Payroll Processing
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Prepare, calculate, review and manage monthly payroll runs.
            </p>
          </div>

          {run && (
            <span
              className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold ${statusStyles[run.status]}`}
            >
              {run.status === "Locked" ? <Lock size={15} /> : <Clock size={15} />}
              {run.status}
            </span>
          )}
        </div>

        {/* Period selection */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="mb-4">
            <h2 className="font-semibold text-gray-900">Payroll Period</h2>
            <p className="mt-1 text-xs text-gray-500">
              Select the month, year and payroll cycle before creating a run.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-gray-600">
                Month
              </label>
              <select
                value={period.month}
                disabled={hasRun}
                onChange={(e) =>
                  setPeriod((p) => ({ ...p, month: e.target.value }))
                }
                className={`${inputClass} disabled:bg-gray-100`}
              >
                {Array.from({ length: 12 }, (_, index) => (
                  <option key={index + 1} value={String(index + 1)}>
                    {new Date(2000, index).toLocaleString("en-IN", {
                      month: "long",
                    })}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-gray-600">
                Year
              </label>
              <select
                value={period.year}
                disabled={hasRun}
                onChange={(e) =>
                  setPeriod((p) => ({ ...p, year: e.target.value }))
                }
                className={`${inputClass} disabled:bg-gray-100`}
              >
                {[2025, 2026, 2027, 2028].map((year) => (
                  <option key={year} value={String(year)}>
                    {year}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-gray-600">
                Payroll Cycle
              </label>
              <select
                value={period.cycle}
                disabled={hasRun}
                onChange={(e) =>
                  setPeriod((p) => ({ ...p, cycle: e.target.value }))
                }
                className={`${inputClass} disabled:bg-gray-100`}
              >
                <option>Monthly</option>
                <option>Bi-weekly</option>
                <option>Weekly</option>
              </select>
            </div>

            <div className="flex items-end">
              {!hasRun ? (
                <button
                  onClick={createRun}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
                >
                  <PlusIcon />
                  Create Payroll Run
                </button>
              ) : (
                <button
                  onClick={() => {
                    setRun(null);
                    setPeriod(getInitialPeriod());
                    setSearch("");
                    setDepartmentFilter("All");
                  }}
                  disabled={run.status !== "Locked" && run.status !== "Rejected"}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Select Another Period
                </button>
              )}
            </div>
          </div>

          {hasRun && (
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-gray-100 pt-4 text-xs text-gray-500">
              <span>Run ID: {run.id}</span>
              <span>Period: {run.period}</span>
              <span>Cycle: {run.cycle}</span>
              <span>Last updated: {run.updatedAt}</span>
            </div>
          )}
        </div>

        {!hasRun ? (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white px-5 py-16 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
              <Calculator size={25} className="text-gray-500" />
            </div>
            <h2 className="font-semibold text-gray-900">No Payroll Run Selected</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
              Select a payroll period above and create a run to review eligible
              employees and prepare their salary calculations.
            </p>
          </div>
        ) : (
          <>
            {/* KPI cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  label: "Eligible Employees",
                  value: rows.length,
                  icon: Users,
                },
                {
                  label: "Gross Earnings",
                  value: money(totals.earnings),
                  icon: IndianRupee,
                },
                {
                  label: "Total Deductions",
                  value: money(totals.deductions),
                  icon: Calculator,
                },
                {
                  label: "Net Payable",
                  value: money(totals.net),
                  icon: WalletIcon,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-500">{item.label}</p>
                    <div className="rounded-lg bg-gray-100 p-2 text-gray-700">
                      <item.icon size={19} />
                    </div>
                  </div>
                  <p className="mt-3 text-xl font-bold text-gray-900">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Additional summary */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-gray-200 bg-white p-4">
                <p className="text-xs text-gray-500">LOP Deduction</p>
                <p className="mt-1 text-lg font-bold text-gray-900">
                  {money(totals.lop)}
                </p>
              </div>
              <div className="rounded-xl border border-gray-200 bg-white p-4">
                <p className="text-xs text-gray-500">Overtime Amount</p>
                <p className="mt-1 text-lg font-bold text-gray-900">
                  {money(totals.overtime)}
                </p>
              </div>
              <div className="rounded-xl border border-gray-200 bg-white p-4">
                <p className="text-xs text-gray-500">Employee Exceptions</p>
                <p className="mt-1 flex items-center gap-2 text-lg font-bold text-gray-900">
                  {exceptions.length}
                  {exceptions.length > 0 && (
                    <AlertTriangle size={17} className="text-amber-600" />
                  )}
                </p>
              </div>
            </div>

            {/* Exceptions */}
            {exceptions.length > 0 && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 text-amber-700" size={20} />
                  <div>
                    <h3 className="font-semibold text-amber-900">
                      Payroll Exceptions Require Attention
                    </h3>
                    <p className="mt-1 text-sm text-amber-800">
                      Resolve missing salary setup, bank details or inconsistent
                      attendance before calculating and submitting payroll.
                    </p>
                    <div className="mt-3 space-y-2">
                      {exceptions.map((employee) => (
                        <div
                          key={employee.id}
                          className="flex flex-wrap items-center justify-between gap-2 text-sm"
                        >
                          <span className="font-medium text-amber-900">
                            {employee.name} ({employee.id})
                          </span>
                          <span className="text-amber-800">
                            {[
                              !employee.salarySetup && "Missing salary setup",
                              !employee.bankDetails && "Missing bank details",
                              employee.workingDays <= 0 && "Invalid working days",
                              employee.presentDays +
                                employee.paidLeave +
                                employee.unpaidLeave >
                                employee.workingDays && "Attendance mismatch",
                            ]
                              .filter(Boolean)
                              .join(" • ")}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Workflow actions */}
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div>
                  <h2 className="font-semibold text-gray-900">Payroll Workflow</h2>
                  <p className="mt-1 text-xs text-gray-500">
                    Follow the approval process for {run.period}.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {canEdit && (
                    <>
                      <button
                        onClick={saveDraft}
                        className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium hover:bg-gray-50"
                      >
                        Save Draft
                      </button>
                      <button
                        onClick={calculateRun}
                        disabled={exceptions.length > 0}
                        className="inline-flex items-center gap-2 rounded-lg bg-black px-3 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <RefreshCw size={15} />
                        {run.snapshot ? "Recalculate" : "Calculate Payroll"}
                      </button>
                    </>
                  )}

                  {run.status === "Calculated" && (
                    <button
                      onClick={submitToAdmin}
                      className="inline-flex items-center gap-2 rounded-lg bg-black px-3 py-2 text-sm font-medium text-white hover:bg-gray-800"
                    >
                      <Send size={15} />
                      Submit to Admin
                    </button>
                  )}

                  {run.status === "Submitted to Admin" && (
                    <>
                      <button
                        onClick={() => setModal("review")}
                        className="rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => setModal("review")}
                        className="inline-flex items-center gap-2 rounded-lg bg-green-700 px-3 py-2 text-sm font-medium text-white hover:bg-green-800"
                      >
                        <ShieldCheck size={15} />
                        Review / Approve
                      </button>
                    </>
                  )}

                  {run.status === "Approved" && (
                    <button
                      onClick={lockRun}
                      className="inline-flex items-center gap-2 rounded-lg bg-black px-3 py-2 text-sm font-medium text-white hover:bg-gray-800"
                    >
                      <Lock size={15} />
                      Lock Payroll
                    </button>
                  )}

                  {run.status === "Locked" && (
                    <>
                      <button
                        onClick={generatePayslips}
                        disabled={run.payslipsGenerated}
                        className="inline-flex items-center gap-2 rounded-lg bg-black px-3 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-40"
                      >
                        <FileText size={15} />
                        {run.payslipsGenerated
                          ? "Payslips Generated"
                          : "Generate Payslips"}
                      </button>
                      <button
                        onClick={() => setModal("reopen")}
                        className="inline-flex items-center gap-2 rounded-lg border border-red-300 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
                      >
                        <Unlock size={15} />
                        Reopen Payroll
                      </button>
                    </>
                  )}
                </div>
              </div>

              {run.status === "Rejected" && (
                <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                  <strong>Rejection remarks:</strong> {run.remarks}
                  <p className="mt-1 text-xs">
                    This demo allows you to recalculate the run after correcting
                    the inputs.
                  </p>
                  <button
                    onClick={() =>
                      setRun((previous) => ({
                        ...previous,
                        status: "Draft",
                        snapshot: null,
                      }))
                    }
                    className="mt-2 rounded-md border border-red-300 px-3 py-1.5 text-xs font-medium hover:bg-red-100"
                  >
                    Return to Draft
                  </button>
                </div>
              )}

              {run.status === "Approved" && (
                <div className="mt-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
                  Payroll approved. Lock the payroll to finalize the calculation
                  snapshot and enable payslip generation.
                </div>
              )}
            </div>

            {/* Employee payroll table */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="flex flex-col justify-between gap-3 border-b border-gray-200 p-4 lg:flex-row lg:items-center">
                <div>
                  <h2 className="font-semibold text-gray-900">
                    Employee-wise Payroll
                  </h2>
                  <p className="mt-1 text-xs text-gray-500">
                    Review attendance inputs and salary calculations for each
                    eligible employee.
                  </p>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <div className="relative">
                    <Search
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search employee..."
                      className="w-full rounded-lg border border-gray-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-black sm:w-52"
                    />
                  </div>

                  <select
                    value={departmentFilter}
                    onChange={(e) => setDepartmentFilter(e.target.value)}
                    className="rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-black"
                  >
                    {departments.map((department) => (
                      <option key={department}>{department}</option>
                    ))}
                  </select>

                  <button
                    onClick={exportCSV}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium hover:bg-gray-50"
                  >
                    <Download size={15} />
                    Export
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[1150px] text-left text-sm">
                  <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                    <tr>
                      <th className="px-4 py-3">Employee</th>
                      <th className="px-4 py-3">Working / Present</th>
                      <th className="px-4 py-3">Paid / Unpaid Leave</th>
                      <th className="px-4 py-3">LOP Days</th>
                      <th className="px-4 py-3">OT Hours</th>
                      <th className="px-4 py-3">Gross</th>
                      <th className="px-4 py-3">Deductions</th>
                      <th className="px-4 py-3">Net Payable</th>
                      <th className="px-4 py-3 text-right">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {filteredRows.map((employee) => {
                      const calc = calculateEmployee(employee);

                      return (
                        <tr key={employee.id} className="hover:bg-gray-50">
                          <td className="px-4 py-4">
                            <p className="font-semibold text-gray-900">
                              {employee.name}
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                              {employee.id} • {employee.department}
                            </p>
                            {(!employee.salarySetup || !employee.bankDetails) && (
                              <p className="mt-1 text-xs font-medium text-red-600">
                                {[
                                  !employee.salarySetup && "Salary missing",
                                  !employee.bankDetails && "Bank details missing",
                                ]
                                  .filter(Boolean)
                                  .join(" • ")}
                              </p>
                            )}
                          </td>

                          <td className="px-4 py-4">
                            <div className="text-gray-800">
                              {employee.workingDays} / {employee.presentDays}
                            </div>
                            <p className="mt-1 text-xs text-gray-500">
                              Working / Present
                            </p>
                          </td>

                          <td className="px-4 py-4 text-gray-700">
                            {employee.paidLeave} / {employee.unpaidLeave}
                          </td>

                          <td className="px-4 py-4">
                            <span className={employee.lopDays > 0 ? "font-semibold text-red-600" : "text-gray-700"}>
                              {employee.lopDays}
                            </span>
                          </td>

                          <td className="px-4 py-4 text-gray-700">
                            {employee.overtimeHours}
                          </td>

                          <td className="px-4 py-4 font-medium text-gray-800">
                            {money(calc.gross)}
                          </td>

                          <td className="px-4 py-4 text-gray-700">
                            {money(calc.totalDeductions)}
                          </td>

                          <td className="px-4 py-4 font-semibold text-gray-900">
                            {money(calc.netPayable)}
                          </td>

                          <td className="px-4 py-4 text-right">
                            <button
                              onClick={() => openReview(employee)}
                              className="inline-flex items-center gap-1 rounded-md border border-gray-200 px-2.5 py-1.5 text-xs font-medium hover:bg-gray-100"
                            >
                              <Eye size={14} />
                              Review
                            </button>
                          </td>
                        </tr>
                      );
                    })}

                    {filteredRows.length === 0 && (
                      <tr>
                        <td colSpan="9" className="px-4 py-12 text-center text-gray-500">
                          No employees found.
                        </td>
                      </tr>
                    )}
                  </tbody>

                  {filteredRows.length > 0 && (
                    <tfoot className="border-t border-gray-200 bg-gray-50 font-semibold">
                      <tr>
                        <td colSpan="5" className="px-4 py-4 text-gray-800">
                          Payroll Total
                        </td>
                        <td className="px-4 py-4">{money(totals.gross)}</td>
                        <td className="px-4 py-4">{money(totals.deductions)}</td>
                        <td className="px-4 py-4">{money(totals.net)}</td>
                        <td />
                      </tr>
                    </tfoot>
                  )}
                </table>
              </div>
            </div>

            {/* Calculation explanation */}
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h2 className="font-semibold text-gray-900">
                Calculation Summary
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                The following formulas are illustrative. Final formulas and
                rates must come from configured payroll settings.
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-sm font-semibold text-gray-800">
                    LOP Deduction
                  </p>
                  <p className="mt-2 text-sm text-gray-600">
                    Monthly gross ÷ working days × LOP days
                  </p>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-sm font-semibold text-gray-800">
                    Overtime Amount
                  </p>
                  <p className="mt-2 text-sm text-gray-600">
                    Approved overtime hours × configured overtime rate
                  </p>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-sm font-semibold text-gray-800">
                    Total Earnings
                  </p>
                  <p className="mt-2 text-sm text-gray-600">
                    Gross salary + approved overtime
                  </p>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-sm font-semibold text-gray-800">
                    Net Payable
                  </p>
                  <p className="mt-2 text-sm text-gray-600">
                    Total earnings − deductions + approved adjustments
                  </p>
                </div>
              </div>
            </div>

            {/* Run history */}
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h2 className="font-semibold text-gray-900">Payroll Run Activity</h2>
              <div className="mt-4 space-y-3">
                {history.length === 0 ? (
                  <p className="text-sm text-gray-500">No activity recorded yet.</p>
                ) : (
                  history.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-1 border-b border-gray-100 pb-3 last:border-0 sm:flex-row"
                    >
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {item.action}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {item.details}
                        </p>
                      </div>
                      <p className="text-xs text-gray-400">{item.date}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Employee review modal */}
      {modal === "employee" && selectedEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-200 p-5">
              <div>
                <h2 className="font-bold text-gray-900">
                  Employee Payroll Breakdown
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedEmployee.name} • {selectedEmployee.id}
                </p>
              </div>
              <button
                onClick={() => setModal("")}
                className="rounded-lg p-2 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              {(() => {
                const calc = calculateEmployee(selectedEmployee);

                return (
                  <>
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                      {[
                        ["Basic Salary", selectedEmployee.basic],
                        ["HRA", selectedEmployee.hra],
                        ["Conveyance", selectedEmployee.conveyance],
                        ["Special Allowance", selectedEmployee.special],
                        ["Gross Salary", calc.gross],
                        ["Other Deductions", selectedEmployee.deductions],
                        ["LOP Deduction", calc.lopDeduction],
                        ["Overtime Amount", calc.overtimeAmount],
                        ["Net Payable", calc.netPayable],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-lg bg-gray-50 p-3">
                          <p className="text-xs text-gray-500">{label}</p>
                          <p className="mt-1 font-semibold text-gray-900">
                            {money(value)}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h3 className="mb-3 font-semibold text-gray-900">
                        Attendance Inputs
                      </h3>

                      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                        {[
                          ["workingDays", "Working Days"],
                          ["presentDays", "Present Days"],
                          ["paidLeave", "Paid Leave"],
                          ["unpaidLeave", "Unpaid Leave"],
                          ["lopDays", "LOP Days"],
                          ["overtimeHours", "Approved OT Hours"],
                        ].map(([key, label]) => (
                          <div key={key}>
                            <label className="mb-1 block text-xs text-gray-500">
                              {label}
                            </label>
                            <input
                              type="number"
                              min="0"
                              step="0.5"
                              disabled={!canEdit}
                              value={selectedEmployee[key]}
                              onChange={(e) => {
                                const value = e.target.value;
                                setSelectedEmployee((previous) => ({
                                  ...previous,
                                  [key]: Number(value),
                                }));
                                updateEmployeeInput(
                                  selectedEmployee.id,
                                  key,
                                  value
                                );
                              }}
                              className={`${inputClass} disabled:bg-gray-100`}
                            />
                          </div>
                        ))}
                      </div>

                      <p className="mt-3 text-xs text-gray-500">
                        Attendance changes here are demo-only. In the live
                        system, approved attendance, leave and overtime must be
                        fetched from their existing HRMS modules.
                      </p>
                    </div>
                  </>
                );
              })()}
            </div>

            <div className="flex justify-end border-t border-gray-200 p-4">
              <button
                onClick={() => setModal("")}
                className="rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Approval modal */}
      {modal === "review" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3">
          <div className="w-full max-w-md rounded-xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-200 p-5">
              <h2 className="font-bold text-gray-900">Review Payroll Submission</h2>
              <button
                onClick={() => {
                  setModal("");
                  setRemarks("");
                }}
                className="rounded-lg p-2 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div className="rounded-lg bg-gray-50 p-3 text-sm">
                <p className="text-gray-500">Payroll Period</p>
                <p className="mt-1 font-semibold text-gray-900">{run?.period}</p>
                <p className="mt-2 text-gray-500">Net Payable</p>
                <p className="mt-1 font-semibold text-gray-900">
                  {money(totals.net)}
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Admin Remarks / Rejection Reason
                </label>
                <textarea
                  rows="3"
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder="Enter remarks or rejection reason..."
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col-reverse justify-end gap-2 sm:flex-row">
                <button
                  onClick={rejectRun}
                  className="rounded-lg border border-red-200 px-4 py-2.5 text-sm font-medium text-red-700 hover:bg-red-50"
                >
                  Reject Submission
                </button>
                <button
                  onClick={approveRun}
                  className="rounded-lg bg-green-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-800"
                >
                  Approve Payroll
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reopen modal */}
      {modal === "reopen" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3">
          <div className="w-full max-w-md rounded-xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-200 p-5">
              <div>
                <h2 className="font-bold text-gray-900">Reopen Locked Payroll</h2>
                <p className="mt-1 text-xs text-gray-500">
                  An authorized user must provide a reason.
                </p>
              </div>
              <button
                onClick={() => setModal("")}
                className="rounded-lg p-2 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={reopenRun} className="space-y-4 p-5">
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                Reopening invalidates the existing calculation snapshot in this
                prototype. Payroll must be recalculated and approved again.
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Reason for Reopening *
                </label>
                <textarea
                  required
                  rows="3"
                  value={reopenReason}
                  onChange={(e) => setReopenReason(e.target.value)}
                  placeholder="Explain why this payroll needs to be reopened..."
                  className={inputClass}
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModal("")}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800"
                >
                  Reopen Payroll
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function PlusIcon() {
  return <span className="text-lg leading-none">+</span>;
}

function WalletIcon({ size = 19 }) {
  return <IndianRupee size={size} />;
}
