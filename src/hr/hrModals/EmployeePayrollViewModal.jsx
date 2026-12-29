import {
  UserRound,
  Building2,
  Wallet,
  Banknote,
  FileText,
  CircleCheck,
} from "lucide-react";
import Modal from "../../UI/Modal";

const EmployeePayrollViewModal = ({ isOpen, onClose, employee }) => {
  if (!employee) return null;

  const details = [
    {
      label: "Employee ID",
      value: employee.id,
    },
    {
      label: "Employee Name",
      value: employee.name,
    },
    {
      label: "Department",
      value: employee.department,
    },
    {
      label: "Gross Salary",
      value: employee.gross,
    },
    {
      label: "Net Salary",
      value: employee.net,
    },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Employee Payroll Details"
      size="lg"
    >
      <div className="space-y-6">

        {/* Employee Header */}
        <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-black text-white">
            <UserRound size={22} />
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              {employee.name}
            </h3>
            <p className="text-sm text-gray-500">
              {employee.id}
            </p>
          </div>
        </div>

        {/* Payroll Details */}
        <div>
          <h3 className="mb-4 text-sm font-semibold text-gray-800">
            Payroll Information
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {details.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-gray-200 p-4"
              >
                <p className="text-xs text-gray-500">
                  {item.label}
                </p>
                <p className="mt-2 text-sm font-semibold text-gray-900">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Status */}
        <div className="rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-2">
            <CircleCheck size={18} />
            <h3 className="text-sm font-semibold text-gray-800">
              Payroll Status
            </h3>
          </div>

          <span className="mt-3 inline-flex rounded-full border border-gray-300 bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
            {employee.status}
          </span>
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-gray-200 pt-4">
          <button
            onClick={onClose}
            className="rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
          >
            Close
          </button>
        </div>

      </div>
    </Modal>
  );
};

export default EmployeePayrollViewModal;
