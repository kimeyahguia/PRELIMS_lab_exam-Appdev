import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Category = 'Food' | 'Transpo' | 'Bills';
type FilterTab = 'All' | Category;

interface Expense {
  id: string;
  name: string;
  amount: number;
  category: Category;
}

const CATEGORY_ICONS: Record<Category, string> = {
  Food: '🍟',
  Transpo: '🚗',
  Bills: '💵',
};

const PLACEHOLDERS: Record<FilterTab, string> = {
  All: 'Wala pang gastos na naka-record.',
  Food: 'Wala pang food expense.',
  Transpo: 'Wala pang transpo expense.',
  Bills: 'Wala pang bills na naka-add.',
};

const STORAGE_KEY = 'expenses_data';

export default function ExpenseTracker() {

    const [expenses, setExpenses] = useState<Expense[]>([
    { id: '1', name: 'Jollibee Lunch', amount: 180, category: 'Food' },
    { id: '2', name: 'Angkas Ride', amount: 95, category: 'Transpo' },
    { id: '3', name: 'Meralco Bill', amount: 1500, category: 'Bills' },
  ]);

  const [itemName, setItemName] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('Food');
  const [filterTab, setFilterTab] = useState<FilterTab>('All');

  const CATEGORIES: Category[] = ['Food', 'Transpo', 'Bills'];
  const FILTER_TABS: FilterTab[] = ['All', 'Food', 'Transpo', 'Bills'];

 
  useEffect(() => {
    async function loadExpenses() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) setExpenses(JSON.parse(raw));
      } catch (e) {
        console.error('Failed to load expenses:', e);
      }
    }
    loadExpenses();
  }, []);

  // Save to storage every time expenses change
  useEffect(() => {
    async function saveExpenses() {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
      } catch (e) {
        console.error('Failed to save expenses:', e);
      }
    }
    saveExpenses();
  }, [expenses]);

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const filtered =
    filterTab === 'All'
      ? expenses
      : expenses.filter((e) => e.category === filterTab);

  function handleAdd() {
    if (!itemName.trim()) {
      Alert.alert('Oops!', 'Lagyan mo ng pangalan ang item.');
      return;
    }
    const parsed = parseFloat(amount);
    if (!amount || isNaN(parsed) || parsed <= 0) {
      Alert.alert('Oops!', 'Mag-enter ng valid na amount.');
      return;
    }
    const newExpense: Expense = {
      id: Date.now().toString(),
      name: itemName.trim(),
      amount: parsed,
      category: selectedCategory,
    };
    setExpenses((prev) => [newExpense, ...prev]);
    setItemName('');
    setAmount('');
  }

  function handleDelete(id: string) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">

        <View style={styles.headerBar}>
          <Text style={styles.headerTitle}>My Expense Tracker</Text>
        </View>

        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>TOTAL (ALL)</Text>
          <Text style={styles.totalAmount}>₱{total.toLocaleString()}</Text>
        </View>

        <View style={styles.inputSection}>
          <TextInput
            style={styles.input}
            placeholder="Item (Baon, Pamasahe)"
            placeholderTextColor="#aaa"
            value={itemName}
            onChangeText={setItemName}
          />
          <TextInput
            style={styles.input}
            placeholder="Amount (₱)"
            placeholderTextColor="#aaa"
            keyboardType="decimal-pad"
            value={amount}
            onChangeText={setAmount}
          />

          <Text style={styles.selectLabel}>SELECT CATEGORY:</Text>
          <View style={styles.categoryRow}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[styles.catBtn, selectedCategory === cat && styles.catBtnActive]}
                onPress={() => setSelectedCategory(cat)}
              >
                <Text style={[styles.catBtnText, selectedCategory === cat && styles.catBtnTextActive]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
            <Text style={styles.addBtnText}>+ Add Expense</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.filterRow}>
          {FILTER_TABS.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.filterTab, filterTab === tab && styles.filterTabActive]}
              onPress={() => setFilterTab(tab)}
            >
              <Text style={[styles.filterTabText, filterTab === tab && styles.filterTabTextActive]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {filtered.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>{PLACEHOLDERS[filterTab]}</Text>
          </View>
        ) : (
          filtered.map((expense) => (
            <View key={expense.id} style={styles.expenseRow}>
              <Text style={styles.expenseIcon}>{CATEGORY_ICONS[expense.category]}</Text>
              <View style={styles.expenseInfo}>
                <Text style={styles.expenseName}>{expense.name}</Text>
                <Text style={styles.expenseCat}>{expense.category}</Text>
              </View>
              <Text style={styles.expenseAmount}>₱{expense.amount.toFixed(2)}</Text>
              <TouchableOpacity onPress={() => handleDelete(expense.id)}>
                <Text style={styles.deleteBtn}>✕</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f5f5f5' },
  container: { paddingBottom: 40 },
  headerBar: { backgroundColor: '#111',
    marginTop: 10, 
    paddingHorizontal: 20,
    paddingVertical: 18 },
  headerTitle: { color: '#fff', 
    fontSize: 18, 
    fontWeight: '700' },

  totalCard: { backgroundColor: '#10b981', 
    margin: 16, 
    borderRadius: 14, 
    padding: 20 },
  totalLabel: { color: '#c8f0d8', 
    fontSize: 12, fontWeight: '700', 
    letterSpacing: 1, 
    marginBottom: 4 },
  totalAmount: { color: '#fff', 
    fontSize: 36, 
    fontWeight: '800' },

  inputSection: {
    backgroundColor: '#fff', marginHorizontal: 16, borderRadius: 14,
    padding: 16, marginBottom: 16, elevation: 2,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, shadowOffset: { width: 0, height: 2 },
  },
  input: {
    borderWidth: 1, 
    borderColor: '#ddd', 
    borderRadius: 10,
    paddingHorizontal: 14, 
    paddingVertical: 12, fontSize: 15,
    color: '#333', marginBottom: 12, 
    backgroundColor: '#fafafa',
  },

  selectLabel: {
    fontSize: 11, fontWeight: '700', color: '#555', letterSpacing: 1, marginBottom: 8 },

  categoryRow: { flexDirection: 'row', 
    gap: 8, 
    marginBottom: 14 },

  catBtn: { flex: 1, 
    borderWidth: 1, 
    borderColor: '#d1d5db', 
    borderRadius: 8, 
    paddingVertical: 10, 
    alignItems: 'center', 
    backgroundColor: '#fff' },

  catBtnActive: { backgroundColor: '#1A6EBF', 
    borderColor: '#1A6EBF' },
  catBtnText: { fontSize: 14, color: '#555', 
    fontWeight: '500' },
  catBtnTextActive: { color: '#fff', 
    fontWeight: '700' },
    
  addBtn: { backgroundColor: '#111', borderRadius: 10, paddingVertical: 14, alignItems: 'center' },
  addBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  filterRow: { flexDirection: 'row', paddingHorizontal: 16, gap: 8, marginBottom: 12 },
  filterTab: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, backgroundColor: '#e8e8e8' },
  filterTabActive: { backgroundColor: '#111' },
  filterTabText: { fontSize: 13, color: '#555', fontWeight: '500' },
  filterTabTextActive: { color: '#fff', fontWeight: '700' },
  emptyContainer: { alignItems: 'center', paddingVertical: 40, paddingHorizontal: 32 },
  emptyText: { fontSize: 14, color: '#d1d5db', textAlign: 'center' },
  expenseRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    marginHorizontal: 16, marginBottom: 10, borderRadius: 12, padding: 14,
    elevation: 1, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, shadowOffset: { width: 0, height: 1 },
  },
  expenseIcon: { fontSize: 24, marginRight: 12 },
  expenseInfo: { flex: 1 },
  expenseName: { fontSize: 15, fontWeight: '600', color: '#222' },
  expenseCat: { fontSize: 12, color: '#888', marginTop: 2 },
  expenseAmount: { fontSize: 15, fontWeight: '700', color: '#D94040', marginRight: 12 },
  deleteBtn: { fontSize: 16, color: '#D94040', fontWeight: '700' },
});