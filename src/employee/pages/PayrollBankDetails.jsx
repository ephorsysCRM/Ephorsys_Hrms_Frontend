
import { useState } from "react";
import {
  Building2,
  Landmark,
  UserRound,
  Hash,
  MapPin,
  CreditCard,
  ShieldCheck,
  Clock,
  Pencil,
  Plus,
  History,
  Eye,
  EyeOff,
  AlertCircle,
} from "lucide-react";
import EditBankDetailsModal from "../employeeModal/EditBankDetailsModal";

const initialBankDetails = {
  accountHolderName: "Rahul Sharma",
  bankName: "State Bank of India",
  accountNumber: "123456789012",
  ifscCode: "SBIN0001234",
  branch: "Main Branch",
  accountType: "Savings",
};

const initialRequests = [
  {
    id: 1,
    requestDate: "2026-12-10",
    bankName: "State Bank of India",
    accountNumber: "XXXXXX9012",
    reason: "Initial bank details submitted.",
    status: "Verified",
    remarks: "Bank details verified by HR.",
  },
];

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const maskAccountNumber = (number = "") => {
  if (!number) return "Not provided";
  if (number.length <= 4) return number;
  return `${"X".repeat(number.length - 4)}${number.slice(-4)}`;
};

const StatusBadge = ({ status }) => {
  const styles = {
    Verified: "bg-green-50 text-green-700 border-green-200",
    Pending: "bg-amber-50 text-amber-700 border-amber-200",
    Rejected: "bg-red-50 text-red-700 border-red-200",
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-[11px] font-medium ${
        styles[status] || "bg-gray-100 text-gray-600 border-gray-200"
      }`}
    >
      {status === "Verified" && <ShieldCheck size={12} />}
      {status === "Pending" && <Clock size={12} />}
      {status === "Rejected" && <AlertCircle size={12} />}
      {status}
    </span>
  );
};

const DetailItem = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-3 p-3 border border-gray-100 rounded-lg">
    <div className="p-2 bg-gray-100 rounded-md text-gray-600 shrink-0">
      <Icon size={16} />
    </div>
    <div className="min-w-0">
      <p className="text-[11px] text-gray-500">{label}</p>
      <p className="text-sm font-medium text-gray-900 mt-1 break-words">
        {value || "Not provided"}
      </p>
    </div>
  </div>
);

const MyBankDetails = () => {
  const [bankDetails] = useState(initialBankDetails);
  const [requests, setRequests] = useState(initialRequests);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAccountNumber, setShowAccountNumber] = useState(false);

  const latestRequest = requests[0];

  const handleSubmitRequest = (formData) => {
    const newRequest = {
      id: Date.now(),
      requestDate: new Date().toISOString().slice(0, 10),
      bankName: formData.bankName,
      accountNumber: maskAccountNumber(formData.accountNumber),
      reason: formData.reason,
      status: "Pending",
      remarks: "Waiting for HR/Admin verification.",
      submittedDetails: {
        ...formData,
      },
    };

    setRequests((previous) => [newRequest, ...previous]);
    setIsModalOpen(false);
  };

  const hasPendingRequest = requests.some(
    (request) => request.status === "Pending"
  );

  return (
    <div className="space-y-4 pb-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">
            My Bank Details
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            View your salary account and submit bank detail change requests.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          disabled={hasPendingRequest}
          className="inline-flex items-center justify-center gap-2 px-3.5 py-2 bg-black text-white rounded-lg text-xs font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {bankDetails ? <Pencil size={14} /> : <Plus size={14} />}
          {bankDetails ? "Request Bank Change" : "Submit Bank Details"}
        </button>
      </div>

      {/* Pending Request Notice */}
      {hasPendingRequest && (
        <div className="flex items-start gap-2.5 p-3 rounded-lg border border-amber-200 bg-amber-50">
          <Clock size={17} className="text-amber-700 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold text-amber-800">
              Bank change request is awaiting verification
            </p>
            <p className="text-xs text-amber-700 mt-1">
              Your existing verified bank details remain unchanged until HR/Admin
              verifies the new details.
            </p>
          </div>
        </div>
      )}

      {/* Current Bank Account */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="bg-black text-white px-5 py-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                Current Salary Account
              </p>
              <h2 className="text-lg font-semibold mt-1.5">
                {bankDetails.bankName}
              </h2>
              <p className="text-xs text-gray-300 mt-1">
                {bankDetails.accountType} Account
              </p>
            </div>

            <div className="p-2 rounded-lg bg-white/10">
              <Landmark size={20} />
            </div>
          </div>

          <div className="mt-5">
            <p className="text-[10px] text-gray-400 mb-1.5">
              ACCOUNT NUMBER
            </p>

            <div className="flex items-center gap-3">
              <p className="text-lg tracking-wider font-medium">
                {showAccountNumber
                  ? bankDetails.accountNumber
                  : maskAccountNumber(bankDetails.accountNumber)}
              </p>

              <button
                type="button"
                onClick={() =>
                  setShowAccountNumber((previous) => !previous)
                }
                className="text-gray-300 hover:text-white"
                title="Toggle account number visibility"
              >
                {showAccountNumber ? (
                  <EyeOff size={16} />
                ) : (
                  <Eye size={16} />
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <h3 className="text-sm font-semibold text-gray-900">
              Account Information
            </h3>
            <StatusBadge status="Verified" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <DetailItem
              icon={UserRound}
              label="Account Holder Name"
              value={bankDetails.accountHolderName}
            />
            <DetailItem
              icon={Building2}
              label="Bank Name"
              value={bankDetails.bankName}
            />
            <DetailItem
              icon={CreditCard}
              label="Account Number"
              value={maskAccountNumber(bankDetails.accountNumber)}
            />
            <DetailItem
              icon={Hash}
              label="IFSC Code"
              value={bankDetails.ifscCode}
            />
            <DetailItem
              icon={MapPin}
              label="Branch"
              value={bankDetails.branch}
            />
            <DetailItem
              icon={Landmark}
              label="Account Type"
              value={bankDetails.accountType}
            />
          </div>
        </div>
      </div>

      {/* Latest Change Request */}
      {latestRequest?.status === "Pending" && (
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-gray-900">
              Latest Change Request
            </h3>
            <StatusBadge status="Pending" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
            <div>
              <p className="text-[11px] text-gray-500">Requested Bank</p>
              <p className="text-sm font-medium mt-1">
                {latestRequest.bankName}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-gray-500">Requested Account</p>
              <p className="text-sm font-medium mt-1">
                {latestRequest.accountNumber}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-gray-500">Submitted On</p>
              <p className="text-sm font-medium mt-1">
                {formatDate(latestRequest.requestDate)}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-gray-500">Reason</p>
              <p className="text-sm font-medium mt-1">
                {latestRequest.reason}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Request History */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-200 flex items-center gap-2">
          <History size={17} className="text-gray-600" />
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Change Request History
            </h3>
            <p className="text-[11px] text-gray-500 mt-0.5">
              Track your submitted bank detail requests and verification remarks.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[650px]">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="text-left font-medium px-4 py-2.5">Date</th>
                <th className="text-left font-medium px-4 py-2.5">Bank</th>
                <th className="text-left font-medium px-4 py-2.5">Account</th>
                <th className="text-left font-medium px-4 py-2.5">Reason</th>
                <th className="text-left font-medium px-4 py-2.5">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {requests.map((request) => (
                <tr key={request.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-600">
                    {formatDate(request.requestDate)}
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-800">
                    {request.bankName}
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {request.accountNumber}
                  </td>
                  <td className="px-4 py-3 text-gray-600 max-w-[220px]">
                    {request.reason}
                    {request.remarks && (
                      <p className="text-[11px] text-gray-400 mt-1">
                        {request.remarks}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={request.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Security Note */}
      <div className="flex gap-2.5 p-3 rounded-lg border border-gray-200 bg-gray-50">
        <ShieldCheck size={18} className="text-gray-700 shrink-0" />
        <div>
          <p className="text-xs font-semibold text-gray-800">
            Bank information security
          </p>
          <p className="text-xs text-gray-500 mt-1 leading-relaxed">
            Bank account numbers are masked in ordinary views. Any new bank
            details or requested changes must be verified by HR/Admin before
            they can be used for payroll payments.
          </p>
        </div>
      </div>

      {/* Separate Modal Component */}
      <EditBankDetailsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmitRequest}
        initialData={bankDetails}
      />
    </div>
  );
};

export default MyBankDetails;
