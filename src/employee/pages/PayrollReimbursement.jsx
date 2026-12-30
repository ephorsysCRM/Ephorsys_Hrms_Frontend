
import { useState } from "react";
import {
  Plus,
  Eye,
  Pencil,
  Trash2,
  Receipt,
  Clock,
  CheckCircle2,
  XCircle,
  Wallet,
  IndianRupee,
  FileText,
} from "lucide-react";

import Modal from "../../UI/Modal";
import AddReimbursementModal from "../employeeModal/AddReimbursementModal";
import ViewReimbursementModal from "../employeeModal/ViewReimbursementModal";

const initialRequests = [
  {
    id: "REIM-001",
    type: "Travel",
    date: "2026-12-05",
    description: "Travel expense for client meeting",
    requestedAmount: 2500,
    approvedAmount: 2500,
    status: "Approved",
    paymentStatus: "Paid",
    paymentDate: "2026-12-12",
    receiptName: "travel_receipt.pdf",
  },
  {
    id: "REIM-002",
    type: "Food",
    date: "2026-12-15",
    description: "Food expenses during official work",
    requestedAmount: 850,
    approvedAmount: 0,
    status: "Pending",
    paymentStatus: "Not Paid",
    paymentDate: "-",
    receiptName: "food_bill.pdf",
  },
  {
    id: "REIM-003",
    type: "Internet",
    date: "2026-11-20",
    description: "Monthly internet bill for work",
    requestedAmount: 1200,
    approvedAmount: 1000,
    status: "Approved",
    paymentStatus: "Pending",
    paymentDate: "-",
    receiptName: "internet_bill.pdf",
  },
  {
    id: "REIM-004",
    type: "Other",
    date: "2026-11-10",
    description: "Office stationery purchase",
    requestedAmount: 600,
    approvedAmount: 0,
    status: "Rejected",
    paymentStatus: "Not Paid",
    paymentDate: "-",
    receiptName: "stationery_bill.pdf",
  },
];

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

const statusStyles = {
  Approved: "bg-green-50 text-green-700",
  Pending: "bg-amber-50 text-amber-700",
  Rejected: "bg-red-50 text-red-600",
  Paid: "bg-green-50 text-green-700",
  "Not Paid": "bg-gray-100 text-gray-600",
};

