import { useMemo, useState } from "react";
import {
  Search,
  Download,
  FileText,
  Mail,
  RefreshCw,
  Clock3,
  Send,
  Users,
  IndianRupee,
  ShieldCheck,
  AlertCircle,
  MoreVertical,
  Eye,
} from "lucide-react";

import PayslipViewModal from "../../admin/adminModals/PayslipViewModal";

const initialPayslips = [
  {
    id: 1,
    employeeId: "EMP001",
    name: "Rahul Sharma",
    department: "Engineering",
    designation: "Software Developer",
    email: "rahul@example.com",
    month: "December 2026",
    paidDays: 25,
    lopDays: 1,
    basic: 25000,
    hra: 10000,
    conveyance: 2000,
    specialAllowance: 5000,
    overtime: 1200,
    pf: 1800,
    professionalTax: 200,
    tds: 500,
    lopDeduction: 1000,
    status: "Generated",
    version: 1,
    generatedDate: "2026-12-26",
    locked: true,
    history: ["Version 1 generated on 26 Dec 2026"],
  },
  {
    id: 2,
    employeeId: "EMP002",
    name: "Priya Das",
    department: "Human Resources",
    designation: "HR Executive",
    email: "priya@example.com",
    month: "December 2026",
    paidDays: 26,
    lopDays: 0,
    basic: 22000,
    hra: 8800,
    conveyance: 2000,
    specialAllowance: 4000,
    overtime: 750,
    pf: 1800,
    professionalTax: 200,
    tds: 0,
    lopDeduction: 0,
    status: "Distributed",
    version: 1,
    generatedDate: "2026-12-26",
    locked: true,
    history: ["Version 1 generated on 26 Dec 2026"],
  },
  {
    id: 3,
    employeeId: "EMP003",
    name: "Amit Kumar",
    department: "Finance",
    designation: "Accountant",
    email: "amit@example.com",
    month: "December 2026",
    paidDays: 24,
    lopDays: 2,
    basic: 24000,
    hra: 9600,
    conveyance: 2000,
    specialAllowance: 4000,
    overtime: 450,
    pf: 1800,
    professionalTax: 200,
    tds: 300,
    lopDeduction: 1800,
    status: "Pending",
    version: 0,
    generatedDate: null,
    locked: true,
    history: [],
  },
  {
    id: 4,
    employeeId: "EMP004",
    name: "Sneha Patel",
    department: "Marketing",
    designation: "Marketing Executive",
    email: "sneha@example.com",
    month: "December 2026",
    paidDays: 26,
    lopDays: 0,
    basic: 20000,
    hra: 8000,
    conveyance: 2000,
    specialAllowance: 3500,
    overtime: 0,
    pf: 1800,
    professionalTax: 200,
    tds: 0,
    lopDeduction: 0,
    status: "Generated",
    version: 1,
    generatedDate: "2026-12-26",
    locked: true,
    history: ["Version 1 generated on 26 Dec 2026"],
  },
  {
    id: 5,
    employeeId: "EMP005",
    name: "Vikash Singh",
    department: "Engineering",
    designation: "Senior Developer",
    email: "vikash@example.com",
    month: "December 2026",
    paidDays: 25,
    lopDays: 1,
    basic: 30000,
    hra: 12000,
    conveyance: 2500,
    specialAllowance: 6000,
    overtime: 1800,
    pf: 1800,
    professionalTax: 200,
    tds: 800,
    lopDeduction: 1200,
    status: "Distributed",
    version: 1,
    generatedDate: "2026-12-26",
    locked: true,
    history: ["Version 1 generated on 26 Dec 2026"],
  },
];

const COMPANY = {
  name: "Ephorsys Technologies Pvt. Ltd.",
  address: "Bhubaneswar, Odisha, India",
  email: "payroll@ephorsys.com",
};

const currency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);

const getTotals = (employee) => {
  const gross =
    employee.basic +
    employee.hra +
    employee.conveyance +
    employee.specialAllowance +
    employee.overtime;

  const deductions =
    employee.pf +
    employee.professionalTax +
    employee.tds +
    employee.lopDeduction;

  return {
    gross,
    deductions,
    net: gross - deductions,
  };
};

