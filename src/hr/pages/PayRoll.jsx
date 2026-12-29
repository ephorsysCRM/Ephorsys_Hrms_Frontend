
import {
  Users,
  Wallet,
  Banknote,
  Clock,
  Eye,
  Search,
} from "lucide-react";
import { useState } from "react";
import EmployeePayrollViewModal from "../hrModals/EmployeePayrollViewModal";

const PayRoll = () => {
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [search, setSearch] = useState("");

  const stats = [
    {
      title: "Total Employees",
      value: "128",
      change: "+12 this month",
      icon: Users,
    },
    {
      title: "Gross Salary",
      value: "₹25,95,000",
      change: "Current payroll",
      icon: Wallet,
    },
    {
      title: "Net Salary",
      value: "₹23,87,000",
      change: "After deductions",
      icon: Banknote,
    },
    {
      title: "Pending Verification",
      value: "08",
      change: "Requires attention",
      icon: Clock,
    },
  ];

  const employees = [
    {
      id: "EMP001",
      name: "Aarav Sharma",
      department: "Engineering",
      gross: "₹65,800",
      net: "₹60,600",
      status: "Prepared",
    },
    {
      id: "EMP002",
      name: "Diya Patel",
      department: "HR",
      gross: "₹55,000",
      net: "₹50,900",
      status: "Pending",
    },
    {
      id: "EMP003",
      name: "Kabir Das",
      department: "Finance",
      gross: "₹59,700",
      net: "₹55,000",
      status: "Prepared",
    },
    {
      id: "EMP004",
      name: "Meera Nair",
      department: "Operations",
      gross: "₹79,000",
      net: "₹72,200",
      status: "Submitted",
    },
  ];

  const filteredEmployees = employees.filter((emp) =>
    `${emp.name} ${emp.id} ${emp.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen w-full bg-white px-3 py-4 text-black sm:px-5 sm:py-6 lg:px-8 lg:py-8">

      <div className="mx-auto w-full max-w-7xl">

        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 lg:mb-8 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <h1 className="text-xl font-bold sm:text-2xl">
              Payroll Dashboard
            </h1>

            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              Manage and monitor your monthly payroll activities.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">

            <select className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-black sm:w-auto">
              <option>December 2026</option>
              <option>November 2026</option>
              <option>October 2026</option>
            </select>

            <button className="w-full rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800 sm:w-auto">
              + Prepare Payroll
            </button>

          </div>
        </div>

        {/* Statistics Cards */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:mb-8 sm:gap-4 xl:grid-cols-4">

          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="min-w-0 rounded-xl border border-gray-200 p-3 transition hover:shadow-md sm:p-4 lg:p-5"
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

                <p className="mt-1 text-[10px] leading-4 text-gray-500 sm:mt-2 sm:text-xs">
                  {item.change}
                </p>

              </div>
            );
          })}

        </div>

        {/* Payroll Progress & Summary */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:mb-8 sm:gap-6 xl:grid-cols-3">

          {/* Payroll Progress */}
          <div className="rounded-xl border border-gray-200 p-4 sm:p-6 xl:col-span-2">

            <div className="mb-5 flex items-center justify-between gap-3 sm:mb-6">

              <div>
                <h2 className="text-base font-bold sm:text-lg">
                  Payroll Processing
                </h2>

                <p className="mt-1 text-[11px] text-gray-500 sm:text-xs">
                  December 2026 payroll progress
                </p>
              </div>

              <span className="shrink-0 text-sm font-semibold sm:text-base">
                85%
              </span>

            </div>

            <div className="h-2 w-full rounded-full bg-gray-200">
              <div
                className="h-2 rounded-full bg-black"
                style={{ width: "85%" }}
              />
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2 sm:mt-6 sm:gap-3">

              <div>
                <h3 className="text-lg font-bold sm:text-xl">124</h3>
                <p className="text-[11px] text-gray-500 sm:text-xs">
                  Prepared
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold sm:text-xl">08</h3>
                <p className="text-[11px] text-gray-500 sm:text-xs">
                  Pending
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold sm:text-xl">96</h3>
                <p className="text-[11px] text-gray-500 sm:text-xs">
                  Verified
                </p>
              </div>

            </div>

          </div>

          {/* Payroll Summary */}
          <div className="rounded-xl border border-gray-200 p-4 sm:p-6">

            <h2 className="mb-5 text-base font-bold sm:text-lg">
              Payroll Summary
            </h2>

            <div className="space-y-4 sm:space-y-5">

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-gray-500 sm:text-sm">
                  Total Earnings
                </span>
                <b className="shrink-0 text-xs sm:text-sm">
                  ₹25,95,000
                </b>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-gray-500 sm:text-sm">
                  Total Deductions
                </span>
                <b className="shrink-0 text-xs sm:text-sm">
                  ₹2,08,000
                </b>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-gray-500 sm:text-sm">
                  LOP Amount
                </span>
                <b className="shrink-0 text-xs sm:text-sm">
                  ₹32,000
                </b>
              </div>

              <div className="flex items-center justify-between gap-3 border-t pt-4">
                <span className="text-sm font-semibold">
                  Net Payable
                </span>
                <b className="shrink-0 text-base sm:text-lg">
                  ₹23,87,000
                </b>
              </div>

            </div>

          </div>

        </div>

        {/* Employee Payroll Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200">

          {/* Table Header */}
          <div className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-5">

            <div>
              <h2 className="text-base font-bold sm:text-lg">
                Employee Payroll Details
              </h2>

              <p className="mt-1 text-[11px] text-gray-500 sm:text-xs">
                Employee-wise salary preparation overview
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
                placeholder="Search employee..."
                className="w-full rounded-lg border border-gray-300 py-2.5 pl-9 pr-3 text-xs outline-none transition focus:border-black sm:text-sm"
              />
            </div>

          </div>

          {/* Responsive Table */}
          <div className="w-full overflow-x-auto">

            <table className="w-full min-w-162.5 text-left">

              <thead className="bg-gray-100 text-[10px] uppercase text-gray-600 sm:text-xs">

                <tr>
                  <th className="px-3 py-3 sm:px-4 sm:py-4">Employee</th>
                  <th className="px-3 py-3 sm:px-4 sm:py-4">Department</th>
                  <th className="px-3 py-3 sm:px-4 sm:py-4">Gross Salary</th>
                  <th className="px-3 py-3 sm:px-4 sm:py-4">Net Salary</th>
                  <th className="px-3 py-3 sm:px-4 sm:py-4">Status</th>
                  <th className="px-3 py-3 sm:px-4 sm:py-4">Action</th>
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
                        {emp.gross}
                      </td>

                      <td className="px-3 py-3 text-xs font-semibold sm:px-4 sm:py-4 sm:text-sm">
                        {emp.net}
                      </td>

                      <td className="px-3 py-3 sm:px-4 sm:py-4">
                        <span className="inline-flex whitespace-nowrap rounded-full border border-gray-300 bg-gray-100 px-2.5 py-1 text-[10px] sm:text-xs">
                          {emp.status}
                        </span>
                      </td>

                      <td className="px-3 py-3 sm:px-4 sm:py-4">
                        <button
                          onClick={() => setSelectedEmployee(emp)}
                          title="View Details"
                          aria-label={`View ${emp.name} payroll details`}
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
                      colSpan="6"
                      className="px-4 py-8 text-center text-sm text-gray-500"
                    >
                      No employees found.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

      {/* Employee Payroll View Modal */}
      <EmployeePayrollViewModal
        isOpen={!!selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
        employee={selectedEmployee}
      />

    </div>
  );
};

export default PayRoll;
