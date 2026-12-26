
import React, { useState } from "react";

const SalaryStructureModal = ({
  structure,
  mode = "view",
  onSubmit,
}) => {
  const [form, setForm] = useState({
    name: structure?.name || "",
    department: structure?.department || "",
    basic: structure?.basic || "",
    hra: structure?.hra || "",
    allowance: structure?.allowance || "",
    deduction: structure?.deduction || "",
    employees: structure?.employees || 0,
  });

  const formatCurrency = (amount) =>
    "₹" + Number(amount || 0).toLocaleString("en-IN");

  const gross =
    Number(form.basic || 0) +
    Number(form.hra || 0) +
    Number(form.allowance || 0);

  const net = gross - Number(form.deduction || 0);

  const handleChange = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit?.({
      ...form,
      basic: Number(form.basic),
      hra: Number(form.hra),
      allowance: Number(form.allowance),
      deduction: Number(form.deduction),
      gross,
      net,
      employees: Number(form.employees),
    });
  };

  // View Mode
  if (mode === "view") {
    if (!structure) return null;

    const details = [
      ["Structure ID", structure.id],
      ["Designation", structure.name],
      ["Department", structure.department],
      ["Basic Salary", formatCurrency(structure.basic)],
      ["House Rent Allowance", formatCurrency(structure.hra)],
      ["Other Allowances", formatCurrency(structure.allowance)],
      ["Gross Salary", formatCurrency(structure.gross)],
      ["Total Deductions", formatCurrency(structure.deduction)],
      ["Net Salary", formatCurrency(structure.net)],
      ["Assigned Employees", structure.employees],
      ["Status", structure.status],
    ];

    return (
      <div>
        <div className="mb-5">
          <h3 className="text-lg font-bold">{structure.name}</h3>
          <p className="text-sm text-gray-500">
            {structure.department}
          </p>
        </div>

        <div className="space-y-4">
          {details.map(([label, value]) => (
            <div
              key={label}
              className="flex justify-between gap-4 border-b border-gray-200 pb-3"
            >
              <span className="text-sm text-gray-500">
                {label}
              </span>

              <strong className="text-sm text-right">
                {value}
              </strong>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Create / Edit Mode
  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        {[
          ["name", "Designation / Structure Name", "text"],
          ["department", "Department", "text"],
          ["basic", "Basic Salary", "number"],
          ["hra", "House Rent Allowance", "number"],
          ["allowance", "Other Allowances", "number"],
          ["deduction", "Total Deductions", "number"],
          ["employees", "Assigned Employees", "number"],
        ].map(([key, label, type]) => (
          <div key={key}>
            <label className="block text-sm font-medium mb-2">
              {label}
            </label>

            <input
              type={type}
              required={key !== "employees"}
              min={type === "number" ? "0" : undefined}
              value={form[key]}
              onChange={(e) => handleChange(key, e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-black"
            />
          </div>
        ))}

      </div>

      {/* Salary Summary */}
      <div className="border border-gray-200 rounded-xl p-4 space-y-3">
        <h3 className="font-semibold text-sm mb-3">
          Salary Calculation
        </h3>

        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Gross Salary</span>
          <strong>{formatCurrency(gross)}</strong>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Total Deductions</span>
          <strong>{formatCurrency(form.deduction)}</strong>
        </div>

        <div className="border-t border-gray-200 pt-3 flex justify-between">
          <span className="font-semibold">Net Salary</span>
          <strong className="text-lg">{formatCurrency(net)}</strong>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-black text-white rounded-lg py-3 text-sm font-medium hover:bg-gray-800"
      >
        {mode === "edit" ? "Update Structure" : "Create Structure"}
      </button>

    </form>
  );
};

export default SalaryStructureModal;
