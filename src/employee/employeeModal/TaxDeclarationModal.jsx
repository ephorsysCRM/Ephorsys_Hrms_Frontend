
import { useState } from "react";
import { FileText, Upload, X } from "lucide-react";
import Modal from "../../UI/Modal";

const initialFormData = {
  financialYear: "2026-27",
  declarationType: "Investment Declaration",
  amount: "",
  description: "",
  document: null,
};

const TaxDeclarationModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState(initialFormData);
  const [error, setError] = useState("");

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
      setError("Please upload a PDF, JPG or PNG file.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    setError("");

    setFormData((prev) => ({
      ...prev,
      document: file,
    }));
  };

  const handleClose = () => {
    setFormData(initialFormData);
    setError("");
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.amount || Number(formData.amount) <= 0) {
      setError("Please enter a valid declaration amount.");
      return;
    }

    if (!formData.description.trim()) {
      setError("Please enter a description.");
      return;
    }

    onSubmit(formData);
    setFormData(initialFormData);
    setError("");
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Submit Tax Declaration"
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <p className="text-sm text-gray-500">
          Enter your tax declaration details and attach the supporting
          document for HR/Admin verification.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Financial Year <span className="text-red-500">*</span>
            </label>

            <select
              name="financialYear"
              value={formData.financialYear}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-black"
              required
            >
              <option value="2026-27">2026-27</option>
              <option value="2025-26">2025-26</option>
              <option value="2024-25">2024-25</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Declaration Type <span className="text-red-500">*</span>
            </label>

            <select
              name="declarationType"
              value={formData.declarationType}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-black"
              required
            >
              <option value="Investment Declaration">
                Investment Declaration
              </option>
              <option value="Insurance Declaration">
                Insurance Declaration
              </option>
              <option value="Other Tax Declaration">
                Other Tax Declaration
              </option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Declared Amount (₹) <span className="text-red-500">*</span>
          </label>

          <input
            type="number"
            name="amount"
            min="1"
            value={formData.amount}
            onChange={handleChange}
            placeholder="Enter amount"
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-black"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Description <span className="text-red-500">*</span>
          </label>

          <textarea
            name="description"
            rows="3"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your investment or tax declaration..."
            className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-black"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Supporting Document
          </label>

          <label className="flex cursor-pointer flex-col items-center rounded-lg border-2 border-dashed border-gray-300 px-4 py-6 text-center transition hover:border-gray-500 hover:bg-gray-50">
            <Upload size={22} className="mb-2 text-gray-500" />

            <span className="text-sm font-medium text-gray-700">
              Click to upload supporting document
            </span>

            <span className="mt-1 text-xs text-gray-500">
              PDF, JPG or PNG (maximum 5 MB)
            </span>

            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {formData.document && (
            <div className="mt-3 flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-3">
              <div className="flex min-w-0 items-center gap-2">
                <FileText size={18} className="shrink-0 text-gray-600" />
                <span className="truncate text-sm text-gray-700">
                  {formData.document.name}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setFormData((prev) => ({
                    ...prev,
                    document: null,
                  }))
                }
                className="rounded p-1 text-gray-500 hover:bg-gray-200"
                aria-label="Remove document"
              >
                <X size={16} />
              </button>
            </div>
          )}
        </div>

        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-200 pt-4 sm:flex-row">
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
          >
            Submit for Verification
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default TaxDeclarationModal;
