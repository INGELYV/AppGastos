import { useState, useMemo } from 'react';

export type ViewMode = 'day' | 'week' | 'month' | 'year';

export interface DateFilterState {
    viewMode: ViewMode;
    currentDate: Date;
    startDate: Date;
    endDate: Date;
    navigateNext: () => void;
    navigatePrev: () => void;
    navigateToday: () => void;
    setViewMode: (mode: ViewMode) => void;
    getDisplayLabel: () => string;
    setCurrentDate: (date: Date) => void;
}

export const useDateFilter = (initialMode: ViewMode = 'day'): DateFilterState => {
    const [viewMode, setViewModeState] = useState<ViewMode>(initialMode);
    const [currentDate, setCurrentDate] = useState<Date>(new Date());

    const { startDate, endDate } = useMemo(() => {
        const start = new Date(currentDate);
        const end = new Date(currentDate);

        // Normalize time to represent whole days accurately
        start.setHours(0, 0, 0, 0);
        end.setHours(23, 59, 59, 999);

        switch (viewMode) {
            case 'day':
                // start and end are already set to this single day
                break;
            case 'week': {
                // Determine start of week (e.g., Monday = 1)
                const day = start.getDay();
                const diff = start.getDate() - day + (day === 0 ? -6 : 1); // adjust when day is sunday
                start.setDate(diff);

                end.setTime(start.getTime()); // copy start date
                end.setDate(end.getDate() + 6); // Add 6 days to get Sunday
                end.setHours(23, 59, 59, 999);
                break;
            }
            case 'month':
                start.setDate(1); // First day of the month
                end.setMonth(end.getMonth() + 1);
                end.setDate(0); // Last day of the month
                break;
            case 'year':
                start.setMonth(0, 1); // January 1st
                end.setMonth(11, 31); // December 31st
                break;
        }

        return { startDate: start, endDate: end };
    }, [currentDate, viewMode]);

    const navigateNext = () => {
        setCurrentDate(prev => {
            const next = new Date(prev);
            switch (viewMode) {
                case 'day': next.setDate(next.getDate() + 1); break;
                case 'week': next.setDate(next.getDate() + 7); break;
                case 'month': next.setMonth(next.getMonth() + 1); break;
                case 'year': next.setFullYear(next.getFullYear() + 1); break;
            }
            return next;
        });
    };

    const navigatePrev = () => {
        setCurrentDate(prev => {
            const next = new Date(prev);
            switch (viewMode) {
                case 'day': next.setDate(next.getDate() - 1); break;
                case 'week': next.setDate(next.getDate() - 7); break;
                case 'month': next.setMonth(next.getMonth() - 1); break;
                case 'year': next.setFullYear(next.getFullYear() - 1); break;
            }
            return next;
        });
    };

    const navigateToday = () => {
        setCurrentDate(new Date());
        setViewModeState('day');
    };

    const setViewMode = (mode: ViewMode) => {
        setViewModeState(mode);
        // Optionally reset to today when changing modes, depending on UX preference.
        // For calendar-like navigation, it's often better to keep the current date in focus.
    };

    const getDisplayLabel = () => {
        switch (viewMode) {
            case 'day':
                return currentDate.toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
            case 'week': {
                return `${startDate.toLocaleDateString('es-CL', { day: 'numeric', month: 'short' })} - ${endDate.toLocaleDateString('es-CL', { day: 'numeric', month: 'short', year: 'numeric' })}`;
            }
            case 'month':
                return currentDate.toLocaleDateString('es-CL', { month: 'long', year: 'numeric' });
            case 'year':
                return currentDate.getFullYear().toString();
        }
    };

    return {
        viewMode,
        currentDate,
        startDate,
        endDate,
        navigateNext,
        navigatePrev,
        navigateToday,
        setViewMode,
        getDisplayLabel: () => {
            const label = getDisplayLabel();
            return label.charAt(0).toUpperCase() + label.slice(1); // Capitalize first letter
        },
        setCurrentDate
    };
};
