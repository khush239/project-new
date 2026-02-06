import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert, ActivityIndicator, Platform } from 'react-native';
import { formatDistanceToNow } from 'date-fns';
import { Expense } from '../types';

interface ExpenseListProps {
    expenses: Expense[];
    onDelete: (id: number) => Promise<void>;
    onRefresh: () => Promise<void>;
    refreshing: boolean;
    deletingId: number | null;
}

const CATEGORY_EMOJIS: Record<string, string> = {
    'Food & Dining': '🍔',
    'Transport': '🚗',
    'Shopping': '🛒',
    'Entertainment': '📺',
    'Bills & Utilities': '📄',
    'Health': '💊',
    'Travel': '✈️',
    'Other': '📦',
};

export const ExpenseList: React.FC<ExpenseListProps> = ({
    expenses,
    onDelete,
    onRefresh,
    refreshing,
    deletingId
}) => {

    const handleDelete = (id: number) => {
        if (Platform.OS === 'web') {
            if (window.confirm("Are you sure you want to delete this expense?")) {
                onDelete(id);
            }
        } else {
            Alert.alert(
                "Delete Expense",
                "Are you sure you want to delete this expense?",
                [
                    { text: "Cancel", style: "cancel" },
                    { text: "Delete", style: "destructive", onPress: () => onDelete(id) }
                ]
            );
        }
    };

    const renderItem = ({ item }: { item: Expense }) => {
        const isDeleting = deletingId === item.id;
        const emoji = CATEGORY_EMOJIS[item.category] || '📦';

        return (
            <View style={styles.card}>
                <View style={styles.iconContainer}>
                    <Text style={styles.emoji}>{emoji}</Text>
                </View>
                <View style={styles.details}>
                    <View style={styles.row}>
                        <Text style={styles.category}>{item.category}</Text>
                        <Text style={styles.amount}>₹{item.amount}</Text>
                    </View>
                    <Text style={styles.description}>{item.description}</Text>
                    <Text style={styles.time}>
                        {formatDistanceToNow(new Date(item.created_at), { addSuffix: true })}
                    </Text>
                </View>
                <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleDelete(item.id)}
                    disabled={isDeleting}
                >
                    {isDeleting ? (
                        <ActivityIndicator size="small" color="#ff4444" />
                    ) : (
                        <Text style={styles.deleteText}>🗑️</Text>
                    )}
                </TouchableOpacity>
            </View>
        );
    };

    return (
        <FlatList
            data={expenses}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.list}
            refreshing={refreshing}
            onRefresh={onRefresh}
            ListEmptyComponent={
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>No expenses yet. Add your first one!</Text>
                </View>
            }
        />
    );
};

const styles = StyleSheet.create({
    list: {
        paddingBottom: 20,
    },
    card: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#f5f5f5',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    emoji: {
        fontSize: 20,
    },
    details: {
        flex: 1,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 4,
    },
    category: {
        fontWeight: '600',
        fontSize: 14,
        color: '#333',
    },
    amount: {
        fontWeight: '700',
        fontSize: 16,
        color: '#000',
    },
    description: {
        color: '#666',
        fontSize: 13,
        marginBottom: 4,
    },
    time: {
        color: '#999',
        fontSize: 11,
    },
    deleteButton: {
        padding: 8,
        marginLeft: 8,
    },
    deleteText: {
        fontSize: 16,
        color: '#ff4444',
    },
    emptyContainer: {
        padding: 40,
        alignItems: 'center',
    },
    emptyText: {
        color: '#999',
        fontSize: 16,
    }
});
