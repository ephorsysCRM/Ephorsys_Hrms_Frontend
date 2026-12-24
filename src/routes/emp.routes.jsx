import { Route } from 'react-router-dom'

import Login from '../admin/pages/Login'
import EmpLayout from '../layout/EmpLayout'
import EmpDashboard from '../employee/pages/EmpDashboard'

import ProtectedRoute from './protected.routes'
import PublicRoute from './PublicRoute'

import EmpProfile from '../employee/pages/EmpProfile'
import EmpSalary from '../employee/pages/EmpSalary'
import EmpAttendance from '../employee/pages/EmpAttendance'
import Regularization from '../employee/pages/Regularization'
import EmpLeaveReq from '../employee/pages/EmpLeaveReq'
import Holidays from '../employee/pages/Holidays'
import Payroll from '../employee/pages/Payroll'
import PayrollMySalary from '../employee/pages/PayrollMySalary'
import PayrollSalarySlip from '../employee/pages/PayrollSalarySlip'
import PayrollLop from '../employee/pages/PayrollLop'
import PayrollBankDetails from '../employee/pages/PayrollBankDetails'
import PayrollTax from '../employee/pages/PayrollTax'
import PayrollReimbursement from '../employee/pages/PayrollReimbursement'
import PayrollFullFinalSettlement from '../admin/pages/PayrollFullFinalSettlement'

const EmpRoutes = (
  <Route path='employee'>
    {/* Public Login Route */}
    <Route element={<PublicRoute />}>
      <Route index element={<Login />} />
    </Route>

    {/* Employee Protected Routes */}
    <Route element={<ProtectedRoute allowedRoles={['employee']} />}>
      <Route element={<EmpLayout />}>
        <Route path='dashboard' element={<EmpDashboard />} />

        <Route path='profile' element={<EmpProfile />} />

        <Route path='leave-requests' element={<EmpLeaveReq />} />

        <Route path='salary' element={<EmpSalary />} />

        <Route path='attendance' element={<EmpAttendance />} />

        <Route path='holiday-list' element={<Holidays />} />

        <Route path='regularization' element={<Regularization />} />

        <Route path='payroll' element={<Payroll/>} />
        <Route path='salary-details' element={<PayrollMySalary/>} />
        <Route path='salary-slips' element={<PayrollSalarySlip/>} />
        <Route path='lop' element={<PayrollLop/>} />
        <Route path='bank-details' element={<PayrollBankDetails/>} />
        <Route path='tax-deductions' element={<PayrollTax/>} />
        <Route path='reimbursements' element={<PayrollReimbursement/>} />
        <Route path='final-settlement' element={<PayrollFullFinalSettlement/>} />

      </Route>
    </Route>
  </Route>
)

export default EmpRoutes
