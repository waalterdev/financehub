import IncomeIcon from '@mui/icons-material/TrendingUp'
import ExpenseIcon from '@mui/icons-material/TrendingDown'
import CardIcon from '@mui/icons-material/CreditCard'
import DashboardIcon from '@mui/icons-material/Dashboard'
import Dashboard from '../pages/Dashboard'
import Income from '../pages/Income'
import Expenses from '../pages/Expenses'
import Cards from '../pages/Cards'

export const navOptions = [
  {
    name: 'Dashboard',
    Icon: DashboardIcon,
    path: '/',
    page: Dashboard
  },
  {
    name: 'Receitas',
    Icon: IncomeIcon,
    path: '/incomes',
    page: Income
  },
  {
    name: 'Despesas',
    Icon: ExpenseIcon,
    path: '/expenses',
    page: Expenses
  },
  {
    name: 'Cartões',
    Icon: CardIcon,
    path: '/cards',
    page: Cards
  },
]