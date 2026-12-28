
import { FileText } from "lucide-react";
import Modal from "../../UI/Modal";

const EmployeeSalaryReportModal = ({
  isOpen,
  onClose,
  employee,
  month,
  year,
  formatCurrency,
}) => {
  if (!employee) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Employee Salary Report"
      size="lg"
    >
      <div className="text-xs text-gray-500 mb-5">
        {month} {year}
      </div>

      {/* Employee Details */}
      <div className="border border-gray-200 rounded-xl p-4 mb-5">
        <div className="flex flex-col sm:flex-row justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold">
              {employee.name}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              {employee.id}
            </p>
          </div>

          <span
            className={`h-fit w-fit px-3 py-1 rounded-full text-xs border ${
              employee.status === "Paid"
                ? "bg-gray-100 border-gray-300"
                : "bg-white border-gray-400"
            }`}
          >
            {employee.status}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
          <div>
            <p className="text-xs text-gray-500">Department</p>
            <p className="text-sm font-semibold mt-1">
              {employee.department}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Designation</p>
            <p className="text-sm font-semibold mt-1">
              {employee.designation}
            </p>
          </div>
        </div>
      </div>

      {/* Salary Breakdown */}
      <h3 className="font-bold mb-3">Salary Breakdown</h3>

      <div className="border border-gray-200 rounded-xl overflow-hidden">
        {[
          ["Basic Salary", employee.basic],
          ["HRA", employee.hra],
          ["Allowance", employee.allowance],
          ["Deduction", -employee.deduction],
        ].map(([label, amount]) => (
          <div
            key={label}
            className="flex justify-between p-4 border-b border-gray-100 text-sm"
          >
            <span className="text-gray-600">{label}</span>

            <span className="font-semibold">
              {amount < 0 ? "- " : ""}
              {formatCurrency(Math.abs(amount))}
            </span>
          </div>
        ))}

        <div className="flex justify-between p-4 bg-gray-50">
          <span className="font-bold">Net Salary</span>

          <span className="font-bold text-lg">
            {formatCurrency(employee.net)}
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={onClose}
          className="border border-gray-300 rounded-lg px-4 py-2.5 text-sm hover:bg-gray-100"
        >
          Close
        </button>

        <button
          onClick={handlePrint}
          className="flex items-center gap-2 bg-black text-white rounded-lg px-4 py-2.5 text-sm hover:bg-gray-800"
        >
          <FileText size={16} />
          Print Report
        </button>
      </div>
    </Modal>
  );
};

export default EmployeeSalaryReportModal;
