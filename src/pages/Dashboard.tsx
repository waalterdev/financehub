import { AddCard, TrendingUp, TrendingDown } from "@mui/icons-material"
import StatusBar from "../components/StatusBar"
import IncomeByCategory from "../components/IncomeByCategory";

function Dashboard() {
  return (
    <>
      {/* Header */}
      <div className="header bg-zinc-900 p-8 rounded-b-4xl flex flex-col justify-center items-center text-white border-b border-brand-glass backdrop-blur-md">
        <div className="flex flex-col mb-8 text-center">
          <h1 className="text-white/50 text-sm select-none">Saldo atual</h1>
          <span className="text-white font-bold text-3xl md:text-4xl">R$100.000,00</span>
          <span className="text-white/40 text-xs select-none mt-1">Atualizado em 05/04/2026</span>
        </div>
        <StatusBar />
      </div>

      { /* Navigation */ }
      <div className="w-full flex flex-row p-4 gap-3">
        <button className="flex flex-col justify-center items-center bg-zinc-900 flex-1 h-22 rounded-2xl cursor-pointer text-white/50 font-semibold transition hover:bg-money-green hover:text-brand-dark">
          <TrendingUp />
          <span>Nova Receita</span>
        </button>
        <button className="flex flex-col justify-center items-center bg-zinc-900 flex-1 h-22 rounded-2xl cursor-pointer text-white/50 font-semibold transition hover:bg-money-red hover:text-brand-dark">
          <TrendingDown />
          <span>Nova Despesa</span>
        </button>
      </div>

      {/* Cards */}
      <div className="flex h-40 md:h-48 px-6 w-full max-w-full overflow-hidden">
        <button className="shrink-0 w-12 h-full mr-3 border-2 border-dashed rounded-xl border-indigo-600 text-indigo-600 cursor-pointer transition hover:border-indigo-400 hover:text-indigo-400 flex items-center justify-center">
          <AddCard />
        </button>

        {/* Card */}
        <div className="flex-1 min-w-0">
          <div className="card bg-indigo-600 w-full h-full rounded-xl flex justify-center items-center text-center p-4">
            <span className="text-white font-semibold select-none text-sm">
              Você ainda não possui cartões cadastrados
            </span>
          </div>
        </div>
      </div>

      <IncomeByCategory />
    </>
  )
}

export default Dashboard;