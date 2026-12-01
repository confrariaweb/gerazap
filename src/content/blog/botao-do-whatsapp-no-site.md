---
title: 'Botão do WhatsApp no site: como colocar (HTML, WordPress e mais)'
seoTitle: 'Como colocar botão do WhatsApp no site (com código)'
description: Veja como colocar um botão do WhatsApp no site com código HTML pronto, em WordPress, Wix e lojas virtuais, além de dicas para aumentar os cliques.
pubDate: 2026-12-01
tags: [site, botão do whatsapp, tutorial]
faq:
  - question: Como colocar o botão do WhatsApp no site?
    answer: Gere o link do WhatsApp no GeraZap e use-o como destino de um botão ou link no seu site. Para um botão flutuante, cole o código HTML e CSS deste artigo antes do fechamento da tag body, ou use um plugin no WordPress.
  - question: O botão flutuante do WhatsApp deixa o site lento?
    answer: Não, se for feito com HTML e CSS simples, como o exemplo deste artigo. Plugins pesados ou scripts de terceiros podem impactar a velocidade, então prefira soluções leves.
  - question: Como saber quantas pessoas clicaram no botão do WhatsApp?
    answer: No Google Analytics 4, a medição otimizada registra cliques em links para outros domínios, como wa.me, no evento click. Você também pode criar um evento próprio para o botão.
  - question: Onde posicionar o botão do WhatsApp no site?
    answer: O padrão é um botão flutuante no canto inferior direito, visível em todas as páginas, somado a botões fixos em pontos estratégicos, como na página de produto, de preços e de contato.
cta:
  title: Gere o link do seu botão
  text: Crie o link com mensagem que identifica o site e cole no botão.
  message: Olá! Vim pelo site e gostaria de mais informações.
---

Um **botão do WhatsApp no site** é uma das formas mais simples de transformar visitantes em conversas. Em vez de procurar um formulário ou copiar um número, o visitante toca no botão e já está falando com você.

Neste guia você vai aprender a **colocar o botão do WhatsApp no site** com código pronto, em WordPress, Wix e lojas virtuais, além de boas práticas para que ele realmente gere contatos.

## Passo 1: gere o link do botão

