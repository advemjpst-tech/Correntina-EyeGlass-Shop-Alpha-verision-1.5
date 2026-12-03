# Diagnóstico visual da vitrine atual

Chrome com Playwright, cópia local anterior à implementação, em 375 × 900 e 1280 × 900 px. Foram capturadas a primeira dobra e a página inteira nas duas larguras. A abertura foi conferida à parte com movimento permitido.

| Dimensão | Nota / 10 | Evidência |
| --- | ---: | --- |
| Identidade e memorabilidade | 6,5 | A barra cereja e o contraste do slogan têm presença, mas a assinatura depende da logo e do retrato. |
| Hierarquia tipográfica e escala | 7 | O slogan em Arial Black domina a dobra e os títulos em serifas se destacam. Faltam variações editoriais entre os cabeçalhos das seções. |
| Ritmo e composição | 6 | A abertura de duas colunas dá lugar a duas linhas de três cartões idênticos a 1280 px e seis cartões empilhados a 375 px. |
| Uso de cor | 7 | Cereja, ameixa e marfim têm contraste de superfície. O azul está restrito à logo e o dourado aparece só nos modelos ilustrativos. |
| Fotografia e tratamento de imagem | 5 | A arte de campanha segue a paleta, mas é ilustrativa. Os arquivos de hero e fachada têm 1 px e somem da composição. |
| Motivo assinatura | 5 | Os arcos concêntricos aparecem como fundo na abertura e na visita, sem vínculo claro com as molduras e os divisores. |
| Movimento e microinterações | 6,5 | A abertura anima a logo e o contato da ficha responde ao clique. Falta continuidade entre as seções e a abertura grava em `sessionStorage`. |
| Experiência mobile | 7 | Sem rolagem horizontal a 375 px. Menu abre com Enter e Escape devolve o foco. O título do catálogo só começa em y≈1026 px. |
| Caminho até WhatsApp e loja | 7 | WhatsApp está no topo, na abertura e nas fichas. Endereço e mapa são claros para Correntina, mas as outras seis unidades estão ausentes. |
| Acabamento | 7 | Botões e filtros têm estados reconhecíveis. A repetição de cartões com borda, raio e sombra dilui o destaque dos principais. |

**Média inicial: 6,4/10.** As notas são um julgamento técnico da interface, sem teste com clientes.

## Sinais de genérico

- Vitrine com três cartões equivalentes por linha no desktop, cada um com código e CTA repetidos. O empilhamento aumenta o caminho até a visita no celular.
- Primeira dobra baseada em retrato ilustrativo e slogan com destaque em caixa arredondada. Ícones funcionais e aros de fundo ajudam pouco a identificar a ótica por si.
- Blocos arredondados com tratamento visual semelhante unem catálogo e visita, apesar de servirem a objetivos distintos.
- Rodapé utilitário, com logo, links e dados legais em colunas. O slogan e um convite final poderiam dar encerramento à experiência.
- As fotos pendentes são suprimidas. A ausência da fachada deixa o caminho visual para a visita dependente do endereço em texto.

## Cinco mudanças de maior alavanca

1. Usar o arco de uma armação como sistema de molduras e divisores, com repetição controlada e independente do olho da logo.
2. Dar ao slogan uma composição tipográfica de marca e tornar contato e visita legíveis já na primeira dobra.
3. Trocar a grade de fichas ilustrativas por categorias assimétricas e referências de estilo explícitas, com estados de foto desenhados.
4. Dar escala editorial à presença nas sete localidades e apresentar a fachada e os horários confirmados ao lado da rota de Correntina.
5. Fechar com um convite memorável e preservar teclado, movimento reduzido e a abertura animada sem armazenamento.
