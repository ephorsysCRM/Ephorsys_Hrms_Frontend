import  { useMemo, useState } from "react";
import {
  Search,
  Plus,
  MoreVertical,
  Eye,
  Pencil,
  CheckCircle2,
  XCircle,
  IndianRupee,
  Users,
  Clock,
  CheckCircle,
  Download,
} from "lucide-react";

import SettlementFormModal from "../adminModals/SettlementFormModal";
import SettlementViewModal from "../adminModals/SettlementViewModal";

const initialSettlements = [
  {
    id: "FNF001",
    employeeId: "EMP001",
    employeeName: "Rahul Sharma",
    department: "Engineering",
    designation: "Software Developer",
    joiningDate: "2022-04-10",
    resignationDate: "2026-11-15",
    lastWorkingDate: "2026-12-15",
    settlementDate: "2026-12-28",
    pendingSalary: 25000,
    lopRecovery: 1500,
    leaveEncashment: 5000,
    noticePay: 0,
    advanceRecovery: 2000,
    reimbursement: 3000,
    assetRecovery: 0,
    remarks: "Standard full and final settlement.",
    status: "Pending",
  },
  {
    id: "FNF002",
    employeeId: "EMP002",
    employeeName: "Priya Das",
    department: "Human Resources",
    designation: "HR Executive",
    joiningDate: "2023-01-12",
    resignationDate: "2026-11-20",
    lastWorkingDate: "2026-12-20",
    settlementDate: "2026-12-28",
    pendingSalary: 22000,
    lopRecovery: 0,
    leaveEncashment: 4000,
    noticePay: 3000,
    advanceRecovery: 0,
    reimbursement: 1500,
    assetRecovery: 0,
    remarks: "Notice period adjustment included.",
    status: "Approved",
  },
  {
    id: "FNF003",
    employeeId: "EMP003",
    employeeName: "Amit Kumar",
    department: "Finance",
    designation: "Accountant",
    joiningDate: "2021-06-01",
    resignationDate: "2026-10-30",
    lastWorkingDate: "2026-11-30",
    settlementDate: "2026-12-28",
    pendingSalary: 18000,
    lopRecovery: 2000,
    leaveEncashment: 2500,
    noticePay: 0,
    advanceRecovery: 5000,
    reimbursement: 0,
    assetRecovery: 1000,
    remarks: "Pending asset recovery verification.",
    status: "Rejected",
  },
];

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

const calculateSettlement = (item) => {
  const earnings =
    Number(item.pendingSalary || 0) +
    Number(item.leaveEncashment || 0) +
    Number(item.reimbursement || 0);

  const recoveries =
    Number(item.lopRecovery || 0) +
    Number(item.noticePay || 0) +
    Number(item.advanceRecovery || 0) +
    Number(item.assetRecovery || 0);

  return {
    earnings,
    recoveries,
    finalAmount: earnings - recoveries,
  };
};

const statusStyles = {
  Pending: "bg-amber-50 text-amber-700",
  Approved: "bg-green-50 text-green-700",
  Rejected: "bg-red-50 text-red-700",
  Paid: "bg-blue-50 text-blue-700",
};

