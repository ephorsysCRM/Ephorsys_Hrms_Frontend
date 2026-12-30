
import { useState } from "react";
import {
  Wallet,
  ShieldCheck,
  FileText,
  Clock,
  Plus,
  Eye,
  CalendarDays,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";

import TaxDeclarationModal from "../employeeModal/TaxDeclarationModal";
import ViewTaxDeclarationModal from "../employeeModal/ViewTaxDeclarationModal";
import Modal from "../../UI/Modal";

const MyTaxAndDeductions = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDeclaration, setSelectedDeclaration] = useState(null);

  const deductionSummary = {
    month: "December 2026",
    total: 3200,
    pf: 1800,
    professionalTax: 200,
    tds: 1200,
  };

  const deductionHistory = [
    {
      id: 1,
      month: "November 2026",
      pf: 1800,
      esi: 0,
      professionalTax: 200,
      tds: 1000,
      total: 3000,
    },
    {
      id: 2,
      month: "October 2026",
      pf: 1800,
      esi: 0,
      professionalTax: 200,
      tds: 900,
      total: 2900,
    },
    {
      id: 3,
      month: "September 2026",
      pf: 1800,
      esi: 0,
      professionalTax: 200,
      tds: 900,
      total: 2900,
    },
  ];

  const [declarations, setDeclarations] = useState([
    {
      id: 1,
      financialYear: "2026-27",
      declarationType: "Life Insurance Premium",
      amount: 25000,
      description: "Annual life insurance premium",
      documentName: "insurance_receipt.pdf",
      status: "Approved",
      submittedDate: "10 Dec 2026",
    },
    {
      id: 2,
      financialYear: "2026-27",
      declarationType: "ELSS Investment",
      amount: 30000,
      description: "Equity Linked Savings Scheme",
      documentName: "elss_proof.pdf",
      status: "Pending",
      submittedDate: "18 Dec 2026",
    },
    {
      id: 3,
      financialYear: "2026-27",
      declarationType: "Medical Insurance",
      amount: 15000,
      description: "Medical insurance premium",
      documentName: "medical_receipt.pdf",
      status: "Rejected",
      submittedDate: "20 Dec 2026",
    },
  ]);

  // Add the employee's new declaration to the table.
  const handleSubmitDeclaration = (formData) => {
    const newDeclaration = {
      id: Date.now(),
      financialYear: formData.financialYear,
      declarationType: formData.declarationType,
      amount: Number(formData.amount),
      description: formData.description,
      documentName: formData.document?.name || "No document uploaded",
      status: "Pending",
      submittedDate: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };

    setDeclarations((previous) => [
      newDeclaration,
      ...previous,
    ]);

    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      {/* Page Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            My Tax & Deduction Details
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            View your salary deductions and manage your tax declarations.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
        >
          <Plus size={18} />
          Submit Declaration
        </button>
      </div>

      {/* Current Month Summary */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Monthly Deductions"
          amount={deductionSummary.total}
          subtitle={deductionSummary.month}
          icon={Wallet}
        />

        <SummaryCard
          title="Provident Fund (PF)"
          amount={deductionSummary.pf}
          subtitle="Employee contribution"
          icon={ShieldCheck}
        />

        <SummaryCard
          title="Professional Tax"
          amount={deductionSummary.professionalTax}
          subtitle="Monthly deduction"
          icon={FileText}
        />

        <SummaryCard
          title="TDS"
          amount={deductionSummary.tds}
          subtitle="Tax deducted at source"
          icon={Clock}
        />
      </div>

      {/* Previous Deduction History */}
      <section className="mb-8 overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="border-b border-gray-200 p-5 sm:p-6">
          <h2 className="text-lg font-bold text-gray-900">
            Previous Deduction History
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            View your salary deductions from previous months.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                <th className="px-6 py-4">Salary Month</th>
                <th className="px-6 py-4">PF</th>
                <th className="px-6 py-4">ESI</th>
                <th className="px-6 py-4">Professional Tax</th>
                <th className="px-6 py-4">TDS</th>
                <th className="px-6 py-4">Total</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {deductionHistory.map((item) => (
                <tr
                  key={item.id}
                  className="text-sm text-gray-700 transition hover:bg-gray-50"
                >
                  <td className="whitespace-nowrap px-6 py-4 font-semibold text-gray-900">
                    <div className="flex items-center gap-2">
                      <CalendarDays size={16} className="text-gray-400" />
                      {item.month}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    ₹{item.pf.toLocaleString("en-IN")}
                  </td>

                  <td className="px-6 py-4">
                    ₹{item.esi.toLocaleString("en-IN")}
                  </td>

                  <td className="px-6 py-4">
                    ₹{item.professionalTax.toLocaleString("en-IN")}
                  </td>

                  <td className="px-6 py-4">
                    ₹{item.tds.toLocaleString("en-IN")}
                  </td>

                  <td className="px-6 py-4 font-bold text-gray-900">
                    ₹{item.total.toLocaleString("en-IN")}
                  </td>
                </tr>
              ))}

              {deductionHistory.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-6 py-10 text-center text-sm text-gray-500"
                  >
                    No previous deduction records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Tax & Investment Declarations */}
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="border-b border-gray-200 p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-gray-100 p-3">
              <FileText size={21} className="text-gray-700" />
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Tax & Investment Declarations
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Track your submitted declarations and HR verification status.
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                <th className="px-6 py-4">Declaration Type</th>
                <th className="px-6 py-4">Financial Year</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Document</th>
                <th className="px-6 py-4">Submitted Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {declarations.map((item) => (
                <tr
                  key={item.id}
                  className="text-sm text-gray-700 transition hover:bg-gray-50"
                >
                  <td className="px-6 py-4">
                    <p className="font-semibold text-gray-900">
                      {item.declarationType}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {item.description}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4">
                    {item.financialYear}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 font-semibold text-gray-900">
                    ₹{item.amount.toLocaleString("en-IN")}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <FileText size={16} />
                      <span className="max-w-[150px] truncate">
                        {item.documentName}
                      </span>
                    </div>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4">
                    {item.submittedDate}
                  </td>

                  <td className="px-6 py-4">
                    <StatusBadge status={item.status} />
                  </td>

                  <td className="px-6 py-4 text-center">
                    <button
                      type="button"
                      title="View declaration"
                      onClick={() => setSelectedDeclaration(item)}
                      className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-black"
                    >
                      <Eye size={17} />
                    </button>
                  </td>
                </tr>
              ))}

              {declarations.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="px-6 py-12 text-center text-sm text-gray-500"
                  >
                    No tax declarations submitted yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-200 bg-gray-50 px-5 py-4 sm:px-6">
          <div className="flex items-start gap-2 text-sm text-gray-500">
            <AlertCircle size={17} className="mt-0.5 shrink-0" />

            <p>
              Submitted declarations and supporting documents are subject
              to HR/Admin verification.
            </p>
          </div>
        </div>
      </section>

      {/* Submit Declaration Modal */}
      <TaxDeclarationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmitDeclaration}
      />

      {/* View Declaration Modal */}
      <Modal
        isOpen={!!selectedDeclaration}
        onClose={() => setSelectedDeclaration(null)}
        title="Declaration Details"
        size="lg"
      >
        {selectedDeclaration && (
          <ViewTaxDeclarationModal
            declaration={selectedDeclaration}
          />
        )}
      </Modal>
    </div>
  );
};

// Reusable Summary Card
const SummaryCard = ({ title, amount, subtitle, icon: Icon }) => {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-gray-500">{title}</p>

        <div className="rounded-xl bg-gray-100 p-3">
          <Icon size={21} className="text-gray-700" />
        </div>
      </div>

      <h3 className="mt-5 text-2xl font-bold text-gray-900">
        ₹{amount.toLocaleString("en-IN")}
      </h3>

      <p className="mt-2 text-sm text-gray-500">{subtitle}</p>
    </div>
  );
};

// Declaration Status Badge
const StatusBadge = ({ status }) => {
  const styles = {
    Approved: "bg-green-50 text-green-700 border-green-200",
    Pending: "bg-yellow-50 text-yellow-700 border-yellow-200",
    Rejected: "bg-red-50 text-red-700 border-red-200",
  };

  const icons = {
    Approved: CheckCircle,
    Pending: Clock,
    Rejected: XCircle,
  };

  const Icon = icons[status] || AlertCircle;

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold ${
        styles[status] || "bg-gray-50 text-gray-600 border-gray-200"
      }`}
    >
      <Icon size={13} />
      {status}
    </span>
  );
};

export default MyTaxAndDeductions;
