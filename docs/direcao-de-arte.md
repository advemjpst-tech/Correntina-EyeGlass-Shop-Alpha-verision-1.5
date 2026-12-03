# Direção de arte da Ótica Correntina

## Conceito

**Aro de luz.** O traço de uma armação, à maneira de uma peça observada de perto no balcão, conduz da descoberta de um estilo ao encontro na loja em Correntina.

## Motivo assinatura

Dois contornos deslocados seguem a curva de um aro quadrado suavizado. Na abertura, o motivo aparece em escala ampliada sobre azul profundo, junto ao desenho de uma armação. De perto, reaparece como recorte assimétrico nos painéis de imagem. O segundo traço aparece em dourado nas superfícies escuras. Um divisor trilha a curva do aro na passagem para a visita. As variantes redonda, quadrada, gatinho e aviador aparecem apenas onde ajudam a distinguir estilos.

## Paleta

| Cor | Proporção aproximada | Papel |
|---|---:|---|
| Marfim `#f8f2e9` e papel `#fffdf8` | 61% | Leitura, navegação de categorias, galeria e ficha da loja. |
| Azul profundo `#182932` e tinta `#202b2e` | 22% | Painel ótico do hero e rodapé. |
| Cereja `#b51d36` | 14% | Cabeçalho com a logo branca, abertura e CTA final. |
| Ouro suave `#dabb80` | 2% | Fio de aro e destaque em superfícies escuras. |
| Verde `#135742` | 1% | Ações de WhatsApp. |

Os dois blocos largos de cor são o painel azul do hero e o CTA cereja final. O cabeçalho é uma barra funcional. Texto secundário sobre papel `#5e534c`. Contrastes calculados para as cores sólidas: branco quente/cereja 6,47:1, tinta/marfim 13,05:1, dourado/azul 8,13:1, verde/branco quente 8,36:1. Dourado sobre fundo claro fica restrito a traços decorativos.

## Tipografia e escala

**Fraunces** para display e títulos, com itálico no fecho do slogan. **Manrope** para conteúdo, botões e etiquetas. Carregar apenas essas famílias via Google Fonts com `display=swap`; Georgia e fontes do sistema são alternativas. Display `clamp(3.15rem, 8vw, 8.5rem)` com altura de linha de 0,88–0,98 e tracking de -0,055em; títulos de seção `clamp(2.65rem, 6vw, 5.6rem)`, 0,98 de entrelinha. Corpo de 1–1,125rem a 1,6–1,7. Rótulos curtos com tamanho mínimo de 0,75rem e peso de 700 ou mais. Descrições até 58ch.

## Grid, enquadramento e ritmo

Contêiner até 78rem, grade desktop de 12 colunas e respiro vertical `clamp(4.5rem, 9vw, 9rem)`. O hero contrapõe texto em cinco colunas a um painel em sete e sobrepõe o aro à área fotográfica sem cobrir título ou CTA. Categorias seguem um arranjo 7/5 com a segunda linha 5/7. A galeria fica contida e o guia de rosto abre numa faixa clara. A visita alterna painel editorial, lista de unidades e FAQ. No celular, uma coluna preserva a ordem do conteúdo e os filtros quebram em linhas completas. As seções usam números como índices da sequência editorial.

## Fotografia e estado inicial

A revisão começa com grafismos de armações em SVG, cada um reconhecível como desenho de estilo. O painel do hero usa enquadramento paisagem recortado pelo aro, as categorias e estilos usam 4:3. Fachada 4:3, interior 16:9 e equipe 4:5. A moldura, o desenho de linha e o fundo tonal constituem o estado inicial de todas as fotos pendentes. Arquivos de 1 × 1 px em `assets/img/` são sentinelas. Ao substituir pelo WebP real de mesmo nome, a foto toma o lugar do grafismo; saturação e calor são ajustados levemente por CSS. Nenhum arquivo de produto ou de marca alheia entra na página.

## Movimento

A animação de abertura centraliza a logo existente e a devolve ao topo. Sem persistência, acontece ao abrir a página e respeita movimento reduzido. O texto do hero aparece em linhas recortadas, com atraso curto e diferença leve entre as entradas. O traço do aro e a linha de percurso usam IntersectionObserver; `@supports (animation-timeline: view())` permite desenho vinculado à rolagem e deslocamento de até 12 px nas imagens elegíveis. Hover usa transformações pequenas. O marquee é controlável e fica estático quando há preferência por movimento reduzido. As ações precisam funcionar enquanto os efeitos executam.

## Voz

PT-BR acolhedor, direto e local. Descrever coisas que o visitante pode fazer, como explorar estilos, falar com a equipe e encontrar a loja. Opções de entrada:

1. **Seu olhar, seu estilo.** Título escolhido e slogan em destaque.
2. **Escolha de perto.** Slogan no rodapé e na faixa de serviços.
3. **Encontre sua armação.** Slogan mantido na assinatura do hero.

## Componentes

- Botão primário cereja ou marfim sobre escuro, secundário de contorno e WhatsApp verde. Alvo de 44 px, foco nítido, rótulos que indicam o destino.
- Chips com radio nativo, estado selecionado evidente e resultados anunciados. Tile editorial com proporções e tratamento compartilhados, ação contextual visível em touch.
- Cartão de loja com `details`, endereço dentro da opção confirmada, horário escaneável, rota e contato. A FAQ usa o mesmo comportamento nativo.
- Títulos de seção com número sobre filete, divisor `#aro-traco`, rodapé tipográfico e contato utilitário.

## Evitar

- Redesenhar a logo, usar olho como grafismo, imitar a composição de uma referência ou gerar imagens.
- Inventar catálogo, preço, clínica, avaliações, políticas, endereços ou ângulos de foto de produto real.
- Forçar câmera, cadastrar dados, usar armazenamento ou bloquear navegação durante transição.
- Repetir grades uniformes, sombras pesadas ou ações de WhatsApp com nomes vagos.
