
import { Printer } from "lucide-react";
import Modal from "../../UI/Modal";

const COMPANY = {
  name: "Ephorsys Technologies Pvt. Ltd.",
  address: "Bhubaneswar, Odisha, India",
  email: "payroll@ephorsys.com",
};

const currency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);

const getTotals = (employee) => {
  const gross =
    employee.basic +
    employee.hra +
    employee.conveyance +
    employee.specialAllowance +
    employee.overtime;

  const deductions =
    employee.pf +
    employee.professionalTax +
    employee.tds +
    employee.lopDeduction;

  return {
    gross,
    deductions,
    net: gross - deductions,
  };
};

export default function PayslipViewModal({
  isOpen,
  onClose,
  employee,
  onPrint,
}) {
  if (!employee) return null;

  const totals = getTotals(employee);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Payslip Preview - ${employee.name}`}
      size="xl"
    >
      <div className="payslip-document bg-white p-4 text-gray-900 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b-2 border-gray-900 pb-5 sm:flex-row">
          <div>
            <h2 className="text-2xl font-bold">{COMPANY.name}</h2>
            <p className="mt-1 text-sm text-gray-500">
              {COMPANY.address}
            </p>
            <p className="text-sm text-gray-500">{COMPANY.email}</p>
          </div>

          <div className="text-left sm:text-right">
            <h3 className="text-xl font-bold uppercase tracking-wider">
              Salary Slip
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              {employee.month}
            </p>
            <p className="text-xs text-gray-500">
              Version: {employee.version || 1}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 border-b border-gray-200 py-5 sm:grid-cols-2">
          <div className="space-y-2 text-sm">
            <p>
              <span className="text-gray-500">Employee Name:</span>{" "}
              <strong>{employee.name}</strong>
            </p>
            <p>
              <span className="text-gray-500">Employee ID:</span>{" "}
              <strong>{employee.employeeId}</strong>
            </p>
            <p>
              <span className="text-gray-500">Department:</span>{" "}
              <strong>{employee.department}</strong>
            </p>
            <p>
              <span className="text-gray-500">Designation:</span>{" "}
              <strong>{employee.designation}</strong>
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <p>
              <span className="text-gray-500">Pay Period:</span>{" "}
              <strong>{employee.month}</strong>
            </p>
            <p>
              <span className="text-gray-500">Paid Days:</span>{" "}
              <strong>{employee.paidDays}</strong>
            </p>
            <p>
              <span className="text-gray-500">LOP Days:</span>{" "}
              <strong>{employee.lopDays}</strong>
            </p>
            <p>
              <span className="text-gray-500">Generated:</span>{" "}
              <strong>
                {employee.generatedDate || "Not generated"}
              </strong>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 py-6 sm:grid-cols-2">
          <div>
            <h4 className="mb-3 border-b border-gray-300 pb-2 font-semibold">
              Earnings
            </h4>

            {[
              ["Basic Salary", employee.basic],
              ["HRA", employee.hra],
              ["Conveyance", employee.conveyance],
              ["Special Allowance", employee.specialAllowance],
              ["Overtime", employee.overtime],
            ].map(([label, amount]) => (
              <div
                key={label}
                className="flex justify-between gap-2 py-2 text-sm"
              >
                <span className="text-gray-600">{label}</span>
                <span className="font-medium">{currency(amount)}</span>
              </div>
            ))}

            <div className="mt-2 flex justify-between border-t border-gray-300 pt-3 font-semibold">
              <span>Gross Earnings</span>
              <span>{currency(totals.gross)}</span>
            </div>
          </div>

          <div>
            <h4 className="mb-3 border-b border-gray-300 pb-2 font-semibold">
              Deductions
            </h4>

            {[
              ["Provident Fund", employee.pf],
              ["Professional Tax", employee.professionalTax],
              ["TDS", employee.tds],
              ["LOP Deduction", employee.lopDeduction],
            ].map(([label, amount]) => (
              <div
                key={label}
                className="flex justify-between gap-2 py-2 text-sm"
              >
                <span className="text-gray-600">{label}</span>
                <span className="font-medium">{currency(amount)}</span>
              </div>
            ))}

            <div className="mt-2 flex justify-between border-t border-gray-300 pt-3 font-semibold">
              <span>Total Deductions</span>
              <span>{currency(totals.deductions)}</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-gray-100 p-5">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm text-gray-500">
                Net Salary Payable
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Gross earnings minus total deductions
              </p>
            </div>

            <p className="text-2xl font-bold">
              {currency(totals.net)}
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-4 text-xs text-gray-500">
          <p>
            This is a system-generated payslip. Please contact the Payroll
            Department if you have any questions.
          </p>
          <p className="mt-2">Company: {COMPANY.name}</p>
        </div>
      </div>

      {/* Preview footer also belongs to this component */}
      <div className="mt-5 flex flex-wrap justify-end gap-2 border-t border-gray-200 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Close
        </button>

        {employee.status !== "Pending" && (
          <button
            type="button"
            onClick={() => onPrint(employee)}
            className="inline-flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            <Printer size={16} />
            Print / Save PDF
          </button>
        )}
      </div>
    </Modal>
  );
}
