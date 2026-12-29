
import { useMemo, useState } from "react";
import {
  Banknote,
  Search,
  Download,
  MoreVertical,
  Eye,
  CheckCircle2,
  Clock,
  AlertCircle,
  IndianRupee,
  Users,
  CreditCard,
} from "lucide-react";

import RecordPaymentModal from "../../admin/adminModals/RecordPaymentModal";
import PaymentHistoryModal from "../../admin/adminModals/PaymentHistoryModal";

const initialPayments = [
  {
    id: "PAY001",
    employeeId: "EMP001",
    employeeName: "Rahul Sharma",
    department: "Engineering",
    bankName: "HDFC Bank",
    accountNumber: "XXXXXX4582",
    ifsc: "HDFC0001234",
    netPayable: 45000,
    paidAmount: 45000,
    paymentDate: "2026-12-28",
    paymentMode: "Bank Transfer",
    transactionReference: "TXN784512",
    status: "Paid",
    remarks: "December salary credited",
    history: [{ date: "2026-12-28", action: "Payment recorded", details: "Full payment recorded." }],
  },
  {
    id: "PAY002",
    employeeId: "EMP002",
    employeeName: "Priya Das",
    department: "Human Resources",
    bankName: "ICICI Bank",
    accountNumber: "XXXXXX7821",
    ifsc: "ICIC0002345",
    netPayable: 38000,
    paidAmount: 0,
    paymentDate: "",
    paymentMode: "Bank Transfer",
    transactionReference: "",
    status: "Pending",
    remarks: "",
    history: [],
  },
  {
    id: "PAY003",
    employeeId: "EMP003",
    employeeName: "Amit Kumar",
    department: "Finance",
    bankName: "SBI",
    accountNumber: "XXXXXX9034",
    ifsc: "SBIN0003456",
    netPayable: 29000,
    paidAmount: 15000,
    paymentDate: "2026-12-28",
    paymentMode: "Bank Transfer",
    transactionReference: "TXN991234",
    status: "Partially Paid",
    remarks: "Part payment recorded",
    history: [{ date: "2026-12-28", action: "Partial payment recorded", details: "₹15,000 recorded." }],
  },
  {
    id: "PAY004",
    employeeId: "EMP004",
    employeeName: "Sneha Patel",
    department: "Marketing",
    bankName: "Axis Bank",
    accountNumber: "XXXXXX1256",
    ifsc: "UTIB0004567",
    netPayable: 32000,
    paidAmount: 0,
    paymentDate: "2026-12-28",
    paymentMode: "Bank Transfer",
    transactionReference: "TXNFAILED123",
    status: "Failed",
    remarks: "Payment failed by bank",
    history: [{ date: "2026-12-28", action: "Payment failed", details: "Bank transfer was unsuccessful." }],
  },
  {
    id: "PAY005",
    employeeId: "EMP005",
    employeeName: "Vikash Rao",
    department: "Engineering",
    bankName: "Kotak Mahindra Bank",
    accountNumber: "XXXXXX6723",
    ifsc: "KKBK0005678",
    netPayable: 41000,
    paidAmount: 0,
    paymentDate: "",
    paymentMode: "Bank Transfer",
    transactionReference: "",
    status: "Pending",
    remarks: "",
    history: [],
  },
];

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value || 0);

const statusStyles = {
  Paid: "bg-green-50 text-green-700",
  Pending: "bg-amber-50 text-amber-700",
  Failed: "bg-red-50 text-red-700",
  "Partially Paid": "bg-blue-50 text-blue-700",
};

