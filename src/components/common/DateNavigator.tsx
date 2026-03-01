import React from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import type { DateFilterState, ViewMode } from '../../hooks/useDateFilter';

interface DateNavigatorProps {
    filterState: DateFilterState;
}

export const DateNavigator: React.FC<DateNavigatorProps> = ({ filterState }) => {
    const {
        viewMode,
        navigateNext,
        navigatePrev,
        navigateToday,
        setViewMode,
        getDisplayLabel,
        currentDate,
        setCurrentDate
    } = filterState;

    const modes: { id: ViewMode; label: string }[] = [
        { id: 'day', label: 'Día' },
        { id: 'week', label: 'Sem.' },
        { id: 'month', label: 'Mes' },
        { id: 'year', label: 'Año' }
    ];

    return (
        <div className="glass p-3 rounded-xl border border-white/10 flex flex-col md:flex-row gap-4 items-center justify-between w-full">

            {/* Navigation Arrows & Label */}
            <div className="flex items-center space-x-2">
                <button
                    onClick={navigatePrev}
                    className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-gray-300 hover:text-white"
                >
                    <ChevronLeft size={20} />
                </button>

                <div className="flex items-center space-x-2 px-4 w-48 justify-center relative group">
                    <CalendarIcon size={16} className="text-[var(--accent)] pointer-events-none" />
                    <span className="font-semibold text-sm whitespace-nowrap text-white pointer-events-none group-hover:text-[var(--accent)] transition-colors">
                        {getDisplayLabel()}
                    </span>

                    {/* Invisible Native Input Overlays */}
                    {viewMode === 'day' || viewMode === 'week' ? (
                        <input
                            type="date"
                            className="absolute inset-0 opacity-0 cursor-pointer w-full"
                            value={`${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(currentDate.getDate()).padStart(2, '0')}`}
                            onChange={(e) => {
                                if (e.target.value) setCurrentDate(new Date(e.target.value + 'T00:00:00'));
                            }}
                        />
                    ) : viewMode === 'month' ? (
                        <input
                            type="month"
                            className="absolute inset-0 opacity-0 cursor-pointer w-full"
                            value={`${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}`}
                            onChange={(e) => {
                                if (e.target.value) {
                                    const [y, m] = e.target.value.split('-');
                                    setCurrentDate(new Date(parseInt(y), parseInt(m) - 1, 1));
                                }
                            }}
                        />
                    ) : (
                        <input
                            type="number"
                            className="absolute inset-0 opacity-0 cursor-pointer w-full"
                            value={currentDate.getFullYear()}
                            onChange={(e) => {
                                if (e.target.value) {
                                    setCurrentDate(new Date(parseInt(e.target.value), 0, 1));
                                }
                            }}
                        />
                    )}
                </div>

                <button
                    onClick={navigateNext}
                    className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-gray-300 hover:text-white"
                >
                    <ChevronRight size={20} />
                </button>

                <button
                    onClick={navigateToday}
                    className="ml-2 px-3 py-1.5 text-xs font-medium rounded-lg bg-[var(--accent)]/10 text-[var(--accent)] hover:bg-[var(--accent)]/20 transition-colors border border-[var(--accent)]/20"
                >
                    Hoy
                </button>
            </div>

            {/* View Mode Toggle */}
            <div className="flex bg-[#1a1a1a] p-1 rounded-lg border border-white/10">
                {modes.map(mode => (
                    <button
                        key={mode.id}
                        onClick={() => setViewMode(mode.id)}
                        className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all ${viewMode === mode.id
                            ? 'bg-[var(--accent)] text-black shadow-sm'
                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        {mode.label}
                    </button>
                ))}
            </div>

        </div>
    );
};
