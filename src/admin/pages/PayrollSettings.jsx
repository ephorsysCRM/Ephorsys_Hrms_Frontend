
import { useState } from "react";
import {
  Settings,
  CalendarDays,
  Wallet,
  Calculator,
  ShieldCheck,
  FileText,
  Workflow,
  Lock,
  Plus,
  Pencil,
  Trash2,
  Save,
  Clock,
  CheckCircle2,
} from "lucide-react";

const initialComponents = [
  { id: 1, name: "Basic Salary", type: "Earning", calculation: "Fixed", value: "", enabled: true },
  { id: 2, name: "HRA", type: "Earning", calculation: "Percentage", value: "", enabled: true },
  { id: 3, name: "Conveyance Allowance", type: "Earning", calculation: "Fixed", value: "", enabled: true },
  { id: 4, name: "Special Allowance", type: "Earning", calculation: "Fixed", value: "", enabled: true },
  { id: 5, name: "Provident Fund", type: "Deduction", calculation: "Percentage", value: "", enabled: true },
  { id: 6, name: "ESI", type: "Deduction", calculation: "Percentage", value: "", enabled: true },
  { id: 7, name: "Professional Tax", type: "Deduction", calculation: "Fixed", value: "", enabled: true },
  { id: 8, name: "TDS", type: "Deduction", calculation: "Percentage", value: "", enabled: true },
];

const initialPermissions = [
  { role: "Admin", view: true, create: true, approve: true, lock: true, reopen: true },
  { role: "HR Manager", view: true, create: true, approve: false, lock: false, reopen: false },
  { role: "HR Executive", view: true, create: true, approve: false, lock: false, reopen: false },
  { role: "Finance", view: true, create: false, approve: true, lock: false, reopen: false },
];

const tabs = [
  { id: "cycle", label: "Payroll Cycle", icon: CalendarDays },
  { id: "components", label: "Components", icon: Wallet },
  { id: "calculation", label: "Calculation Rules", icon: Calculator },
  { id: "statutory", label: "Statutory Settings", icon: ShieldCheck },
  { id: "payslip", label: "Payslip", icon: FileText },
  { id: "workflow", label: "Approval Workflow", icon: Workflow },
  { id: "security", label: "Access & Security", icon: Lock },
];

function SectionHeading({ title, description }) {
  return (
    <div className="mb-5">
      <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      <p className="mt-1 text-sm text-gray-500">{description}</p>
    </div>
  );
}

function Field({ label, children, description }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>
      {children}
      {description && (
        <p className="mt-1.5 text-xs text-gray-500">{description}</p>
      )}
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none transition focus:border-black";

const selectClass = inputClass;

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 rounded-full transition ${
        checked ? "bg-black" : "bg-gray-300"
      }`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
          checked ? "left-6" : "left-1"
        }`}
      />
    </button>
  );
}