Todo botão de WhatsApp é, na prática, um link `wa.me`. Crie o seu no [gerador do GeraZap](/#gerador) com uma mensagem que identifique a origem, por exemplo:

_"Olá! Vim pelo site e gostaria de mais informações."_

Se o seu site tem páginas com objetivos diferentes, vale ter links diferentes:

| Página | Mensagem sugerida |
| --- | --- |
| Página inicial | Olá! Vim pelo site e quero mais informações. |
| Página de produto | Olá! Tenho interesse no produto que vi no site. |
| Página de preços | Olá! Quero um orçamento personalizado. |
| Página de contato | Olá! Gostaria de falar com um atendente. |

## Passo 2: escolha o tipo de botão

- **Botão flutuante:** fica fixo no canto da tela em todas as páginas. É o mais usado e o mais lembrado.
- **Botão no conteúdo:** aparece em pontos estratégicos, como abaixo da descrição do produto ou no fim de um artigo.
- **Link de texto:** um simples "fale com a gente no WhatsApp" dentro de parágrafos.

O ideal é combinar o **flutuante** com **botões no conteúdo** nas páginas que mais vendem.

## Código HTML do botão flutuante do WhatsApp

Cole o código abaixo antes do fechamento da tag `</body>` do seu site. Troque o link pelo que você gerou:

```html
<a href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Vim%20pelo%20site"
   class="botao-whatsapp" target="_blank" rel="noopener"
   aria-label="Fale conosco pelo WhatsApp">
  Fale no WhatsApp
</a>

<style>
  .botao-whatsapp {
    position: fixed;
    right: 20px;
    bottom: 20px;
    z-index: 9999;
    padding: 14px 22px;
    border-radius: 999px;
    background: #128c7e;
    color: #fff;
    font: 700 16px/1 system-ui, sans-serif;
    text-decoration: none;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
  }
  .botao-whatsapp:hover { background: #075e54; }
</style>
```

Por que esse código é uma boa escolha:

- **Leve:** só HTML e CSS, sem scripts que deixam o site lento.
- **Acessível:** tem texto visível e `aria-label` para leitores de tela.
- **Bom contraste:** o verde escuro com texto branco é mais legível do que o verde claro tradicional.
- **Abre em nova aba:** no computador, o visitante não perde a página do seu site.

## Como colocar o botão do WhatsApp no WordPress

Você tem duas opções:

1. **Plugin:** procure em _Plugins > Adicionar novo_ por "WhatsApp". Existem plugins populares e gratuitos, como o Joinchat e o Click to Chat, que criam o botão flutuante com poucos cliques. Prefira os bem avaliados e atualizados recentemente.
2. **Sem plugin:** cole o código HTML acima em um bloco de **HTML personalizado** no rodapé (em _Aparência > Widgets_ ou no editor do tema). Assim você evita mais um plugin no site.

## Wix, Shopify, Nuvemshop e outras plataformas

Praticamente todo construtor de sites permite adicionar um **botão com link externo**:

- **Wix:** adicione um elemento de botão, defina o link como endereço web e cole o link do WhatsApp. Também há aplicativos de chat na loja do Wix.
- **Shopify e Nuvemshop:** procure nas configurações do tema por um campo de WhatsApp ou instale um aplicativo de botão de WhatsApp. Se o tema aceitar código personalizado, o HTML acima funciona.
- **Landing pages** (como RD Station, LeadLovers e similares): use o link do WhatsApp como destino do botão principal.

Os menus mudam com frequência, mas a lógica é sempre a mesma: **um botão cujo destino é o link wa.me**.

## Boas práticas para o botão gerar mais contatos

1. **Deixe claro o que acontece ao clicar:** "Fale no WhatsApp" ou "Peça seu orçamento no WhatsApp" funcionam melhor que um ícone sozinho.
2. **Não cubra conteúdo importante:** no celular, o botão não pode esconder o botão de compra, o menu ou avisos de cookies.
3. **Tamanho confortável para o dedo:** pelo menos 44 pixels de altura.
4. **Informe o horário de atendimento** perto do botão, se você não responde 24 horas.
5. **Responda rápido:** configure uma [mensagem de saudação](/blog/mensagem-de-saudacao-e-ausencia-whatsapp-business/) para ninguém ficar sem resposta.

## Como medir os cliques no botão

No **Google Analytics 4**, a medição otimizada registra automaticamente cliques em links que levam para outros domínios, como o `wa.me`, no evento `click`. Para análises mais detalhadas, você pode criar um evento próprio, como `clique_whatsapp`, pelo Google Tag Manager.

Some a isso mensagens diferentes por página e você saberá exatamente quais páginas geram mais conversas. Veja o método em [como saber de onde vêm os clientes do WhatsApp](/blog/como-saber-de-onde-vem-clientes-do-whatsapp/).

## Problemas comuns

- **O botão não abre a conversa:** confira o formato do número no link. O guia [link do WhatsApp não funciona](/blog/link-do-whatsapp-nao-funciona/) mostra os erros mais comuns.
- **O botão aparece duas vezes:** acontece quando há plugin e código manual ao mesmo tempo. Mantenha apenas um.
- **No computador, abre uma página do WhatsApp:** é o comportamento normal. Ela direciona para o WhatsApp Web ou o aplicativo para desktop.

## Resumo

Gere o link com uma mensagem que identifique o site no [GeraZap](/#gerador), coloque um botão flutuante leve e acessível, reforce com botões nas páginas mais importantes e acompanhe os cliques no Analytics. Simples, rápido e eficiente.
