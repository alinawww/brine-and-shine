import { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { normalizeStartedAt } from '../domain/startDate';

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

const STORAGE_KEY = 'brineandshine_jars';

function loadJars(): Jar[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const jars = raw ? (JSON.parse(raw) as (Partial<Omit<Jar, 'status'>> & { status?: string })[]) : [];
    return jars.map(j => ({
      grams: 800, jarSize: 'medium', additionalIngredients: [],
      ...j,
      // 'ready' used to be a stored status; it is now worked out from the dates.
      status: j.status === 'ready' ? 'fermenting' : j.status,
      dateStarted: normalizeStartedAt(j.dateStarted ?? new Date().toISOString()),
    } as Jar));
  } catch {
    return [];
  }
}

function persist(jars: Jar[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(jars));
}

export function useJars() {
  const [jars, setJars] = useState<Jar[]>(loadJars);

  const addJar = useCallback((data: Omit<Jar, 'id'>): string => {
    const jar: Jar = { ...data, id: uuidv4() };
    setJars(prev => {
      const next = [...prev, jar];
      persist(next);
      return next;
    });
    return jar.id;
  }, []);

  const updateJar = useCallback((id: string, updates: Partial<Omit<Jar, 'id'>>) => {
    setJars(prev => {
      const next = prev.map(j => (j.id === id ? { ...j, ...updates } : j));
      persist(next);
      return next;
    });
  }, []);

  const deleteJar = useCallback((id: string) => {
    setJars(prev => {
      const next = prev.filter(j => j.id !== id);
      persist(next);
      return next;
    });
  }, []);

  return { jars, addJar, updateJar, deleteJar };
}
