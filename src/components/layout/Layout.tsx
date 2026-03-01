import React, { useState } from 'react';
import { Outlet, Navigate, Link, useLocation } from 'react-router-dom';
import { LogOut, Home, Menu, X, Moon, Sun, DollarSign } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useSettings } from '../../contexts/SettingsContext';

export const Layout: React.FC = () => {
    const { profile, loading, signOut } = useAuth();
    const { theme, currency, toggleTheme, toggleCurrency } = useSettings();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const location = useLocation();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
                <div className="w-8 h-8 border-4 border-[#FFD60A] border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!profile) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return (
        <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] flex overflow-hidden">
            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 glass transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                <div className="flex items-center justify-between p-4 border-b border-white/10">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded bg-[var(--accent)] flex items-center justify-center text-black font-bold">
                            AG
                        </div>
                        <span className="text-xl font-bold tracking-tight">App<span className="text-[var(--accent)]">Gastos</span></span>
                    </div>
                    <button onClick={() => setIsSidebarOpen(false)} className="p-1 lg:hidden text-gray-400 hover:text-white">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-4">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-2 font-semibold">User Profile</p>
                    <div className="flex items-center p-3 rounded-lg bg-white/5 border border-white/10 mb-6">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFD60A] to-orange-500 flex items-center justify-center text-black font-bold text-lg">
                            {profile.full_name?.charAt(0) || profile.email.charAt(0).toUpperCase()}
                        </div>
                        <div className="ml-3 overflow-hidden">
                            <p className="text-sm font-medium text-white truncate">{profile.full_name || 'User'}</p>
                            <p className="text-xs text-gray-400 truncate">{profile.email}</p>
                        </div>
                    </div>

                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-2 font-semibold">Navigation</p>
                    <nav className="space-y-1">
                        <Link
                            to="/"
                            className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors ${location.pathname === '/' ? 'bg-[var(--accent)]/20 text-[var(--accent)] font-medium' : 'text-gray-300 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            <Home size={18} />
                            <span>Dashboard</span>
                        </Link>
                    </nav>
                </div>

                <div className="absolute bottom-0 w-full p-4 border-t border-white/10 space-y-2">
                    <button
                        onClick={toggleTheme}
                        className="flex items-center space-x-3 w-full px-3 py-2.5 text-gray-300 hover:text-[var(--foreground)] hover:bg-black/10 rounded-lg transition-colors border border-transparent hover:border-black/5"
                    >
                        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                        <span>{theme === 'dark' ? 'Modo Claro' : 'Modo Oscuro'}</span>
                    </button>
                    <button
                        onClick={toggleCurrency}
                        className="flex items-center space-x-3 w-full px-3 py-2.5 text-gray-300 hover:text-[var(--foreground)] hover:bg-black/10 rounded-lg transition-colors border border-transparent hover:border-black/5"
                    >
                        <DollarSign size={18} />
                        <span>Moneda: <strong className="text-[var(--accent)]">{currency}</strong></span>
                    </button>
                    <button
                        onClick={signOut}
                        className="flex items-center space-x-3 w-full px-3 py-2.5 text-gray-300 hover:text-white hover:bg-red-500/10 rounded-lg transition-colors"
                    >
                        <LogOut size={18} />
                        <span>Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
                {/* Mobile Header */}
                <header className="lg:hidden flex items-center justify-between p-4 glass border-b border-white/10">
                    <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 rounded bg-[var(--accent)] flex items-center justify-center text-black font-bold text-xs">
                            AG
                        </div>
                    </div>
                    <button onClick={() => setIsSidebarOpen(true)} className="p-1 text-gray-300 hover:text-white">
                        <Menu size={24} />
                    </button>
                </header>

                {/* Page Content */}
                <div className="flex-1 overflow-auto p-4 md:p-8">
                    <Outlet />
                </div>
            </main>

            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}
        </div>
    );
};
