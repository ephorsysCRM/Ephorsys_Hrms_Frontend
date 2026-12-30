import Modal from "../../UI/Modal";

const PayslipPreviewModal = ({
  isOpen,
  onClose,
  employee,
  selectedMonth,
  selectedYear,
  earnings,
  deductions,
  totalEarnings,
  totalDeductions,
  netSalary,
  formatCurrency,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Payslip Preview"
      size="lg"
    >
      <div className="space-y-5 p-1 sm:p-2">
        {/* Company Header */}
        <div className="text-center">
          <h2 className="text-lg font-bold text-gray-900">
            Ephorsys Pvt Ltd
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Salary Slip - {selectedMonth} {selectedYear}
          </p>
        </div>

        {/* Employee Information */}
        <div className="grid grid-cols-2 gap-3 border-y border-gray-200 py-4 text-xs sm:text-sm">
          <div>
            <p className="text-gray-500">Employee Name</p>
            <p className="mt-1 font-medium text-gray-900">
              {employee.name}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Employee ID</p>
            <p className="mt-1 font-medium text-gray-900">
              {employee.employeeId}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Designation</p>
            <p className="mt-1 font-medium text-gray-900">
              {employee.designation}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Department</p>
            <p className="mt-1 font-medium text-gray-900">
              {employee.department}
            </p>
          </div>
        </div>

        {/* Earnings */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-75 text-left text-xs sm:text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-3 py-3">Earnings</th>
                <th className="px-3 py-3 text-right">Amount</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {earnings.map((item) => (
                <tr key={item.label}>
                  <td className="px-3 py-3 text-gray-700">
                    {item.label}
                  </td>
                  <td className="px-3 py-3 text-right text-gray-900">
                    {formatCurrency(item.amount)}
                  </td>
                </tr>
              ))}

              <tr className="bg-gray-50 font-semibold">
                <td className="px-3 py-3">Total Earnings</td>
                <td className="px-3 py-3 text-right">
                  {formatCurrency(totalEarnings)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Deductions */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-75 text-left text-xs sm:text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-3 py-3">Deductions</th>
                <th className="px-3 py-3 text-right">Amount</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {deductions.map((item) => (
                <tr key={item.label}>
                  <td className="px-3 py-3 text-gray-700">
                    {item.label}
                  </td>
                  <td className="px-3 py-3 text-right text-gray-900">
                    {formatCurrency(item.amount)}
                  </td>
                </tr>
              ))}

              <tr className="bg-gray-50 font-semibold">
                <td className="px-3 py-3">Total Deductions</td>
                <td className="px-3 py-3 text-right">
                  {formatCurrency(totalDeductions)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Net Salary */}
        <div className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 bg-gray-50 p-4">
          <span className="text-sm font-semibold text-gray-900">
            Net Salary
          </span>
          <span className="text-lg font-bold text-gray-900">
            {formatCurrency(netSalary)}
          </span>
        </div>

        <p className="text-center text-xs text-gray-400">
          This is a computer-generated salary slip.
        </p>
      </div>
    </Modal>
  );
};

export default PayslipPreviewModal;
