# Site da Dra. Daniella Cordeiro — Nutricionista (demonstração)

Site one-page estático (HTML, CSS e JavaScript puros, sem build). Prévia criada pela Planno para apresentar à cliente.

Publicado em: https://plannocorp.github.io/daniella-cordeiro-nutricionista/

## Conceito visual (v4)

- **Tipografia:** Young Serif nos títulos (serifada orgânica, de rótulo de empório) e Figtree no texto, botões e menu (sans arredondada e amigável), via Google Fonts. Escala contida: hero até 64px, títulos de seção até 40px.
- **Cores:** branco e `#f5f5f7` alternando, verde-claro `#EEF2E9` na seção do prêmio, acento verde `#4F6B3F` em pouca quantidade.
- **Ritmo:** grid de 8px, mesmo espaçamento entre seções, conteúdo até 1080px. Só fade suave ao rolar (desligado com "reduzir movimento").
- **Honra ao Mérito:** selo no topo (leva à seção) e seção própria logo após o "Sobre", com a foto do diploma em tamanho moderado.
- **Seções:** hero com foto em card, sobre, Honra ao Mérito, atendimento (4 cards), como funciona, depoimentos, dúvidas, dicas do Instagram (4 posts), convite final.
- Versões anteriores descartadas: v1 (Fraunces + simulador com boneco) v2 (escala grande, foto que crescia na rolagem, prêmio em seção escura) e v3 (mesmo layout com a fonte do sistema Apple).

## Conteúdo real já aplicado

Do Instagram @danicordeironutri: nome, "Nutricionista Clínica e Esportiva", CRN-1 29213, especialidades (emagrecimento, ganho de massa muscular, controle de doenças crônicas), consulta presencial e on-line, foto de perfil, 4 posts do feed na galeria e 2 nos cards de atendimento, a frase "alimentação saudável é comer de uma forma que você possa repetir pela vida toda", os quatro princípios da legenda de 20/11 e o texto do Dia do Nutricionista (31/08). Diploma de Honra ao Mérito da Câmara Municipal de Goiânia (Sessão Especial ao Nutricionista em Destaque, 18/06/2026), lido na foto do post de 31/08.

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
js/main.js        Fade ao rolar
assets/           Fotos em WebP, og-image.jpg, apple-touch-icon.png
assets/feed/      Posts do Instagram usados no carrossel
_fotos-instagram/ Originais + meta.txt (fora do git)
```

## Ver localmente

```bash
python3 -m http.server 4417
```