export default function PayrollSettings() {
  const [activeTab, setActiveTab] = useState("cycle");

  const [cycleSettings, setCycleSettings] = useState({
    cycleType: "Monthly",
    startDay: "1",
    endDay: "Last day of month",
    paymentDate: "5",
    attendanceCutoff: "Last day of month",
    workingDays: "",
    weekOff: "Sunday",
    timezone: "Asia/Kolkata",
  });

  const [components, setComponents] = useState(initialComponents);

  const [calculationSettings, setCalculationSettings] = useState({
    salaryBasis: "Working Days",
    lopCalculation: "Daily Salary × LOP Days",
    overtimeCalculation: "Configured Overtime Rate",
    rounding: "Nearest Rupee",
    decimalPlaces: "2",
    includePaidLeave: true,
    includeHolidays: true,
    autoCalculate: false,
  });

  const [statutorySettings, setStatutorySettings] = useState({
    pfEnabled: true,
    esiEnabled: true,
    ptEnabled: true,
    tdsEnabled: true,
    pfRate: "",
    esiRate: "",
    ptAmount: "",
    tdsRate: "",
    effectiveDate: "",
  });

  const [payslipSettings, setPayslipSettings] = useState({
    showCompanyLogo: true,
    showEmployeeDetails: true,
    showAttendance: true,
    showBankDetails: false,
    showEarnings: true,
    showDeductions: true,
    showEmployerContributions: true,
    showNetSalaryWords: true,
    showYtd: true,
    payslipPrefix: "PAY",
    distribution: "After Payroll Approval",
  });

  const [workflowSettings, setWorkflowSettings] = useState({
    requireHRReview: true,
    requireAdminApproval: true,
    requireFinanceApproval: false,
    generatePayslipAfterApproval: true,
    allowRecalculation: false,
    requireReopenReason: true,
    allowEditAfterLock: false,
  });

  const [permissions, setPermissions] = useState(initialPermissions);

  const [componentForm, setComponentForm] = useState({
    name: "",
    type: "Earning",
    calculation: "Fixed",
    value: "",
  });

  const [editingComponent, setEditingComponent] = useState(null);
  const [showComponentForm, setShowComponentForm] = useState(false);

  const [savedMessage, setSavedMessage] = useState("");

  const updateSetting = (setter, key, value) => {
    setter((previous) => ({ ...previous, [key]: value }));
  };

  const handleComponentSubmit = (e) => {
    e.preventDefault();

    if (!componentForm.name.trim()) {
      alert("Please enter a component name.");
      return;
    }

    if (editingComponent) {
      setComponents((previous) =>
        previous.map((item) =>
          item.id === editingComponent.id
            ? { ...item, ...componentForm }
            : item
        )
      );
    } else {
      setComponents((previous) => [
        ...previous,
        {
          id: Date.now(),
          ...componentForm,
          enabled: true,
        },
      ]);
    }

    setComponentForm({
      name: "",
      type: "Earning",
      calculation: "Fixed",
      value: "",
    });
    setEditingComponent(null);
    setShowComponentForm(false);
  };

  const editComponent = (item) => {
    setEditingComponent(item);
    setComponentForm({
      name: item.name,
      type: item.type,
      calculation: item.calculation,
      value: item.value,
    });
    setShowComponentForm(true);
  };

  const deleteComponent = (id) => {
    if (!window.confirm("Delete this salary component?")) return;
    setComponents((previous) => previous.filter((item) => item.id !== id));
  };

  const toggleComponent = (id) => {
    setComponents((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    );
  };

  const updatePermission = (role, field, value) => {
    setPermissions((previous) =>
      previous.map((item) =>
        item.role === role ? { ...item, [field]: value } : item
      )
    );
  };

  const handleSave = () => {
    // This currently updates the page's frontend state only.
    // Connect this handler to the backend settings API when available.
    setSavedMessage(
      "Your changes are currently reflected in this page. Backend saving is not connected yet."
    );
    window.setTimeout(() => setSavedMessage(""), 5000);
  };

  const renderCycleSettings = () => (
    <div>
      <SectionHeading
        title="Payroll Cycle Configuration"
        description="Configure your company's payroll period, payment date and attendance cutoff."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Field label="Payroll Cycle">
          <select
            className={selectClass}
            value={cycleSettings.cycleType}
            onChange={(e) =>
              updateSetting(setCycleSettings, "cycleType", e.target.value)
            }
          >
            <option>Monthly</option>
            <option>Weekly</option>
            <option>Bi-weekly</option>
          </select>
        </Field>

        <Field label="Payroll Start Day">
          <select
            className={selectClass}
            value={cycleSettings.startDay}
            onChange={(e) =>
              updateSetting(setCycleSettings, "startDay", e.target.value)
            }
          >
            {Array.from({ length: 28 }, (_, i) => (
              <option key={i + 1} value={String(i + 1)}>
                {i + 1}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Payroll End Day">
          <select
            className={selectClass}
            value={cycleSettings.endDay}
            onChange={(e) =>
              updateSetting(setCycleSettings, "endDay", e.target.value)
            }
          >
            <option>Last day of month</option>
            {Array.from({ length: 28 }, (_, i) => (
              <option key={i + 1} value={String(i + 1)}>
                {i + 1}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Salary Payment Day">
          <select
            className={selectClass}
            value={cycleSettings.paymentDate}
            onChange={(e) =>
              updateSetting(setCycleSettings, "paymentDate", e.target.value)
            }
          >
            {Array.from({ length: 28 }, (_, i) => (
              <option key={i + 1} value={String(i + 1)}>
                {i + 1}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Attendance Cutoff">
          <select
            className={selectClass}
            value={cycleSettings.attendanceCutoff}
            onChange={(e) =>
              updateSetting(
                setCycleSettings,
                "attendanceCutoff",
                e.target.value
              )
            }
          >
            <option>Last day of month</option>
            <option>25th of month</option>
            <option>26th of month</option>
            <option>27th of month</option>
            <option>28th of month</option>
          </select>
        </Field>

        <Field
          label="Working Days Per Month"
          description="Leave blank if working days should be calculated from the company calendar."
        >
          <input
            type="number"
            min="1"
            max="31"
            placeholder="Enter working days"
            className={inputClass}
            value={cycleSettings.workingDays}
            onChange={(e) =>
              updateSetting(setCycleSettings, "workingDays", e.target.value)
            }
          />
        </Field>

        <Field label="Weekly Off">
          <select
            className={selectClass}
            value={cycleSettings.weekOff}
            onChange={(e) =>
              updateSetting(setCycleSettings, "weekOff", e.target.value)
            }
          >
            {["Sunday", "Saturday", "Friday", "Saturday & Sunday"].map(
              (day) => (
                <option key={day}>{day}</option>
              )
            )}
          </select>
        </Field>

        <Field label="Payroll Timezone">
          <select
            className={selectClass}
            value={cycleSettings.timezone}
            onChange={(e) =>
              updateSetting(setCycleSettings, "timezone", e.target.value)
            }
          >
            <option value="Asia/Kolkata">India Standard Time (IST)</option>
            <option value="UTC">UTC</option>
          </select>
        </Field>
      </div>
    </div>
  );

  const renderComponents = () => (
    <div>
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <SectionHeading
          title="Salary Components"
          description="Manage the earning and deduction components used in salary calculations."
        />

        <button
          onClick={() => {
            setEditingComponent(null);
            setComponentForm({
              name: "",
              type: "Earning",
              calculation: "Fixed",
              value: "",
            });
            setShowComponentForm(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
        >
          <Plus size={17} />
          Add Component
        </button>
      </div>

      {showComponentForm && (
        <form
          onSubmit={handleComponentSubmit}
          className="mb-6 rounded-xl border border-gray-200 bg-gray-50 p-5"
        >
          <h3 className="mb-4 font-semibold text-gray-900">
            {editingComponent ? "Edit Component" : "New Salary Component"}
          </h3>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Field label="Component Name">
              <input
                className={inputClass}
                placeholder="Enter component name"
                value={componentForm.name}
                onChange={(e) =>
                  updateSetting(setComponentForm, "name", e.target.value)
                }
              />
            </Field>

            <Field label="Component Type">
              <select
                className={selectClass}
                value={componentForm.type}
                onChange={(e) =>
                  updateSetting(setComponentForm, "type", e.target.value)
                }
              >
                <option>Earning</option>
                <option>Deduction</option>
                <option>Employer Contribution</option>
              </select>
            </Field>

            <Field label="Calculation Type">
              <select
                className={selectClass}
                value={componentForm.calculation}
                onChange={(e) =>
                  updateSetting(
                    setComponentForm,
                    "calculation",
                    e.target.value
                  )
                }
              >
                <option>Fixed</option>
                <option>Percentage</option>
                <option>Formula</option>
              </select>
            </Field>

            <Field label="Value / Rate">
              <input
                className={inputClass}
                placeholder="Enter configured value or rate"
                value={componentForm.value}
                onChange={(e) =>
                  updateSetting(setComponentForm, "value", e.target.value)
                }
              />
            </Field>
          </div>

          <div className="mt-5 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowComponentForm(false)}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700"
            >
              Cancel
            </button>
            <button type="submit" className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white">
              {editingComponent ? "Update Component" : "Add Component"}
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-5 py-4 font-medium">Component</th>
              <th className="px-4 py-4 font-medium">Type</th>
              <th className="px-4 py-4 font-medium">Calculation</th>
              <th className="px-4 py-4 font-medium">Value / Rate</th>
              <th className="px-4 py-4 font-medium">Status</th>
              <th className="px-4 py-4 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {components.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-5 py-4 font-medium text-gray-900">
                  {item.name}
                </td>
                <td className="px-4 py-4 text-gray-600">{item.type}</td>
                <td className="px-4 py-4 text-gray-600">{item.calculation}</td>
                <td className="px-4 py-4 text-gray-600">
                  {item.value || "Not configured"}
                </td>
                <td className="px-4 py-4">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    item.enabled
                      ? "bg-green-50 text-green-700"
                      : "bg-gray-100 text-gray-500"
                  }`}>
                    {item.enabled ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => toggleComponent(item.id)}
                      className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                      title="Toggle status"
                    >
                      <Toggle
                        checked={item.enabled}
                        onChange={() => toggleComponent(item.id)}
                      />
                    </button>
                    <button
                      onClick={() => editComponent(item)}
                      className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                      title="Edit"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => deleteComponent(item.id)}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {components.length === 0 && (
              <tr>
                <td colSpan="6" className="px-5 py-10 text-center text-gray-500">
                  No salary components configured.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderCalculation = () => (
    <div>
      <SectionHeading
        title="Salary Calculation Rules"
        description="Define how salary, LOP, overtime and rounding should be calculated."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Field label="Salary Calculation Basis">
          <select
            className={selectClass}
            value={calculationSettings.salaryBasis}
            onChange={(e) =>
              updateSetting(setCalculationSettings, "salaryBasis", e.target.value)
            }
          >
            <option>Working Days</option>
            <option>Calendar Days</option>
            <option>Fixed Monthly Salary</option>
          </select>
        </Field>

        <Field label="LOP Calculation Rule">
          <select
            className={selectClass}
            value={calculationSettings.lopCalculation}
            onChange={(e) =>
              updateSetting(setCalculationSettings, "lopCalculation", e.target.value)
            }
          >
            <option>Daily Salary × LOP Days</option>
            <option>Basic Salary Based</option>
            <option>Configured Payroll Formula</option>
          </select>
        </Field>

        <Field label="Overtime Calculation">
          <select
            className={selectClass}
            value={calculationSettings.overtimeCalculation}
            onChange={(e) =>
              updateSetting(setCalculationSettings, "overtimeCalculation", e.target.value)
            }
          >
            <option>Configured Overtime Rate</option>
            <option>Basic Salary Based</option>
            <option>Configured Payroll Formula</option>
          </select>
        </Field>

        <Field label="Rounding Method">
          <select
            className={selectClass}
            value={calculationSettings.rounding}
            onChange={(e) =>
              updateSetting(setCalculationSettings, "rounding", e.target.value)
            }
          >
            <option>Nearest Rupee</option>
            <option>Round Up</option>
            <option>Round Down</option>
            <option>No Rounding</option>
          </select>
        </Field>

        <Field label="Decimal Places">
          <select
            className={selectClass}
            value={calculationSettings.decimalPlaces}
            onChange={(e) =>
              updateSetting(setCalculationSettings, "decimalPlaces", e.target.value)
            }
          >
            <option value="0">0</option>
            <option value="2">2</option>
            <option value="3">3</option>
          </select>
        </Field>
      </div>

      <div className="mt-7 space-y-4">
        {[
          ["includePaidLeave", "Include approved paid leave", "Approved paid leave should count as paid days."],
          ["includeHolidays", "Consider company holidays", "Use the existing company holiday calendar."],
          ["autoCalculate", "Automatic payroll calculation", "Automatically calculate payroll when eligible data is available."],
        ].map(([key, label, description]) => (
          <div key={key} className="flex items-center justify-between gap-4 border-b border-gray-100 pb-4">
            <div>
              <p className="text-sm font-medium text-gray-800">{label}</p>
              <p className="mt-1 text-xs text-gray-500">{description}</p>
            </div>
            <Toggle
              checked={calculationSettings[key]}
              onChange={(value) => updateSetting(setCalculationSettings, key, value)}
            />
          </div>
        ))}
      </div>
    </div>
  );

  const renderStatutory = () => (
    <div>
      <SectionHeading
        title="Statutory Configuration"
        description="Configure applicable statutory deductions and their effective dates. Use rates verified for your company and applicable regulations."
      />

      <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        Statutory rates are intentionally left blank. Enter the applicable approved rates and rules rather than relying on hardcoded assumptions.
      </div>

      <div className="space-y-5">
        {[
          { key: "pfEnabled", label: "Provident Fund (PF)", rateKey: "pfRate", rateLabel: "PF Rate (%)" },
          { key: "esiEnabled", label: "Employee State Insurance (ESI)", rateKey: "esiRate", rateLabel: "ESI Rate (%)" },
          { key: "ptEnabled", label: "Professional Tax (PT)", rateKey: "ptAmount", rateLabel: "Configured PT Amount (₹)" },
          { key: "tdsEnabled", label: "Tax Deducted at Source (TDS)", rateKey: "tdsRate", rateLabel: "Configured TDS Rate (%)" },
        ].map((item) => (
          <div key={item.key} className="rounded-xl border border-gray-200 p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">{item.label}</h3>
                <p className="mt-1 text-xs text-gray-500">Enable or disable this deduction for applicable payroll calculations.</p>
              </div>
              <Toggle
                checked={statutorySettings[item.key]}
                onChange={(value) => updateSetting(setStatutorySettings, item.key, value)}
              />
            </div>
            {statutorySettings[item.key] && (
              <Field label={item.rateLabel}>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Enter applicable value"
                  className={inputClass}
                  value={statutorySettings[item.rateKey]}
                  onChange={(e) => updateSetting(setStatutorySettings, item.rateKey, e.target.value)}
                />
              </Field>
            )}
          </div>
        ))}

        <Field label="Effective From">
          <input
            type="date"
            className={inputClass}
            value={statutorySettings.effectiveDate}
            onChange={(e) => updateSetting(setStatutorySettings, "effectiveDate", e.target.value)}
          />
        </Field>
      </div>
    </div>
  );

  const renderPayslip = () => (
    <div>
      <SectionHeading
        title="Payslip Configuration"
        description="Choose which information should appear on generated employee payslips."
      />

      <div className="mb-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        <Field label="Payslip Number Prefix">
          <input
            className={inputClass}
            value={payslipSettings.payslipPrefix}
            onChange={(e) => updateSetting(setPayslipSettings, "payslipPrefix", e.target.value)}
          />
        </Field>

        <Field label="Payslip Distribution">
          <select
            className={selectClass}
            value={payslipSettings.distribution}
            onChange={(e) => updateSetting(setPayslipSettings, "distribution", e.target.value)}
          >
            <option>After Payroll Approval</option>
            <option>After Payroll Lock</option>
            <option>Manual Distribution</option>
          </select>
        </Field>
      </div>

      <div className="space-y-4">
        {[
          ["showCompanyLogo", "Company logo and details"],
          ["showEmployeeDetails", "Employee information"],
          ["showAttendance", "Attendance and paid days"],
          ["showBankDetails", "Bank account details"],
          ["showEarnings", "Itemized earnings"],
          ["showDeductions", "Itemized deductions"],
          ["showEmployerContributions", "Employer contributions"],
          ["showNetSalaryWords", "Net salary in words"],
          ["showYtd", "Year-to-date totals"],
        ].map(([key, label]) => (
          <div key={key} className="flex items-center justify-between border-b border-gray-100 pb-4">
            <span className="text-sm font-medium text-gray-700">{label}</span>
            <Toggle
              checked={payslipSettings[key]}
              onChange={(value) => updateSetting(setPayslipSettings, key, value)}
            />
          </div>
        ))}
      </div>
    </div>
  );

  const renderWorkflow = () => (
    <div>
      <SectionHeading
        title="Payroll Approval Workflow"
        description="Define the review, approval and payroll finalization process."
      />

      <div className="mb-6 rounded-xl border border-gray-200 p-5">
        <div className="space-y-5">
          {[
            ["requireHRReview", "HR Review", "HR verifies attendance, leave, LOP and overtime inputs."],
            ["requireAdminApproval", "Admin Approval", "Admin reviews and approves the prepared payroll."],
            ["requireFinanceApproval", "Finance Approval", "Finance provides an additional approval when required."],
            ["generatePayslipAfterApproval", "Generate Payslips After Approval", "Payslips can be generated after the required approval."],
          ].map(([key, label, description]) => (
            <div key={key} className="flex items-center justify-between gap-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0">
              <div>
                <p className="text-sm font-medium text-gray-800">{label}</p>
                <p className="mt-1 text-xs text-gray-500">{description}</p>
              </div>
              <Toggle
                checked={workflowSettings[key]}
                onChange={(value) => updateSetting(setWorkflowSettings, key, value)}
              />
            </div>
          ))}
        </div>
      </div>

      <SectionHeading
        title="Payroll Lock & Reopen Rules"
        description="Control changes to finalized payroll records."
      />

      <div className="space-y-5 rounded-xl border border-gray-200 p-5">
        {[
          ["allowRecalculation", "Allow payroll recalculation", "Allow recalculation when the payroll run is not locked."],
          ["requireReopenReason", "Require reason when reopening", "An authorized user must provide a reason for reopening payroll."],
          ["allowEditAfterLock", "Allow editing after lock", "Restrict this permission to authorized roles only."],
        ].map(([key, label, description]) => (
          <div key={key} className="flex items-center justify-between gap-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0">
            <div>
              <p className="text-sm font-medium text-gray-800">{label}</p>
              <p className="mt-1 text-xs text-gray-500">{description}</p>
            </div>
            <Toggle
              checked={workflowSettings[key]}
              onChange={(value) => updateSetting(setWorkflowSettings, key, value)}
            />
          </div>
        ))}
      </div>
    </div>
  );

  const renderSecurity = () => (
    <div>
      <SectionHeading
        title="Role-Based Permissions"
        description="Configure which roles can view, prepare, approve, lock and reopen payroll."
      />

      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-5 py-4 font-medium">Role</th>
              <th className="px-4 py-4 text-center font-medium">View</th>
              <th className="px-4 py-4 text-center font-medium">Create</th>
              <th className="px-4 py-4 text-center font-medium">Approve</th>
              <th className="px-4 py-4 text-center font-medium">Lock</th>
              <th className="px-4 py-4 text-center font-medium">Reopen</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {permissions.map((item) => (
              <tr key={item.role}>
                <td className="px-5 py-4 font-medium text-gray-900">{item.role}</td>
                {["view", "create", "approve", "lock", "reopen"].map((field) => (
                  <td key={field} className="px-4 py-4 text-center">
                    <input
                      type="checkbox"
                      checked={item[field]}
                      onChange={(e) => updatePermission(item.role, field, e.target.checked)}
                      className="h-4 w-4 cursor-pointer accent-black"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        These permissions are a configuration interface only. Enforce every permission in the backend as well; frontend controls alone do not secure payroll data.
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "cycle":
        return renderCycleSettings();
      case "components":
        return renderComponents();
      case "calculation":
        return renderCalculation();
      case "statutory":
        return renderStatutory();
      case "payslip":
        return renderPayslip();
      case "workflow":
        return renderWorkflow();
      case "security":
        return renderSecurity();
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-7">
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
            <span>Payroll Management</span>
            <span>/</span>
            <span className="text-gray-900">Settings</span>
          </div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Payroll Settings
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Configure payroll cycles, salary rules, approvals and access permissions.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
        >
          <Save size={17} />
          Save Settings
        </button>
      </div>

      {savedMessage && (
        <div className="mb-5 flex items-start gap-2 rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-800">
          <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
          {savedMessage}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[250px_minmax(0,1fr)]">
        <aside className="h-fit rounded-xl border border-gray-200 bg-white p-3">
          <div className="mb-3 flex items-center gap-2 px-3 py-2">
            <Settings size={18} className="text-gray-700" />
            <span className="text-sm font-semibold text-gray-900">
              Configuration
            </span>
          </div>

          <div className="flex gap-1 overflow-x-auto xl:flex-col">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition xl:w-full ${
                    active
                      ? "bg-black text-white"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  }`}
                >
                  <Icon size={17} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </aside>

        <main className="min-w-0 rounded-xl border border-gray-200 bg-white p-5 md:p-7">
          {renderContent()}

          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-gray-200 pt-5 sm:flex-row sm:items-center">
            <p className="text-xs text-gray-500">
              Review your configuration before applying changes.
            </p>
            <button
              onClick={handleSave}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
            >
              <Save size={16} />
              Save Settings
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
