
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Filter,
  Users,
  Wallet,
  TrendingUp,
  Eye,
  Download,
  Plus,
} from "lucide-react";

import Modal from "../../UI/Modal";
import EmployeeSalaryModal from "../hrModals/EmployeeSalaryModal";

const EmployeeSalary = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");
  const [selectedEmployee, setSelectedEmployee] = useState(null);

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
      gross: 65800,
      net: 60600,
      status: "Active",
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
      gross: 55000,
      net: 50900,
      status: "Active",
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
      gross: 59700,
      net: 55000,
      status: "Active",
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
      gross: 79000,
      net: 72200,
      status: "Active",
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
      gross: 50300,
      net: 46400,
      status: "On Hold",
    },
  ];

  const filteredEmployees = employees.filter((emp) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      emp.name.toLowerCase().includes(searchValue) ||
      emp.id.toLowerCase().includes(searchValue) ||
      emp.designation.toLowerCase().includes(searchValue);

    const matchesDepartment =
      department === "All Departments" ||
      emp.department === department;

    return matchesSearch && matchesDepartment;
  });

  const formatCurrency = (amount) =>
    "₹" + amount.toLocaleString("en-IN");

  const departments = [
    "All Departments",
    "Engineering",
    "HR",
    "Finance",
    "Operations",
  ];

  const stats = [
    {
      title: "Total Employees",
      value: "128",
      change: "Registered employees",
      icon: Users,
    },
    {
      title: "Average Salary",
      value: "₹52,500",
      change: "Monthly average",
      icon: Wallet,
    },
    {
      title: "Salary Revisions",
      value: "04",
      change: "Pending Admin review",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="min-h-screen w-full bg-white px-3 py-4 text-black sm:px-5 sm:py-6 lg:px-8 lg:py-8">

      <div className="mx-auto w-full max-w-7xl">

        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:mb-8 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <h1 className="text-xl font-bold sm:text-2xl">
              Employee Salary Details
            </h1>

            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              Manage and review employee salary information.
            </p>
          </div>

          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">

            <button
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2.5 text-xs transition hover:bg-gray-50 sm:w-auto sm:text-sm"
            >
              <Download size={16} />
              Export
            </button>

            <button
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-black px-4 py-2.5 text-xs text-white transition hover:bg-gray-800 sm:w-auto sm:text-sm"
              onClick={() => navigate("/hr/revise-salary")}
            >
              <Plus size={16} />
              Revise Salary
            </button>

          </div>
        </div>

        {/* Statistics Cards */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:mb-8 sm:grid-cols-3 sm:gap-4 lg:gap-5">

          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className={`min-w-0 rounded-xl border border-gray-200 p-2 transition hover:shadow-md sm:p-3 lg:p-4 ${
                  index === 2 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >

                <div className="flex items-start justify-between gap-2">

                  <p className="min-w-0 text-[11px] leading-4 text-gray-500 sm:text-sm">
                    {item.title}
                  </p>

                  <div className="shrink-0 rounded-lg bg-gray-100 p-2 sm:p-2.5">
                    <Icon size={17} className="sm:h-5 sm:w-5" />
                  </div>

                </div>

                <h2 className="mt-3 wrap-break-word text-lg font-bold sm:mt-5 sm:text-2xl">
                  {item.value}
                </h2>

                <p className="mt-1 text-[10px] leading-4 text-gray-500 sm:text-xs">
                  {item.change}
                </p>

              </div>
            );
          })}

        </div>

        {/* Employee Salary Register */}
        <div className="overflow-hidden rounded-xl border border-gray-200">

          {/* Table Header */}
          <div className="border-b border-gray-100 p-3 sm:p-5">

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

              <div>
                <h2 className="text-base font-bold sm:text-lg">
                  Employee Salary Register
                </h2>

                <p className="mt-1 text-[11px] text-gray-500 sm:text-xs">
                  Complete employee-wise salary information
                </p>
              </div>

              {/* Search and Department Filter */}
              <div className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto">

                {/* Search */}
                <div className="relative w-full sm:min-w-0 sm:flex-1 lg:w-60">

                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search employee..."
                    className="w-full rounded-lg border border-gray-300 py-2.5 pl-9 pr-3 text-xs outline-none transition focus:border-black sm:text-sm"
                  />

                </div>

                {/* Department Filter */}
                <div className="relative w-full sm:flex-1 lg:w-48">

                  <Filter
                    size={15}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full appearance-none rounded-lg border border-gray-300 bg-white py-2.5 pl-9 pr-3 text-xs outline-none transition focus:border-black sm:text-sm"
                  >
                    {departments.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>

                </div>

              </div>

            </div>

          </div>

          {/* Responsive Employee Table */}
          <div className="w-full overflow-x-auto">

            <table className="w-full min-w-190 text-left">

              <thead className="bg-gray-100 text-[10px] uppercase text-gray-600 sm:text-xs">

                <tr>
                  <th className="px-3 py-3 sm:px-4 sm:py-4">
                    Employee
                  </th>

                  <th className="px-3 py-3 sm:px-4 sm:py-4">
                    Department
                  </th>

                  <th className="px-3 py-3 sm:px-4 sm:py-4">
                    Basic Salary
                  </th>

                  <th className="px-3 py-3 sm:px-4 sm:py-4">
                    Gross Salary
                  </th>

                  <th className="px-3 py-3 sm:px-4 sm:py-4">
                    Net Salary
                  </th>

                  <th className="px-3 py-3 sm:px-4 sm:py-4">
                    Status
                  </th>

                  <th className="px-3 py-3 sm:px-4 sm:py-4">
                    Action
                  </th>
                </tr>

              </thead>

              <tbody>

                {filteredEmployees.length > 0 ? (
                  filteredEmployees.map((emp) => (

                    <tr
                      key={emp.id}
                      className="border-t border-gray-100 transition hover:bg-gray-50"
                    >

                      <td className="px-3 py-3 sm:px-4 sm:py-4">

                        <p className="text-xs font-semibold sm:text-sm">
                          {emp.name}
                        </p>

                        <p className="text-[10px] text-gray-500 sm:text-xs">
                          {emp.id}
                        </p>

                      </td>

                      <td className="px-3 py-3 text-xs sm:px-4 sm:py-4 sm:text-sm">
                        {emp.department}
                      </td>

                      <td className="px-3 py-3 text-xs sm:px-4 sm:py-4 sm:text-sm">
                        {formatCurrency(emp.basic)}
                      </td>

                      <td className="px-3 py-3 text-xs sm:px-4 sm:py-4 sm:text-sm">
                        {formatCurrency(emp.gross)}
                      </td>

                      <td className="px-3 py-3 text-xs font-semibold sm:px-4 sm:py-4 sm:text-sm">
                        {formatCurrency(emp.net)}
                      </td>

                      <td className="px-3 py-3 sm:px-4 sm:py-4">

                        <span
                          className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] sm:text-xs ${
                            emp.status === "Active"
                              ? "border-gray-300 bg-gray-100 text-gray-700"
                              : "border-amber-200 bg-amber-50 text-amber-700"
                          }`}
                        >
                          {emp.status}
                        </span>

                      </td>

                      <td className="px-3 py-3 sm:px-4 sm:py-4">

                        <button
                          onClick={() => setSelectedEmployee(emp)}
                          title="View Details"
                          aria-label={`View ${emp.name} salary details`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-300 transition hover:bg-black hover:text-white sm:h-9 sm:w-9"
                        >
                          <Eye size={16} strokeWidth={2} />
                        </button>

                      </td>

                    </tr>

                  ))
                ) : (

                  <tr>
                    <td
                      colSpan="7"
                      className="px-4 py-8 text-center text-xs text-gray-500 sm:text-sm"
                    >
                      No employees found.
                    </td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>

          {/* Table Footer */}
          <div className="border-t border-gray-100 px-3 py-3 text-[11px] text-gray-500 sm:px-4 sm:py-4 sm:text-xs">
            Showing {filteredEmployees.length} of {employees.length} employees
          </div>

        </div>

      </div>

      {/* Existing Reusable Salary Modal */}
      <Modal
        isOpen={!!selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
        title={
          selectedEmployee
            ? `Salary Details - ${selectedEmployee.id}`
            : "Salary Details"
        }
        size="md"
      >
        <EmployeeSalaryModal employee={selectedEmployee} />
      </Modal>

    </div>
  );
};

export default EmployeeSalary;
