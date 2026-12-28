import { Route } from 'react-router-dom'

import HrLayout from '../layout/HrLayout'

import Login from '../admin/pages/Login'
import HrDashboard from '../hr/pages/HrDashboard'

import AllEmployee from '../hr/pages/AllEmployee'
import AddEmployee from '../admin/pages/AddEmployee'
import EmployeeProfileHr from '../hr/pages/EmployProfileHr'
import DepartmentHr from '../hr/pages/DepartmentHr'
import DepartmentViewHr from '../hr/pages/DepartmentViewHr'
import ProtectedRoute from './protected.routes'
import PublicRoute from './PublicRoute'

import EditEmployee from '../hr/pages/EditEmployee'
import Attendance from '../hr/pages/Attendance'
import LeaveManagement from '../hr/pages/LeaveManagement'

import PayRoll from '../hr/pages/PayRoll'
import EmployeeSalary from '../hr/pages/EmployeeSalary'
import SalaryStructure from '../hr/pages/SalaryStructure'
import MonthlyPayroll from '../hr/pages/MonthlyPayroll'
import LOPOvertimeManagement from '../hr/pages/LOPOvertimeManagement'
import PayslipGenrateDistribute from '../hr/pages/PayslipGenrateDistribute'
import SalaryDisbursementTracking from '../hr/pages/SalaryDisbursementTracking'
import FinalSettlementProcessing from '../hr/pages/FinalSettlementProcessing'
import PayRollEmployeeReports from '../hr/pages/PayRollEmployeeReports'
import PayRollApprovalRequests from '../hr/pages/PayRollApprovalRequests'

import Reports from '../hr/pages/Reports'
import AttendanceRequests from '../hr/pages/AttendanceRequests'
import AttendanceDetails from '../hr/pages/AttendanceDetails'
import AddLeave from '../hr/pages/AddLeave'
import LeaveRequests from '../hr/pages/LeaveRequests'
import Holidays from '../hr/pages/Holidays'

// Employee pages, reused so HR can use them as a normal employee
import EmpDashboard from '../employee/pages/EmpDashboard'
import EmpProfile from '../employee/pages/EmpProfile'
import EmpSalary from '../employee/pages/EmpSalary'
import EmpAttendance from '../employee/pages/EmpAttendance'
import MyDashboard from '../hr/pages/MyDashboard'
import RegularizationRequests from '../hr/pages/RegularizationRequests'
import Regularization from '../employee/pages/Regularization'
import EmpLeaveReq from '../employee/pages/EmpLeaveReq'
import HolidayList from '../hr/pages/HolidayList'
import ReviseSalary from '../hr/pages/ReviseSalary'


const HrRoutes = (
  <Route path='hr'>
    {/* Public Login Route */}
    <Route element={<PublicRoute />}>
      <Route index element={<Login />} />
    </Route>

    {/* HR Protected Routes */}
    <Route element={<ProtectedRoute allowedRoles={['hr']} />}>
      <Route element={<HrLayout />}>
        {/* ---------- HR Panel ---------- */}

        <Route path='dashboard' element={<HrDashboard />} />

        <Route path='all-employees' element={<AllEmployee />} />

        <Route path='add-employee' element={<AddEmployee />} />

        <Route path='employees/:id' element={<EmployeeProfileHr />} />

        <Route path='departments' element={<DepartmentHr />} />

        <Route path='departments/:id' element={<DepartmentViewHr />} />

        <Route path='edit-employees/:id' element={<EditEmployee />} />

        <Route path='attendance' element={<Attendance />} />

        <Route path='attendance/:id' element={<AttendanceDetails />} />

        <Route path='attendance-requests' element={<AttendanceRequests />} />

        <Route
          path='regularization-requests'
          element={<RegularizationRequests />}
        />

        <Route path='all-holidays' element={<Holidays />} />

        <Route path='leave-management' element={<LeaveManagement />} />

        <Route path='add-leave' element={<AddLeave />} />

        <Route path='leave-requests' element={<LeaveRequests />} />

        <Route path='payroll' element={<PayRoll/>} />
        
        <Route path='employee-salary' element={<EmployeeSalary/>} />
        <Route path='salary-structure' element={<SalaryStructure />} />
        <Route path='monthly-payroll' element={<MonthlyPayroll />} />
        <Route path='lop-overtime' element={<LOPOvertimeManagement />} />
        <Route path='payslip-generation' element={<PayslipGenrateDistribute />} />
        <Route path='salary-disbursement' element={<SalaryDisbursementTracking />} />
        <Route path='final-settlement' element={<FinalSettlementProcessing />} />
        <Route path='payroll-report' element={<PayRollEmployeeReports />} />
        <Route path='payroll-requests' element={<PayRollApprovalRequests />} />

        <Route path='revise-salary' element={<ReviseSalary/>}/>
 
 
        <Route path='reports' element={<Reports />} />

        {/* ---------- My Space (HR as an employee) ---------- */}

        <Route path='my'>
          <Route path='dashboard' element={<MyDashboard />} />

          <Route path='profile' element={<EmpProfile />} />

          <Route path='attendance' element={<EmpAttendance />} />

          <Route path='regularization' element={<Regularization />} />

          <Route path='leave-requests' element={<EmpLeaveReq />} />

          <Route path='salary' element={<EmpSalary />} />

          <Route path='holiday-list' element={<HolidayList />} />
        </Route>
      </Route>
    </Route>
  </Route>
)

export default HrRoutes
