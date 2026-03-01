import React, { createContext, useContext, useState, useEffect } from 'react';

type Currency = 'CLP' | 'USD';
type Theme = 'dark' | 'light';

interface SettingsContextType {
    currency: Currency;
    theme: Theme;
    toggleCurrency: () => void;
    toggleTheme: () => void;
    formatCurrency: (amount: number) => string;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [currency, setCurrency] = useState<Currency>(() => {
        const stored = localStorage.getItem('app_currency');
        return (stored as Currency) || 'CLP';
    });

    const [theme, setTheme] = useState<Theme>(() => {
        const stored = localStorage.getItem('app_theme');
        return (stored as Theme) || 'dark';
    });

    useEffect(() => {
        localStorage.setItem('app_currency', currency);
    }, [currency]);

    useEffect(() => {
        localStorage.setItem('app_theme', theme);
        if (theme === 'light') {
            document.documentElement.classList.add('light');
        } else {
            document.documentElement.classList.remove('light');
        }
    }, [theme]);

    const toggleCurrency = () => {
        setCurrency(prev => prev === 'CLP' ? 'USD' : 'CLP');
    };

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    // Assumes base data is in CLP
    const formatCurrency = (amount: number) => {
        if (currency === 'CLP') {
            return new Intl.NumberFormat('es-CL', {
                style: 'currency',
                currency: 'CLP',
                maximumFractionDigits: 0
            }).format(amount);
        } else {
            // Conversion rate mock
            const usdAmount = amount / 920;
            return new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }).format(usdAmount);
        }
    };

    return (
        <SettingsContext.Provider value={{ currency, theme, toggleCurrency, toggleTheme, formatCurrency }}>
            {children}
        </SettingsContext.Provider>
    );
};

export const useSettings = () => {
    const context = useContext(SettingsContext);
    if (!context) {
        throw new Error('useSettings must be used within a SettingsProvider');
    }
    return context;
};
