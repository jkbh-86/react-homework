import { createContext, useContext, useState, useCallback } from 'react';
import type { Lottery } from '../../types';

interface LotteryContextType {
    selectedIds: Set<string>;
    toggleSelection: (id: string) => void;
    getSelectedLotteries: (allLotteries: Lottery[]) => Lottery[];
    clearSelection: () => void;
  }

const LotterySelectionContext = createContext<LotteryContextType | null>(null);

export function LotterySelectionProvider({ children }: { children: React.ReactNode }) {
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

    const toggleSelection = useCallback((id: string) => {
        setSelectedIds(prev => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    }, []);

    const getSelectedLotteries = useCallback((allLotteries: Lottery[]) => {
        return allLotteries.filter(l => l.id && selectedIds.has(l.id));
    }, [selectedIds]);

    const clearSelection = useCallback(() => setSelectedIds(new Set()), []);

    return (
        <LotterySelectionContext.Provider value={{ selectedIds, toggleSelection, getSelectedLotteries, clearSelection }}>
        {children}
        </LotterySelectionContext.Provider>
    );
}

export function useLotteryContext() {
    const ctx = useContext(LotterySelectionContext);
    if (!ctx) throw new Error('useLotterySelection must be used within LotterySelectionProvider');
    return ctx;
}