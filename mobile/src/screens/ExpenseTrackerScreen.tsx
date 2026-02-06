import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, Alert } from 'react-native';
import { ExpenseInput } from '../components/ExpenseInput';
import { ExpenseList } from '../components/ExpenseList';
import { api } from '../services/api';
import { Expense } from '../types';

export const ExpenseTrackerScreen: React.FC = () => {
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [refreshing, setRefreshing] = useState(false);
    const [loadingAdd, setLoadingAdd] = useState(false);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const fetchExpenses = useCallback(async () => {
        try {
            const data = await api.getExpenses();
            setExpenses(data);
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to load expenses');
        }
    }, []);

    const onRefresh = async () => {
        setRefreshing(true);
        await fetchExpenses();
        setRefreshing(false);
    };

    useEffect(() => {
        fetchExpenses();
    }, [fetchExpenses]);

    const handleAddExpense = async (input: string) => {
        setLoadingAdd(true);
        try {
            await api.addExpense(input);
            // Wait a bit to show success or just reload
            await fetchExpenses();
            Alert.alert('Success', 'Expense added successfully!');
        } catch (error: any) {
            Alert.alert('Error', error.message || 'Failed to add expense');
        } finally {
            setLoadingAdd(false);
        }
    };

    const handleDeleteExpense = async (id: number) => {
        setDeletingId(id);
        try {
            await api.deleteExpense(id);
            // Optimistic update
            setExpenses(prev => prev.filter(e => e.id !== id));
        } catch (error: any) {
            Alert.alert('Error', 'Failed to delete expense');
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#f2f2f7" />
            <View style={styles.header}>
                <Text style={styles.title}>AI Expense Tracker</Text>
                <Text style={styles.subtitle}>Add expenses in plain English</Text>
            </View>

            <View style={styles.content}>
                <ExpenseInput onAddExpense={handleAddExpense} isLoading={loadingAdd} />
                <Text style={styles.sectionTitle}>Recent Expenses</Text>
                <ExpenseList
                    expenses={expenses}
                    onDelete={handleDeleteExpense}
                    onRefresh={onRefresh}
                    refreshing={refreshing}
                    deletingId={deletingId}
                />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f2f2f7',
    },
    header: {
        padding: 20,
        backgroundColor: '#f2f2f7',
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#000',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
    },
    content: {
        flex: 1,
        paddingHorizontal: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 12,
        color: '#333',
        marginTop: 10,
    }
});
