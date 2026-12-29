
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
import EmployeeSalaryModal from "../../hr/hrModals/EmployeeSalaryModal";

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
    const matchesSearch =
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.id.toLowerCase().includes(search.toLowerCase());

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

  return (
    <div className="w-full min-h-screen bg-white p-5 md:p-8 text-black">

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
        <div>
          <p className="text-xs text-gray-500 mb-2">
            HR MANAGEMENT / PAYROLL / EMPLOYEE SALARY
          </p>

          <h1 className="text-2xl font-bold">
            Employee Salary Details
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Manage and review employee salary information.
          </p>
        </div>

        <div className="flex gap-2">
          <button className="flex items-center gap-2 border h-10 px-4 rounded-lg hover:bg-gray-50">
            <Download size={15} />
            Export
          </button>

          <button className="flex items-center gap-2 border h-10 px-4 rounded-lg bg-black text-white hover:bg-gray-800"
                  onClick={()=>navigate("/hr/revise-salary")}>
            <Plus size={15} />
            Revise Salary
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">

        <div className="border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between">
            <p className="text-sm text-gray-500">
              Total Employees
            </p>
            <Users size={20} />
          </div>

          <h2 className="text-2xl font-bold mt-4">128</h2>

          <p className="text-xs text-gray-500 mt-1">
            Registered employees
          </p>
        </div>

        <div className="border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between">
            <p className="text-sm text-gray-500">
              Average Salary
            </p>
            <Wallet size={20} />
          </div>

          <h2 className="text-2xl font-bold mt-4">
            ₹52,500
          </h2>

          <p className="text-xs text-gray-500 mt-1">
            Monthly average
          </p>
        </div>

        <div className="border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between">
            <p className="text-sm text-gray-500">
              Salary Revisions
            </p>
            <TrendingUp size={20} />
          </div>

          <h2 className="text-2xl font-bold mt-4">04</h2>

          <p className="text-xs text-gray-500 mt-1">
            Pending Admin review
          </p>
        </div>

      </div>

      {/* Employee Table */}
      <div className="border border-gray-200 rounded-xl overflow-hidden">

        <div className="p-5 border-b border-gray-100">
          <div className="flex flex-col lg:flex-row justify-between gap-4">

            <div>
              <h2 className="text-lg font-bold">
                Employee Salary Register
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                Complete employee-wise salary information
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">

              {/* Search */}
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-3 text-gray-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search employee..."
                  className="border border-gray-300 rounded-lg pl-9 pr-3 py-2.5 text-sm w-full outline-none focus:border-black"
                />
              </div>

              {/* Department Filter */}
              <div className="relative">
                <Filter
                  size={15}
                  className="absolute left-3 top-3 text-gray-500"
                />

                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="border border-gray-300 rounded-lg pl-9 pr-4 py-2.5 text-sm outline-none bg-white w-full"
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

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">

            <thead className="bg-gray-100 text-gray-600 text-xs uppercase">
              <tr>
                <th className="p-4">Employee</th>
                <th className="p-4">Department</th>
                <th className="p-4">Basic Salary</th>
                <th className="p-4">Gross Salary</th>
                <th className="p-4">Net Salary</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map((emp) => (
                <tr
                  key={emp.id}
                  className="border-t border-gray-100 hover:bg-gray-50"
                >
                  <td className="p-4">
                    <p className="font-semibold text-sm">
                      {emp.name}
                    </p>

                    <p className="text-xs text-gray-500">
                      {emp.id}
                    </p>
                  </td>

                  <td className="p-4 text-sm">
                    {emp.department}
                  </td>

                  <td className="p-4 text-sm">
                    {formatCurrency(emp.basic)}
                  </td>

                  <td className="p-4 text-sm">
                    {formatCurrency(emp.gross)}
                  </td>

                  <td className="p-4 text-sm font-semibold">
                    {formatCurrency(emp.net)}
                  </td>

                  <td className="p-4">
                    <span className="border border-gray-300 bg-gray-100 rounded-full px-3 py-1 text-xs">
                      {emp.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() => setSelectedEmployee(emp)}
                      className="border border-gray-300 rounded-lg p-2 hover:bg-black hover:text-white transition"
                    >
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="text-center p-8 text-gray-500"
                  >
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        <div className="p-4 border-t border-gray-100 text-xs text-gray-500">
          Showing {filteredEmployees.length} of {employees.length} employees
        </div>

      </div>

      {/* Existing Reusable Modal */}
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
