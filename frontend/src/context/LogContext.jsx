import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const LogContext = createContext();

export const localDateKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;

const INITIAL_CUSTOM_PRODUCTS = [
  {
    id: 'mock-1',
    name: 'Owsianka domowa z bananem',
    calories_100g: 145,
    protein_100g: 4.5,
    carbs_100g: 24.0,
    fat_100g: 3.2,
    status: 'oczekuje',
    source: 'custom',
    author: 'julia@nutritrack.pl',
  },
  {
    id: 'mock-2',
    name: 'Sernik proteinowy domowy',
    calories_100g: 162,
    protein_100g: 14.8,
    carbs_100g: 12.5,
    fat_100g: 5.4,
    status: 'oczekuje',
    source: 'custom',
    author: 'julia@nutritrack.pl',
  },
];

export function LogProvider({ children }) {
  const { user } = useAuth();
  const [dateKey, setDateKey] = useState(() => localDateKey());

  const storageKey = `nutritrack_entries_${user?.email ?? 'anon'}_${dateKey}`;
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      setEntries(saved ? JSON.parse(saved) : []);
    } catch {
      setEntries([]);
    }
  }, [storageKey]);

  const saveEntries = (next) => {
    setEntries(next);
    localStorage.setItem(storageKey, JSON.stringify(next));
  };

  const [customProducts, setCustomProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('nutritrack_custom_products');
      return saved ? JSON.parse(saved) : INITIAL_CUSTOM_PRODUCTS;
    } catch {
      return INITIAL_CUSTOM_PRODUCTS;
    }
  });

  useEffect(() => {
    localStorage.setItem('nutritrack_custom_products', JSON.stringify(customProducts));
  }, [customProducts]);

  const goalStorageKey = `nutritrack_daily_goal_${user?.email ?? 'anon'}`;
  const [dailyGoal, setDailyGoal] = useState(2000);

  useEffect(() => {
    try {
      const savedGoal = localStorage.getItem(goalStorageKey);
      setDailyGoal(savedGoal ? Number(savedGoal) : 2000);
    } catch {
      setDailyGoal(2000);
    }
  }, [goalStorageKey]);

  const updateDailyGoal = (newGoal) => {
    if (newGoal > 0) {
      const rounded = Math.round(newGoal);
      setDailyGoal(rounded);
      localStorage.setItem(goalStorageKey, String(rounded));
    }
  };

  const addEntry = (entryData) => {
    const newEntry = {
      id: crypto.randomUUID(),
      ...entryData,
    };
    saveEntries([...entries, newEntry]);
  };

  const removeEntry = (entryId) => {
    saveEntries(entries.filter((x) => x.id !== entryId));
  };

  const shiftDay = (delta) => {
    const d = new Date(`${dateKey}T12:00:00`);
    d.setDate(d.getDate() + delta);
    setDateKey(localDateKey(d));
  };

  const addCustomProduct = (productData) => {
    const newProduct = {
      id: `custom-${crypto.randomUUID()}`,
      ...productData,
      status: 'oczekuje',
      source: 'custom',
      author: user?.email ?? 'anon',
    };
    setCustomProducts((prev) => [newProduct, ...prev]);
  };

  const approveCustomProduct = (productId) => {
    setCustomProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, status: 'zatwierdzony', source: 'local' } : p
      )
    );
  };

  const rejectCustomProduct = (productId) => {
    setCustomProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  return (
    <LogContext.Provider
      value={{
        dateKey,
        shiftDay,
        dailyGoal,
        updateDailyGoal,
        entries,
        addEntry,
        removeEntry,
        customProducts,
        addCustomProduct,
        approveCustomProduct,
        rejectCustomProduct,
      }}
    >
      {children}
    </LogContext.Provider>
  );
}

export const useLog = () => useContext(LogContext);