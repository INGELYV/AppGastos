import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Receipt } from 'lucide-react';

export const Login: React.FC = () => {
    const { profile, mockLogin } = useAuth();
    const [isRegistering, setIsRegistering] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Development mode bypass check
    const isDevelopmentBypass = true;

    if (profile) {
        return <Navigate to={profile.role === 'admin' ? '/admin' : '/'} replace />;
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (isDevelopmentBypass) {
                // Determine role based on email to easily test both views
                const testRole = (email.toLowerCase().includes('admin') || name.toLowerCase().includes('admin')) ? 'admin' : 'employee';

                // Simulate network delay
                await new Promise(resolve => setTimeout(resolve, 800));
                mockLogin(testRole, email || 'test@example.com');
                return;
            }

            // Real authentication (disabled while isDevelopmentBypass is true)
            if (isRegistering) {
                /*
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: { data: { full_name: name } }
                });
                if (error) throw error;
                */
            } else {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;
            }
        } catch (err: any) {
            setError(err.message || 'Error occurred during processing.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[var(--background)] text-white flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -ml-[39rem] w-[78rem] h-[78rem] opacity-20 pointer-events-none rounded-full blur-3xl bg-gradient-to-br from-[#FFD60A] to-orange-600 mix-blend-screen -z-10" />

            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--accent)] to-orange-500 shadow-lg shadow-[var(--accent)]/20 flex flex-col items-center justify-center">
                        <Receipt className="w-8 h-8 text-black" />
                    </div>
                </div>
                <h2 className="mt-6 text-center text-3xl font-extrabold tracking-tight">
                    {isRegistering ? 'Crear una cuenta' : 'Bienvenido a AppGastos'}
                </h2>
                <p className="mt-2 text-center text-sm text-gray-400">
                    {isRegistering ? 'Completa tus datos para registrarte' : 'Ingresa tus credenciales para continuar'}
                </p>
                <div className="mt-2 text-center text-[var(--accent)] text-xs border border-[var(--accent)]/30 inline-block px-2 py-1 rounded-full bg-[var(--accent)]/10 mx-auto w-max">
                    Modo Demo Activado: Acepta cualquier usuario. (Usa "admin" en el email para ser Administrador)
                </div>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="glass py-8 px-4 shadow sm:rounded-2xl sm:px-10 border border-white/10">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {error && (
                            <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg text-sm text-center">
                                {error}
                            </div>
                        )}

                        {isRegistering && (
                            <div>
                                <label className="block text-sm font-medium text-gray-300">
                                    Nombre Completo
                                </label>
                                <div className="mt-1">
                                    <input
                                        type="text"
                                        required={isRegistering}
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Ej: Juan Pérez"
                                        className="appearance-none block w-full px-3 py-2 border border-white/10 rounded-lg shadow-sm placeholder-gray-500 bg-white/5 focus:outline-none focus:ring-[var(--accent)] focus:border-[var(--accent)] sm:text-sm text-white"
                                    />
                                </div>
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-gray-300">
                                Email
                            </label>
                            <div className="mt-1">
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    placeholder={isRegistering ? "correo@empresa.com" : ""}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="appearance-none block w-full px-3 py-2 border border-white/10 rounded-lg shadow-sm placeholder-gray-500 bg-white/5 focus:outline-none focus:ring-[var(--accent)] focus:border-[var(--accent)] sm:text-sm text-white"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300">
                                Password
                            </label>
                            <div className="mt-1">
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="appearance-none block w-full px-3 py-2 border border-white/10 rounded-lg shadow-sm placeholder-gray-500 bg-white/5 focus:outline-none focus:ring-[var(--accent)] focus:border-[var(--accent)] sm:text-sm text-white"
                                />
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex justify-center py-2.5 px-4 rounded-lg shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--accent)] text-black font-bold focus:ring-offset-[#0a0a0a] transition-all duration-200 bg-gradient-to-r from-[#FFD60A] to-[#FFC300] hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100"
                            >
                                {loading
                                    ? 'Procesando...'
                                    : (isRegistering ? 'Registrarse' : 'Iniciar Sesión')}
                            </button>
                        </div>

                        <div className="mt-6 text-center">
                            <button
                                type="button"
                                onClick={() => setIsRegistering(!isRegistering)}
                                className="text-sm text-gray-400 hover:text-white transition-colors"
                            >
                                {isRegistering
                                    ? '¿Ya tienes una cuenta? Inicia sesión aquí'
                                    : '¿No tienes cuenta? Regístrate aquí'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};