export default function PayrollFullFinalSettlement() {
  const [settlements, setSettlements] = useState(initialSettlements);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [openMenuId, setOpenMenuId] = useState(null);

  const [showFormModal, setShowFormModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);

  const [editingSettlement, setEditingSettlement] = useState(null);
  const [selectedSettlement, setSelectedSettlement] = useState(null);

  const [form, setForm] = useState({
    employeeId: "",
    employeeName: "",
    department: "",
    designation: "",
    joiningDate: "",
    resignationDate: "",
    lastWorkingDate: "",
    settlementDate: "",
    pendingSalary: "",
    lopRecovery: "",
    leaveEncashment: "",
    noticePay: "",
    advanceRecovery: "",
    reimbursement: "",
    assetRecovery: "",
    remarks: "",
  });

  const filteredSettlements = useMemo(() => {
    return settlements.filter((item) => {
      const matchesSearch =
        item.employeeName.toLowerCase().includes(search.toLowerCase()) ||
        item.employeeId.toLowerCase().includes(search.toLowerCase()) ||
        item.id.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [settlements, search, statusFilter]);

  const totalPending = settlements.filter(
    (item) => item.status === "Pending"
  ).length;

  const totalApproved = settlements.filter(
    (item) => item.status === "Approved"
  ).length;

  const totalPaid = settlements.filter(
    (item) => item.status === "Paid"
  ).length;

  const totalAmount = settlements
    .filter((item) => item.status !== "Rejected")
    .reduce(
      (sum, item) => sum + calculateSettlement(item).finalAmount,
      0
    );

  const openCreateModal = () => {
    setEditingSettlement(null);

    setForm({
      employeeId: "",
      employeeName: "",
      department: "",
      designation: "",
      joiningDate: "",
      resignationDate: "",
      lastWorkingDate: "",
      settlementDate: "",
      pendingSalary: "",
      lopRecovery: "",
      leaveEncashment: "",
      noticePay: "",
      advanceRecovery: "",
      reimbursement: "",
      assetRecovery: "",
      remarks: "",
    });

    setShowFormModal(true);
  };

  const openEditModal = (item) => {
    if (item.status === "Paid") {
      alert("Paid settlements cannot be edited.");
      return;
    }

    setEditingSettlement(item);
    setForm({ ...item });
    setOpenMenuId(null);
    setShowFormModal(true);
  };

  const openViewModal = (item) => {
    setSelectedSettlement(item);
    setOpenMenuId(null);
    setShowViewModal(true);
  };

  const saveSettlement = (event) => {
    event.preventDefault();

    if (!form.employeeName.trim() || !form.employeeId.trim()) {
      alert("Employee name and employee ID are required.");
      return;
    }

    const numericFields = [
      "pendingSalary",
      "lopRecovery",
      "leaveEncashment",
      "noticePay",
      "advanceRecovery",
      "reimbursement",
      "assetRecovery",
    ];

    const updatedForm = { ...form };

    numericFields.forEach((key) => {
      updatedForm[key] = Number(updatedForm[key]) || 0;
    });

    if (editingSettlement) {
      setSettlements((previous) =>
        previous.map((item) =>
          item.id === editingSettlement.id
            ? { ...updatedForm, id: item.id, status: "Pending" }
            : item
        )
      );
    } else {
      const newSettlement = {
        ...updatedForm,
        id: `FNF${String(Date.now()).slice(-5)}`,
        status: "Pending",
      };

      setSettlements((previous) => [newSettlement, ...previous]);
    }

    setShowFormModal(false);
    setEditingSettlement(null);
  };

  const updateStatus = (id, status) => {
    const item = settlements.find((settlement) => settlement.id === id);

    if (!item) return;

    if (status === "Approved" || status === "Rejected") {
      if (
        !window.confirm(
          `Are you sure you want to ${status.toLowerCase()} this settlement?`
        )
      ) {
        return;
      }
    }

    if (status === "Paid" && item.status !== "Approved") {
      alert("Only approved settlements can be marked as paid.");
      return;
    }

    if (status === "Paid") {
      if (!window.confirm("Confirm that this settlement has been paid?")) {
        return;
      }
    }

    setSettlements((previous) =>
      previous.map((settlement) =>
        settlement.id === id
          ? { ...settlement, status }
          : settlement
      )
    );

    setOpenMenuId(null);
  };

  const exportCSV = () => {
    const headings = [
      "Settlement ID",
      "Employee ID",
      "Employee Name",
      "Department",
      "Last Working Date",
      "Pending Salary",
      "LOP Recovery",
      "Leave Encashment",
      "Notice Pay",
      "Advance Recovery",
      "Reimbursement",
      "Asset Recovery",
      "Final Amount",
      "Status",
    ];

    const data = filteredSettlements.map((item) => {
      const calculation = calculateSettlement(item);

      return [
        item.id,
        item.employeeId,
        item.employeeName,
        item.department,
        item.lastWorkingDate,
        item.pendingSalary,
        item.lopRecovery,
        item.leaveEncashment,
        item.noticePay,
        item.advanceRecovery,
        item.reimbursement,
        item.assetRecovery,
        calculation.finalAmount,
        item.status,
      ];
    });

    const csv = [headings, ...data]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replaceAll('"', '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "full-final-settlement.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black";

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-7">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-1 text-sm text-gray-500">
              Payroll Management / Full & Final Settlement
            </p>

            <h1 className="text-2xl font-bold text-gray-900">
              Full & Final Settlement
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage employee exit settlements, recoveries and final payments.
            </p>
          </div>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
          >
            <Plus size={17} />
            Create Settlement
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: "Total Settlements",
              value: settlements.length,
              icon: Users,
            },
            {
              title: "Pending Approval",
              value: totalPending,
              icon: Clock,
            },
            {
              title: "Approved",
              value: totalApproved,
              icon: CheckCircle,
            },
            {
              title: "Total Settlement Value",
              value: money(totalAmount),
              icon: IndianRupee,
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{card.title}</p>
                <div className="rounded-lg bg-gray-100 p-2 text-gray-700">
                  <card.icon size={19} />
                </div>
              </div>

              <h2 className="mt-3 text-xl font-bold text-gray-900">
                {card.value}
              </h2>
            </div>
          ))}
        </div>

        {/* Secondary Summary */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <p className="text-xs text-gray-500">Paid Settlements</p>
            <p className="mt-1 text-xl font-bold text-gray-900">{totalPaid}</p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <p className="text-xs text-gray-500">Rejected Settlements</p>
            <p className="mt-1 text-xl font-bold text-gray-900">
              {settlements.filter((item) => item.status === "Rejected").length}
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <p className="text-xs text-gray-500">Pending Settlement Value</p>
            <p className="mt-1 text-xl font-bold text-gray-900">
              {money(
                settlements
                  .filter((item) => item.status === "Pending")
                  .reduce(
                    (sum, item) =>
                      sum + calculateSettlement(item).finalAmount,
                    0
                  )
              )}
            </p>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-visible rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-gray-200 p-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-semibold text-gray-900">
                Employee Settlements
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Review and manage employee final settlement records.
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  placeholder="Search employee..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-black sm:w-52"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-black"
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
                <option value="Paid">Paid</option>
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
            <table className="w-full min-w-[1050px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-3">Employee</th>
                  <th className="px-5 py-3">Settlement ID</th>
                  <th className="px-5 py-3">Last Working Day</th>
                  <th className="px-5 py-3">Earnings</th>
                  <th className="px-5 py-3">Recoveries</th>
                  <th className="px-5 py-3">Final Amount</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredSettlements.map((item) => {
                  const calculation = calculateSettlement(item);

                  return (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-gray-900">
                          {item.employeeName}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {item.employeeId} · {item.department}
                        </p>
                      </td>

                      <td className="px-5 py-4 font-medium text-gray-700">
                        {item.id}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {item.lastWorkingDate || "—"}
                      </td>

                      <td className="px-5 py-4 font-medium text-gray-700">
                        {money(calculation.earnings)}
                      </td>

                      <td className="px-5 py-4 text-gray-700">
                        {money(calculation.recoveries)}
                      </td>

                      <td className="px-5 py-4 font-semibold text-gray-900">
                        {money(calculation.finalAmount)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[item.status]}`}
                        >
                          {item.status}
                        </span>
                      </td>

                      <td className="relative px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMenuId(
                              openMenuId === item.id ? null : item.id
                            )
                          }
                          className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-black"
                        >
                          <MoreVertical size={19} />
                        </button>

                        {openMenuId === item.id && (
                          <>
                            <button
                              className="fixed inset-0 z-10 cursor-default"
                              onClick={() => setOpenMenuId(null)}
                              aria-label="Close action menu"
                            />

                            <div className="absolute right-8 top-10 z-20 w-44 rounded-lg border border-gray-200 bg-white py-1 text-left shadow-xl">
                              <button
                                onClick={() => openViewModal(item)}
                                className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                              >
                                <Eye size={15} />
                                View Details
                              </button>

                              {item.status !== "Paid" && (
                                <button
                                  onClick={() => openEditModal(item)}
                                  className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                                >
                                  <Pencil size={15} />
                                  Edit
                                </button>
                              )}

                              {item.status === "Pending" && (
                                <>
                                  <button
                                    onClick={() =>
                                      updateStatus(item.id, "Approved")
                                    }
                                    className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-green-700 hover:bg-green-50"
                                  >
                                    <CheckCircle2 size={15} />
                                    Approve
                                  </button>

                                  <button
                                    onClick={() =>
                                      updateStatus(item.id, "Rejected")
                                    }
                                    className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
                                  >
                                    <XCircle size={15} />
                                    Reject
                                  </button>
                                </>
                              )}

                              {item.status === "Approved" && (
                                <button
                                  onClick={() =>
                                    updateStatus(item.id, "Paid")
                                  }
                                  className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-blue-700 hover:bg-blue-50"
                                >
                                  <IndianRupee size={15} />
                                  Mark as Paid
                                </button>
                              )}
                            </div>
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })}

                {filteredSettlements.length === 0 && (
                  <tr>
                    <td
                      colSpan="8"
                      className="px-5 py-12 text-center text-gray-500"
                    >
                      No settlement records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-100 px-5 py-3 text-xs text-gray-500">
            Showing {filteredSettlements.length} of {settlements.length} records
          </div>
        </div>

        {/* Settlement workflow */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="font-semibold text-gray-900">Settlement Workflow</h2>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-4">
            {[
              ["1", "Create Settlement", "Enter employee exit details."],
              ["2", "Review", "Verify earnings and recoveries."],
              ["3", "Approve", "Authorize the final settlement."],
              ["4", "Record Payment", "Record the actual payment details."],
            ].map(([number, title, description]) => (
              <div key={number} className="rounded-lg bg-gray-50 p-4">
                <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
                  {number}
                </div>
                <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
                <p className="mt-1 text-xs text-gray-500">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Separate modal components */}
      <SettlementFormModal
        isOpen={showFormModal}
        onClose={() => {
          setShowFormModal(false);
          setEditingSettlement(null);
        }}
        onSubmit={saveSettlement}
        form={form}
        setForm={setForm}
        editingSettlement={editingSettlement}
        inputClass={inputClass}
      />

      <SettlementViewModal
        isOpen={showViewModal}
        onClose={() => setShowViewModal(false)}
        settlement={selectedSettlement}
        money={money}
        calculateSettlement={calculateSettlement}
      />
    </div>
  );
}