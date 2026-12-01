---
title: 'Link do WhatsApp não funciona? Erros comuns e como corrigir'
seoTitle: Link do WhatsApp não funciona? Veja como corrigir
description: O seu link do WhatsApp (wa.me) não abre a conversa ou dá número inválido? Veja os erros mais comuns, como identificar cada um e como corrigir.
pubDate: 2026-12-01
tags: [link do whatsapp, problemas, wa.me]
faq:
  - question: Por que o link do WhatsApp diz que o número é inválido?
    answer: Geralmente porque falta o código do país 55, há um zero antes do DDD, o número tem formatação como espaços e traços ou o número não tem uma conta ativa no WhatsApp.
  - question: Por que a mensagem pronta aparece cortada?
    answer: Porque algum caractere especial, como & ou #, não foi codificado no link. Gere o link em uma ferramenta que faça a codificação automaticamente, como o GeraZap.
  - question: O link do WhatsApp não abre no computador. O que fazer?
    answer: No computador, o link abre o WhatsApp Web ou o aplicativo para desktop. Se você não estiver conectado, aparece o QR Code para entrar. Conecte o WhatsApp ou abra o link pelo celular.
cta:
  title: Gere um link sem erros
  text: O gerador formata o número e codifica a mensagem automaticamente.
---

Você criou o link do WhatsApp, divulgou, e alguém avisa que "não abre" ou que aparece **"número inválido"**. Quase sempre o problema está em um detalhe do número ou do formato do link. Veja abaixo os erros mais comuns e como corrigir cada um.

## Como deve ser um link correto

Antes de procurar o erro, compare o seu link com o formato correto:

```
https://wa.me/5511999999999?text=Ol%C3%A1
```

- `https://wa.me/`: endereço oficial de conversa do WhatsApp;
- `55`: código do Brasil;
- `11`: DDD;
- `999999999`: número do telefone;
- `?text=...`: mensagem pronta (opcional).

O número precisa estar **todo junto, só com dígitos**: sem `+`, sem espaços, sem parênteses e sem traços.

## 1. Esqueceu o código do país (55)

Sem o `55` no início, o WhatsApp interpreta o DDD como código de outro país e não encontra o número.

- ❌ `https://wa.me/11999999999`
- ✅ `https://wa.me/5511999999999`

## 2. Colocou zero ou código de operadora antes do DDD

Hábitos de ligação como `011` ou `021 11` não servem no link.

- ❌ `https://wa.me/55011999999999`
- ✅ `https://wa.me/5511999999999`

## 3. Usou +, espaços, parênteses ou traços

O link não aceita formatação no número.

- ❌ `https://wa.me/+55 (11) 99999-9999`
- ✅ `https://wa.me/5511999999999`

## 4. O número não tem WhatsApp (ou mudou)

Se o número estiver certo mas não tiver uma conta ativa no WhatsApp, a conversa não abre e o aplicativo avisa que o número é inválido. Confira se o WhatsApp está instalado e ativo **naquele número**, principalmente se você trocou de chip ou migrou para o WhatsApp Business em outro aparelho.

## 5. Faltou ou sobrou o nono dígito

Celulares no Brasil têm 9 dígitos depois do DDD, começando por 9. Se você copiou um número antigo, com 8 dígitos, adicione o 9 na frente. Números fixos (8 dígitos) também podem ter WhatsApp Business: nesse caso, use o número fixo como ele é, sem acrescentar o 9.

## 6. Mensagem com caracteres especiais sem codificar

Espaços, acentos, `&`, `#` e `?` dentro da mensagem precisam ser codificados no link (por exemplo, espaço vira `%20`). Se você montou o link à mão, um `&` ou `#` no texto pode cortar a mensagem pela metade.

Ao usar o [gerador do GeraZap](/#gerador), essa codificação é feita automaticamente, inclusive para emojis e quebras de linha.

## 7. Link copiado pela metade

Links com mensagem ficam longos, e é fácil copiar só uma parte. Teste o link exatamente como ele foi publicado: clique nele a partir da bio, do site ou da mensagem onde ele está.

## 8. Abriu no computador sem WhatsApp conectado

No computador, o link abre o **WhatsApp Web** ou o aplicativo para desktop. Se a pessoa não estiver conectada, ela verá a tela para escanear o QR Code antes de conseguir conversar. Não é um erro do link: basta conectar o WhatsApp no computador ou abrir o link pelo celular.

## 9. O navegador do Instagram ou do Facebook pediu confirmação

Quando o link é aberto dentro do Instagram ou do Facebook, o navegador interno do app às vezes mostra uma página intermediária ou pergunta se deseja abrir o WhatsApp. É um comportamento normal: basta tocar em **Abrir** ou **Continuar para o chat**.

## Checklist rápido

- [ ] O link começa com `https://wa.me/55`?
- [ ] Depois do 55 vem o DDD, sem zero?
- [ ] O número tem só dígitos, sem `+`, espaços ou traços?
- [ ] O número tem WhatsApp ativo?
- [ ] Você testou o link exatamente onde ele foi publicado?

Para entender o formato desde o início, veja o guia [como criar link do WhatsApp](/blog/como-criar-link-do-whatsapp/). O jeito mais fácil de evitar todos esses erros é gerar o link automaticamente no [GeraZap](/#gerador) e clicar em **Testar Link** antes de divulgar.
