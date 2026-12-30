
import { useEffect, useState } from "react";
import { Upload, X, FileText } from "lucide-react";

const emptyForm = {
  type: "Travel",
  date: new Date().toISOString().split("T")[0],
  description: "",
  requestedAmount: "",
  receipt: null,
  receiptName: "",
};

const AddReimbursementModal = ({
  initialData,
  onClose,
  onSubmit,
}) => {
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    if (initialData) {
      setFormData({
        type: initialData.type || "Travel",
        date: initialData.date || "",
        description: initialData.description || "",
        requestedAmount: String(initialData.requestedAmount || ""),
        receipt: null,
        receiptName: initialData.receiptName || "",
      });
    } else {
      setFormData(emptyForm);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please upload a PDF, JPG or PNG file.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("File size must not exceed 5 MB.");
      e.target.value = "";
      return;
    }

    setFormData((prev) => ({
      ...prev,
      receipt: file,
      receiptName: file.name,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.description.trim()) {
      alert("Please enter a claim description.");
      return;
    }

    if (!formData.requestedAmount || Number(formData.requestedAmount) <= 0) {
      alert("Please enter a valid claim amount.");
      return;
    }

    if (!initialData && !formData.receipt) {
      alert("Please attach a receipt or bill.");
      return;
    }

    onSubmit({
      ...formData,
      description: formData.description.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Claim Type *
          </label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-black"
          >
            <option value="Travel">Travel</option>
            <option value="Food">Food</option>
            <option value="Accommodation">Accommodation</option>
            <option value="Internet">Internet</option>
            <option value="Medical">Medical</option>
            <option value="Office Supplies">Office Supplies</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Expense Date *
          </label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            max={new Date().toISOString().split("T")[0]}
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-black"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Requested Amount (₹) *
          </label>
          <input
            type="number"
            name="requestedAmount"
            value={formData.requestedAmount}
            onChange={handleChange}
            min="1"
            step="0.01"
            placeholder="Enter amount"
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-black"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Description *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            placeholder="Explain why this expense was made..."
            required
            className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-black"
          />
        </div>
      </div>

      {/* Receipt Upload */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Attach Bill / Receipt *
        </label>

        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 px-4 py-6 text-center transition hover:border-gray-500 hover:bg-gray-50">
          <Upload size={24} className="mb-2 text-gray-500" />

          <span className="text-sm font-medium text-gray-700">
            Click to upload receipt
          </span>

          <span className="mt-1 text-xs text-gray-500">
            PDF, JPG or PNG · Maximum 5 MB
          </span>

          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {formData.receiptName && (
          <div className="mt-3 flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-3">
            <div className="flex min-w-0 items-center gap-2">
              <FileText size={19} className="shrink-0 text-gray-600" />
              <span className="truncate text-sm text-gray-700">
                {formData.receiptName}
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                setFormData((prev) => ({
                  ...prev,
                  receipt: null,
                  receiptName: "",
                }))
              }
              className="rounded p-1 text-gray-500 hover:bg-gray-200"
              title="Remove receipt"
            >
              <X size={17} />
            </button>
          </div>
        )}
      </div>

      <div className="flex justify-end gap-3 border-t border-gray-200 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
        >
          {initialData ? "Update Claim" : "Submit Claim"}
        </button>
      </div>
    </form>
  );
};

export default AddReimbursementModal;
