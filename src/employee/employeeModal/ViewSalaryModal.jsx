
import {
  IndianRupee,
  CalendarDays,
  UserRound,
  CircleCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";

const ViewSalaryModal = ({
  payslip,
  salaryDetails,
  employee = {
    name: "Employee Name",
    employeeId: "EMP001",
    designation: "HR Executive",
    department: "Human Resources",
  },
}) => {
  if (!payslip || !salaryDetails) return null;

  const earnings = [
    { label: "Basic Salary", amount: salaryDetails.basicSalary },
    { label: "House Rent Allowance (HRA)", amount: salaryDetails.hra },
    { label: "Conveyance Allowance", amount: salaryDetails.conveyance },
    { label: "Medical Allowance", amount: salaryDetails.medicalAllowance },
    { label: "Special Allowance", amount: salaryDetails.specialAllowance },
  ];

  const deductions = [
    { label: "Provident Fund (PF)", amount: salaryDetails.pf },
    { label: "Professional Tax", amount: salaryDetails.professionalTax },
    { label: "TDS", amount: salaryDetails.tds },
  ];

  const totalEarnings = earnings.reduce(
    (total, item) => total + item.amount,
    0
  );

  const totalDeductions = deductions.reduce(
    (total, item) => total + item.amount,
    0
  );

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <div className="space-y-5">

      {/* Employee Information */}
      <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white border border-gray-200">
            <UserRound size={20} className="text-gray-600" />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              {employee.name}
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              {employee.employeeId}
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
          <div>
            <p className="text-gray-500">Designation</p>
            <p className="mt-1 font-medium text-gray-800">
              {employee.designation}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Department</p>
            <p className="mt-1 font-medium text-gray-800">
              {employee.department}
            </p>
          </div>
        </div>
      </div>

      {/* Payslip Information */}
      <div className="flex flex-col gap-3 rounded-xl border border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs text-gray-500">Payslip Period</p>
          <h3 className="mt-1 text-base font-semibold text-gray-900">
            {payslip.month} {payslip.year}
          </h3>

          <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
            <CalendarDays size={14} />
            Payment Date: {payslip.date}
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700">
          <CircleCheck size={14} />
          {payslip.status}
        </span>
      </div>

      {/* Earnings */}
      <div className="overflow-hidden rounded-xl border border-gray-200">
        <div className="flex items-center gap-2 border-b border-gray-100 px-4 py-3">
          <TrendingUp size={18} className="text-gray-600" />
          <h3 className="text-sm font-semibold text-gray-900">
            Earnings
          </h3>
        </div>

        <div className="space-y-3 p-4">
          {earnings.map((item) => (
            <div
              key={item.label}
              className="flex justify-between gap-3 text-xs sm:text-sm"
            >
              <span className="text-gray-600">{item.label}</span>
              <span className="shrink-0 font-medium text-gray-900">
                {formatCurrency(item.amount)}
              </span>
            </div>
          ))}

          <div className="flex justify-between border-t border-gray-200 pt-3 text-sm font-semibold">
            <span>Total Earnings</span>
            <span>{formatCurrency(totalEarnings)}</span>
          </div>
        </div>
      </div>

      {/* Deductions */}
      <div className="overflow-hidden rounded-xl border border-gray-200">
        <div className="flex items-center gap-2 border-b border-gray-100 px-4 py-3">
          <IndianRupee size={18} className="text-gray-600" />
          <h3 className="text-sm font-semibold text-gray-900">
            Deductions
          </h3>
        </div>

        <div className="space-y-3 p-4">
          {deductions.map((item) => (
            <div
              key={item.label}
              className="flex justify-between gap-3 text-xs sm:text-sm"
            >
              <span className="text-gray-600">{item.label}</span>
              <span className="shrink-0 font-medium text-gray-900">
                {formatCurrency(item.amount)}
              </span>
            </div>
          ))}

          <div className="flex justify-between border-t border-gray-200 pt-3 text-sm font-semibold">
            <span>Total Deductions</span>
            <span>{formatCurrency(totalDeductions)}</span>
          </div>
        </div>
      </div>

      {/* Net Salary */}
      <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
        <div className="flex items-center gap-2">
          <Wallet size={19} className="text-gray-600" />
          <p className="text-sm font-medium text-gray-700">
            Final Take-Home Salary
          </p>
        </div>

        <h2 className="mt-3 text-2xl font-semibold text-gray-900">
          {formatCurrency(totalEarnings - totalDeductions)}
        </h2>

        <p className="mt-1 text-xs text-gray-500">
          Total earnings minus total deductions
        </p>
      </div>

    </div>
  );
};

export default ViewSalaryModal;
