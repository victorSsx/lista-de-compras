"use client";

import type { Item } from "@/lib/types";

interface Props {
  item: Item;
  onToggle: () => void;
  onUpdate: (patch: Partial<Item>) => void;
  onRemove: () => void;
}

export default function ListItem({ item, onToggle, onUpdate, onRemove }: Props) {
  return (
    <li className="row" data-done={item.checked}>
      <button
        className="check"
        data-on={item.checked}
        onClick={onToggle}
        aria-label={item.checked ? "Desmarcar" : "Marcar como comprado"}
      >
        ✓
      </button>

      <input
        className="row-name"
        value={item.name}
        onChange={(e) => onUpdate({ name: e.target.value })}
        placeholder="Item..."
        aria-label="Nome do item"
      />

      <input
        className="field-mini qty"
        type="number"
        inputMode="numeric"
        min={0}
        value={item.quantity}
        onChange={(e) =>
          onUpdate({ quantity: e.target.value === "" ? 0 : Number(e.target.value) })
        }
        aria-label="Quantidade"
      />

      <div className="price-wrap">
        <span className="price-prefix">R$</span>
        <input
          className="field-mini price"
          type="number"
          inputMode="decimal"
          min={0}
          step="0.01"
          placeholder="0,00"
          value={item.price || ""}
          onChange={(e) =>
            onUpdate({ price: e.target.value === "" ? 0 : Number(e.target.value) })
          }
          aria-label="Preço"
        />
      </div>

      <button className="del" onClick={onRemove} aria-label="Remover item">
        ×
      </button>
    </li>
  );
}
