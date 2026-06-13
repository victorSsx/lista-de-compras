import type { Item } from "./types";

const STORAGE_KEY = "lista-de-compras:v3";

export function formatBRL(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number.isFinite(value) ? value : 0);
}

export function uid(): string {
  return (
    Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)
  );
}

export function subtotal(item: Item): number {
  return (item.price || 0) * (item.quantity || 0);
}

export function loadItems(): Item[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalize);
  } catch {
    return [];
  }
}

export function saveItems(items: Item[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* ignore quota / privacy errors */
  }
}

function normalize(raw: unknown): Item {
  const x = (raw ?? {}) as Record<string, unknown>;
  return {
    id: typeof x.id === "string" ? x.id : uid(),
    name: typeof x.name === "string" ? x.name : "",
    quantity: Number(x.quantity) >= 0 ? Number(x.quantity) : 1,
    price: Number(x.price) >= 0 ? Number(x.price) : 0,
    checked: Boolean(x.checked),
    createdAt: Number(x.createdAt) > 0 ? Number(x.createdAt) : Date.now(),
  };
}
