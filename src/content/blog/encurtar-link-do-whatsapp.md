---
title: 'Como encurtar o link do WhatsApp (e deixar com o nome da sua marca)'
seoTitle: Como encurtar link do WhatsApp e personalizar
description: Veja como encurtar o link do WhatsApp com mensagem, as vantagens e os riscos dos encurtadores e como criar um link curto com o domínio da sua marca.
pubDate: 2026-12-01
tags: [link do whatsapp, encurtador, wa.me]
faq:
  - question: Como deixar o link do WhatsApp mais curto?
    answer: Você pode encurtar a mensagem pronta, usar o link curto do WhatsApp Business, usar um encurtador de links ou criar um redirecionamento no seu próprio domínio, como seusite.com.br/whatsapp. A última opção é a mais confiável e profissional.
  - question: Encurtador de link para WhatsApp é seguro?
    answer: Encurtadores conhecidos são seguros, mas têm desvantagens. O cliente não vê para onde vai, alguns planos gratuitos limitam ou removem links e alterar o destino pode ser recurso pago. Prefira um redirecionamento no seu domínio.
  - question: Posso trocar o número sem mudar o link divulgado?
    answer: Sim, se você usar um redirecionamento no seu domínio ou um encurtador que permita editar o destino. Basta apontar o link para o novo número. Com o link wa.me direto, é preciso substituir em todos os lugares.
cta:
  title: Primeiro gere o link completo
  text: Crie o link wa.me com a mensagem certa e depois encurte como preferir.
---

O link do WhatsApp **sem mensagem** já é curto: `wa.me/5511999999999`. Mas quando você adiciona uma mensagem pronta, ele cresce, e muito. Um link com uma frase simples pode passar de 100 caracteres, cheio de `%20` e `%C3%A1`.

Isso atrapalha em vários lugares: material impresso, vídeos, conversas e, principalmente, [QR Codes](/blog/qr-code-do-whatsapp/), que ficam mais densos e difíceis de ler. Neste guia você conhece **4 jeitos de encurtar o link do WhatsApp** e qual é o melhor para cada caso.

## Por que o link com mensagem fica longo

A mensagem precisa ser **codificada para URL**: cada espaço vira `%20`, cada letra acentuada vira uma sequência como `%C3%A1`. Veja:

- Mensagem: _"Olá, quero um orçamento"_ (23 caracteres)
- No link: `Ol%C3%A1%2C%20quero%20um%20or%C3%A7amento` (41 caracteres)

Entenda todos os detalhes em [o que é wa.me](/blog/o-que-e-wa-me/).

## Jeito 1: encurte a própria mensagem

Antes de qualquer ferramenta, revise o texto. Mensagens prontas funcionam melhor curtas:

- ❌ _"Olá, tudo bem? Vi o perfil de vocês no Instagram e gostaria de receber mais informações sobre os produtos e os preços"_
- ✅ _"Olá! Vim pelo Instagram e quero saber os preços."_

Menos acentos e menos palavras deixam o link bem menor. Veja mais em [mensagens prontas para WhatsApp](/blog/mensagens-prontas-para-whatsapp/).

## Jeito 2: link curto do WhatsApp Business

O **WhatsApp Business** tem, nas ferramentas comerciais, a opção de **link curto**. Ele gera um endereço como `wa.me/message/ABCDEF123` com uma **mensagem padrão** que você define no aplicativo.

- ✅ curto e oficial;
- ✅ você muda a mensagem sem mudar o link;
- ❌ só existe **um** link curto por conta, com uma mensagem por vez;
- ❌ não dá para ter mensagens diferentes por canal.

## Jeito 3: encurtadores de link

Serviços de encurtamento transformam o link longo em algo como `exemplo.link/abc123`.

**Vantagens:**

- link bem curto;
- alguns mostram **quantos cliques** o link recebeu;
- planos pagos permitem **editar o destino** depois.

**Desvantagens:**

- o cliente **não vê para onde vai**, o que reduz a confiança e lembra golpes;
- algumas plataformas e filtros de spam desconfiam de links encurtados;
- planos gratuitos podem **limitar, expirar ou remover** links;
- se o serviço sair do ar, **todos os seus links param de funcionar**, inclusive os impressos.

## Jeito 4: link com o domínio da sua marca (o melhor)

Se você tem um site, crie um **redirecionamento** no seu próprio domínio:

```
seusite.com.br/whatsapp  →  https://wa.me/5511999999999?text=...
```

**Por que é o melhor:**

- **confiança:** o cliente vê o nome da sua marca;
- **fácil de lembrar e de falar** em vídeos e no rádio: "seusite ponto com ponto br barra whatsapp";
- **você controla:** mudou de número? Troca o destino e todos os materiais continuam funcionando;
- **vários links por canal:** `/whatsapp-instagram`, `/whatsapp-loja`, `/whatsapp-anuncio`.

### Como criar o redirecionamento

Depende de onde o seu site está:

- **WordPress:** use um plugin de redirecionamento (procure por "Redirection" nos plugins). Crie um redirecionamento 301 de `/whatsapp` para o link gerado.
- **Hospedagem com Apache:** no arquivo `.htaccess`, adicione uma linha como:

  ```
  Redirect 301 /whatsapp https://wa.me/5511999999999?text=Ol%C3%A1
  ```

- **Cloudflare:** crie uma regra de redirecionamento no painel do domínio.
- **Construtores de site (Wix, Shopify e outros):** procure por "redirecionamentos de URL" nas configurações de SEO ou de domínio.

Depois de configurar, **teste** no celular e no computador.

## Qual escolher?

| Situação | Melhor opção |
| --- | --- |
| Link para a bio, sem exigência de tamanho | Link wa.me direto, com mensagem curta |
| Um link curto rápido, sem site | Link curto do WhatsApp Business |
| Material impresso e QR Code | Domínio próprio (ou link wa.me com mensagem curta) |
| Vários canais com medição | Domínio próprio, um caminho por canal |
| Campanha temporária | Encurtador confiável ou domínio próprio |

## Resumo

Para encurtar o link do WhatsApp, comece reduzindo a mensagem. Para algo oficial e simples, use o link curto do WhatsApp Business. Para material impresso e controle total, crie um redirecionamento no seu domínio. Em todos os casos, o primeiro passo é ter o link completo correto: gere o seu no [GeraZap](/#gerador).
