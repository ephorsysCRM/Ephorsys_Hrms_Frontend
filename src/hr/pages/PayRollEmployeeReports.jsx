
import { useState } from "react";
import {
  Search,
  Wallet,
  Users,
  CircleCheck,
  Clock,
  Download,
  FileText,
  TrendingUp,
  CalendarDays,
  Eye,
} from "lucide-react";

import EmployeeSalaryReportModal from "../hrModals/EmployeeSalaryReportModal";

const PayrollEmployeeReport = () => {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");
  const [month, setMonth] = useState("December");
  const [year, setYear] = useState("2026");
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
      net: 60600,
      status: "Paid",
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
      net: 50900,
      status: "Paid",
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
      net: 55000,
      status: "Pending",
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
      net: 72200,
      status: "Paid",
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
      net: 46400,
      status: "Pending",
    },
  ];

  const formatCurrency = (amount) =>
    "₹" + amount.toLocaleString("en-IN");

  const departments = [
    "All Departments",
    "Engineering",
    "HR",
    "Finance",
    "Operations",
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

  const totalPayroll = employees.reduce(
    (sum, emp) => sum + emp.net,
    0
  );

  const paidEmployees = employees.filter(
    (emp) => emp.status === "Paid"
  ).length;

  const pendingEmployees = employees.filter(
    (emp) => emp.status === "Pending"
  ).length;

  const paidAmount = employees
    .filter((emp) => emp.status === "Paid")
    .reduce((sum, emp) => sum + emp.net, 0);

  const pendingAmount = employees
    .filter((emp) => emp.status === "Pending")
    .reduce((sum, emp) => sum + emp.net, 0);

  const departmentSummary = departments
    .filter((dept) => dept !== "All Departments")
    .map((dept) => {
      const list = employees.filter(
        (emp) => emp.department === dept
      );

      return {
        name: dept,
        employees: list.length,
        amount: list.reduce((sum, emp) => sum + emp.net, 0),
      };
    });

  const handleExportCSV = () => {
    const headers = [
      "Employee ID",
      "Employee Name",
      "Department",
      "Designation",
      "Basic Salary",
      "HRA",
      "Allowance",
      "Deduction",
      "Net Salary",
      "Payment Status",
    ];

    const rows = filteredEmployees.map((emp) => [
      emp.id,
      emp.name,
      emp.department,
      emp.designation,
      emp.basic,
      emp.hra,
      emp.allowance,
      emp.deduction,
      emp.net,
      emp.status,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((value) => `"${value}"`).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `Payroll_Report_${month}_${year}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen w-full bg-white text-black p-5 md:p-8">

      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between gap-4 mb-8">
        <div>
          <p className="text-xs text-gray-500 mb-2">
            HR MANAGEMENT / PAYROLL / REPORTS
          </p>

          <h1 className="text-2xl font-bold">
            Payroll & Employee Reports
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Manage payroll records and view employee salary reports.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 border h-10 px-4 rounded-lg hover:bg-gray-50"
          >
            <Download size={15} />
            Export
          </button>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 border h-10 px-4 rounded-lg bg-black text-white hover:bg-gray-800"
          >
            <FileText size={15} />
            Print Report
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">

        <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3">
          <CalendarDays size={16} className="text-gray-500" />

          <select
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="py-2.5 text-sm outline-none bg-white"
          >
            {[
              "January",
              "February",
              "March",
              "April",
              "May",
              "June",
              "July",
              "August",
              "September",
              "October",
              "November",
              "December",
            ].map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2.5 text-sm bg-white outline-none"
        >
          <option value="2025">2025</option>
          <option value="2026">2026</option>
          <option value="2027">2027</option>
        </select>

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2.5 text-sm bg-white outline-none"
        >
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>

      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

        <div className="border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between">
            <p className="text-sm text-gray-500">
              Total Payroll
            </p>
            <Wallet size={20} />
          </div>

          <h2 className="text-2xl font-bold mt-4">
            {formatCurrency(totalPayroll)}
          </h2>

          <p className="text-xs text-gray-500 mt-1">
            Total net salary amount
          </p>
        </div>

        <div className="border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between">
            <p className="text-sm text-gray-500">
              Total Employees
            </p>
            <Users size={20} />
          </div>

          <h2 className="text-2xl font-bold mt-4">
            {employees.length}
          </h2>

          <p className="text-xs text-gray-500 mt-1">
            Employees in payroll register
          </p>
        </div>

        <div className="border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between">
            <p className="text-sm text-gray-500">
              Paid Employees
            </p>
            <CircleCheck size={20} />
          </div>

          <h2 className="text-2xl font-bold mt-4">
            {paidEmployees}
          </h2>

          <p className="text-xs text-gray-500 mt-1">
            {formatCurrency(paidAmount)} paid
          </p>
        </div>

        <div className="border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between">
            <p className="text-sm text-gray-500">
              Pending Payments
            </p>
            <Clock size={20} />
          </div>

          <h2 className="text-2xl font-bold mt-4">
            {pendingEmployees}
          </h2>

          <p className="text-xs text-gray-500 mt-1">
            {formatCurrency(pendingAmount)} pending
          </p>
        </div>

      </div>

      {/* Payroll Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">

        <div className="lg:col-span-2 border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between items-center mb-5">
            <div>
              <h2 className="font-bold">
                Payroll Payment Summary
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                Payment distribution for {month} {year}
              </p>
            </div>

            <TrendingUp size={20} />
          </div>

          <div className="grid grid-cols-2 gap-4">

            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-xs text-gray-500">
                Paid Amount
              </p>

              <h3 className="text-xl font-bold mt-2">
                {formatCurrency(paidAmount)}
              </h3>

              <p className="text-xs text-gray-500 mt-2">
                {paidEmployees} employees paid
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-xs text-gray-500">
                Pending Amount
              </p>

              <h3 className="text-xl font-bold mt-2">
                {formatCurrency(pendingAmount)}
              </h3>

              <p className="text-xs text-gray-500 mt-2">
                {pendingEmployees} employees pending
              </p>
            </div>

          </div>

          <div className="mt-5">
            <div className="flex justify-between text-xs mb-2">
              <span className="text-gray-500">
                Payment Completion
              </span>

              <span className="font-semibold">
                {Math.round(
                  (paidEmployees / employees.length) * 100
                )}%
              </span>
            </div>

            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-black rounded-full"
                style={{
                  width: `${
                    (paidEmployees / employees.length) * 100
                  }%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Department Summary */}
        <div className="border border-gray-200 rounded-xl p-5">
          <h2 className="font-bold">
            Department-wise Payroll
          </h2>

          <p className="text-xs text-gray-500 mt-1 mb-5">
            Salary distribution by department
          </p>

          <div className="space-y-4">
            {departmentSummary.map((dept) => (
              <div key={dept.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{dept.name}</span>

                  <span className="font-semibold">
                    {formatCurrency(dept.amount)}
                  </span>
                </div>

                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-black rounded-full"
                    style={{
                      width: `${
                        totalPayroll
                          ? (dept.amount / totalPayroll) * 100
                          : 0
                      }%`,
                    }}
                  />
                </div>

                <p className="text-xs text-gray-400 mt-1">
                  {dept.employees} employees
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Employee Payroll Table */}
      <div className="border border-gray-200 rounded-xl overflow-hidden">

        <div className="p-5 border-b border-gray-100">
          <div className="flex flex-col md:flex-row justify-between gap-4">

            <div>
              <h2 className="font-bold">
                Employee Payroll Report
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                Salary and payment details for each employee
              </p>
            </div>

            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-3 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search employee..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border border-gray-300 rounded-lg pl-9 pr-3 py-2.5 text-sm outline-none focus:border-black w-full md:w-64"
              />
            </div>

          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">

            <thead className="bg-gray-100 text-gray-600 text-xs uppercase">
              <tr>
                <th className="p-4">Employee</th>
                <th className="p-4">Department</th>
                <th className="p-4">Basic Salary</th>
                <th className="p-4">HRA</th>
                <th className="p-4">Allowance</th>
                <th className="p-4">Deduction</th>
                <th className="p-4">Net Salary</th>
                <th className="p-4">Payment Status</th>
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
                    <p className="text-sm font-semibold">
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
                    {formatCurrency(emp.hra)}
                  </td>

                  <td className="p-4 text-sm">
                    {formatCurrency(emp.allowance)}
                  </td>

                  <td className="p-4 text-sm">
                    {formatCurrency(emp.deduction)}
                  </td>

                  <td className="p-4 text-sm font-semibold">
                    {formatCurrency(emp.net)}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs border ${
                        emp.status === "Paid"
                          ? "bg-gray-100 border-gray-300 text-black"
                          : "bg-white border-gray-400 text-gray-700"
                      }`}
                    >
                      {emp.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() => setSelectedEmployee(emp)}
                      title="View Employee Report"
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
                    colSpan="9"
                    className="text-center p-8 text-gray-500"
                  >
                    No employee records found.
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

     <EmployeeSalaryReportModal
  isOpen={!!selectedEmployee}
  onClose={() => setSelectedEmployee(null)}
  employee={selectedEmployee}
  month={month}
  year={year}
  formatCurrency={formatCurrency}
/>

    </div>
  );
};

export default PayrollEmployeeReport;
