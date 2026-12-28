import { CheckCircle2, Clock, FileText } from "lucide-react";
import Modal from "../../UI/Modal";

export default function PaymentHistoryModal({
  isOpen,
  payment,
  onClose,
}) {
  if (!payment) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Payment History"
      size="lg"
    >
      <div className="space-y-5">
        <div className="rounded-lg bg-gray-50 p-4">
          <h3 className="font-semibold text-gray-900">
            {payment.employeeName}
          </h3>
          <p className="mt-1 text-xs text-gray-500">
            {payment.employeeId} · {payment.department}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-500">Net Payable</p>
              <p className="mt-1 font-semibold text-gray-900">
                ₹{payment.netPayable.toLocaleString("en-IN")}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Total Paid</p>
              <p className="mt-1 font-semibold text-green-700">
                ₹{payment.paidAmount.toLocaleString("en-IN")}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Remaining</p>
              <p className="mt-1 font-semibold text-gray-900">
                ₹{Math.max(
                  payment.netPayable - payment.paidAmount,
                  0
                ).toLocaleString("en-IN")}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Current Status</p>
              <p className="mt-1 font-semibold text-gray-900">
                {payment.status}
              </p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-gray-900">
            Transaction Details
          </h3>

          <div className="grid grid-cols-1 gap-3 rounded-lg border border-gray-200 p-4 sm:grid-cols-2">
            <div>
              <p className="text-xs text-gray-500">Bank</p>
              <p className="mt-1 text-sm font-medium text-gray-900">
                {payment.bankName}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Account Number</p>
              <p className="mt-1 text-sm font-medium text-gray-900">
                {payment.accountNumber}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">IFSC</p>
              <p className="mt-1 text-sm font-medium text-gray-900">
                {payment.ifsc}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Payment Mode</p>
              <p className="mt-1 text-sm font-medium text-gray-900">
                {payment.paymentMode || "—"}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Transaction Reference</p>
              <p className="mt-1 break-all text-sm font-medium text-gray-900">
                {payment.transactionReference || "—"}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Payment Date</p>
              <p className="mt-1 text-sm font-medium text-gray-900">
                {payment.paymentDate || "—"}
              </p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-gray-900">
            Payment Activity
          </h3>

          {payment.history?.length ? (
            <div className="space-y-4">
              {[...payment.history].reverse().map((item, index) => (
                <div key={`${item.date}-${index}`} className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100">
                    {item.action.toLowerCase().includes("failed") ? (
                      <Clock size={17} className="text-red-600" />
                    ) : item.action.toLowerCase().includes("payment") ? (
                      <CheckCircle2 size={17} className="text-green-700" />
                    ) : (
                      <FileText size={17} className="text-gray-600" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1 border-b border-gray-100 pb-3">
                    <p className="text-sm font-semibold text-gray-900">
                      {item.action}
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      {item.details}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {item.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-gray-300 p-6 text-center">
              <Clock className="mx-auto mb-2 text-gray-400" size={22} />
              <p className="text-sm text-gray-500">
                No payment activity has been recorded yet.
              </p>
            </div>
          )}
        </div>

        {payment.remarks && (
          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-xs font-medium text-gray-500">
              Latest Remarks
            </p>
            <p className="mt-1 text-sm text-gray-800">
              {payment.remarks}
            </p>
          </div>
        )}

        <div className="flex justify-end border-t border-gray-100 pt-4">
          <button
            onClick={onClose}
            className="rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
}