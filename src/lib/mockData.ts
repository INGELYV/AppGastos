export interface MockUser {
    id: string;
    email: string;
    full_name: string;
    role: 'employee' | 'admin';
}

export interface MockExpense {
    id: string;
    user_id: string;
    amount: number;
    description: string;
    category: string;
    date: string;
    created_at: string;
    status: 'pendiente' | 'aprobado' | 'rechazado';
    receipt_url?: string;
}

export const MOCK_USERS: MockUser[] = [
    { id: 'usr-1', email: 'carlos.m@empresa.com', full_name: 'Carlos Mendoza', role: 'employee' },
    { id: 'usr-2', email: 'laura.g@empresa.com', full_name: 'Laura Gómez', role: 'employee' },
    { id: 'usr-3', email: 'roberto.s@empresa.com', full_name: 'Roberto Silva', role: 'employee' },
    { id: 'usr-4', email: 'ana.p@empresa.com', full_name: 'Ana Pérez', role: 'employee' },
    { id: 'usr-5', email: 'diego.t@empresa.com', full_name: 'Diego Torres', role: 'employee' },
    { id: 'usr-6', email: 'sofia.r@empresa.com', full_name: 'Sofía Rojas', role: 'employee' },
    { id: 'usr-admin', email: 'admin@empresa.com', full_name: 'Administrador Principal', role: 'admin' },
];

const categories = ['Comidas', 'Transporte', 'Alojamiento', 'Materiales', 'Otros'];

const generateExpenses = (): MockExpense[] => {
    const expenses: MockExpense[] = [];

    MOCK_USERS.filter(u => u.role === 'employee').forEach((user) => {
        for (let i = 0; i < 4; i++) {
            // Assign random status: mostly approved, some pending or rejected
            const rand = Math.random();
            const status = rand > 0.8 ? 'pendiente' : (rand > 0.1 ? 'aprobado' : 'rechazado');
            const hasReceipt = Math.random() > 0.5;

            // Generar fechas en los últimos 30 días
            const date = new Date();
            date.setDate(date.getDate() - (Math.floor(Math.random() * 30)));

            expenses.push({
                id: `exp-${user.id}-${i}`,
                user_id: user.id,
                amount: parseFloat(((Math.random() * 150 + 10) * 1000).toFixed(0)),
                description: `Gasto de ${categories[i % categories.length]} en proyecto ${['Alpha', 'Beta', 'Gamma'][Math.floor(Math.random() * 3)]}`,
                category: categories[i % categories.length],
                date: date.toISOString(),
                created_at: date.toISOString(),
                status,
                receipt_url: hasReceipt ? `comprobante_${user.id}_${i}.pdf` : undefined
            });
        }
    });

    return expenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const MOCK_EXPENSES = generateExpenses();

// Helper to get joined data for Admin dashboard
export const getAdminMockExpenses = () => {
    return MOCK_EXPENSES.map(exp => {
        const user = MOCK_USERS.find(u => u.id === exp.user_id);
        return {
            ...exp,
            users: user ? { email: user.email, full_name: user.full_name } : null
        };
    });
};

export const addMockExpense = (expense: Omit<MockExpense, 'id' | 'created_at' | 'status'>) => {
    MOCK_EXPENSES.unshift({
        ...expense,
        id: `mock-new-${Math.random().toString(36).substring(7)}`,
        created_at: new Date().toISOString(),
        status: 'pendiente'
    });
};

export const updateMockExpenseStatus = (id: string, newStatus: 'pendiente' | 'aprobado' | 'rechazado') => {
    const expense = MOCK_EXPENSES.find(e => e.id === id);
    if (expense) {
        expense.status = newStatus;
    }
};
