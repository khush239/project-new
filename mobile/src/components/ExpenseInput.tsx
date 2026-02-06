import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, ActivityIndicator, StyleSheet, Keyboard } from 'react-native';

interface ExpenseInputProps {
    onAddExpense: (input: string) => Promise<void>;
    isLoading: boolean;
}

export const ExpenseInput: React.FC<ExpenseInputProps> = ({ onAddExpense, isLoading }) => {
    const [input, setInput] = useState('');

    const handlePress = async () => {
        if (!input.trim()) return;
        await onAddExpense(input);
        setInput('');
        Keyboard.dismiss();
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                value={input}
                onChangeText={setInput}
                placeholder="e.g., Spent 500 on lunch at Taj"
                placeholderTextColor="#999"
                multiline
            />
            <TouchableOpacity
                style={[styles.button, (!input.trim() || isLoading) && styles.buttonDisabled]}
                onPress={handlePress}
                disabled={!input.trim() || isLoading}
            >
                {isLoading ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={styles.buttonText}>Add</Text>
                )}
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 16,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    input: {
        fontSize: 16,
        marginBottom: 12,
        color: '#333',
        minHeight: 40,
    },
    button: {
        backgroundColor: '#000',
        padding: 14,
        borderRadius: 12,
        alignItems: 'center',
    },
    buttonDisabled: {
        backgroundColor: '#ccc',
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },
});
