# Site da Dra. Daniella Cordeiro — Nutricionista (demonstração)

Site one-page estático (HTML, CSS e JavaScript puros, sem build). Prévia criada pela Planno para apresentar à cliente.

Publicado em: https://plannocorp.github.io/daniella-cordeiro-nutricionista/

## Conceito visual (v2, estilo página de produto Apple)

- **Tipografia:** fonte do sistema Apple (SF Pro via `-apple-system`), com Inter como fallback para Windows/Android. Títulos 700 com tracking negativo.
- **Cores:** branco e `#f5f5f7` alternando, texto `#1d1d1f`, cinza `#6e6e73`, um único acento verde `#4F6B3F` tirado das artes dela. Seção do prêmio em fundo escuro.
- **Efeitos:** no desktop, a foto do hero cresce enquanto a página rola (sticky); manifesto com as palavras acendendo uma a uma na rolagem; parallax leve na foto do diploma; entrada suave das seções. Tudo desligado com "reduzir movimento".
- **Seções:** hero, números, manifesto, atendimentos em bento grid, "a balança não conta toda a sua história", Honra ao Mérito, sobre, princípios, como funciona, galeria com 4 posts, depoimentos, dúvidas, CTA com mapa sob demanda.
- A v1 (Fraunces + simulador da balança com boneco) foi descartada.

## Conteúdo real já aplicado

Do Instagram @danicordeironutri: nome, "Nutricionista Clínica e Esportiva", CRN-1 29213, especialidades (emagrecimento, ganho de massa muscular, controle de doenças crônicas), consulta presencial e on-line, foto de perfil, 4 posts do feed na galeria e 1 no card de emagrecimento, a frase "alimentação saudável é comer de uma forma que você possa repetir pela vida toda", os quatro princípios da legenda de 20/11 e o texto do Dia do Nutricionista (31/08). Diploma de Honra ao Mérito da Câmara Municipal de Goiânia (Sessão Especial ao Nutricionista em Destaque, 18/06/2026), lido na foto do post de 31/08.

Do Google Maps: endereço Av. C-182, 375, Nova Suíça, telefone (62) 98284-3617, nota 5,0 com 7 avaliações e os três depoimentos visíveis (Hugo P., Samira A., Pricila F.). No depoimento do Hugo, "a 2 meses" foi corrigido para "há 2 meses".

## O que ainda precisa da cliente

| O que | Onde está no site | Situação |
| --- | --- | --- |
| Confirmar que (62) 98284-3617 é o WhatsApp de agendamento | Todos os botões | O Instagram usa um link wa.me/message próprio |
| Formação, pós-graduação, anos de experiência | Sobre | Omitido (não está no perfil) |
| Valores, convênios, duração da consulta | Dúvidas | Omitido; resposta manda para o WhatsApp |
| Horário de atendimento | Schema.org | Omitido (Maps só mostra "abre seg. às 07:00") |
| Etapas reais do atendimento (bioimpedância? retorno em quantos dias?) | Como funciona | 4 etapas genéricas |
| Autorização das fotos e dos depoimentos | Todo o site | Tirados do Instagram e do Google para esta demonstração |
| Foto profissional em alta (de corpo ou no consultório) | Hero e CTA | Usa a foto de perfil do Instagram (1080 px) |
| Logo, se houver | Cabeçalho, rodapé, favicon | Monograma "dc" criado para a prévia |
| E-mail e CNPJ | Rodapé | Ausentes |
| Domínio | canonical, og:url, schema | Hoje aponta para o GitHub Pages |
| Política de Privacidade | Rodapé | Recomendada pela LGPD |

## Antes de virar o site oficial

- Trocar `noindex, nofollow` por `index, follow` e liberar o `robots.txt`.
- Atualizar o domínio no canonical, Open Graph e schema.
- Colocar a URL do site no Perfil da Empresa no Google (hoje aponta para o Instagram) e na bio do Instagram.

## Estrutura

```
index.html        Seções, SEO, Open Graph e schema.org
css/styles.css    Estilos (mobile-first)
js/main.js        Animações de rolagem (hero, manifesto, parallax), mapa sob demanda
assets/           Fotos em WebP, og-image.jpg, apple-touch-icon.png
assets/feed/      Posts do Instagram usados no carrossel
_fotos-instagram/ Originais + meta.txt (fora do git)
```

## Ver localmente

```bash
python3 -m http.server 4417
```
