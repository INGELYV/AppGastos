import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useSettings } from '../contexts/SettingsContext';
import { MOCK_EXPENSES, addMockExpense } from '../lib/mockData';
import { PlusCircle, Receipt, Paperclip, FileIcon } from 'lucide-react';

interface Expense {
    id: string;
    amount: number;
    description: string;
    category: string;
    date: string;
    created_at: string;
    status?: string;
    receipt_url?: string;
}

export const EmployeeDashboard: React.FC = () => {
    const { profile } = useAuth();
    const { formatCurrency } = useSettings();
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [loading, setLoading] = useState(true);

    // Form state
    const [amount, setAmount] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('Comidas');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [receiptFile, setReceiptFile] = useState<File | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [isFormOpen, setIsFormOpen] = useState(false);

    const categories = ['Comidas', 'Transporte', 'Alojamiento', 'Materiales', 'Otros'];

    useEffect(() => {
        const fetchExpenses = () => {
            if (!profile) return;

            // Mock data bypass
            const myExpenses = MOCK_EXPENSES.filter(e => e.user_id === profile.id);
            setExpenses(myExpenses);
            setLoading(false);
        };
        fetchExpenses();
    }, [profile, isFormOpen]); // Depend on isFormOpen to re-fetch when closing form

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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!profile) return;

        setSubmitting(true);

        try {
            // Simulate network
            await new Promise(resolve => setTimeout(resolve, 500));
            addMockExpense({
                user_id: profile.id,
                amount: parseFloat(amount),
                description,
                category,
                date,
                receipt_url: receiptFile ? receiptFile.name : undefined
            });

            // Reset form and close
            setAmount('');
            setDescription('');
            setReceiptFile(null);
            setIsFormOpen(false);
        } catch (error) {
            console.error('Error adding expense:', error);
            alert('Hubo un error al agregar el gasto.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold tracking-tight">Mis Gastos</h1>
                <button
                    onClick={() => setIsFormOpen(!isFormOpen)}
                    className="bg-[var(--accent)] text-black px-4 py-2 rounded-lg font-bold hover:scale-105 transition-transform flex items-center space-x-2"
                >
                    <PlusCircle size={20} />
                    <span className="hidden sm:inline">Nuevo Gasto</span>
                </button>
            </div>

            {isFormOpen && (
                <div className="glass rounded-xl p-6 border border-[var(--accent)]/50 animate-in fade-in slide-in-from-top-4 duration-300">
                    <h2 className="text-lg font-semibold mb-4 text-[var(--accent)]">Registrar Nuevo Gasto</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Monto ($)</label>
                                <input
                                    type="number"
                                    required
                                    step="0.01"
                                    min="0"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    className="w-full px-3 py-2 border border-white/10 rounded-lg bg-white/5 text-white focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Fecha</label>
                                <input
                                    type="date"
                                    required
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    className="w-full px-3 py-2 border border-white/10 rounded-lg bg-white/5 text-white focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]"
                                    style={{ colorScheme: 'dark' }}
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-300 mb-1">Descripción</label>
                                <input
                                    type="text"
                                    required
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Ej: Almuerzo con cliente..."
                                    className="w-full px-3 py-2 border border-white/10 rounded-lg bg-white/5 text-white focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]"
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-300 mb-1">Categoría</label>
                                <select
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="w-full px-3 py-2 border border-white/10 rounded-lg bg-[var(--panel-bg)] text-white focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]"
                                >
                                    {categories.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-300 mb-1 flex items-center gap-2">
                                    <Paperclip size={16} />
                                    Comprobante (Opcional)
                                </label>
                                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-white/10 border-dashed rounded-lg hover:border-[var(--accent)] transition-colors cursor-pointer bg-black/20" onClick={() => document.getElementById('file-upload')?.click()}>
                                    <div className="space-y-1 text-center">
                                        <FileIcon className="mx-auto h-8 w-8 text-gray-400" />
                                        <div className="flex text-sm text-gray-400 justify-center">
                                            <span className="relative cursor-pointer bg-transparent rounded-md font-medium text-[var(--accent)] hover:text-[#FFC300] focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-[var(--accent)]">
                                                <span>Subir un archivo</span>
                                                <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={(e) => {
                                                    if (e.target.files?.[0]) {
                                                        setReceiptFile(e.target.files[0]);
                                                    }
                                                }} />
                                            </span>
                                        </div>
                                        <p className="text-xs text-gray-500">
                                            {receiptFile ? `Archivo seleccionado: ${receiptFile.name}` : 'PNG, JPG, PDF hasta 5MB'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-end pt-2">
                            <button
                                type="button"
                                onClick={() => setIsFormOpen(false)}
                                className="px-4 py-2 text-gray-400 hover:text-white mr-2 transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                disabled={submitting}
                                className="bg-[var(--accent)] text-black px-6 py-2 rounded-lg font-bold hover:bg-[#FFC300] transition-colors disabled:opacity-50"
                            >
                                {submitting ? 'Guardando...' : 'Guardar Gasto'}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="glass rounded-xl p-0 border border-white/10 overflow-hidden">
                <div className="p-4 border-b border-white/10 bg-white/5">
                    <h2 className="text-lg font-semibold flex items-center gap-2">
                        <Receipt size={20} className="text-[var(--accent)]" />
                        Historial de Gastos
                    </h2>
                </div>

                {loading ? (
                    <div className="p-8 text-center text-gray-400 flex justify-center items-center h-40">
                        <div className="w-8 h-8 border-4 border-white/20 border-t-[var(--accent)] rounded-full animate-spin"></div>
                    </div>
                ) : expenses.length === 0 ? (
                    <div className="p-12 text-center text-gray-400">
                        <Receipt size={48} className="mx-auto mb-4 opacity-50" />
                        <p>Aún no tienes gastos registrados.</p>
                        <p className="text-sm mt-1 opacity-70">Haz clic en "Nuevo Gasto" para comenzar.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-gray-300">
                            <thead className="bg-white/5 text-xs uppercase font-semibold text-gray-400 border-b border-white/10">
                                <tr>
                                    <th className="px-6 py-3">Fecha</th>
                                    <th className="px-6 py-3">Descripción</th>
                                    <th className="px-6 py-3">Categoría</th>
                                    <th className="px-6 py-3">Estado</th>
                                    <th className="px-6 py-3">Comprobante</th>
                                    <th className="px-6 py-3 text-right">Monto</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {expenses.map((expense) => (
                                    <tr key={expense.id} className="hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">{new Date(expense.date).toLocaleDateString()}</td>
                                        <td className="px-6 py-4">{expense.description}</td>
                                        <td className="px-6 py-4">
                                            <span className="px-2 py-1 rounded bg-white/10 text-xs shadow-sm">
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
                                                    Ver adjunto
                                                </div>
                                            ) : (
                                                <span className="text-xs text-gray-500 italic">Sin comprobante</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-right font-medium text-[var(--foreground)] font-mono">
                                            {formatCurrency(expense.amount)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};
