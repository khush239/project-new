import { Expense } from '../types';

// Replace with your machine's IP if running on physical device
// For Android Emulator use 10.0.2.2
// For iOS Simulator use localhost
const getBaseUrl = () => {
    // A simple hack to switch for dev. In real app, use ENV.
    return 'http://localhost:3001/api';
    // If testing on Android emulator, change to:
    // return 'http://10.0.2.2:3000/api';
};

const BASE_URL = getBaseUrl();

export const api = {
    async addExpense(input: string): Promise<Expense> {
        const controller = new AbortController();
        const id = setTimeout(() => controller.abort(), 10000); // 10s timeout

        try {
            const response = await fetch(`${BASE_URL}/expenses`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ input }),
                signal: controller.signal,
            });

            clearTimeout(id);

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || `Error ${response.status}`);
            }

            const data = await response.json();
            return data.expense;
        } catch (error: any) {
            clearTimeout(id);
            throw error;
        }
    },

    async getExpenses(): Promise<Expense[]> {
        const response = await fetch(`${BASE_URL}/expenses`);
        if (!response.ok) throw new Error('Failed to fetch expenses');
        const data = await response.json();
        return data.expenses;
    },

    async deleteExpense(id: number): Promise<void> {
        const response = await fetch(`${BASE_URL}/expenses/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) throw new Error('Failed to delete expense');
    }
};
