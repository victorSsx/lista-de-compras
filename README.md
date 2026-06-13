# 🛒 Lista de Compras

Uma lista de compras **simples** (estilo bloco de notas / checklist) com a identidade visual **preto e dourado** do portfólio do Victor, incluindo a **logo animada** (anel dourado giratório + brilho pulsante + flutuação). Feita com **Next.js 15 + TypeScript + Tailwind CSS**.

## ✨ Como funciona

- Digite um item no topo e aperte **Enter** (ou clique em **Adicionar**)
- Cada linha tem: **check** ✓, **nome** (editável), **quantidade** e **preço**
- Edite nome, quantidade e preço direto na linha, a qualquer momento
- O **total** é somado automaticamente no rodapé (preço × quantidade)
- Itens marcados como comprados vão **automaticamente para o fim** da lista
- **Limpar comprados** remove os marcados; **Limpar tudo** esvazia a lista
- A lista **começa vazia** e fica **salva no navegador** (localStorage)
- Funciona bem no **celular**

## 🎨 Identidade visual

- Tema escuro definido por variáveis CSS em [`app/globals.css`](app/globals.css): fundo `#080909`, dourado `#c7a447`/`#e1b842`, texto creme `#f5f2ec`.
- A logo é a imagem [`public/logo-victor.png`](public/logo-victor.png) dentro do anel dourado animado. **Para trocar a logo**, basta substituir esse arquivo (mantendo o nome) por outra imagem quadrada.

## 🚀 Como rodar

```bash
npm install     # instala as dependências (já feito)
npm run dev      # desenvolvimento → http://localhost:3000
```

Versão de produção:

```bash
npm run build
npm run start
```

## 🗂️ Estrutura

```
app/
  layout.tsx       # layout raiz + metadados
  page.tsx         # tela única (estado, adicionar, total, limpar)
  globals.css      # tema preto-e-dourado, animações e logo
components/
  ListItem.tsx     # uma linha (check, nome, qtd, preço, remover)
lib/
  types.ts         # o tipo Item
  utils.ts         # formatação de R$ e localStorage
public/
  logo-victor.png  # logo exibida no anel animado
```

## ☁️ Deploy na Vercel

O repositório git já foi inicializado com um commit inicial. Para publicar:

1. Crie um repositório vazio no GitHub e conecte:
   ```bash
   git remote add origin https://github.com/SEU_USUARIO/lista-de-compras.git
   git push -u origin main
   ```
2. Em [vercel.com](https://vercel.com), clique em **Add New → Project** e selecione o repositório.
3. A Vercel detecta o Next.js automaticamente — é só clicar em **Deploy**.
