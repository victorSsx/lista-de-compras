"use client";

import { useEffect, useMemo, useState } from "react";
import ListItem from "@/components/ListItem";
import ThemeToggle from "@/components/ThemeToggle";
import type { Item } from "@/lib/types";
import { formatBRL, loadItems, saveItems, subtotal, uid } from "@/lib/utils";

export default function Home() {
  const [items, setItems] = useState<Item[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    setItems(loadItems());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) saveItems(items);
  }, [items, loaded]);

  const addItem = () => {
    const name = draft.trim();
    if (!name) return;
    setItems((prev) => [
      ...prev,
      { id: uid(), name, quantity: 1, price: 0, checked: false, createdAt: Date.now() },
    ]);
    setDraft("");
  };

  const updateItem = (id: string, patch: Partial<Item>) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i)));

  const toggleItem = (id: string) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i))
    );

  const removeItem = (id: string) =>
    setItems((prev) => prev.filter((i) => i.id !== id));

  const clearChecked = () => setItems((prev) => prev.filter((i) => !i.checked));
  const clearAll = () => setItems([]);

  // Comprados vão para o fim da lista automaticamente (ordenação estável)
  const ordered = useMemo(
    () => [...items].sort((a, b) => Number(a.checked) - Number(b.checked)),
    [items]
  );
  const total = useMemo(
    () => items.reduce((s, i) => s + subtotal(i), 0),
    [items]
  );
  const checkedCount = items.filter((i) => i.checked).length;

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-logo">
            <span className="brand-logo-inner">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-victor.png" alt="Logo" className="brand-logo-img" />
            </span>
          </span>
          <div className="brand-text">
            <h1 className="brand-title">Lista de Compras</h1>
            <p className="tagline">Anote, marque ✓ e some os preços</p>
          </div>
        </div>
        <div className="topbar-actions">
          <ThemeToggle />
        </div>
      </header>

      <div className="card">
        <div className="bar bar-add">
          <span className="add-icon">➕</span>
          <input
            className="add-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addItem();
            }}
            placeholder="Adicionar item..."
            autoFocus
            aria-label="Adicionar item"
          />
          <button className="btn-primary" onClick={addItem} disabled={!draft.trim()}>
            Adicionar
          </button>
        </div>

        {!loaded ? (
          <p className="empty faint">Carregando...</p>
        ) : items.length === 0 ? (
          <div className="empty">
            <div className="empty-emoji">🛒</div>
            <p className="muted" style={{ margin: "12px 0 4px" }}>
              Sua lista está vazia.
            </p>
            <p className="faint" style={{ margin: 0, fontSize: 13 }}>
              Digite um item acima e aperte Enter.
            </p>
          </div>
        ) : (
          <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
            {ordered.map((item) => (
              <ListItem
                key={item.id}
                item={item}
                onToggle={() => toggleItem(item.id)}
                onUpdate={(patch) => updateItem(item.id, patch)}
                onRemove={() => removeItem(item.id)}
              />
            ))}
          </ul>
        )}

        {items.length > 0 && (
          <div className="bar bar-total">
            <span className="muted" style={{ fontSize: 12 }}>
              {items.length} {items.length === 1 ? "item" : "itens"}
              {checkedCount > 0 && ` • ${checkedCount} no carrinho`}
            </span>
            <span className="muted" style={{ fontSize: 14 }}>
              Total
              <strong
                style={{
                  color: "var(--primary)",
                  fontSize: 16,
                  fontWeight: 800,
                  marginLeft: 6,
                }}
              >
                {formatBRL(total)}
              </strong>
            </span>
          </div>
        )}
      </div>

      {items.length > 0 && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 20,
            marginTop: 16,
          }}
        >
          {checkedCount > 0 && (
            <button className="btn-ghost" onClick={clearChecked}>
              🧹 Limpar comprados ({checkedCount})
            </button>
          )}
          <button
            className="btn-ghost danger"
            onClick={() => {
              if (confirm("Apagar todos os itens da lista?")) clearAll();
            }}
          >
            Limpar tudo
          </button>
        </div>
      )}

      <footer
        className="faint"
        style={{ textAlign: "center", marginTop: 30, fontSize: 12 }}
      >
        🛒 seus itens ficam salvos neste navegador
      </footer>
    </div>
  );
}
