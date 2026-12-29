
import React, { useState } from "react";
import {
  Search,
  Plus,
  Wallet,
  Users,
  TrendingUp,
  Eye,
} from "lucide-react";

import Modal from "../../UI/Modal";
import SalaryStructureModal from "../hrModals/SalaryStructureModal";

const SalaryStructure = () => {
  const [search, setSearch] = useState("");
  const [selectedStructure, setSelectedStructure] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [structures, setStructures] = useState([
    {
      id: "SAL001",
      name: "Software Engineer",
      department: "Engineering",
      basic: 42000,
      hra: 16800,
      allowance: 7000,
      deduction: 5200,
      gross: 65800,
      net: 60600,
      employees: 24,
      status: "Active",
    },
    {
      id: "SAL002",
      name: "HR Executive",
      department: "HR",
      basic: 35000,
      hra: 14000,
      allowance: 6000,
      deduction: 4100,
      gross: 55000,
      net: 50900,
      employees: 12,
      status: "Active",
    },
    {
      id: "SAL003",
      name: "Accountant",
      department: "Finance",
      basic: 38000,
      hra: 15200,
      allowance: 6500,
      deduction: 4700,
      gross: 59700,
      net: 55000,
      employees: 18,
      status: "Active",
    },
    {
      id: "SAL004",
      name: "Operations Lead",
      department: "Operations",
      basic: 50000,
      hra: 20000,
      allowance: 9000,
      deduction: 6800,
      gross: 79000,
      net: 72200,
      employees: 8,
      status: "Active",
    },
    {
      id: "SAL005",
      name: "QA Analyst",
      department: "Engineering",
      basic: 32000,
      hra: 12800,
      allowance: 5500,
      deduction: 3900,
      gross: 50300,
      net: 46400,
      employees: 15,
      status: "Inactive",
    },
  ]);

  const formatCurrency = (amount) =>
    "₹" + amount.toLocaleString("en-IN");

  const filteredStructures = structures.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.department.toLowerCase().includes(search.toLowerCase()) ||
      item.id.toLowerCase().includes(search.toLowerCase())
  );

  const totalEmployees = structures.reduce(
    (sum, item) => sum + item.employees,
    0
  );

  const averageSalary =
    structures.length > 0
      ? Math.round(
          structures.reduce((sum, item) => sum + item.gross, 0) /
            structures.length
        )
      : 0;

  const handleCreateStructure = (newStructure) => {
    setStructures((prev) => [
      {
        ...newStructure,
        id: `SAL${String(prev.length + 1).padStart(3, "0")}`,
        status: "Active",
      },
      ...prev,
    ]);

    setShowCreateModal(false);
  };

  return (
    <div className="min-h-screen w-full bg-white px-3 py-4 text-black sm:px-5 sm:py-6 lg:px-8 lg:py-8">

      <div className="mx-auto w-full max-w-7xl">

        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h1 className="text-xl font-bold sm:text-2xl">
              Salary Structure
            </h1>

            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              Create and manage employee salary structures.
            </p>
          </div>

          <button
            onClick={() => setShowCreateModal(true)}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm text-white transition hover:bg-gray-800 sm:w-auto sm:px-5"
          >
            <Plus size={16} />
            Create Structure
          </button>

        </div>

        {/* Statistics */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:mb-8 sm:grid-cols-3 sm:gap-4 lg:gap-5">

          <div className="min-w-0 rounded-xl border border-gray-200 p-3 sm:p-4 lg:p-5">
            <div className="flex items-start justify-between gap-2">
              <p className="text-[11px] leading-4 text-gray-500 sm:text-sm">
                Total Structures
              </p>

              <div className="shrink-0 rounded-lg bg-gray-100 p-2 sm:p-2.5">
                <Wallet size={17} className="sm:h-5 sm:w-5" />
              </div>
            </div>

            <h2 className="mt-3 text-lg font-bold sm:mt-5 sm:text-2xl">
              {structures.length.toString().padStart(2, "0")}
            </h2>

            <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
              Salary templates
            </p>
          </div>

          <div className="min-w-0 rounded-xl border border-gray-200 p-3 sm:p-4 lg:p-5">
            <div className="flex items-start justify-between gap-2">
              <p className="text-[11px] leading-4 text-gray-500 sm:text-sm">
                Covered Employees
              </p>

              <div className="shrink-0 rounded-lg bg-gray-100 p-2 sm:p-2.5">
                <Users size={17} className="sm:h-5 sm:w-5" />
              </div>
            </div>

            <h2 className="mt-3 text-lg font-bold sm:mt-5 sm:text-2xl">
              {totalEmployees}
            </h2>

            <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
              Assigned employees
            </p>
          </div>

          <div className="col-span-2 min-w-0 rounded-xl border border-gray-200 p-3 sm:col-span-1 sm:p-4 lg:p-5">
            <div className="flex items-start justify-between gap-2">
              <p className="text-[11px] leading-4 text-gray-500 sm:text-sm">
                Average Gross Salary
              </p>

              <div className="shrink-0 rounded-lg bg-gray-100 p-2 sm:p-2.5">
                <TrendingUp size={17} className="sm:h-5 sm:w-5" />
              </div>
            </div>

            <h2 className="mt-3 wrap-break-word text-lg font-bold sm:mt-5 sm:text-2xl">
              {formatCurrency(averageSalary)}
            </h2>

            <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
              Monthly average
            </p>
          </div>

        </div>

        {/* Salary Components */}
        <div className="mb-6 rounded-xl border border-gray-200 p-3 sm:mb-8 sm:p-5">

          <div className="mb-4 sm:mb-5">
            <h2 className="text-base font-bold sm:text-lg">
              Salary Components
            </h2>

            <p className="mt-1 text-[11px] text-gray-500 sm:text-xs">
              Overview of salary calculation components
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">

            {[
              {
                title: "Basic Salary",
                desc: "Fixed base pay",
                value: "50% - 60%",
              },
              {
                title: "House Rent Allowance",
                desc: "Housing benefit",
                value: "40% of Basic",
              },
              {
                title: "Other Allowances",
                desc: "Additional benefits",
                value: "Variable",
              },
              {
                title: "Deductions",
                desc: "PF, Tax and others",
                value: "As Applicable",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="min-w-0 rounded-lg border border-gray-200 p-3 sm:p-4"
              >
                <p className="text-xs font-semibold sm:text-sm">
                  {item.title}
                </p>

                <p className="mt-1 text-[11px] text-gray-500 sm:text-xs">
                  {item.desc}
                </p>

                <h3 className="mt-3 wrap-break-word text-base font-bold sm:mt-4 sm:text-lg">
                  {item.value}
                </h3>
              </div>
            ))}

          </div>
        </div>

        {/* Structure Register */}
        <div className="overflow-hidden rounded-xl border border-gray-200">

          <div className="border-b border-gray-100 p-3 sm:p-5">

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <h2 className="text-base font-bold sm:text-lg">
                  Salary Structure Register
                </h2>

                <p className="mt-1 text-[11px] text-gray-500 sm:text-xs">
                  All available salary templates
                </p>
              </div>

              {/* Search */}
              <div className="relative w-full sm:w-64">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search structure..."
                  className="w-full rounded-lg border border-gray-300 py-2.5 pl-9 pr-3 text-xs outline-none transition focus:border-black sm:text-sm"
                />
              </div>

            </div>
          </div>

          {/* Table */}
          <div className="w-full overflow-x-auto">

            <table className="w-full min-w-212.5 text-left">

              <thead className="bg-gray-100 text-[10px] uppercase text-gray-600 sm:text-xs">
                <tr>
                  <th className="px-3 py-3 sm:px-4 sm:py-4">Structure</th>
                  <th className="px-3 py-3 sm:px-4 sm:py-4">Department</th>
                  <th className="px-3 py-3 sm:px-4 sm:py-4">Basic Salary</th>
                  <th className="px-3 py-3 sm:px-4 sm:py-4">Gross Salary</th>
                  <th className="px-3 py-3 sm:px-4 sm:py-4">Net Salary</th>
                  <th className="px-3 py-3 sm:px-4 sm:py-4">Employees</th>
                  <th className="px-3 py-3 sm:px-4 sm:py-4">Status</th>
                  <th className="px-3 py-3 sm:px-4 sm:py-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredStructures.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-gray-100 transition hover:bg-gray-50"
                  >
                    <td className="px-3 py-3 sm:px-4 sm:py-4">
                      <p className="text-xs font-semibold sm:text-sm">
                        {item.name}
                      </p>

                      <p className="text-[10px] text-gray-500 sm:text-xs">
                        {item.id}
                      </p>
                    </td>

                    <td className="px-3 py-3 text-xs sm:px-4 sm:py-4 sm:text-sm">
                      {item.department}
                    </td>

                    <td className="px-3 py-3 text-xs sm:px-4 sm:py-4 sm:text-sm">
                      {formatCurrency(item.basic)}
                    </td>

                    <td className="px-3 py-3 text-xs sm:px-4 sm:py-4 sm:text-sm">
                      {formatCurrency(item.gross)}
                    </td>

                    <td className="px-3 py-3 text-xs font-semibold sm:px-4 sm:py-4 sm:text-sm">
                      {formatCurrency(item.net)}
                    </td>

                    <td className="px-3 py-3 text-xs sm:px-4 sm:py-4 sm:text-sm">
                      {item.employees}
                    </td>

                    <td className="px-3 py-3 sm:px-4 sm:py-4">
                      <span className="whitespace-nowrap rounded-full border border-gray-300 bg-gray-100 px-2.5 py-1 text-[10px] sm:text-xs">
                        {item.status}
                      </span>
                    </td>

                    <td className="px-3 py-3 sm:px-4 sm:py-4">
                      <button
                        onClick={() => setSelectedStructure(item)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-300 transition hover:bg-black hover:text-white sm:h-9 sm:w-9"
                      >
                        <Eye size={16} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredStructures.length === 0 && (
                  <tr>
                    <td
                      colSpan="8"
                      className="p-8 text-center text-sm text-gray-500"
                    >
                      No salary structures found.
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>

          <div className="border-t border-gray-100 px-3 py-3 text-[11px] text-gray-500 sm:px-4 sm:py-4 sm:text-xs">
            Showing {filteredStructures.length} of {structures.length} structures
          </div>

        </div>

      </div>

      {/* View Structure Modal */}
      <Modal
        isOpen={!!selectedStructure}
        onClose={() => setSelectedStructure(null)}
        title="Salary Structure Details"
        size="md"
      >
        <SalaryStructureModal
          structure={selectedStructure}
          mode="view"
        />
      </Modal>

      {/* Create Structure Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create Salary Structure"
        size="lg"
      >
        <SalaryStructureModal
          mode="create"
          onSubmit={handleCreateStructure}
        />
      </Modal>

    </div>
  );
};

export default SalaryStructure;
