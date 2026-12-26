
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
    <div className="w-full min-h-screen bg-white p-5 md:p-8 text-black">

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
        <div>
          <p className="text-xs text-gray-500 mb-2">
            HR MANAGEMENT / PAYROLL / SALARY STRUCTURE
          </p>

          <h1 className="text-2xl font-bold">
            Salary Structure
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Create and manage employee salary structures.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center justify-center gap-2 bg-black text-white px-5 h-10 rounded-lg hover:bg-gray-800"
        >
          <Plus size={16} />
          Create Structure
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">

        <div className="border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between">
            <p className="text-sm text-gray-500">
              Total Structures
            </p>
            <Wallet size={20} />
          </div>

          <h2 className="text-2xl font-bold mt-4">
            {structures.length.toString().padStart(2, "0")}
          </h2>

          <p className="text-xs text-gray-500 mt-1">
            Salary templates
          </p>
        </div>

        <div className="border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between">
            <p className="text-sm text-gray-500">
              Covered Employees
            </p>
            <Users size={20} />
          </div>

          <h2 className="text-2xl font-bold mt-4">
            {totalEmployees}
          </h2>

          <p className="text-xs text-gray-500 mt-1">
            Assigned employees
          </p>
        </div>

        <div className="border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between">
            <p className="text-sm text-gray-500">
              Average Gross Salary
            </p>
            <TrendingUp size={20} />
          </div>

          <h2 className="text-2xl font-bold mt-4">
            {formatCurrency(averageSalary)}
          </h2>

          <p className="text-xs text-gray-500 mt-1">
            Monthly average
          </p>
        </div>

      </div>

      {/* Salary Components */}
      <div className="border border-gray-200 rounded-xl p-5 mb-8">
        <div className="mb-5">
          <h2 className="text-lg font-bold">
            Salary Components
          </h2>

          <p className="text-xs text-gray-500 mt-1">
            Overview of salary calculation components
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
              className="border border-gray-200 rounded-lg p-4"
            >
              <p className="text-sm font-semibold">
                {item.title}
              </p>

              <p className="text-xs text-gray-500 mt-1">
                {item.desc}
              </p>

              <h3 className="text-lg font-bold mt-4">
                {item.value}
              </h3>
            </div>
          ))}
        </div>
      </div>

      {/* Structure Register */}
      <div className="border border-gray-200 rounded-xl overflow-hidden">

        <div className="p-5 border-b border-gray-100">
          <div className="flex flex-col sm:flex-row justify-between gap-4">

            <div>
              <h2 className="text-lg font-bold">
                Salary Structure Register
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                All available salary templates
              </p>
            </div>

            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-3 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search structure..."
                className="border border-gray-300 rounded-lg pl-9 pr-3 py-2.5 text-sm w-full sm:w-64 outline-none focus:border-black"
              />
            </div>

          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">

            <thead className="bg-gray-100 text-gray-600 text-xs uppercase">
              <tr>
                <th className="p-4">Structure</th>
                <th className="p-4">Department</th>
                <th className="p-4">Basic Salary</th>
                <th className="p-4">Gross Salary</th>
                <th className="p-4">Net Salary</th>
                <th className="p-4">Employees</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredStructures.map((item) => (
                <tr
                  key={item.id}
                  className="border-t border-gray-100 hover:bg-gray-50"
                >
                  <td className="p-4">
                    <p className="font-semibold text-sm">
                      {item.name}
                    </p>

                    <p className="text-xs text-gray-500">
                      {item.id}
                    </p>
                  </td>

                  <td className="p-4 text-sm">
                    {item.department}
                  </td>

                  <td className="p-4 text-sm">
                    {formatCurrency(item.basic)}
                  </td>

                  <td className="p-4 text-sm">
                    {formatCurrency(item.gross)}
                  </td>

                  <td className="p-4 text-sm font-semibold">
                    {formatCurrency(item.net)}
                  </td>

                  <td className="p-4 text-sm">
                    {item.employees}
                  </td>

                  <td className="p-4">
                    <span className="border border-gray-300 bg-gray-100 rounded-full px-3 py-1 text-xs">
                      {item.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() => setSelectedStructure(item)}
                      className="border border-gray-300 rounded-lg p-2 hover:bg-black hover:text-white transition"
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
                    className="text-center p-8 text-gray-500"
                  >
                    No salary structures found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        <div className="p-4 border-t border-gray-100 text-xs text-gray-500">
          Showing {filteredStructures.length} of {structures.length} structures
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
