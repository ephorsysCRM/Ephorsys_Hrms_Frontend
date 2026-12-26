
import React from "react";
import {
  Users,
  Wallet,
  Banknote,
  Clock,
  TrendingUp,
  CalendarDays,
  ArrowUpRight,
  ArrowDownRight,
  FileText,
  CircleCheck,
  AlertCircle,
  MoreHorizontal
} from "lucide-react";

const PayRoll = () => {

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

  return (
    <div className="w-full min-h-screen bg-white p-5 md:p-8 text-black">

      {/* Header */}

      <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">

        <div>
          <p className="text-xs text-gray-500 mb-2">
            HR MANAGEMENT / PAYROLL
          </p>

          <h1 className="text-2xl font-bold">
            Payroll Dashboard
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Manage and monitor your monthly payroll activities.
          </p>
        </div>

        <div className="flex gap-3 items-center">

          <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm">
            <option>December 2026</option>
            <option>November 2026</option>
            <option>October 2026</option>
          </select>

          <button className="bg-black text-white px-5 py-2.5 rounded-lg text-sm hover:bg-gray-800">
            + Prepare Payroll
          </button>

        </div>
      </div>

      {/* Statistics */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

        {stats.map((item, index) => {

          const Icon = item.icon;

          return (
            <div
              key={index}
              className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition"
            >

              <div className="flex justify-between items-center">

                <p className="text-sm text-gray-500">
                  {item.title}
                </p>

                <div className="bg-gray-100 p-3 rounded-lg">
                  <Icon size={20} />
                </div>

              </div>

              <h2 className="text-2xl font-bold mt-5">
                {item.value}
              </h2>

              <p className="text-xs text-gray-500 mt-2">
                {item.change}
              </p>

            </div>
          );
        })}

      </div>

      {/* Payroll Progress */}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">

        <div className="xl:col-span-2 border border-gray-200 rounded-xl p-6">

          <div className="flex justify-between items-center mb-6">

            <div>
              <h2 className="font-bold text-lg">
                Payroll Processing
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                December 2026 payroll progress
              </p>
            </div>

            <span className="text-sm font-semibold">
              85%
            </span>

          </div>

          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className="bg-black h-2.5 rounded-full"
              style={{ width: "85%" }}
            />
          </div>

          <div className="grid grid-cols-3 gap-3 mt-6">

            <div>
              <h3 className="text-xl font-bold">124</h3>
              <p className="text-xs text-gray-500">Prepared</p>
            </div>

            <div>
              <h3 className="text-xl font-bold">08</h3>
              <p className="text-xs text-gray-500">Pending</p>
            </div>

            <div>
              <h3 className="text-xl font-bold">96</h3>
              <p className="text-xs text-gray-500">Verified</p>
            </div>

          </div>

        </div>

        {/* Quick Summary */}

        <div className="border border-gray-200 rounded-xl p-6">

          <h2 className="font-bold text-lg mb-5">
            Payroll Summary
          </h2>

          <div className="space-y-5">

            <div className="flex justify-between">
              <span className="text-sm text-gray-500">
                Total Earnings
              </span>
              <b>₹25,95,000</b>
            </div>

            <div className="flex justify-between">
              <span className="text-sm text-gray-500">
                Total Deductions
              </span>
              <b>₹2,08,000</b>
            </div>

            <div className="flex justify-between">
              <span className="text-sm text-gray-500">
                LOP Amount
              </span>
              <b>₹32,000</b>
            </div>

            <div className="border-t pt-4 flex justify-between">
              <span className="font-semibold">
                Net Payable
              </span>
              <b className="text-lg">
                ₹23,87,000
              </b>
            </div>

          </div>

        </div>

      </div>

      {/* Employee Payroll Table */}

      <div className="border border-gray-200 rounded-xl overflow-hidden">

        <div className="p-5 flex flex-col sm:flex-row justify-between gap-3">

          <div>
            <h2 className="font-bold text-lg">
              Employee Payroll Details
            </h2>

            <p className="text-xs text-gray-500 mt-1">
              Employee-wise salary preparation overview
            </p>
          </div>

          <input
            type="text"
            placeholder="Search employee..."
            className="border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:border-black"
          />

        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-gray-100 text-gray-600 text-xs uppercase">

              <tr>
                <th className="p-4">Employee</th>
                <th className="p-4">Department</th>
                <th className="p-4">Gross Salary</th>
                <th className="p-4">Net Salary</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>

            </thead>

            <tbody>

              {employees.map((emp) => (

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
                    {emp.gross}
                  </td>

                  <td className="p-4 text-sm font-semibold">
                    {emp.net}
                  </td>

                  <td className="p-4">

                    <span className="px-3 py-1 rounded-full text-xs bg-gray-100 border border-gray-300">
                      {emp.status}
                    </span>

                  </td>

                  <td className="p-4">

                    <button className="text-sm font-semibold hover:underline">
                      View
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default PayRoll;
