import Modal from "../../UI/Modal";

export default function SettlementFormModal({
  isOpen,
  onClose,
  onSubmit,
  form,
  setForm,
  editingSettlement,
  inputClass,
}) {
  const updateField = (key, value) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const fields = [
    ["pendingSalary", "Pending Salary"],
    ["lopRecovery", "LOP Recovery"],
    ["leaveEncashment", "Leave Encashment"],
    ["noticePay", "Notice Pay / Recovery"],
    ["advanceRecovery", "Advance / Loan Recovery"],
    ["reimbursement", "Pending Reimbursement"],
    ["assetRecovery", "Asset Recovery"],
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingSettlement ? "Edit Settlement" : "Create Settlement"}
      size="xl"
    >
      <form onSubmit={onSubmit} className="space-y-5">
        <div>
          <h3 className="mb-3 text-sm font-semibold text-gray-900">
            Employee Information
          </h3>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {[
              ["employeeId", "Employee ID"],
              ["employeeName", "Employee Name"],
              ["department", "Department"],
              ["designation", "Designation"],
            ].map(([key, label]) => (
              <div key={key}>
                <label className="mb-1.5 block text-xs font-medium text-gray-600">
                  {label} *
                </label>

                <input
                  required
                  value={form[key] || ""}
                  onChange={(e) => updateField(key, e.target.value)}
                  className={inputClass}
                  placeholder={`Enter ${label.toLowerCase()}`}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-100 pt-4">
          <h3 className="mb-3 text-sm font-semibold text-gray-900">
            Employment Dates
          </h3>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {[
              ["joiningDate", "Joining Date"],
              ["resignationDate", "Resignation Date"],
              ["lastWorkingDate", "Last Working Date"],
              ["settlementDate", "Settlement Date"],
            ].map(([key, label]) => (
              <div key={key}>
                <label className="mb-1.5 block text-xs font-medium text-gray-600">
                  {label}
                </label>

                <input
                  type="date"
                  value={form[key] || ""}
                  onChange={(e) => updateField(key, e.target.value)}
                  className={inputClass}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-100 pt-4">
          <h3 className="mb-3 text-sm font-semibold text-gray-900">
            Earnings & Recoveries
          </h3>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {fields.map(([key, label]) => (
              <div key={key}>
                <label className="mb-1.5 block text-xs font-medium text-gray-600">
                  {label} (₹)
                </label>

                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form[key] ?? ""}
                  onChange={(e) => updateField(key, e.target.value)}
                  className={inputClass}
                  placeholder="0"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-100 pt-4">
          <label className="mb-1.5 block text-xs font-medium text-gray-600">
            Remarks
          </label>

          <textarea
            rows="3"
            value={form.remarks || ""}
            onChange={(e) => updateField("remarks", e.target.value)}
            className={inputClass}
            placeholder="Enter settlement remarks..."
          />
        </div>

        <div className="flex justify-end gap-2 border-t border-gray-100 pt-4">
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
            {editingSettlement ? "Save Changes" : "Create Settlement"}
          </button>
        </div>
      </form>
    </Modal>
  );
}