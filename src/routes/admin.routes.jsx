import { Route } from 'react-router-dom'

import AdminLogin from '../admin/pages/Login'
import AdminDashboard from '../admin/pages/AdminDashboard'

import ProtectedRoute from './protected.routes'
import PublicRoute from './PublicRoute'
import AdminLayout from '../layout/AdminLayout'
import NotFound from '../NotFound'

import AllEmployee from '../admin/pages/AllEmployee'
import EmployeeProfile from '../admin/pages/EmployeeProfile'
import AddEmployee from '../admin/pages/AddEmployee'
import Department from '../admin/pages/Department'
import DepartmentView from '../admin/pages/DepartmentView'
import EditEmployee from '../admin/pages/EditEmployee'
import ManageHr from '../admin/pages/ManageHr'
import Attendance from '../admin/pages/Attendance'
import AttendanceDetails from '../admin/pages/AttendanceDetails'
import RegularizationRequests from '../admin/pages/RegularizationRequests'
import AddLeave from '../admin/pages/AddLeave'
import LeaveRequests from '../admin/pages/LeaveRequests'
import Holiday from '../admin/pages/Holiday'
import PayrollOverview from '../admin/pages/PayrollOverview'
import PayrollSalary from '../admin/pages/PayrollSalary'
import PayrollSalaryStructure from '../admin/pages/PayrollSalaryStructure'
import PayrollMonthly from '../admin/pages/PayrollMonthly'
import PayrollLopAndOvertime from '../admin/pages/PayrollLopAndOvertime'
import PayrollPayslip from '../admin/pages/PayrollPayslip'
import PayrollSalaryDistribution from '../admin/pages/PayrollSalaryDistribution'
import PayrollFullFinalSettlement from '../admin/pages/PayrollFullFinalSettlement'
import PayrollReport from '../admin/pages/PayrollReport'
import PayrollSettings from '../admin/pages/PayrollSettings'

const AdminRoutes = (
  <Route path='/'>
    {/* Public Login Route */}
    <Route element={<PublicRoute />}>
      <Route index element={<AdminLogin />} />
    </Route>

    {/* Admin Protected Routes */}
    <Route element={<ProtectedRoute allowedRoles={['super_admin', 'admin']} />}>
      <Route path='admin' element={<AdminLayout />}>
        <Route path='dashboard' element={<AdminDashboard />} />
        <Route path='manage-hr' element={<ManageHr />} />

        <Route path='all-employees' element={<AllEmployee />} />

        <Route path='add-employee' element={<AddEmployee />} />
        <Route path='attendance/:id' element={<AttendanceDetails />} />
        <Route path='employees/:id' element={<EmployeeProfile />} />
        <Route path='edit-employees/:id' element={<EditEmployee />} />

        <Route path='departments' element={<Department />} />
        <Route path='departments/:id' element={<DepartmentView />} />

        <Route path='attendance' element={<Attendance />} />

        <Route path='payroll' element={<PayrollOverview />} />
        <Route path='employee-salary' element={<PayrollSalary />} />
        <Route path='salary-structure' element={<PayrollSalaryStructure />} />
        <Route path='monthly-processing' element={<PayrollMonthly />} />
        <Route path='lop-overtime' element={<PayrollLopAndOvertime />} />
        <Route path='payroll-payslips' element={<PayrollPayslip />} />
        <Route path='payroll-disbursement' element={<PayrollSalaryDistribution />} />
        <Route path='full-final-settlement' element={<PayrollFullFinalSettlement />} />
        <Route path='payroll-reports' element={<PayrollReport />} />
        <Route path='payroll-settings' element={<PayrollSettings />} />

        <Route
          path='regularization-requests'
          element={<RegularizationRequests />}
        />

        <Route path='add-leaves' element={<AddLeave />} />
        <Route path='leave-requests' element={<LeaveRequests />} />
        <Route path='all-holidays' element={<Holiday />} />
      </Route>
    </Route>

    {/* 404 Route */}
    <Route path='*' element={<NotFound />} />
  </Route>
)

export default AdminRoutes
