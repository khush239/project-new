import sqlite3 from 'sqlite3';
import path from 'path';

const dbPath = path.resolve(__dirname, '../../expenses.db');
const db = new sqlite3.Database(dbPath);

export interface Expense {
    id: number;
    amount: number;
    currency: string;
    category: string;
    description: string;
    merchant: string | null;
    original_input: string;
    created_at: string;
}

export type ExpenseInput = Omit<Expense, 'id' | 'created_at'>;

export function initDb() {
    const createTable = `
    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      amount DECIMAL(10,2) NOT NULL,
      currency VARCHAR(3) DEFAULT 'INR',
      category VARCHAR(50) NOT NULL,
      description TEXT NOT NULL,
      merchant VARCHAR(100),
      original_input TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;
    db.run(createTable, (err) => {
        if (err) console.error('Error creating table:', err);
        else console.log('Database initialized');
    });
}

export function createExpense(expense: ExpenseInput): Promise<Expense> {
    return new Promise((resolve, reject) => {
        const sql = `
      INSERT INTO expenses (amount, currency, category, description, merchant, original_input)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
        const params = [
            expense.amount,
            expense.currency,
            expense.category,
            expense.description,
            expense.merchant,
            expense.original_input
        ];

        db.run(sql, params, function (err) {
            if (err) return reject(err);
            getExpenseById(this.lastID).then(resolve).catch(reject);
        });
    });
}

export function getAllExpenses(): Promise<Expense[]> {
    return new Promise((resolve, reject) => {
        db.all('SELECT * FROM expenses ORDER BY created_at DESC', (err, rows) => {
            if (err) reject(err);
            else resolve(rows as Expense[]);
        });
    });
}

export function getExpenseById(id: number): Promise<Expense> {
    return new Promise((resolve, reject) => {
        db.get('SELECT * FROM expenses WHERE id = ?', [id], (err, row) => {
            if (err) reject(err);
            else resolve(row as Expense);
        });
    });
}

export function deleteExpense(id: number): Promise<boolean> {
    return new Promise((resolve, reject) => {
        db.run('DELETE FROM expenses WHERE id = ?', [id], function (err) {
            if (err) reject(err);
            else resolve(this.changes > 0);
        });
    });
}

export default db;
