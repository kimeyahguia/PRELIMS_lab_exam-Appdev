import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

type Category = 'Food' | 'Transpo' | 'Bills';
type FilterTab = 'All' | Category;

export interface Expense {
  id: string;
  name: string;
  amount: number;
  category: Category;
}

export const CATEGORY_ICONS: Record<Category, string> = {
  Food: '🍟',
  Transpo: '🚗',
  Bills: '💵',
};

export const CATEGORIES: Category[] = ['Food', 'Transpo', 'Bills'];
export const FILTER_TABS: FilterTab[] = ['All', 'Food', 'Transpo', 'Bills'];

export const PLACEHOLDERS: Record<FilterTab, string> = {
  All: 'Wala pang gastos na naka-record.',
  Food: 'Wala pang food expense.',
  Transpo: 'Wala pang transpo expense.',
  Bills: 'Wala pang bills na naka-add.',
};

// ─── HeaderBar ───────────────────────────────────────────────
interface HeaderBarProps {
  title?: string;
}

export function HeaderBar({ title = 'My Expense Tracker' }: HeaderBarProps) {
  return (
    <View style={styles.headerBar}>
      <Text style={styles.headerTitle}>{title}</Text>
    </View>
  );
}

// ─── TotalCard ───────────────────────────────────────────────
interface TotalCardProps {
  total: number;
}

export function TotalCard({ total }: TotalCardProps) {
  return (
    <View style={styles.totalCard}>
      <Text style={styles.totalLabel}>TOTAL (ALL)</Text>
      <Text style={styles.totalAmount}>₱{total.toLocaleString()}</Text>
    </View>
  );
}

// ─── InputSection ────────────────────────────────────────────
interface InputSectionProps {
  itemName: string;
  amount: string;
  selectedCategory: Category;
  onChangeItemName: (value: string) => void;
  onChangeAmount: (value: string) => void;
  onSelectCategory: (category: Category) => void;
  onAdd: () => void;
}

export function InputSection({
  itemName,
  amount,
  selectedCategory,
  onChangeItemName,
  onChangeAmount,
  onSelectCategory,
  onAdd,
}: InputSectionProps) {
  return (
    <View style={styles.inputSection}>
      <TextInput
        style={styles.input}
        placeholder="Item (Baon, Pamasahe)"
        placeholderTextColor="#aaa"
        value={itemName}
        onChangeText={onChangeItemName}
      />
      <TextInput
        style={styles.input}
        placeholder="Amount (₱)"
        placeholderTextColor="#aaa"
        keyboardType="decimal-pad"
        value={amount}
        onChangeText={onChangeAmount}
      />

      <Text style={styles.selectLabel}>SELECT CATEGORY:</Text>
      <View style={styles.categoryRow}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.catBtn, selectedCategory === cat && styles.catBtnActive]}
            onPress={() => onSelectCategory(cat)}
          >
            <Text style={[styles.catBtnText, selectedCategory === cat && styles.catBtnTextActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.addBtn} onPress={onAdd}>
        <Text style={styles.addBtnText}>+ Add Expense</Text>
      </TouchableOpacity>
    </View>
  );
}

// ─── FilterRow ───────────────────────────────────────────────
interface FilterRowProps {
  activeTab: FilterTab;
  onSelectTab: (tab: FilterTab) => void;
}

export function FilterRow({ activeTab, onSelectTab }: FilterRowProps) {
  return (
    <View style={styles.filterRow}>
      {FILTER_TABS.map((tab) => (
        <TouchableOpacity
          key={tab}
          style={[styles.filterTab, activeTab === tab && styles.filterTabActive]}
          onPress={() => onSelectTab(tab)}
        >
          <Text style={[styles.filterTabText, activeTab === tab && styles.filterTabTextActive]}>
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

// ─── ExpenseRow ──────────────────────────────────────────────
interface ExpenseRowProps {
  expense: Expense;
  onDelete: (id: string) => void;
}

export function ExpenseRow({ expense, onDelete }: ExpenseRowProps) {
  return (
    <View style={styles.expenseRow}>
      <Text style={styles.expenseIcon}>{CATEGORY_ICONS[expense.category]}</Text>
      <View style={styles.expenseInfo}>
        <Text style={styles.expenseName}>{expense.name}</Text>
        <Text style={styles.expenseCat}>{expense.category}</Text>
      </View>
      <Text style={styles.expenseAmount}>₱{expense.amount.toFixed(2)}</Text>
      <TouchableOpacity onPress={() => onDelete(expense.id)}>
        <Text style={styles.deleteBtn}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}

// ─── EmptyState ──────────────────────────────────────────────
interface EmptyStateProps {
  filterTab: FilterTab;
}

export function EmptyState({ filterTab }: EmptyStateProps) {
  return (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>{PLACEHOLDERS[filterTab]}</Text>
    </View>
  );
}

// ─── Styles ──────────────────────────────────────────────────
const styles = StyleSheet.create({
  headerBar: {
    backgroundColor: '#111',
    marginTop: 10,
    paddingHorizontal: 20,
    paddingVertical: 18,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },

  totalCard: {
    backgroundColor: '#10b981',
    margin: 16,
    borderRadius: 14,
    padding: 20,
  },
  totalLabel: {
    color: '#c8f0d8',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 4,
  },
  totalAmount: {
    color: '#fff',
    fontSize: 36,
    fontWeight: '800',
  },

  inputSection: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#333',
    marginBottom: 12,
    backgroundColor: '#fafafa',
  },
  selectLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#555',
    letterSpacing: 1,
    marginBottom: 8,
  },
  categoryRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  catBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  catBtnActive: {
    backgroundColor: '#1A6EBF',
    borderColor: '#1A6EBF',
  },
  catBtnText: {
    fontSize: 14,
    color: '#555',
    fontWeight: '500',
  },
  catBtnTextActive: {
    color: '#fff',
    fontWeight: '700',
  },
  addBtn: {
    backgroundColor: '#111',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  addBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },

  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 12,
  },
  filterTab: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#e8e8e8',
  },
  filterTabActive: {
    backgroundColor: '#111',
  },
  filterTabText: {
    fontSize: 13,
    color: '#555',
    fontWeight: '500',
  },
  filterTabTextActive: {
    color: '#fff',
    fontWeight: '700',
  },

  expenseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: 12,
    padding: 14,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },
  expenseIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  expenseInfo: {
    flex: 1,
  },
  expenseName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#222',
  },
  expenseCat: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  expenseAmount: {
    fontSize: 15,
    fontWeight: '700',
    color: '#D94040',
    marginRight: 12,
  },
  deleteBtn: {
    fontSize: 16,
    color: '#D94040',
    fontWeight: '700',
  },

  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 14,
    color: '#d1d5db',
    textAlign: 'center',
  },
});