---
title: 'O que é wa.me? Entenda o link oficial do WhatsApp e seus formatos'
seoTitle: 'O que é wa.me e como funciona o link do WhatsApp'
description: Entenda o que é wa.me, como funciona o link oficial do WhatsApp, o parâmetro text, a diferença para api.whatsapp.com e os outros formatos de link do WhatsApp.
pubDate: 2026-12-01
tags: [wa.me, link do whatsapp, técnico]
faq:
  - question: O que significa wa.me?
    answer: wa.me é o domínio curto oficial do WhatsApp usado no recurso de clique para conversar. Um link como wa.me/5511999999999 abre uma conversa com aquele número no WhatsApp.
  - question: O link wa.me é seguro?
    answer: Sim. O domínio wa.me pertence ao WhatsApp. Ele apenas abre a conversa e não envia nada sozinho. Mesmo assim, confira sempre se o endereço começa exatamente com wa.me antes de clicar em links recebidos de desconhecidos.
  - question: Qual a diferença entre wa.me e api.whatsapp.com?
    answer: Na prática, os dois abrem a conversa com um número. O wa.me é o formato curto e recomendado. O api.whatsapp.com/send usa parâmetros phone e text e é um formato mais antigo, que continua funcionando.
  - question: Dá para criar um link wa.me sem número?
    answer: Sim. Um link como wa.me/?text= seguido de uma mensagem abre o WhatsApp para que a pessoa escolha para qual contato enviar aquele texto. É útil para botões de compartilhar.
cta:
  title: Monte seu link wa.me sem erro
  text: O gerador formata o número e codifica a mensagem para você.
---

Se você já clicou em um botão de "fale conosco no WhatsApp", provavelmente passou por um link **wa.me**. Mas o que exatamente é o wa.me, como ele funciona e quais são os outros formatos de link do WhatsApp?

Este guia explica tudo, do básico aos detalhes técnicos.

## O que é wa.me

**wa.me** é o domínio curto oficial do WhatsApp para o recurso de **clique para conversar** (_click to chat_). Ele permite iniciar uma conversa com um número de telefone **sem salvá-lo na agenda**. Veja todos os jeitos de fazer isso em [como mandar mensagem no WhatsApp sem salvar o contato](/blog/mandar-mensagem-no-whatsapp-sem-salvar-contato/).

Quando alguém toca em um link wa.me:

1. o WhatsApp abre (no celular) ou uma página leva ao WhatsApp Web ou desktop (no computador);
2. a conversa com o número do link aparece;
3. se houver uma mensagem no link, ela aparece pronta no campo de texto;
4. **nada é enviado automaticamente:** a pessoa decide se envia.

## Anatomia do link wa.me

```
https://wa.me/5511999999999?text=Ol%C3%A1%2C%20quero%20um%20or%C3%A7amento
```

| Parte | Significado |
| --- | --- |
| `https://wa.me/` | Domínio oficial do clique para conversar |
| `55` | Código do país (Brasil) |
| `11` | DDD |
| `999999999` | Número de telefone |
| `?text=` | Início da mensagem pronta (opcional) |
| `Ol%C3%A1%2C%20...` | Mensagem codificada para URL |

### Regras do número

- formato internacional completo: **código do país + DDD + número**;
- **somente dígitos**: sem `+`, espaços, parênteses, traços ou zeros à esquerda;
- o número precisa ter uma conta **ativa** no WhatsApp.

### O parâmetro text

A mensagem precisa ser **codificada para URL** (_URL encoding_): espaço vira `%20`, quebra de linha vira `%0A`, letras acentuadas e emojis viram sequências de códigos. Caracteres como `&` e `#` sem codificação **quebram o link**. E, quanto mais longa a mensagem, maior o link. Se isso for um problema, veja [como encurtar o link do WhatsApp](/blog/encurtar-link-do-whatsapp/). Por isso, para mensagens com acentos e símbolos, um gerador evita erros. O [gerador do GeraZap](/#gerador) faz isso automaticamente.

## Outros formatos de link do WhatsApp

| Formato | Para que serve |
| --- | --- |
| `wa.me/55DDDNUMERO` | Abrir conversa com um número (recomendado) |
| `wa.me/55DDDNUMERO?text=...` | Abrir conversa com mensagem pronta |
| `wa.me/?text=...` | Abrir o WhatsApp para a pessoa **escolher o contato** e enviar o texto (útil para botões de compartilhar) |
| `api.whatsapp.com/send?phone=...&text=...` | Formato antigo equivalente ao wa.me, ainda funciona |
| `wa.me/message/...` | Link curto do WhatsApp Business, com mensagem padrão definida no app |
| `wa.me/c/55DDDNUMERO` | Abre o catálogo de uma conta comercial |
| `chat.whatsapp.com/...` | Convite para grupo (veja [link de grupo do WhatsApp](/blog/link-de-grupo-do-whatsapp/)) |
| `whatsapp.com/channel/...` | Link de um canal do WhatsApp |

### wa.me ou api.whatsapp.com?

Os dois funcionam. O **wa.me** é mais curto, mais fácil de ler e é o formato divulgado pelo WhatsApp. Se você tem links antigos com `api.whatsapp.com`, não precisa trocá-los, mas para novos links prefira o wa.me.

### Botão de compartilhar com wa.me

Um link sem número, como:

```
https://wa.me/?text=Olha%20esse%20gerador%20de%20link%3A%20https%3A%2F%2Fgeralinkzap.com.br
```

abre o WhatsApp com o texto pronto e deixa a pessoa escolher para quem enviar. É assim que muitos sites fazem o botão "compartilhar no WhatsApp".

## wa.me no celular x no computador

- **Celular:** o link abre direto o aplicativo do WhatsApp ou do WhatsApp Business.
- **Computador:** abre uma página intermediária do WhatsApp, que oferece continuar no **WhatsApp Web** ou no aplicativo para desktop.

## O link wa.me expira?

Não. O link é apenas um endereço com o número e a mensagem. Ele funciona **enquanto o número estiver ativo no WhatsApp**. Se você trocar de número, gere um novo link e substitua nos seus canais.

## Segurança

O domínio wa.me é do WhatsApp, mas golpistas podem usar links parecidos ou encurtados para enganar. Antes de clicar em links recebidos de desconhecidos:

- confira se o endereço começa **exatamente** com `wa.me` ou `api.whatsapp.com`;
- desconfie de mensagens pedindo dados pessoais, códigos ou pagamentos;
- nunca compartilhe o **código de verificação** do WhatsApp com ninguém.

## Como criar o seu link wa.me

1. Abra o [gerador do GeraZap](/#gerador).
2. Digite seu número com DDD.
3. Escreva a mensagem pronta (opcional).
4. Gere, teste e copie.

Precisa de ajuda com problemas? Veja [link do WhatsApp não funciona](/blog/link-do-whatsapp-nao-funciona/). Quer um passo a passo completo? Veja [como criar link do WhatsApp](/blog/como-criar-link-do-whatsapp/).

## Resumo

wa.me é o link oficial de clique para conversar do WhatsApp. O formato é `wa.me/` + código do país + DDD + número, com uma mensagem opcional no parâmetro `text`, sempre codificada. Ele não expira, não envia nada sozinho e funciona no celular e no computador.
