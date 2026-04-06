import { ArrowDropDown, Work } from "@mui/icons-material"

function IncomeByCategory() {
  return (
    <div className="w-full px-4 md:px-6 mt-4 text-white">
      <div className="flex justify-between items-center mb-4">
        <span className="text-sm font-medium">Receitas por Categoria</span>
        <button className="flex text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer items-center text-sm font-semibold">
          <span>Todas</span>
          <ArrowDropDown />
        </button>
      </div>

      <div className="flex flex-col gap-3">
        <div className="bg-[#171717] p-4 rounded-2xl flex justify-between items-center border border-white/5 w-full">
          
          <div className="flex items-center gap-3 min-w-0"> 
            <div className="shrink-0 w-12 h-12 rounded-full bg-[#222] border border-white/5 flex items-center justify-center">
              <Work className="text-white/70" fontSize="small" />
            </div>
            
            <div className="flex flex-col truncate">
              <div className="flex flex-wrap items-center gap-1">
                <span className="font-bold text-[15px] whitespace-nowrap">Salário</span>
                <span className="text-white/40 text-[14px] hidden sm:inline">| Renda Fixa</span>
              </div>
              <span className="text-white/40 text-xs mt-0.5">06 de Abril, 2026</span>
            </div>
          </div>

          <div className="flex flex-col items-end shrink-0 ml-2">
            <span className="text-[#00e676] font-bold text-base md:text-lg leading-tight">
              +R$16.564,00
            </span>
            <span className="text-white/40 text-[11px] uppercase tracking-wider">
              Recebido
            </span>
          </div>
          
        </div>
      </div>
    </div>
  )
}

export default IncomeByCategory