
import React, { useState } from "react";
import {
  ArrowLeft,
  Users,
  Wallet,
  TrendingUp,
  CalendarDays,
  IndianRupee,
  FileText,
  CheckCircle,
  Send,
} from "lucide-react";

const ReviseSalary = () => {
  const employees = [
    {
      id: "EMP001",
      name: "Aarav Sharma",
      department: "Engineering",
      designation: "Software Engineer",
      basic: 42000,
      hra: 16800,
      allowance: 7000,
      deduction: 5200,
    },
    {
      id: "EMP002",
      name: "Diya Patel",
      department: "HR",
      designation: "HR Executive",
      basic: 35000,
      hra: 14000,
      allowance: 6000,
      deduction: 4100,
    },
    {
      id: "EMP003",
      name: "Kabir Das",
      department: "Finance",
      designation: "Accountant",
      basic: 38000,
      hra: 15200,
      allowance: 6500,
      deduction: 4700,
    },
    {
      id: "EMP004",
      name: "Meera Nair",
      department: "Operations",
      designation: "Operations Lead",
      basic: 50000,
      hra: 20000,
      allowance: 9000,
      deduction: 6800,
    },
    {
      id: "EMP005",
      name: "Ishaan Roy",
      department: "Engineering",
      designation: "QA Analyst",
      basic: 32000,
      hra: 12800,
      allowance: 5500,
      deduction: 3900,
    },
  ];

  const [employeeId, setEmployeeId] = useState("");
  const [reason, setReason] = useState("");
  const [effectiveDate, setEffectiveDate] = useState("");
  const [revisionType, setRevisionType] = useState("Increment");
  const [submitted, setSubmitted] = useState(false);

  const employee = employees.find(
    (emp) => emp.id === employeeId
  );

  const [salary, setSalary] = useState({
    basic: "",
    hra: "",
    allowance: "",
    deduction: "",
  });

  const formatCurrency = (amount) =>
    "₹" + Number(amount || 0).toLocaleString("en-IN");

  const currentGross = employee
    ? employee.basic + employee.hra + employee.allowance
    : 0;

  const currentNet = employee
    ? currentGross - employee.deduction
    : 0;

  const revisedGross =
    Number(salary.basic || 0) +
    Number(salary.hra || 0) +
    Number(salary.allowance || 0);

  const revisedNet = revisedGross - Number(salary.deduction || 0);

  const difference = revisedNet - currentNet;

  const handleEmployeeChange = (id) => {
    setEmployeeId(id);
    setSubmitted(false);

    const selected = employees.find((emp) => emp.id === id);

    if (selected) {
      setSalary({
        basic: String(selected.basic),
        hra: String(selected.hra),
        allowance: String(selected.allowance),
        deduction: String(selected.deduction),
      });
    } else {
      setSalary({
        basic: "",
        hra: "",
        allowance: "",
        deduction: "",
      });
    }
  };

  const handleSalaryChange = (field, value) => {
    setSalary((prev) => ({
      ...prev,
      [field]: value,
    }));
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!employee || !reason.trim() || !effectiveDate) {
      return;
    }

    setSubmitted(true);

    // Connect your backend API here to save the revision request.
  };

  const inputClass =
    "w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black";

  const labelClass =
    "block text-sm font-medium text-gray-700 mb-2";

  return (
    <div className="w-full min-h-screen bg-white p-5 md:p-8 text-black">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">

        <div>
          <p className="text-xs text-gray-500 mb-2">
            HR MANAGEMENT / PAYROLL / REVISE SALARY
          </p>

          <h1 className="text-2xl font-bold">
            Revise Employee Salary
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Update employee salary structure and submit
            changes for approval.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.history.back()}
          className="flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2.5 text-sm hover:bg-gray-50 w-fit"
        >
          <ArrowLeft size={16} />
          Back
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">

        <div className="border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between">
            <p className="text-sm text-gray-500">
              Selected Employee
            </p>
            <Users size={20} />
          </div>
          <h2 className="text-xl font-bold mt-4">
            {employee ? employee.name : "Not Selected"}
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            {employee ? employee.id : "Choose an employee below"}
          </p>
        </div>

        <div className="border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between">
            <p className="text-sm text-gray-500">
              Current Net Salary
            </p>
            <Wallet size={20} />
          </div>
          <h2 className="text-2xl font-bold mt-4">
            {formatCurrency(currentNet)}
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Monthly salary
          </p>
        </div>

        <div className="border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between">
            <p className="text-sm text-gray-500">
              Revised Net Salary
            </p>
            <TrendingUp size={20} />
          </div>
          <h2 className="text-2xl font-bold mt-4">
            {formatCurrency(revisedNet)}
          </h2>
          <p className={`text-xs mt-1 ${
            difference >= 0 ? "text-green-600" : "text-red-600"
          }`}>
            {employee
              ? `${difference >= 0 ? "+" : "-"}${formatCurrency(Math.abs(difference))} monthly difference`
              : "Awaiting employee selection"}
          </p>
        </div>

      </div>

      <form onSubmit={handleSubmit}>

        {/* Employee Selection */}
        <div className="border border-gray-200 rounded-xl p-5 md:p-6 mb-6">

          <div className="mb-5">
            <h2 className="text-lg font-bold">
              Employee Information
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Select the employee whose salary needs revision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
              <label className={labelClass}>
                Select Employee *
              </label>

              <select
                value={employeeId}
                onChange={(e) =>
                  handleEmployeeChange(e.target.value)
                }
                className={inputClass}
                required
              >
                <option value="">Choose Employee</option>
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name} ({emp.id})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>
                Department
              </label>
              <input
                value={employee?.department || ""}
                placeholder="Auto-filled"
                readOnly
                className={`${inputClass} bg-gray-50`}
              />
            </div>

            <div>
              <label className={labelClass}>
                Designation
              </label>
              <input
                value={employee?.designation || ""}
                placeholder="Auto-filled"
                readOnly
                className={`${inputClass} bg-gray-50`}
              />
            </div>

            <div>
              <label className={labelClass}>
                Revision Type *
              </label>
              <select
                value={revisionType}
                onChange={(e) => setRevisionType(e.target.value)}
                className={inputClass}
              >
                <option>Increment</option>
                <option>Salary Correction</option>
                <option>Promotion</option>
                <option>Allowance Revision</option>
                <option>Deduction Correction</option>
                <option>Other</option>
              </select>
            </div>

          </div>
        </div>

        {/* Salary Comparison */}
        <div className="border border-gray-200 rounded-xl overflow-hidden mb-6">

          <div className="p-5 border-b border-gray-100">
            <h2 className="text-lg font-bold">
              Salary Structure
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Compare current salary with proposed revised salary.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-150">

              <thead className="bg-gray-50 text-xs text-gray-600 uppercase">
                <tr>
                  <th className="p-4">Salary Component</th>
                  <th className="p-4">Current Salary</th>
                  <th className="p-4">Revised Salary</th>
                </tr>
              </thead>

              <tbody className="text-sm">

                {[
                  ["Basic Salary", "basic"],
                  ["HRA", "hra"],
                  ["Allowances", "allowance"],
                  ["Deductions", "deduction"],
                ].map(([label, field]) => (
                  <tr key={field} className="border-t border-gray-100">

                    <td className="p-4 font-medium">
                      {label}
                    </td>

                    <td className="p-4 text-gray-500">
                      {employee
                        ? formatCurrency(employee[field])
                        : "₹0"}
                    </td>

                    <td className="p-4">
                      <div className="relative max-w-55">
                        <IndianRupee
                          size={15}
                          className="absolute left-3 top-3 text-gray-400"
                        />
                        <input
                          type="number"
                          min="0"
                          value={salary[field]}
                          onChange={(e) =>
                            handleSalaryChange(field, e.target.value)
                          }
                          disabled={!employee}
                          required
                          className={`${inputClass} pl-9`}
                          placeholder="Enter amount"
                        />
                      </div>
                    </td>

                  </tr>
                ))}

                <tr className="border-t border-gray-200 bg-gray-50">
                  <td className="p-4 font-bold">
                    Gross Salary
                  </td>
                  <td className="p-4 font-semibold">
                    {formatCurrency(currentGross)}
                  </td>
                  <td className="p-4 font-bold">
                    {formatCurrency(revisedGross)}
                  </td>
                </tr>

                <tr className="border-t border-gray-100">
                  <td className="p-4 font-bold">
                    Net Salary
                  </td>
                  <td className="p-4 font-semibold">
                    {formatCurrency(currentNet)}
                  </td>
                  <td className="p-4 font-bold">
                    {formatCurrency(revisedNet)}
                  </td>
                </tr>

              </tbody>
            </table>
          </div>
        </div>

        {/* Revision Details */}
        <div className="border border-gray-200 rounded-xl p-5 md:p-6 mb-6">

          <div className="mb-5">
            <h2 className="text-lg font-bold">
              Revision Details
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Provide the reason and effective date for this revision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
              <label className={labelClass}>
                Effective Date *
              </label>
              <div className="relative">
                <CalendarDays
                  size={16}
                  className="absolute left-3 top-3 text-gray-400"
                />
                <input
                  type="date"
                  value={effectiveDate}
                  onChange={(e) => {
                    setEffectiveDate(e.target.value);
                    setSubmitted(false);
                  }}
                  disabled={!employee}
                  required
                  className={`${inputClass} pl-9`}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>
                Monthly Salary Difference
              </label>
              <input
                value={
                  employee
                    ? `${difference >= 0 ? "+" : "-"}${formatCurrency(Math.abs(difference))}`
                    : ""
                }
                readOnly
                className={`${inputClass} bg-gray-50`}
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>
                Reason for Revision *
              </label>
              <textarea
                rows={4}
                value={reason}
                onChange={(e) => {
                  setReason(e.target.value);
                  setSubmitted(false);
                }}
                disabled={!employee}
                required
                placeholder="Enter the reason for salary revision..."
                className={`${inputClass} resize-none`}
              />
            </div>

          </div>
        </div>

        {/* Approval Information */}
        <div className="border border-gray-200 rounded-xl p-5 mb-6">

          <div className="flex items-start gap-3">
            <FileText size={20} className="text-gray-600 mt-1" />

            <div>
              <h3 className="font-semibold text-sm">
                Approval Information
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                This salary revision will be submitted to
                Admin / Management for review. The existing
                salary will remain unchanged until approval.
              </p>

              <span className="inline-block mt-3 border border-yellow-200 bg-yellow-50 text-yellow-700 rounded-full px-3 py-1 text-xs">
                Pending Approval
              </span>
            </div>
          </div>

        </div>

        {/* Submit */}
        <div className="flex flex-col sm:flex-row justify-end gap-3">

          <button
            type="button"
            onClick={() => window.history.back()}
            className="border border-gray-300 rounded-lg px-5 py-2.5 text-sm font-medium hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={!employee}
            className="flex items-center justify-center gap-2 bg-black text-white rounded-lg px-5 py-2.5 text-sm font-medium hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Send size={15} />
            Submit for Approval
          </button>

        </div>

        {submitted && (
          <div className="mt-5 border border-green-200 bg-green-50 rounded-lg p-4 flex gap-3">
            <CheckCircle size={20} className="text-green-600 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-green-800">
                Revision request submitted successfully.
              </p>
              <p className="text-xs text-green-700 mt-1">
                The request is ready for Admin / Management review.
                Connect your backend to persist this request.
              </p>
            </div>
          </div>
        )}

      </form>

    </div>
  );
};

export default ReviseSalary;
