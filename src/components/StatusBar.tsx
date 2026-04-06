import { TrendingDown, TrendingUp } from "@mui/icons-material"

function StatusBar() {
    return (
        <div className="w-full bg-brand-glass backdrop-blur-md p-3 md:p-4 rounded-full flex items-center border border-white/5 max-w-md mx-auto">
            {/* Receitas */}
            <div className="flex flex-1 flex-row gap-2 md:gap-3 items-center justify-center min-w-0">
                <div className="shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/10 text-money-green border border-white/5 items-center justify-center">
                    <TrendingUp fontSize="small" />
                </div>
                <div className="flex flex-col min-w-0">
                    <span className="text-[10px] md:text-xs text-white/50 uppercase tracking-wider">Receitas</span>
                    <span className="font-bold text-xs md:text-base text-money-green truncate">R$200.000,00</span>
                </div>
            </div>

            {/* Separador */}
            <div className="w-px h-8 md:h-10 bg-white/10 mx-1"></div>

            {/* Despesas */}
            <div className="flex flex-1 flex-row gap-2 md:gap-3 items-center justify-center min-w-0">
                <div className="shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/10 text-money-red border border-white/5 items-center justify-center">
                    <TrendingDown fontSize="small" />
                </div>
                <div className="flex flex-col min-w-0">
                    <span className="text-[10px] md:text-xs text-white/50 uppercase tracking-wider">Despesas</span>
                    <span className="font-bold text-xs md:text-base text-money-red truncate">-R$100.000,00</span>
                </div>
            </div>
        </div>
    )
}

export default StatusBar