function StatusBadge({ status }) {
  const styles = {
    Generated: "bg-blue-50 text-blue-700",
    Distributed: "bg-green-50 text-green-700",
    Pending: "bg-amber-50 text-amber-700",
  };

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${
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

export default function PayslipGenerateDistribute() {
  const [payslips, setPayslips] = useState(initialPayslips);
  const [search, setSearch] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("December 2026");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedIds, setSelectedIds] = useState([]);
  const [previewEmployee, setPreviewEmployee] = useState(null);
  const [correctionEmployee, setCorrectionEmployee] = useState(null);
  const [correctionReason, setCorrectionReason] = useState("");
  const [openActionId, setOpenActionId] = useState(null);

  const filteredPayslips = useMemo(() => {
    return payslips.filter((employee) => {
      const matchesSearch =
        employee.name.toLowerCase().includes(search.toLowerCase()) ||
        employee.employeeId.toLowerCase().includes(search.toLowerCase());

      const matchesMonth =
        selectedMonth === "All" || employee.month === selectedMonth;

      const matchesStatus =
        selectedStatus === "All" || employee.status === selectedStatus;

      return matchesSearch && matchesMonth && matchesStatus;
    });
  }, [payslips, search, selectedMonth, selectedStatus]);

  const generatedCount = payslips.filter(
    (item) => item.status === "Generated" || item.status === "Distributed"
  ).length;

  const distributedCount = payslips.filter(
    (item) => item.status === "Distributed"
  ).length;

  const pendingCount = payslips.filter(
    (item) => item.status === "Pending"
  ).length;

  const totalNet = filteredPayslips.reduce(
    (sum, employee) => sum + getTotals(employee).net,
    0
  );

  const selectedEligible = filteredPayslips.filter(
    (item) => selectedIds.includes(item.id) && item.locked
  );

  const toggleSelected = (id) => {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const toggleAll = () => {
    const eligibleIds = filteredPayslips
      .filter((item) => item.locked)
      .map((item) => item.id);

    const allSelected = eligibleIds.every((id) =>
      selectedIds.includes(id)
    );

    setSelectedIds((previous) =>
      allSelected
        ? previous.filter((id) => !eligibleIds.includes(id))
        : [...new Set([...previous, ...eligibleIds])]
    );
  };

  const generatePayslip = (id) => {
    const employee = payslips.find((item) => item.id === id);

    if (!employee?.locked) {
      alert("Payslips can only be generated from locked payroll.");
      return;
    }

    if (employee.status !== "Pending") {
      alert(
        "This payslip already exists. Use the correction workflow to regenerate it."
      );
      return;
    }

    if (!window.confirm(`Generate payslip for ${employee.name}?`)) return;

    const date = new Date().toISOString().slice(0, 10);

    setPayslips((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "Generated",
              version: 1,
              generatedDate: date,
              history: [`Version 1 generated on ${date}`],
            }
          : item
      )
    );

    setOpenActionId(null);
  };

  const bulkGenerate = () => {
    const pendingSelected = selectedEligible.filter(
      (item) => item.status === "Pending"
    );

    if (!pendingSelected.length) {
      alert("Select at least one pending payslip from a locked payroll.");
      return;
    }

    if (
      !window.confirm(
        `Generate ${pendingSelected.length} selected payslip(s)?`
      )
    ) {
      return;
    }

    const date = new Date().toISOString().slice(0, 10);
    const ids = pendingSelected.map((item) => item.id);

    setPayslips((previous) =>
      previous.map((item) =>
        ids.includes(item.id)
          ? {
              ...item,
              status: "Generated",
              version: 1,
              generatedDate: date,
              history: [`Version 1 generated on ${date}`],
            }
          : item
      )
    );

    setSelectedIds([]);
  };

  const distributePayslip = (id) => {
    const employee = payslips.find((item) => item.id === id);

    if (employee?.status !== "Generated") {
      alert("Only generated payslips can be distributed.");
      return;
    }

    if (
      !window.confirm(
        `Mark payslip for ${employee.name} as distributed to ${employee.email}?`
      )
    ) {
      return;
    }

    setPayslips((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, status: "Distributed" }
          : item
      )
    );

    setOpenActionId(null);
  };

  const openCorrection = (employee) => {
    if (!employee.locked || employee.status === "Pending") {
      alert("Correction workflow is only available for generated payslips.");
      return;
    }

    setCorrectionEmployee(employee);
    setCorrectionReason("");
    setOpenActionId(null);
  };

  const regeneratePayslip = (e) => {
    e.preventDefault();

    if (!correctionReason.trim()) {
      alert("Enter a correction reason.");
      return;
    }

    const date = new Date().toISOString().slice(0, 10);

    setPayslips((previous) =>
      previous.map((item) => {
        if (item.id !== correctionEmployee.id) return item;

        const nextVersion = item.version + 1;

        return {
          ...item,
          version: nextVersion,
          status: "Generated",
          generatedDate: date,
          history: [
            ...item.history,
            `Version ${nextVersion} generated on ${date}. Reason: ${correctionReason.trim()}`,
          ],
        };
      })
    );

    setCorrectionEmployee(null);
    setCorrectionReason("");
  };

  const printPayslip = (employee) => {
    const totals = getTotals(employee);

    const earnings = [
      ["Basic Salary", employee.basic],
      ["HRA", employee.hra],
      ["Conveyance", employee.conveyance],
      ["Special Allowance", employee.specialAllowance],
      ["Overtime", employee.overtime],
    ];

    const deductions = [
      ["Provident Fund", employee.pf],
      ["Professional Tax", employee.professionalTax],
      ["TDS", employee.tds],
      ["LOP Deduction", employee.lopDeduction],
    ];

    const rows = (items) =>
      items
        .map(
          ([label, amount]) =>
            `<tr><td>${label}</td><td>${currency(amount)}</td></tr>`
        )
        .join("");

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Please allow pop-ups to print the payslip.");
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Payslip - ${employee.employeeId}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 35px; color: #222; }
          h1 { font-size: 23px; margin-bottom: 5px; }
          h2 { font-size: 18px; margin-top: 30px; }
          p { color: #555; font-size: 13px; }
          .header { display: flex; justify-content: space-between; border-bottom: 2px solid #222; padding-bottom: 20px; }
          .details { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 25px 0; font-size: 13px; }
          .columns { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; }
          table { width: 100%; border-collapse: collapse; font-size: 13px; }
          td { padding: 10px 5px; border-bottom: 1px solid #ddd; }
          td:last-child { text-align: right; }
          .total { font-weight: bold; border-top: 2px solid #222; }
          .net { background: #eee; padding: 20px; margin-top: 25px; font-size: 20px; font-weight: bold; display: flex; justify-content: space-between; }
          @media print { body { padding: 10px; } }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <h1>${COMPANY.name}</h1>
            <p>${COMPANY.address}</p>
            <p>${COMPANY.email}</p>
          </div>
          <div>
            <h2>Salary Slip</h2>
            <p>${employee.month}</p>
            <p>Version ${employee.version}</p>
          </div>
        </div>
        <div class="details">
          <div><b>Employee:</b> ${employee.name}</div>
          <div><b>Employee ID:</b> ${employee.employeeId}</div>
          <div><b>Department:</b> ${employee.department}</div>
          <div><b>Designation:</b> ${employee.designation}</div>
          <div><b>Paid Days:</b> ${employee.paidDays}</div>
          <div><b>LOP Days:</b> ${employee.lopDays}</div>
        </div>
        <div class="columns">
          <div>
            <h2>Earnings</h2>
            <table>${rows(earnings)}
              <tr class="total"><td>Gross Earnings</td><td>${currency(totals.gross)}</td></tr>
            </table>
          </div>
          <div>
            <h2>Deductions</h2>
            <table>${rows(deductions)}
              <tr class="total"><td>Total Deductions</td><td>${currency(totals.deductions)}</td></tr>
            </table>
          </div>
        </div>
        <div class="net"><span>Net Salary Payable</span><span>${currency(totals.net)}</span></div>
        <p style="margin-top:35px">This is a system-generated payslip.</p>
        <script>window.onload = () => window.print();</script>
      </body>
      </html>
    `);

    printWindow.document.close();
  };

  const exportCSV = () => {
    const headers = [
      "Employee ID",
      "Employee Name",
      "Department",
      "Month",
      "Paid Days",
      "LOP Days",
      "Gross Earnings",
      "Total Deductions",
      "Net Salary",
      "Status",
      "Version",
    ];

    const rows = filteredPayslips.map((employee) => {
      const totals = getTotals(employee);

      return [
        employee.employeeId,
        employee.name,
        employee.department,
        employee.month,
        employee.paidDays,
        employee.lopDays,
        totals.gross,
        totals.deductions,
        totals.net,
        employee.status,
        employee.version,
      ];
    });

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "payroll-payslips.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 px-3 py-4 sm:px-5 sm:py-6 lg:px-7 lg:py-7">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-7 lg:flex-row lg:items-center">
        <div className="min-w-0">
          <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
            Payslip Management
          </h1>

          <p className="mt-1 text-xs leading-5 text-gray-500 sm:text-sm">
            Generate, preview and distribute employee salary slips.
          </p>
        </div>

        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <button
            onClick={exportCSV}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-xs font-medium text-gray-700 hover:bg-gray-100 sm:flex-none sm:px-4 sm:text-sm"
          >
            <Download size={16} />
            Export CSV
          </button>

          <button
            onClick={bulkGenerate}
            disabled={
              !selectedEligible.some((item) => item.status === "Pending")
            }
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-black px-3 py-2.5 text-xs font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none sm:px-4 sm:text-sm"
          >
            <FileText size={16} />
            Bulk Generate
          </button>
        </div>
      </div>

      {/* Payroll snapshot notice */}
      <div className="mb-6 flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-3 sm:p-4">
        <ShieldCheck size={20} className="mt-0.5 shrink-0 text-gray-700" />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-gray-800">
            Approved payroll snapshot
          </p>
          <p className="mt-1 text-xs leading-5 text-gray-500">
            Payslips must be generated from an approved and locked payroll
            run. This prototype uses sample locked payroll records.
          </p>
        </div>
      </div>

      {/* Summary */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:mb-7 sm:gap-4 xl:grid-cols-4">
        <SummaryCard
          title="Total Employees"
          value={payslips.length}
          subtitle="Employees in sample payroll"
          icon={Users}
        />

        <SummaryCard
          title="Generated Payslips"
          value={generatedCount}
          subtitle="Generated or distributed"
          icon={FileText}
        />

        <SummaryCard
          title="Distributed Payslips"
          value={distributedCount}
          subtitle="Marked as distributed"
          icon={Send}
        />

        <SummaryCard
          title="Net Salary in View"
          value={currency(totalNet)}
          subtitle="Based on current filters"
          icon={IndianRupee}
        />
      </div>

      {/* Filters */}
      <div className="mb-5 rounded-xl border border-gray-200 bg-white p-3 sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative min-w-0 flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search employee name or ID..."
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-black"
            />
          </div>

          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-black lg:w-48"
          >
            <option value="All">All Months</option>
            <option value="December 2026">December 2026</option>
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-black lg:w-48"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Generated">Generated</option>
            <option value="Distributed">Distributed</option>
          </select>
        </div>
      </div>

      {/* Payslip table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col justify-between gap-2 border-b border-gray-200 p-3 sm:flex-row sm:items-center sm:p-5">
          <div>
            <h2 className="text-sm font-semibold text-gray-900 sm:text-base">
              Employee Payslips
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Select pending payslips to generate them in bulk.
            </p>
          </div>

          <span className="text-xs text-gray-500 sm:text-sm">
            {filteredPayslips.length} records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-275 text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">
                  <input
                    type="checkbox"
                    checked={
                      filteredPayslips.filter((item) => item.locked).length >
                        0 &&
                      filteredPayslips
                        .filter((item) => item.locked)
                        .every((item) => selectedIds.includes(item.id))
                    }
                    onChange={toggleAll}
                    aria-label="Select all eligible payslips"
                  />
                </th>
                <th className="px-4 py-4 font-medium">Employee</th>
                <th className="px-4 py-4 font-medium">Pay Period</th>
                <th className="px-4 py-4 font-medium">Paid / LOP Days</th>
                <th className="px-4 py-4 font-medium">Gross Salary</th>
                <th className="px-4 py-4 font-medium">Deductions</th>
                <th className="px-4 py-4 font-medium">Net Salary</th>
                <th className="px-4 py-4 font-medium">Version</th>
                <th className="px-4 py-4 font-medium">Status</th>
                <th className="px-4 py-4 text-right font-medium">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredPayslips.map((employee) => {
                const totals = getTotals(employee);

                return (
                  <tr key={employee.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(employee.id)}
                        onChange={() => toggleSelected(employee.id)}
                        disabled={!employee.locked}
                        aria-label={`Select ${employee.name}`}
                      />
                    </td>

                    <td className="px-4 py-4">
                      <p className="font-medium text-gray-900">
                        {employee.name}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {employee.employeeId} · {employee.department}
                      </p>
                    </td>

                    <td className="px-4 py-4 text-gray-600">
                      {employee.month}
                    </td>

                    <td className="px-4 py-4 text-gray-600">
                      {employee.paidDays} / {employee.lopDays}
                    </td>

                    <td className="px-4 py-4 font-medium text-gray-800">
                      {currency(totals.gross)}
                    </td>

                    <td className="px-4 py-4 text-red-600">
                      {currency(totals.deductions)}
                    </td>

                    <td className="px-4 py-4 font-semibold text-gray-900">
                      {currency(totals.net)}
                    </td>

                    <td className="px-4 py-4 text-gray-600">
                      {employee.version || "-"}
                    </td>

                    <td className="px-4 py-4">
                      <StatusBadge status={employee.status} />
                    </td>

                    {/* Three-dot action menu */}
                    <td className="px-4 py-4 text-right">
                      <div className="relative inline-block">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenActionId((previous) =>
                              previous === employee.id ? null : employee.id
                            )
                          }
                          className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-100"
                          title="More actions"
                          aria-label={`More actions for ${employee.name}`}
                        >
                          <MoreVertical size={18} />
                        </button>

                        {openActionId === employee.id && (
                          <>
                            <button
                              type="button"
                              aria-label="Close action menu"
                              className="fixed inset-0 z-10 cursor-default"
                              onClick={() => setOpenActionId(null)}
                            />

                            <div className="absolute right-0 top-full z-20 mt-2 w-56 rounded-xl border border-gray-200 bg-white p-1.5 text-left shadow-xl">
                              <button
                                type="button"
                                onClick={() => {
                                  setPreviewEmployee(employee);
                                  setOpenActionId(null);
                                }}
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-100"
                              >
                                <Eye size={16} />
                                View Payslip
                              </button>

                              {employee.status === "Pending" && (
                                <button
                                  type="button"
                                  onClick={() => generatePayslip(employee.id)}
                                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-100"
                                >
                                  <FileText size={16} />
                                  Generate Payslip
                                </button>
                              )}

                              {employee.status !== "Pending" && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    printPayslip(employee);
                                    setOpenActionId(null);
                                  }}
                                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-100"
                                >
                                  <Download size={16} />
                                  Print / Save PDF
                                </button>
                              )}

                              {employee.status === "Generated" && (
                                <button
                                  type="button"
                                  onClick={() => distributePayslip(employee.id)}
                                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-100"
                                >
                                  <Mail size={16} />
                                  Mark as Distributed
                                </button>
                              )}

                              {employee.status !== "Pending" && (
                                <button
                                  type="button"
                                  onClick={() => openCorrection(employee)}
                                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-100"
                                >
                                  <RefreshCw size={16} />
                                  Regenerate
                                </button>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredPayslips.length === 0 && (
                <tr>
                  <td
                    colSpan="10"
                    className="px-5 py-12 text-center text-gray-500"
                  >
                    No payslip records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-gray-200 bg-gray-50 px-3 py-4 text-xs sm:flex-row sm:px-5 sm:text-sm">
          <span className="text-gray-500">
            {pendingCount} pending payslips across all records
          </span>
          <span className="font-medium text-gray-800">
            Selected: {selectedIds.length}
          </span>
        </div>
      </div>

      {/* Payslip preview */}
      <PayslipViewModal
        isOpen={!!previewEmployee}
        onClose={() => setPreviewEmployee(null)}
        employee={previewEmployee}
        onPrint={printPayslip}
      />

      {/* Correction / regeneration modal */}
      {correctionEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-3 sm:p-4">
          <div className="my-auto max-h-[90vh] w-full max-w-md overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between gap-3 border-b border-gray-200 p-4 sm:p-5">
              <div className="min-w-0">
                <h2 className="font-semibold text-gray-900">
                  Payslip Correction
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {correctionEmployee.name} · Current version{" "}
                  {correctionEmployee.version}
                </p>
              </div>

              <button
                onClick={() => setCorrectionEmployee(null)}
                className="shrink-0 rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <span className="text-xl">×</span>
              </button>
            </div>

            <form onSubmit={regeneratePayslip} className="space-y-4 p-4 sm:p-5">
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
                <div className="flex gap-2 text-amber-800">
                  <AlertCircle size={17} className="mt-0.5 shrink-0" />
                  <p className="text-xs leading-5">
                    Regeneration creates a new payslip version. The existing
                    version history will be retained. In production, this
                    action must require authorized correction approval.
                  </p>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Reason for correction
                </label>
                <textarea
                  required
                  rows="4"
                  value={correctionReason}
                  onChange={(e) => setCorrectionReason(e.target.value)}
                  placeholder="Explain why this payslip needs correction..."
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-black"
                />
              </div>

              <div className="flex flex-col-reverse justify-end gap-2 border-t border-gray-100 pt-4 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setCorrectionEmployee(null)}
                  className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
                >
                  Create New Version
                </button>
              </div>
            </form>

            {correctionEmployee.history.length > 0 && (
              <div className="border-t border-gray-200 px-4 py-4 sm:px-5">
                <h3 className="mb-3 text-sm font-semibold text-gray-800">
                  Version History
                </h3>
                <div className="space-y-2">
                  {correctionEmployee.history.map((entry, index) => (
                    <p key={index} className="wrap-break-word text-xs text-gray-500">
                      <Clock3 size={13} className="mr-1 inline" />
                      {entry}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}