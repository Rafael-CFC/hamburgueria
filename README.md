# Roteiro 03 (Atividade 1 — SIGAA) — Calculadora de Pedidos & Carrinho de Compras

**Programação para a Internet 2 (ProgWeb 2)** · CST em Sistemas para a Internet · IFSC Câmpus Garopaba
Estudante: Rafael Bittencourt Fenianos · Prof. André Moraes

## Objetivo
Calculadora de pedidos de uma hamburgueria (tema **Coxa Burgers**): o cliente monta o lanche,
escolhe adicionais, quantidade, tipo de entrega e cupom, e vê o total atualizado em tempo real.

## Tecnologias
HTML5 · Bootstrap 5.3.3 · Bootstrap Icons · jQuery 3.7.1 · LocalStorage

## Funcionalidades implementadas
- Escolha do lanche principal (`<select>` com preços no `value`)
- Adicionais opcionais com switches (`.form-switch`): bacon, queijo, batata frita e bebida — somados com `:checked` + `.each()`
- Quantidade com botões `-` / `+` (`.input-group`) e proteção contra valores inválidos (`|| 1`, mínimo 1)
- Tipo de entrega (retirada grátis ou entrega expressa)
- Cupons de desconto: `COXA10` (10% no subtotal) e `FRETEGRATIS` (zera a entrega), com feedback de cupom válido/inválido
- Cálculo automático de subtotal, entrega, desconto e total com `.on('change')` e `.on('input change')`
- Conversão segura com `parseFloat` / `parseInt` e fallback `|| 0`
- Formatação monetária brasileira `R$ X,XX` (`.toFixed(2).replace('.', ',')`)
- Rascunho do pedido salvo automaticamente no `localStorage` (`rascunho_pedido`) e restaurado ao pressionar F5;
  "Finalizar Pedido" grava o pedido e "Limpar Pedido" apaga o rascunho

## Como executar
Abra `index.html` no navegador (ou com o Live Server).

## Demonstração
GitHub Pages: https://rafael-cfc.github.io/hamburgueria/
