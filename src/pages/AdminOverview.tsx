import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { useSettings } from '../contexts/SettingsContext';
import { getAdminMockExpenses } from '../lib/mockData';
import { Download, List, FileText, Paperclip, ArrowUpDown, ChevronUp, ChevronDown } from 'lucide-react';
import { useDateFilter } from '../hooks/useDateFilter';
import { DateNavigator } from '../components/common/DateNavigator';

interface ExpenseWithUser {
    id: string;
    amount: number;
    description: string;
    category: string;
    date: string;
    created_at: string;
    status?: string;
    receipt_url?: string;
    users: {
        email: string;
        full_name: string;
    } | null;
}

export const AdminOverview: React.FC = () => {
    const { profile } = useAuth();
    const { formatCurrency } = useSettings();
    const [expenses, setExpenses] = useState<ExpenseWithUser[]>([]);

    type CategorySortKey = 'name' | 'amount';
    const [categorySortConfig, setCategorySortConfig] = useState<{ key: CategorySortKey; direction: 'asc' | 'desc' } | null>(null);

    type TableSortKey = 'date' | 'users' | 'category' | 'status' | 'amount';
    const [tableSortConfig, setTableSortConfig] = useState<{ key: TableSortKey; direction: 'asc' | 'desc' } | null>(null);

    // Date Filter Hook
    const dateFilterState = useDateFilter('day');
    const { startDate, endDate } = dateFilterState;

    if (profile?.role !== 'admin') {
        return <Navigate to="/" replace />;
    }

    useEffect(() => {
        const data = getAdminMockExpenses();
        // @ts-ignore
        setExpenses(data || []);
    }, []);

    // Apply Filters
    const filteredExpenses = useMemo(() => {
        return expenses.filter(exp => {
            // Date filter (using the strict boundaries from DateFilterState)
            const expDate = new Date(exp.date).getTime();
            if (expDate < startDate.getTime() || expDate > endDate.getTime()) {
                return false;
            }

            return true;
        });
    }, [expenses, startDate, endDate]);

    // Derived Data
    const totalAmount = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);

    const COLORS = ['#FFD60A', '#FF9F1C', '#2EC4B6', '#E71D36', '#9D4EDD', '#00B4D8'];

    // Dynamic Ranking Chart (Categories Only)
    const rankingAggData: Record<string, number> = {};
    filteredExpenses.forEach(exp => {
        const key = exp.category;
        rankingAggData[key] = (rankingAggData[key] || 0) + exp.amount;
    });
    const rankingData = Object.keys(rankingAggData)
        .filter(key => rankingAggData[key] > 0)
        .map(key => ({ name: key, amount: rankingAggData[key] }));

    const handleSortCategory = (key: CategorySortKey) => {
        let direction: 'asc' | 'desc' = 'desc';
        if (categorySortConfig?.key === key && categorySortConfig.direction === 'desc') {
            direction = 'asc';
        }
        setCategorySortConfig({ key, direction });
    };

    const sortedCategoryData = useMemo(() => {
        const sortableItems = [...rankingData];
        if (categorySortConfig) {
            sortableItems.sort((a, b) => {
                const aValue = a[categorySortConfig.key];
                const bValue = b[categorySortConfig.key];
                if (aValue < bValue) return categorySortConfig.direction === 'asc' ? -1 : 1;
                if (aValue > bValue) return categorySortConfig.direction === 'asc' ? 1 : -1;
                return 0;
            });
        } else {
            sortableItems.sort((a, b) => b.amount - a.amount);
        }
        return sortableItems;
    }, [rankingData, categorySortConfig]);

    const renderCategorySortIcon = (key: CategorySortKey) => {
        if (categorySortConfig?.key !== key) return <ArrowUpDown size={14} className="ml-1 opacity-20 group-hover:opacity-50" />;
        return categorySortConfig.direction === 'asc' ? <ChevronUp size={14} className="ml-1 text-[var(--accent)]" /> : <ChevronDown size={14} className="ml-1 text-[var(--accent)]" />;
    };

    const handleSortTable = (key: TableSortKey) => {
        let direction: 'asc' | 'desc' = 'desc';
        if (tableSortConfig?.key === key && tableSortConfig.direction === 'desc') {
            direction = 'asc';
        }
        setTableSortConfig({ key, direction });
    };

    const sortedTableData = useMemo(() => {
        const sortableItems = [...filteredExpenses];
        if (tableSortConfig) {
            sortableItems.sort((a, b) => {
                let aValue: any;
                let bValue: any;

                if (tableSortConfig.key === 'users') {
                    aValue = a.users?.full_name || '';
                    bValue = b.users?.full_name || '';
                } else if (tableSortConfig.key === 'date') {
                    aValue = new Date(a.date).getTime();
                    bValue = new Date(b.date).getTime();
                } else {
                    aValue = a[tableSortConfig.key as keyof ExpenseWithUser];
                    bValue = b[tableSortConfig.key as keyof ExpenseWithUser];
                }

                if (aValue < bValue) return tableSortConfig.direction === 'asc' ? -1 : 1;
                if (aValue > bValue) return tableSortConfig.direction === 'asc' ? 1 : -1;
                return 0;
            });
        } else {
            sortableItems.sort((a, b) => b.amount - a.amount);
        }
        return sortableItems;
    }, [filteredExpenses, tableSortConfig]);

    const renderSortIcon = (key: TableSortKey) => {
        if (tableSortConfig?.key !== key) return <ArrowUpDown size={14} className="ml-1 opacity-20 group-hover:opacity-50" />;
        return tableSortConfig.direction === 'asc' ? <ChevronUp size={14} className="ml-1 text-[var(--accent)]" /> : <ChevronDown size={14} className="ml-1 text-[var(--accent)]" />;
    };

    const employeeAggData: Record<string, number> = {};
    filteredExpenses.forEach(exp => {
        const key = exp.users?.full_name || 'Desconocido';
        employeeAggData[key] = (employeeAggData[key] || 0) + exp.amount;
    });
    const topEmployeeResult = Object.entries(employeeAggData).sort((a, b) => b[1] - a[1])[0];
    const topEmployeeName = topEmployeeResult ? topEmployeeResult[0] : 'N/A';
    const topEmployeeAmount = topEmployeeResult ? topEmployeeResult[1] : 0;

    const topCategoryResult = rankingData.length > 0 ? rankingData[0] : { name: 'N/A', amount: 0 };

    const getStatusBadge = (status?: string) => {
        switch (status) {
            case 'aprobado':
                return <span className="px-2 py-1 rounded bg-green-500/20 text-green-400 text-xs shadow-sm font-semibold border border-green-500/30">Aprobado</span>;
            case 'rechazado':
                return <span className="px-2 py-1 rounded bg-red-500/20 text-red-400 text-xs shadow-sm font-semibold border border-red-500/30">Rechazado</span>;
            default:
                return <span className="px-2 py-1 rounded bg-orange-500/20 text-orange-400 text-xs shadow-sm font-semibold border border-orange-500/30 animate-pulse">Pendiente</span>;
        }
    };

    const exportCategoriesToCSV = () => {
        const headers = ['Categoría', 'Monto', 'Porcentaje'];
        const csvContent = [
            headers.join(','),
            ...rankingData.map(item => {
                const pct = totalAmount ? ((item.amount / totalAmount) * 100).toFixed(1) : '0';
                return `"${item.name}",${item.amount},${pct}%`;
            }),
            `"TOTAL",${totalAmount},100%`
        ].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `resumen_categorias_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
    };

    const exportTransactionsToCSV = () => {
        const headers = ['Fecha', 'Usuario', 'Email', 'Descripción', 'Categoría', 'Estado', 'Monto'];
        const sortedByAmount = [...filteredExpenses].sort((a, b) => b.amount - a.amount);
        const csvContent = [
            headers.join(','),
            ...sortedByAmount.map(exp => {
                const userName = exp.users?.full_name || 'Desconocido';
                const userEmail = exp.users?.email || 'N/A';
                const date = new Date(exp.date).toLocaleDateString();
                const status = (exp.status || 'desconocido').toUpperCase();
                const desc = `"${exp.description.replace(/"/g, '""')}"`;
                return `${date},"${userName}",${userEmail},${desc},${exp.category},${status},${exp.amount}`;
            })
        ].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `top_transacciones_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
            <h1 className="text-2xl font-bold tracking-tight">Dashboard General Estratégico</h1>

            {/* Date Navigator & Filters Bar (STICKY) */}
            <div className="flex flex-col gap-4 sticky top-0 z-40 bg-[#0a0a0a]/95 backdrop-blur-md pt-4 pb-4 border-b border-white/5 mb-6 -mx-4 px-4 sm:-mx-6 sm:px-6">
                <DateNavigator filterState={dateFilterState} />
            </div>

            {/* Resumen KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="glass p-5 rounded-xl border border-white/10 border-l-4 border-l-[var(--accent)]">
                    <p className="text-gray-400 text-xs uppercase tracking-wider">Monto Total</p>
                    <p className="text-2xl font-bold mt-1 text-white">{formatCurrency(totalAmount)}</p>
                </div>
                <div className="glass p-5 rounded-xl border border-white/10 border-l-4 border-l-orange-500">
                    <p className="text-gray-400 text-xs uppercase tracking-wider">Categoría de Mayor Gasto</p>
                    <p className="text-xl font-bold mt-1 text-white truncate" title={topCategoryResult.name}>{topCategoryResult.name}</p>
                    <p className="text-sm text-[var(--accent)] mt-1">{formatCurrency(topCategoryResult.amount)}</p>
                </div>
                <div className="glass p-5 rounded-xl border border-white/10 border-l-4 border-l-purple-500">
                    <p className="text-gray-400 text-xs uppercase tracking-wider">Usuario con Mayor Gasto</p>
                    <p className="text-xl font-bold mt-1 text-white truncate" title={topEmployeeName}>{topEmployeeName}</p>
                    <p className="text-sm text-[var(--accent)] mt-1">{formatCurrency(topEmployeeAmount)}</p>
                </div>
            </div>

            {/* Charts Area 1: Resumen de Gastos por Categoría */}
            <div className="glass rounded-xl p-0 border border-white/10 overflow-hidden">
                <div className="p-4 border-b border-white/10 bg-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <h2 className="text-lg font-semibold flex items-center gap-2">
                        <List size={20} className="text-[var(--accent)]" />
                        Resumen de Gastos por Categoría
                    </h2>
                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            onClick={exportCategoriesToCSV}
                            disabled={rankingData.length === 0}
                            className="bg-white/10 text-white hover:bg-white/20 px-3 py-1.5 rounded-lg text-sm transition-colors flex items-center gap-2 border border-white/10"
                        >
                            <Download size={14} /> Exportar
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto max-h-96 overflow-y-auto custom-scrollbar">
                    <table className="w-full text-left text-sm text-gray-300">
                        <thead className="bg-[#1a1a1a] text-xs uppercase font-semibold text-gray-400 sticky top-0 border-b border-white/10 shadow-md">
                            <tr>
                                <th className="px-6 py-4 cursor-pointer hover:bg-white/5 group transition-colors" onClick={() => handleSortCategory('name')}>
                                    <div className="flex items-center">Categoría {renderCategorySortIcon('name')}</div>
                                </th>
                                <th className="px-6 py-4 cursor-pointer hover:bg-white/5 group transition-colors" onClick={() => handleSortCategory('amount')}>
                                    <div className="flex items-center">Total Gasto {renderCategorySortIcon('amount')}</div>
                                </th>
                                <th className="px-6 py-4">
                                    <div className="flex items-center">% del Total</div>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {sortedCategoryData.map((item, i) => {
                                const pct = totalAmount ? (item.amount / totalAmount) * 100 : 0;
                                return (
                                    <tr key={i} className="hover:bg-white/5 transition-colors group">
                                        <td className="px-6 py-4 font-semibold text-white truncate max-w-[200px]">{item.name}</td>
                                        <td className="px-6 py-4 font-mono text-[var(--accent)]">{formatCurrency(item.amount)}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <span className="text-gray-400 min-w-[3rem]">{pct.toFixed(1)}%</span>
                                                <div className="w-24 bg-black/40 rounded-full h-1.5 overflow-hidden border border-white/5">
                                                    <div
                                                        className="bg-[var(--accent)] h-full rounded-full transition-all duration-1000 ease-out"
                                                        style={{ width: `${pct}%`, backgroundColor: COLORS[i % COLORS.length] }}
                                                    ></div>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Charts Area 2: Detalle Específico de Transacciones */}
            <div className="glass rounded-xl p-0 border border-white/10 overflow-hidden">
                <div className="p-4 border-b border-white/10 bg-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <h2 className="text-lg font-semibold flex items-center gap-2">
                        <FileText size={20} className="text-[var(--accent)]" />
                        Detalle Específico de Transacciones
                    </h2>
                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            onClick={exportTransactionsToCSV}
                            disabled={filteredExpenses.length === 0}
                            className="bg-white/10 text-white hover:bg-white/20 px-3 py-1.5 rounded-lg text-sm transition-colors flex items-center gap-2 border border-white/10"
                        >
                            <Download size={14} /> Exportar
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto max-h-[500px] overflow-y-auto custom-scrollbar">
                    <table className="w-full text-left text-sm text-gray-300">
                        <thead className="bg-[#1a1a1a] text-xs uppercase font-semibold text-gray-400 sticky top-0 border-b border-white/10 shadow-md">
                            <tr>
                                <th className="px-6 py-4 cursor-pointer hover:bg-white/5 group transition-colors" onClick={() => handleSortTable('date')}>
                                    <div className="flex items-center">Fecha {renderSortIcon('date')}</div>
                                </th>
                                <th className="px-6 py-4 cursor-pointer hover:bg-white/5 group transition-colors" onClick={() => handleSortTable('users')}>
                                    <div className="flex items-center">Usuario {renderSortIcon('users')}</div>
                                </th>
                                <th className="px-6 py-4">Descripción</th>
                                <th className="px-6 py-4 cursor-pointer hover:bg-white/5 group transition-colors" onClick={() => handleSortTable('category')}>
                                    <div className="flex items-center">Categoría {renderSortIcon('category')}</div>
                                </th>
                                <th className="px-6 py-4 cursor-pointer hover:bg-white/5 group transition-colors" onClick={() => handleSortTable('status')}>
                                    <div className="flex items-center">Estado {renderSortIcon('status')}</div>
                                </th>
                                <th className="px-6 py-4">Comprobante</th>
                                <th className="px-6 py-4 text-right cursor-pointer hover:bg-white/5 group transition-colors" onClick={() => handleSortTable('amount')}>
                                    <div className="flex items-center justify-end">Monto {renderSortIcon('amount')}</div>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {sortedTableData.map((expense) => (
                                <tr key={expense.id} className="hover:bg-white/5 transition-colors group relative">
                                    <td className="px-6 py-4 whitespace-nowrap">{new Date(expense.date).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 font-medium text-white">{expense.users?.full_name || 'Desconocido'}</td>
                                    <td className="px-6 py-4 text-gray-400 whitespace-pre-wrap">{expense.description}</td>
                                    <td className="px-6 py-4">
                                        <span className="px-2 py-1 rounded bg-white/10 text-xs shadow-sm capitalize">
                                            {expense.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        {getStatusBadge(expense.status)}
                                    </td>
                                    <td className="px-6 py-4">
                                        {expense.receipt_url ? (
                                            <div className="flex items-center gap-1 text-[var(--accent)] cursor-pointer hover:underline text-xs">
                                                <Paperclip size={14} />
                                                Adjunto
                                            </div>
                                        ) : (
                                            <span className="text-xs text-gray-500 italic">S/C</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-right font-mono font-bold text-[var(--accent)]">
                                        {formatCurrency(expense.amount)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
