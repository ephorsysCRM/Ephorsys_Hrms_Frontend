import {
  LayoutDashboard,
  IndianRupee,
  FileText,
  CalendarDays,
  Landmark,
  Receipt,
  HandCoins,
  BriefcaseBusiness,
  ArrowUpRight,
  Wallet,
  Clock,
  CheckCircle2,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const Payroll = () => {
  const navigate = useNavigate();

  // Payroll dashboard sections
  const payrollModules = [
    {
      title: "My Salary Details",
      description: "View your salary structure and monthly earnings.",
      icon: IndianRupee,
      path: "/payroll/my-salary-details",
    },
    {
      title: "My Salary Slips",
      description: "View and download your monthly salary slips.",
      icon: FileText,
      path: "/payroll/my-salary-slips",
    },
    {
      title: "My LOP",
      description: "Check your loss of pay and attendance deductions.",
      icon: CalendarDays,
      path: "/payroll/my-lop",
    },
    {
      title: "My Bank Details",
      description: "View and manage your registered bank information.",
      icon: Landmark,
      path: "/payroll/my-bank-details",
    },
    {
      title: "My Tax & Deduction Details",
      description: "View tax information, PF, TDS and other deductions.",
      icon: Receipt,
      path: "/payroll/my-tax-deduction-details",
    },
    {
      title: "My Reimbursement Requests",
      description: "Submit and track your reimbursement requests.",
      icon: HandCoins,
      path: "/payroll/my-reimbursement-requests",
    },
    {
      title: "My Full & Final Settlement",
      description: "View your full and final settlement information.",
      icon: BriefcaseBusiness,
      path: "/payroll/my-full-final-settlement",
    },
  ];

  const salaryOverview = [
    {
      title: "Monthly Gross Salary",
      amount: "₹45,000",
      icon: Wallet,
    },
    {
      title: "Total Deductions",
      amount: "₹5,000",
      icon: Receipt,
    },
    {
      title: "Net Salary",
      amount: "₹40,000",
      icon: IndianRupee,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-3 py-4 sm:px-5 sm:py-6 lg:px-7 lg:py-7">
      <div className="mx-auto max-w-7xl space-y-5 sm:space-y-6">

        {/* Header */}
        <div>
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-gray-900 p-2">
              <LayoutDashboard size={20} className="text-white" />
            </div>

            <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              My Payroll Dashboard
            </h1>
          </div>

          <p className="mt-2 text-xs text-gray-500 sm:text-sm">
            Manage your salary, payslips, bank details, taxes and
            reimbursement requests from one place.
          </p>
        </div>

        {/* Employee Welcome Section */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs text-gray-500">
                Welcome to your payroll portal
              </p>

              <h2 className="mt-1 text-lg font-semibold text-gray-900">
                Rahul Sharma
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Employee ID: EMP001 | HR Executive
              </p>
            </div>

            <div className="flex w-fit items-center gap-2 rounded-lg bg-gray-100 px-3 py-2">
              <CheckCircle2 size={16} className="text-gray-700" />
              <span className="text-xs font-medium text-gray-700">
                Employee Active
              </span>
            </div>
          </div>
        </div>

        {/* Salary Overview */}
        <div>
          <h2 className="mb-3 text-sm font-semibold text-gray-900 sm:text-base">
            Salary Overview
          </h2>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {salaryOverview.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-gray-500 sm:text-sm">
                      {item.title}
                    </p>

                    <div className="rounded-lg bg-gray-100 p-2">
                      <Icon size={18} className="text-gray-700" />
                    </div>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold text-gray-900 sm:text-2xl">
                    {item.amount}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>

        {/* Payroll Services */}
        <div>
          <div className="mb-3">
            <h2 className="text-sm font-semibold text-gray-900 sm:text-base">
              Payroll Services
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Select a section to view your payroll information.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {payrollModules.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.title}
                  onClick={() => navigate(item.path)}
                  className="group flex w-full items-start gap-4 rounded-xl border border-gray-200 bg-white p-4 text-left transition hover:border-gray-400 hover:bg-gray-50 sm:p-5"
                >
                  <div className="shrink-0 rounded-lg bg-gray-100 p-3 transition group-hover:bg-gray-200">
                    <Icon size={21} className="text-gray-800" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-gray-900">
                        {item.title}
                      </h3>

                      <ArrowUpRight
                        size={17}
                        className="shrink-0 text-gray-400 transition group-hover:text-gray-900"
                      />
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-gray-500">
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Payroll Information */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-gray-100 p-2">
              <Clock size={19} className="text-gray-700" />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900">
                Payroll Information
              </h3>

              <p className="mt-1 text-xs leading-relaxed text-gray-500">
                You can view your salary details, monthly payslips,
                attendance-related deductions, bank information, tax
                details, reimbursement requests and full & final
                settlement information through the Payroll Services
                section.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Payroll;