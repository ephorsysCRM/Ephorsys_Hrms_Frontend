
import Modal from "../../UI/Modal";

export default function ManualAdjustmentModal({
  isOpen,
  onClose,
  onSubmit,
  records,
  form,
  setForm,
  editingAdjustment,
  inputClass,
  buttonClass,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingAdjustment ? "Edit Adjustment" : "Add Salary Adjustment"}
      size="lg"
    >
      <div className="mb-4">
        <p className="text-xs text-gray-500">
          New or edited adjustments require approval.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Select Employee
          </label>

          <select
            required
            value={form.employeeId}
            onChange={(e) =>
              setForm({ ...form, employeeId: e.target.value })
            }
            className={inputClass}
          >
            <option value="">Choose employee</option>

            {records.map((record) => (
              <option key={record.employeeId} value={record.employeeId}>
                {record.employeeId} - {record.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Adjustment Type
          </label>

          <select
            value={form.type}
            onChange={(e) =>
              setForm({ ...form, type: e.target.value })
            }
            className={inputClass}
          >
            <option value="earning">Additional Earning</option>
            <option value="deduction">Additional Deduction</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Amount (₹)
          </label>

          <input
            type="number"
            min="1"
            required
            value={form.amount}
            onChange={(e) =>
              setForm({ ...form, amount: e.target.value })
            }
            placeholder="Enter amount"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Reason / Description
          </label>

          <textarea
            required
            rows="3"
            value={form.reason}
            onChange={(e) =>
              setForm({ ...form, reason: e.target.value })
            }
            placeholder="Explain why this adjustment is required..."
            className={inputClass}
          />
        </div>

        <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button type="submit" className={buttonClass}>
            {editingAdjustment ? "Save Changes" : "Submit Adjustment"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
