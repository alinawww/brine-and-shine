import { useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { normalizeStartedAt } from '../domain/startDate';
import { createLocalStore, useLocalStore } from './localStore';

/** What the user chose. Ready-ness is never stored; see Phase in domain/fermentation. */
export type JarStatus = 'draft' | 'fermenting' | 'eaten';

export interface Jar {
  id: string;
  name: string;
  ingredient: string;
  additionalIngredients: string[];
  brineType: 'salt' | 'vinegar';
  spices: string[];
  /** ISO timestamp (older jars stored "YYYY-MM-DD"; normalized on load). */
  dateStarted: string;
  status: JarStatus;
  grams: number;
  jarSize: string;
}

const NO_JARS: Jar[] = [];

function parseJars(raw: string | null): Jar[] {
  const jars = raw ? (JSON.parse(raw) as (Partial<Omit<Jar, 'status'>> & { status?: string })[]) : [];
  return jars.map(j => ({
    grams: 800, jarSize: 'medium', additionalIngredients: [],
    ...j,
    // 'ready' used to be a stored status; it is now worked out from the dates.
    status: j.status === 'ready' ? 'fermenting' : j.status,
    dateStarted: normalizeStartedAt(j.dateStarted ?? new Date().toISOString()),
  } as Jar));
}

const jarStore = createLocalStore('brineandshine_jars', parseJars, NO_JARS);

export function useJars() {
  const jars = useLocalStore(jarStore);

  const addJar = useCallback((data: Omit<Jar, 'id'>): string => {
    const jar: Jar = { ...data, id: uuidv4() };
    jarStore.set([...jarStore.get(), jar]);
    return jar.id;
  }, []);

  const updateJar = useCallback((id: string, updates: Partial<Omit<Jar, 'id'>>) => {
    jarStore.set(jarStore.get().map(j => (j.id === id ? { ...j, ...updates } : j)));
  }, []);

  const deleteJar = useCallback((id: string) => {
    jarStore.set(jarStore.get().filter(j => j.id !== id));
  }, []);

  return { jars, addJar, updateJar, deleteJar };
}
