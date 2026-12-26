
import React from "react";

const EmployeeSalaryModal = ({ employee }) => {
  if (!employee) return null;

  const formatCurrency = (amount) =>
    "₹" + amount.toLocaleString("en-IN");

  const salaryDetails = [
    ["Basic Salary", employee.basic],
    ["House Rent Allowance", employee.hra],
    ["Other Allowances", employee.allowance],
    ["Gross Salary", employee.gross],
    ["Total Deductions", employee.deduction],
    ["Net Salary", employee.net],
  ];

  return (
    <div>
      <h3 className="font-bold text-lg text-black">
        {employee.name}
      </h3>

      <p className="text-sm text-gray-500 mb-5">
        {employee.designation} · {employee.department}
      </p>

      <div className="space-y-4">
        {salaryDetails.map(([label, amount]) => (
          <div
            key={label}
            className="flex justify-between border-b border-gray-200 pb-3"
          >
            <span className="text-sm text-gray-500">
              {label}
            </span>

            <b className="text-sm text-black">
              {formatCurrency(amount)}
            </b>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployeeSalaryModal;
