
import { useMemo, useState } from "react";
import {
  Search,
  FileText,
  Clock,
  CircleCheck,
  Send,
  Eye,
  XCircle,
  Wallet,
  CalendarDays,
  UserRound,
  Building2,
  MessageSquare,
  ArrowUpRight,
} from "lucide-react";

import PayrollApprovalRequestModal from "../hrModals/PayRollApprovalRequestModal";

const PayrollApprovalRequests = () => {
  const [requests, setRequests] = useState([
    {
      id: "PR-001",
      employee: "Aarav Sharma",
      employeeId: "EMP001",
      department: "Engineering",
      type: "Salary Revision",
      amount: 8000,
      reason: "Request for monthly salary revision based on performance.",
      date: "2026-12-20",
      status: "Pending HR",
      remarks: "",
    },
    {
      id: "PR-002",
      employee: "Diya Patel",
      employeeId: "EMP002",
      department: "HR",
      type: "Bonus Payment",
      amount: 15000,
      reason: "Performance bonus request for the current quarter.",
      date: "2026-12-21",
      status: "Sent to Admin",
      remarks: "Verified employee performance and supporting details.",
    },
    {
      id: "PR-003",
      employee: "Kabir Das",
      employeeId: "EMP003",
      department: "Finance",
      type: "Overtime Payment",
      amount: 5500,
      reason: "Overtime payment for additional working hours.",
      date: "2026-12-22",
      status: "Approved",
      remarks: "Verified overtime records.",
    },
    {
      id: "PR-004",
      employee: "Meera Nair",
      employeeId: "EMP004",
      department: "Operations",
      type: "Incentive",
      amount: 12000,
      reason: "Monthly target achievement incentive.",
      date: "2026-12-23",
      status: "Pending HR",
      remarks: "",
    },
    {
      id: "PR-005",
      employee: "Ishaan Roy",
      employeeId: "EMP005",
      department: "Engineering",
      type: "Reimbursement",
      amount: 4500,
      reason: "Work-related expense reimbursement.",
      date: "2026-12-24",
      status: "Rejected",
      remarks: "Supporting documents were incomplete.",
    },
    {
      id: "PR-006",
      employee: "Riya Sen",
      employeeId: "EMP006",
      department: "Marketing",
      type: "Salary Revision",
      amount: 6500,
      reason: "Salary adjustment request after role change.",
      date: "2026-12-25",
      status: "Pending HR",
      remarks: "",
    },
  ]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [typeFilter, setTypeFilter] = useState("All Types");

  const [selectedRequest, setSelectedRequest] = useState(null);

  const formatCurrency = (amount) =>
    "₹" + amount.toLocaleString("en-IN");

  const formatDate = (date) =>
    new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        request.employee.toLowerCase().includes(searchValue) ||
        request.employeeId.toLowerCase().includes(searchValue) ||
        request.id.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All Status" ||
        request.status === statusFilter;

      const matchesType =
        typeFilter === "All Types" ||
        request.type === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [requests, search, statusFilter, typeFilter]);

  const pendingCount = requests.filter(
    (r) => r.status === "Pending HR"
  ).length;

  const sentCount = requests.filter(
    (r) => r.status === "Sent to Admin"
  ).length;

  const approvedCount = requests.filter(
    (r) => r.status === "Approved"
  ).length;

  const totalAmount = requests
    .filter((r) => r.status === "Pending HR")
    .reduce((sum, r) => sum + r.amount, 0);

  const openRequest = (request) => {
    setSelectedRequest(request);
  };

  const closeModal = () => {
    setSelectedRequest(null);
  };

  const updateRequestStatus = (requestId, newStatus, remarks) => {
    setRequests((prev) =>
      prev.map((request) =>
        request.id === requestId
          ? {
            ...request,
            status: newStatus,
            remarks,
          }
          : request
      )
    );

    closeModal();
  };

  const statusStyle = (status) => {
    switch (status) {
      case "Pending HR":
        return "bg-gray-100 text-black border-gray-300";
      case "Sent to Admin":
        return "bg-white text-gray-700 border-gray-400";
      case "Approved":
        return "bg-black text-white border-black";
      case "Rejected":
        return "bg-white text-gray-500 border-gray-300 line-through";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const requestTypes = [
    "All Types",
    "Salary Revision",
    "Bonus Payment",
    "Overtime Payment",
    "Incentive",
    "Reimbursement",
  ];

  return (
    <div className="min-h-screen w-full bg-white text-black p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 mb-8">
        <div>
          <h1 className="text-2xl font-bold">
            Payroll Approval Requests
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Review employee payroll requests and forward them to Admin.
          </p>
        </div>

        <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-4 py-3 w-fit">
          <UserRound size={17} />
          <div>
            <p className="text-xs text-gray-500">Current Role</p>
            <p className="text-sm font-semibold">HR Manager</p>
          </div>
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">

        <div className="border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">Total Requests</p>
            <FileText size={20} />
          </div>
          <h2 className="text-2xl font-bold mt-4">
            {requests.length}
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            All payroll requests
          </p>
        </div>

        <div className="border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">Pending HR Review</p>
            <Clock size={20} />
          </div>
          <h2 className="text-2xl font-bold mt-4">
            {pendingCount}
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Awaiting HR action
          </p>
        </div>

        <div className="border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">Sent to Admin</p>
            <Send size={20} />
          </div>
          <h2 className="text-2xl font-bold mt-4">
            {sentCount}
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Awaiting Admin decision
          </p>
        </div>

        <div className="border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">Approved Requests</p>
            <CircleCheck size={20} />
          </div>
          <h2 className="text-2xl font-bold mt-4">
            {approvedCount}
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Approved by Admin
          </p>
        </div>
      </div>

      {/* Pending Amount Summary */}
      <div className="border border-gray-200 rounded-xl p-5 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gray-100 rounded-lg">
            <Wallet size={21} />
          </div>

          <div>
            <p className="text-sm text-gray-500">
              Total Amount Under HR Review
            </p>
            <h2 className="text-xl sm:text-2xl font-bold mt-1">
              {formatCurrency(totalAmount)}
            </h2>
          </div>
        </div>

        <p className="text-xs text-gray-500">
          Based on pending HR requests
        </p>
      </div>

      {/* Request List */}
      <div className="border border-gray-200 rounded-xl overflow-hidden">

        {/* List Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

            <div>
              <h2 className="font-bold text-lg">
                Employee Requests
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Review and manage payroll approval requests
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">

              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-3 top-3 text-gray-400"
                />

                <input
                  type="text"
                  placeholder="Search employee or ID..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full sm:w-56 border border-gray-300 rounded-lg pl-9 pr-3 py-2.5 text-sm outline-none focus:border-black"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white outline-none"
              >
                <option>All Status</option>
                <option>Pending HR</option>
                <option>Sent to Admin</option>
                <option>Approved</option>
                <option>Rejected</option>
              </select>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white outline-none"
              >
                {requestTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>

            </div>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="p-4">Request ID</th>
                <th className="p-4">Employee</th>
                <th className="p-4">Request Type</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredRequests.map((request) => (
                <tr
                  key={request.id}
                  className="border-t border-gray-100 hover:bg-gray-50"
                >
                  <td className="p-4 text-sm font-semibold">
                    {request.id}
                  </td>

                  <td className="p-4">
                    <p className="text-sm font-semibold">
                      {request.employee}
                    </p>
                    <p className="text-xs text-gray-500">
                      {request.employeeId} · {request.department}
                    </p>
                  </td>

                  <td className="p-4 text-sm">
                    {request.type}
                  </td>

                  <td className="p-4 text-sm font-semibold">
                    {formatCurrency(request.amount)}
                  </td>

                  <td className="p-4 text-sm text-gray-500">
                    {formatDate(request.date)}
                  </td>

                  <td className="p-4">
                    <span className={`px-3 py-1.5 rounded-full text-xs border ${statusStyle(request.status)}`}>
                      {request.status}
                    </span>
                  </td>

                  <td className="p-4 text-center">
                    <button
                      onClick={() => openRequest(request)}
                      className="inline-flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 text-xs hover:bg-black hover:text-white transition"
                    >
                      <Eye size={14} />
                      Review
                    </button>
                  </td>
                </tr>
              ))}

              {filteredRequests.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center p-10 text-sm text-gray-500">
                    No payroll requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile and Tablet Cards */}
        <div className="lg:hidden divide-y divide-gray-100">
          {filteredRequests.map((request) => (
            <div key={request.id} className="p-4 sm:p-5">

              <div className="flex justify-between items-start gap-3">
                <div>
                  <p className="text-xs text-gray-500">
                    {request.id}
                  </p>
                  <h3 className="font-semibold mt-1">
                    {request.employee}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {request.employeeId} · {request.department}
                  </p>
                </div>

                <span className={`shrink-0 px-2.5 py-1 rounded-full text-xs border ${statusStyle(request.status)}`}>
                  {request.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <p className="text-xs text-gray-500">Request Type</p>
                  <p className="text-sm font-medium mt-1">
                    {request.type}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Requested Amount</p>
                  <p className="text-sm font-bold mt-1">
                    {formatCurrency(request.amount)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Request Date</p>
                  <p className="text-sm mt-1">
                    {formatDate(request.date)}
                  </p>
                </div>
              </div>

              <button
                onClick={() => openRequest(request)}
                className="w-full mt-4 flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-2.5 text-sm hover:bg-black hover:text-white transition"
              >
                <Eye size={15} />
                Review Request
              </button>
            </div>
          ))}

          {filteredRequests.length === 0 && (
            <div className="text-center p-10 text-sm text-gray-500">
              No payroll requests found.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 text-xs text-gray-500">
          Showing {filteredRequests.length} of {requests.length} requests
        </div>
      </div>

      <PayrollApprovalRequestModal
        isOpen={!!selectedRequest}
        onClose={closeModal}
        request={selectedRequest}
        onAction={updateRequestStatus}
        formatCurrency={formatCurrency}
        formatDate={formatDate}
      />

    </div>
  );
};

export default PayrollApprovalRequests;