export default function SalaryDisbursementTracking() {
  const [payments, setPayments] = useState(initialPayments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [month, setMonth] = useState("12");
  const [year, setYear] = useState("2026");

  const [openMenuId, setOpenMenuId] = useState(null);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showRecordModal, setShowRecordModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);

  const departments = [
    "All",
    ...new Set(payments.map((payment) => payment.department)),
  ];

  const filteredPayments = useMemo(() => {
    return payments.filter((payment) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        payment.employeeName.toLowerCase().includes(searchValue) ||
        payment.employeeId.toLowerCase().includes(searchValue) ||
        payment.id.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || payment.status === statusFilter;

      const matchesDepartment =
        departmentFilter === "All" ||
        payment.department === departmentFilter;

      return matchesSearch && matchesStatus && matchesDepartment;
    });
  }, [payments, search, statusFilter, departmentFilter]);

  const summary = useMemo(() => {
    return payments.reduce(
      (result, payment) => {
        result.totalPayable += payment.netPayable;
        result.totalPaid += payment.paidAmount;
        result.pending += Math.max(
          payment.netPayable - payment.paidAmount,
          0
        );

        if (payment.status === "Paid") result.paidCount += 1;
        if (payment.status === "Pending") result.pendingCount += 1;
        if (payment.status === "Failed") result.failedCount += 1;
        if (payment.status === "Partially Paid") result.partialCount += 1;

        return result;
      },
      {
        totalPayable: 0,
        totalPaid: 0,
        pending: 0,
        paidCount: 0,
        pendingCount: 0,
        failedCount: 0,
        partialCount: 0,
      }
    );
  }, [payments]);

  const openRecordModal = (payment) => {
    setSelectedPayment(payment);
    setOpenMenuId(null);
    setShowRecordModal(true);
  };

  const openHistoryModal = (payment) => {
    setSelectedPayment(payment);
    setOpenMenuId(null);
    setShowHistoryModal(true);
  };

  const savePayment = (form) => {
    if (!selectedPayment) return;

    const paidAmount = Number(form.paidAmount);

    if (!Number.isFinite(paidAmount) || paidAmount <= 0) {
      alert("Enter a valid payment amount.");
      return;
    }

    const remaining =
      selectedPayment.netPayable - selectedPayment.paidAmount;

    if (paidAmount > remaining) {
      alert("Payment amount cannot exceed the remaining payable amount.");
      return;
    }

    if (!form.paymentDate || !form.transactionReference.trim()) {
      alert("Payment date and transaction reference are required.");
      return;
    }

    const updatedPaidAmount = selectedPayment.paidAmount + paidAmount;

    const newStatus =
      updatedPaidAmount >= selectedPayment.netPayable
        ? "Paid"
        : "Partially Paid";

    const historyEntry = {
      date: form.paymentDate,
      action:
        newStatus === "Paid"
          ? "Payment recorded"
          : "Partial payment recorded",
      details: `${money(paidAmount)} recorded through ${form.paymentMode}. Reference: ${form.transactionReference}.`,
    };

    setPayments((previous) =>
      previous.map((payment) =>
        payment.id === selectedPayment.id
          ? {
              ...payment,
              paidAmount: updatedPaidAmount,
              paymentDate: form.paymentDate,
              paymentMode: form.paymentMode,
              transactionReference: form.transactionReference.trim(),
              status: newStatus,
              remarks: form.remarks,
              history: [...payment.history, historyEntry],
            }
          : payment
      )
    );

    setShowRecordModal(false);
    setSelectedPayment(null);
  };

  const markPaymentFailed = (payment) => {
    if (
      !window.confirm(
        `Mark payment for ${payment.employeeName} as failed?`
      )
    ) {
      return;
    }

    setPayments((previous) =>
      previous.map((item) =>
        item.id === payment.id
          ? {
              ...item,
              status: "Failed",
              history: [
                ...item.history,
                {
                  date: new Date().toISOString().slice(0, 10),
                  action: "Payment marked failed",
                  details: "Payment failure recorded by an administrator.",
                },
              ],
            }
          : item
      )
    );

    setOpenMenuId(null);
  };

  const exportCSV = () => {
    const headings = [
      "Payment ID",
      "Employee ID",
      "Employee Name",
      "Department",
      "Bank",
      "Masked Account",
      "Net Payable",
      "Paid Amount",
      "Remaining Amount",
      "Payment Date",
      "Payment Mode",
      "Transaction Reference",
      "Status",
    ];

    const data = filteredPayments.map((payment) => [
      payment.id,
      payment.employeeId,
      payment.employeeName,
      payment.department,
      payment.bankName,
      payment.accountNumber,
      payment.netPayable,
      payment.paidAmount,
      payment.netPayable - payment.paidAmount,
      payment.paymentDate,
      payment.paymentMode,
      payment.transactionReference,
      payment.status,
    ]);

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
    link.download = `salary-distribution-${year}-${month}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const inputClass =
    "w-full min-w-0 rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black";

  return (
    <div className="min-h-screen w-full bg-gray-50 px-3 py-4 sm:px-5 sm:py-6 lg:px-7 lg:py-7">
      <div className="mx-auto max-w-7xl space-y-5 sm:space-y-6">

        {/* Page Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
              Salary Distribution
            </h1>
            <p className="mt-1 text-xs leading-5 text-gray-500 sm:text-sm">
              Track salary payments, outstanding balances and transaction
              records.
            </p>
          </div>

          <button
            onClick={exportCSV}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 sm:w-auto"
          >
            <Download size={16} />
            Export Report
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
          {[
            {
              label: "Total Net Payable",
              value: money(summary.totalPayable),
              icon: IndianRupee,
            },
            {
              label: "Total Disbursed",
              value: money(summary.totalPaid),
              icon: Banknote,
            },
            {
              label: "Outstanding Amount",
              value: money(summary.pending),
              icon: Clock,
            },
            {
              label: "Employees",
              value: payments.length,
              icon: Users,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="min-w-0 rounded-xl border border-gray-200 bg-white p-3 shadow-sm sm:p-5"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs leading-5 text-gray-500 sm:text-sm">
                  {item.label}
                </p>
                <span className="shrink-0 rounded-lg bg-gray-100 p-1.5 text-gray-700 sm:p-2">
                  <item.icon size={17} />
                </span>
              </div>
              <p className="mt-3 wrap-break-word text-base font-bold text-gray-900 sm:text-xl">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Payment Status Summary */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {[
            {
              label: "Paid",
              count: summary.paidCount,
              icon: CheckCircle2,
              color: "text-green-700",
            },
            {
              label: "Pending",
              count: summary.pendingCount,
              icon: Clock,
              color: "text-amber-700",
            },
            {
              label: "Failed",
              count: summary.failedCount,
              icon: AlertCircle,
              color: "text-red-700",
            },
            {
              label: "Partially Paid",
              count: summary.partialCount,
              icon: CreditCard,
              color: "text-blue-700",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-gray-200 bg-white p-3 sm:p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs text-gray-500 sm:text-sm">
                  {item.label}
                </p>
                <item.icon size={17} className={item.color} />
              </div>
              <p className="mt-2 text-lg font-bold text-gray-900 sm:text-xl">
                {item.count}
              </p>
            </div>
          ))}
        </div>

        {/* Period and Filters */}
        <div className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm sm:p-4">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
            <div className="min-w-0">
              <label className="mb-1.5 block text-xs font-medium text-gray-600">
                Month
              </label>
              <select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className={inputClass}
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

            <div className="min-w-0">
              <label className="mb-1.5 block text-xs font-medium text-gray-600">
                Year
              </label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className={inputClass}
              >
                {[2025, 2026, 2027, 2028].map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label className="mb-1.5 block text-xs font-medium text-gray-600">
                Payment Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={inputClass}
              >
                {["All", "Pending", "Paid", "Failed", "Partially Paid"].map(
                  (value) => (
                    <option key={value}>{value}</option>
                  )
                )}
              </select>
            </div>

            <div className="min-w-0">
              <label className="mb-1.5 block text-xs font-medium text-gray-600">
                Department
              </label>
              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className={inputClass}
              >
                {departments.map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </div>

            <div className="col-span-2 min-w-0 lg:col-span-1">
              <label className="mb-1.5 block text-xs font-medium text-gray-600">
                Search
              </label>
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Employee or ID..."
                  className={`${inputClass} pl-9`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Payment Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-2 border-b border-gray-200 p-3 sm:flex-row sm:items-center sm:p-4">
            <div>
              <h2 className="text-sm font-semibold text-gray-900 sm:text-base">
                Employee Salary Payments
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Review payment details and update payment records.
              </p>
            </div>
            <p className="text-xs text-gray-500">
              {filteredPayments.length} records
            </p>
          </div>

          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-262.5 text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-4 py-3">Employee</th>
                  <th className="px-4 py-3">Bank Details</th>
                  <th className="px-4 py-3">Net Payable</th>
                  <th className="px-4 py-3">Paid Amount</th>
                  <th className="px-4 py-3">Remaining</th>
                  <th className="px-4 py-3">Payment Date</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredPayments.map((payment) => {
                  const remaining =
                    payment.netPayable - payment.paidAmount;

                  return (
                    <tr key={payment.id} className="hover:bg-gray-50">
                      <td className="px-4 py-4">
                        <p className="font-semibold text-gray-900">
                          {payment.employeeName}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {payment.employeeId} · {payment.department}
                        </p>
                      </td>

                      <td className="px-4 py-4">
                        <p className="font-medium text-gray-800">
                          {payment.bankName}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {payment.accountNumber}
                        </p>
                      </td>

                      <td className="px-4 py-4 font-medium text-gray-800">
                        {money(payment.netPayable)}
                      </td>

                      <td className="px-4 py-4 font-medium text-green-700">
                        {money(payment.paidAmount)}
                      </td>

                      <td className="px-4 py-4 font-medium text-gray-800">
                        {money(remaining)}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {payment.paymentDate || "—"}
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[payment.status]}`}
                        >
                          {payment.status}
                        </span>
                      </td>

                      <td className="relative px-4 py-4 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMenuId(
                              openMenuId === payment.id ? null : payment.id
                            )
                          }
                          className="rounded-lg p-2 hover:bg-gray-100"
                          aria-label={`Actions for ${payment.employeeName}`}
                        >
                          <MoreVertical size={18} />
                        </button>

                        {openMenuId === payment.id && (
                          <>
                            <button
                              type="button"
                              aria-label="Close action menu"
                              className="fixed inset-0 z-10 cursor-default"
                              onClick={() => setOpenMenuId(null)}
                            />
                            <div className="absolute right-8 top-12 z-20 w-48 rounded-lg border border-gray-200 bg-white p-1 text-left shadow-xl">
                              <button
                                onClick={() => openHistoryModal(payment)}
                                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                              >
                                <Eye size={15} />
                                View payment history
                              </button>

                              {payment.status !== "Paid" && (
                                <button
                                  onClick={() => openRecordModal(payment)}
                                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                                >
                                  <Banknote size={15} />
                                  Record payment
                                </button>
                              )}

                              {payment.status !== "Paid" &&
                                payment.status !== "Failed" && (
                                  <button
                                    onClick={() => markPaymentFailed(payment)}
                                    className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-red-700 hover:bg-red-50"
                                  >
                                    <AlertCircle size={15} />
                                    Mark as failed
                                  </button>
                                )}
                            </div>
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })}

                {filteredPayments.length === 0 && (
                  <tr>
                    <td
                      colSpan="8"
                      className="px-4 py-12 text-center text-sm text-gray-500"
                    >
                      No salary payment records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payment Note */}
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 sm:p-4">
          <div className="flex items-start gap-3">
            <AlertCircle
              size={19}
              className="mt-0.5 shrink-0 text-amber-700"
            />
            <div>
              <h3 className="text-sm font-semibold text-amber-900">
                Payment recording notice
              </h3>
              <p className="mt-1 text-xs leading-5 text-amber-800 sm:text-sm">
                Recording a payment here updates the HRMS payment record only.
                It does not transfer money through a bank. Actual bank transfers
                require a separately authorized banking integration.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Existing Modal Components */}
      <RecordPaymentModal
        isOpen={showRecordModal}
        payment={selectedPayment}
        onClose={() => {
          setShowRecordModal(false);
          setSelectedPayment(null);
        }}
        onSubmit={savePayment}
      />

      <PaymentHistoryModal
        isOpen={showHistoryModal}
        payment={selectedPayment}
        onClose={() => {
          setShowHistoryModal(false);
          setSelectedPayment(null);
        }}
      />
    </div>
  );
}
