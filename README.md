# Site da Dra. Daniella Cordeiro — Nutricionista (demonstração)

Site one-page estático (HTML, CSS e JavaScript puros, sem build). Prévia criada pela Planno para apresentar à cliente.

Publicado em: https://plannocorp.github.io/daniella-cordeiro-nutricionista/

## Conceito visual

- **Assinatura:** "A balança não conta toda a sua história", tema de dois posts dela. No site, virou um simulador: a pessoa arrasta o percentual de gordura, o peso na balança fica parado em 70 kg e o volume do corpo muda (densidades médias: gordura 0,9 kg/L, massa magra 1,1 kg/L).
- **Cores (do feed):** off-white `#F5F1E8`, sálvia/oliva `#A7A57C` / `#6E7350` das artes "A balança…", verde-floresta `#243B2F` do post "1 kg", pêssego `#E8A47C` como acento.
- **Tipos:** Fraunces (títulos, com itálico nos destaques) e Inter (texto), via Google Fonts.
- **Interações:** entrada suave das seções ao rolar (desligada com "reduzir movimento"), faixa de especialidades correndo, carrossel de posts do Instagram, mapa do Google que só carrega no clique, WhatsApp flutuante com mensagem pronta.

## Conteúdo real já aplicado

Do Instagram @danicordeironutri: nome, "Nutricionista Clínica e Esportiva", CRN-1 29213, especialidades (emagrecimento, ganho de massa muscular, controle de doenças crônicas), consulta presencial e on-line, foto de perfil, 9 posts do feed, a frase "alimentação saudável é comer de uma forma que você possa repetir pela vida toda", os quatro princípios da legenda de 20/11 e o texto do Dia do Nutricionista (31/08). Diploma de Honra ao Mérito da Câmara Municipal de Goiânia (Sessão Especial ao Nutricionista em Destaque, 18/06/2026), lido na foto do post de 31/08.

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
js/main.js        Cabeçalho, animações, simulador da balança, mapa sob demanda
assets/           Fotos em WebP, og-image.jpg, apple-touch-icon.png
assets/feed/      Posts do Instagram usados no carrossel
_fotos-instagram/ Originais + meta.txt (fora do git)
```

## Ver localmente

```bash
python3 -m http.server 4417
```
