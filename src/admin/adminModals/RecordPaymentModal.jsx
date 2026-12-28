import { useEffect, useState } from "react";
import { Banknote } from "lucide-react";
import Modal from "../../UI/Modal";

export default function RecordPaymentModal({
  isOpen,
  payment,
  onClose,
  onSubmit,
}) {
  const [form, setForm] = useState({
    paidAmount: "",
    paymentDate: new Date().toISOString().slice(0, 10),
    paymentMode: "Bank Transfer",
    transactionReference: "",
    remarks: "",
  });

  useEffect(() => {
    if (isOpen && payment) {
      setForm({
        paidAmount: "",
        paymentDate: new Date().toISOString().slice(0, 10),
        paymentMode: "Bank Transfer",
        transactionReference: "",
        remarks: "",
      });
    }
  }, [isOpen, payment]);

  if (!payment) return null;

  const remaining = payment.netPayable - payment.paidAmount;

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black";

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(form);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Record Salary Payment"
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="rounded-lg bg-gray-50 p-4">
          <p className="font-semibold text-gray-900">
            {payment.employeeName}
          </p>
          <p className="mt-1 text-xs text-gray-500">
            {payment.employeeId} · {payment.department}
          </p>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <p className="text-xs text-gray-500">Net Payable</p>
              <p className="mt-1 font-semibold text-gray-900">
                ₹{payment.netPayable.toLocaleString("en-IN")}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Already Paid</p>
              <p className="mt-1 font-semibold text-green-700">
                ₹{payment.paidAmount.toLocaleString("en-IN")}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Remaining</p>
              <p className="mt-1 font-semibold text-gray-900">
                ₹{remaining.toLocaleString("en-IN")}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Payment Amount *
            </label>
            <input
              type="number"
              min="1"
              max={remaining}
              step="0.01"
              required
              value={form.paidAmount}
              onChange={(e) =>
                setForm((previous) => ({
                  ...previous,
                  paidAmount: e.target.value,
                }))
              }
              placeholder="Enter amount"
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Payment Date *
            </label>
            <input
              type="date"
              required
              value={form.paymentDate}
              onChange={(e) =>
                setForm((previous) => ({
                  ...previous,
                  paymentDate: e.target.value,
                }))
              }
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Payment Mode *
            </label>
            <select
              value={form.paymentMode}
              onChange={(e) =>
                setForm((previous) => ({
                  ...previous,
                  paymentMode: e.target.value,
                }))
              }
              className={inputClass}
            >
              <option>Bank Transfer</option>
              <option>NEFT</option>
              <option>RTGS</option>
              <option>IMPS</option>
              <option>Cheque</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Transaction Reference *
            </label>
            <input
              type="text"
              required
              value={form.transactionReference}
              onChange={(e) =>
                setForm((previous) => ({
                  ...previous,
                  transactionReference: e.target.value,
                }))
              }
              placeholder="Enter transaction ID"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Remarks
          </label>
          <textarea
            rows="3"
            value={form.remarks}
            onChange={(e) =>
              setForm((previous) => ({
                ...previous,
                remarks: e.target.value,
              }))
            }
            placeholder="Add payment remarks..."
            className={inputClass}
          />
        </div>

        <div className="flex flex-col-reverse justify-end gap-2 border-t border-gray-100 pt-4 sm:flex-row">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
          >
            <Banknote size={16} />
            Save Payment Record
          </button>
        </div>
      </form>
    </Modal>
  );
}