const MyReimbursementRequests = () => {
  const [requests, setRequests] = useState(initialRequests);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [editingRequest, setEditingRequest] = useState(null);

  const totalClaims = requests.length;

  const pendingClaims = requests.filter(
    (item) => item.status === "Pending"
  ).length;

  const approvedClaims = requests.filter(
    (item) => item.status === "Approved"
  ).length;

  const rejectedClaims = requests.filter(
    (item) => item.status === "Rejected"
  ).length;

  const totalRequested = requests.reduce(
    (total, item) => total + item.requestedAmount,
    0
  );

  const handleOpenAdd = () => {
    setEditingRequest(null);
    setIsAddOpen(true);
  };

  const handleEdit = (item) => {
    setEditingRequest(item);
    setIsAddOpen(true);
  };

  const handleSubmit = (formData) => {
    if (editingRequest) {
      setRequests((prev) =>
        prev.map((item) =>
          item.id === editingRequest.id
            ? {
                ...item,
                ...formData,
                requestedAmount: Number(formData.requestedAmount),
              }
            : item
        )
      );
    } else {
      const newRequest = {
        ...formData,
        id: `REIM-${String(Date.now()).slice(-6)}`,
        requestedAmount: Number(formData.requestedAmount),
        approvedAmount: 0,
        status: "Pending",
        paymentStatus: "Not Paid",
        paymentDate: "-",
      };

      setRequests((prev) => [newRequest, ...prev]);
    }

    setIsAddOpen(false);
    setEditingRequest(null);
  };

  const handleCancel = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this pending claim?"
    );

    if (!confirmed) return;

    setRequests((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const summaryCards = [
    {
      title: "Total Claims",
      value: totalClaims,
      icon: Receipt,
      iconBg: "bg-gray-100",
      iconColor: "text-gray-700",
    },
    {
      title: "Pending Claims",
      value: pendingClaims,
      icon: Clock,
      iconBg: "bg-amber-50",
      iconColor: "text-amber-600",
    },
    {
      title: "Approved Claims",
      value: approvedClaims,
      icon: CheckCircle2,
      iconBg: "bg-green-50",
      iconColor: "text-green-600",
    },
    {
      title: "Rejected Claims",
      value: rejectedClaims,
      icon: XCircle,
      iconBg: "bg-red-50",
      iconColor: "text-red-600",
    },
  ];

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            My Reimbursement Requests
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Submit and track your work-related expense claims.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
        >
          <Plus size={18} />
          Submit New Claim
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-xl border border-gray-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">
                    {card.title}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-gray-900">
                    {card.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${card.iconBg}`}>
                  <Icon size={22} className={card.iconColor} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Total Requested Amount */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gray-100 p-3">
            <IndianRupee size={22} className="text-gray-700" />
          </div>

          <div>
            <p className="text-sm text-gray-500">
              Total Amount Requested
            </p>
            <h2 className="mt-1 text-xl font-bold text-gray-900">
              {formatCurrency(totalRequested)}
            </h2>
          </div>
        </div>
      </div>

      {/* Reimbursement History */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Reimbursement History
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            View and manage your submitted expense claims.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                <th className="px-5 py-4">Claim ID</th>
                <th className="px-5 py-4">Claim Type</th>
                <th className="px-5 py-4">Claim Date</th>
                <th className="px-5 py-4">Requested</th>
                <th className="px-5 py-4">Approved</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Payment</th>
                <th className="px-5 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {requests.length === 0 ? (
                <tr>
                  <td
                    colSpan="8"
                    className="px-5 py-12 text-center text-sm text-gray-500"
                  >
                    No reimbursement requests found.
                  </td>
                </tr>
              ) : (
                requests.map((item) => (
                  <tr
                    key={item.id}
                    className="text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <td className="px-5 py-4 font-medium text-gray-900">
                      {item.id}
                    </td>

                    <td className="px-5 py-4">{item.type}</td>

                    <td className="px-5 py-4">
                      {formatDate(item.date)}
                    </td>

                    <td className="px-5 py-4 font-medium">
                      {formatCurrency(item.requestedAmount)}
                    </td>

                    <td className="px-5 py-4">
                      {item.status === "Approved"
                        ? formatCurrency(item.approvedAmount)
                        : "-"}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[item.status]}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[item.paymentStatus]}`}
                      >
                        {item.paymentStatus}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          type="button"
                          title="View claim"
                          onClick={() => setSelectedRequest(item)}
                          className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-black"
                        >
                          <Eye size={17} />
                        </button>

                        {item.status === "Pending" && (
                          <>
                            <button
                              type="button"
                              title="Edit claim"
                              onClick={() => handleEdit(item)}
                              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-black"
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              type="button"
                              title="Cancel claim"
                              onClick={() => handleCancel(item.id)}
                              className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 size={16} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Important Note */}
      <div className="flex gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4">
        <FileText className="mt-0.5 shrink-0 text-gray-600" size={20} />
        <div>
          <p className="text-sm font-semibold text-gray-800">
            Reimbursement Guidelines
          </p>
          <p className="mt-1 text-sm leading-6 text-gray-600">
            Submit valid bills or receipts with every claim. Claims are
            subject to company policy and HR/Admin approval. Approved
            claims will be paid according to the company's payment process.
          </p>
        </div>
      </div>

      {/* Add / Edit Claim Modal */}
      <Modal
        isOpen={isAddOpen}
        onClose={() => {
          setIsAddOpen(false);
          setEditingRequest(null);
        }}
        title={editingRequest ? "Edit Reimbursement Claim" : "Submit Reimbursement Claim"}
        size="lg"
      >
        <AddReimbursementModal
          initialData={editingRequest}
          onClose={() => {
            setIsAddOpen(false);
            setEditingRequest(null);
          }}
          onSubmit={handleSubmit}
        />
      </Modal>

      {/* View Claim Modal */}
      <Modal
        isOpen={!!selectedRequest}
        onClose={() => setSelectedRequest(null)}
        title="Reimbursement Claim Details"
        size="lg"
      >
        <ViewReimbursementModal request={selectedRequest} />
      </Modal>
    </div>
  );
};

export default MyReimbursementRequests;
