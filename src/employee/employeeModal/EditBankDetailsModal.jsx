
import { useEffect, useState } from "react";
import {
  Landmark,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import Modal from "../../UI/Modal";

const emptyForm = {
  accountHolderName: "",
  bankName: "",
  accountNumber: "",
  ifscCode: "",
  branch: "",
  accountType: "Savings",
  reason: "",
};

const EditBankDetailsModal = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}) => {
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    if (isOpen) {
      setFormData({
        accountHolderName: initialData?.accountHolderName || "",
        bankName: initialData?.bankName || "",
        accountNumber: "",
        ifscCode: initialData?.ifscCode || "",
        branch: initialData?.branch || "",
        accountType: initialData?.accountType || "Savings",
        reason: "",
      });
    }
  }, [isOpen, initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        name === "ifscCode" ? value.toUpperCase() : value,
    }));
  };

 const handleSubmit = (e) => {
  e.preventDefault();

  if (
    formData.accountNumber !== formData.confirmAccountNumber
  ) {
    alert("Account numbers do not match.");
    return;
  }

  if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(formData.ifscCode)) {
    alert("Please enter a valid IFSC code.");
    return;
  }

  onSubmit({
    ...formData,
    accountNumber: formData.accountNumber.trim(),
    reason: formData.reason.trim(),
  });
};

  const inputClass =
    "w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-black bg-white";

  const labelClass =
    "block text-sm font-medium text-gray-700 mb-2";

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Request Bank Details Change"
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 border border-gray-200">
          <ShieldCheck size={19} className="text-gray-700 shrink-0 mt-0.5" />
          <p className="text-xs text-gray-600 leading-relaxed">
            Your submitted bank details will be sent to HR/Admin for
            verification. Your existing verified account will remain in
            use until the request is approved.
          </p>
        </div>

        <div>
          <label className={labelClass}>
            Account Holder Name *
          </label>
          <input
            type="text"
            name="accountHolderName"
            value={formData.accountHolderName}
            onChange={handleChange}
            className={inputClass}
            placeholder="Enter account holder name"
            required
          />
        </div>

        <div>
          <label className={labelClass}>Bank Name *</label>
          <input
            type="text"
            name="bankName"
            value={formData.bankName}
            onChange={handleChange}
            className={inputClass}
            placeholder="Enter bank name"
            required
          />
        </div>

        <div>
          <label className={labelClass}>Account Number *</label>
          <input
            type="password"
            name="accountNumber"
            value={formData.accountNumber}
            onChange={handleChange}
            className={inputClass}
            placeholder="Enter complete account number"
            inputMode="numeric"
            required
          />
        </div>

        <div>
          <label className={labelClass}>Confirm Account Number *</label>
          <input
            type="text"
            name="confirmAccountNumber"
            value={formData.confirmAccountNumber || ""}
            onChange={handleChange}
            className={inputClass}
            placeholder="Re-enter account number"
            inputMode="numeric"
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>IFSC Code *</label>
            <input
              type="text"
              name="ifscCode"
              value={formData.ifscCode}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter IFSC code"
              maxLength={11}
              required
            />
          </div>

          <div>
            <label className={labelClass}>Account Type *</label>
            <select
              name="accountType"
              value={formData.accountType}
              onChange={handleChange}
              className={inputClass}
              required
            >
              <option value="Savings">Savings</option>
              <option value="Current">Current</option>
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass}>Branch *</label>
          <input
            type="text"
            name="branch"
            value={formData.branch}
            onChange={handleChange}
            className={inputClass}
            placeholder="Enter branch name"
            required
          />
        </div>

        <div>
          <label className={labelClass}>
            Reason for Change *
          </label>
          <textarea
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            className={`${inputClass} min-h-20 resize-y`}
            placeholder="Explain why you are submitting or changing your bank details"
            required
          />
        </div>

        <div className="flex items-start gap-2 text-xs text-gray-500">
          <AlertCircle size={16} className="shrink-0 mt-0.5" />
          <p>
            Please check your account number and IFSC carefully before
            submitting the request.
          </p>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800"
          >
            <Landmark size={16} />
            Submit for Verification
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default EditBankDetailsModal;
