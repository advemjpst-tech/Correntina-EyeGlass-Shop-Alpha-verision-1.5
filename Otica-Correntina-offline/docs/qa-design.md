# QA independente de design

Chrome local com rede desligada em 375, 768 e 1280 × 900 px. A primeira dobra, as seções e a navegação foram comparadas com o [diagnóstico inicial](diagnostico.md). As notas são uma avaliação técnica da interface, sem teste com clientes.

| Dimensão | Rodada 1 | Revisão | Evidência da revisão |
| --- | ---: | ---: | --- |
| Identidade e memorabilidade | 8,5 | 8,5 | O aro dourado sobre azul profundo e o slogan distinguem a abertura. A assinatura volta na despedida. |
| Hierarquia tipográfica e escala | 7,5 | 9 | Slogan legível em duas linhas. Medição do texto em sete larguras de 320 a 1920 px confirmou espaço nas bordas e nenhuma quebra adicional. |
| Ritmo e composição | 7,5 | 8,5 | O mosaico 7/5 e 5/7, o guia e a loja alternam ritmos. A 768 px, a galeria caiu de 1167 para 704 px de altura e as categorias passaram a começar na primeira dobra. |
| Uso de cor | 8,5 | 8,5 | Cereja para a marca, verde para contato e ouro para a linha ótica. Marfim e papel dão separação leve entre as seções. |
| Fotografia e tratamento de imagem | 7 | 7 | Os grafismos ocupam os espaços pendentes sem simular estoque, loja ou equipe. Fotos reais autorizadas são o material que falta para elevar esta dimensão. |
| Motivo assinatura | 7,5 | 9 | O aro estrutura a abertura, os recortes, as categorias e o rodapé. O divisor na transição para unidades aparece como dois traços finos em cereja. |
| Movimento e microinterações | 8,5 | 8,5 | A logo inicia no centro, a faixa pode parar e o WhatsApp responde ao clique. Conteúdo e controles permanecem disponíveis em movimento reduzido. |
| Experiência mobile | 7,5 | 8,5 | Sem rolagem horizontal. Ações da abertura e menu por teclado passam. Em tablet, abertura e galeria têm duas colunas. No celular, os quatro painéis grandes alongam a página. |
| Caminho até WhatsApp e loja | 9 | 9 | Contato desde a primeira dobra, consulta contextual e sete unidades. Correntina concentra as informações confirmadas no projeto. |
| Acabamento | 8 | 8,5 | Foco visível, acordeões nativos, traço da visita corrigido e alvos primários com ao menos 44 px. |

**Média final: 8,6/10**, ante 8,0 na primeira rodada e 6,4 no diagnóstico.

## Verificações

- SHA-256 da logo mantido: `21B7BE4E33FCE4F81559E1A055F5458803B06E12D514C9F73B5FE6F91FF78ED3`.
- Sem falhas de arquivos locais, exceções de script, IDs duplicados ou destinos de âncoras faltando. Google Fonts foi a única requisição externa antes de abrir um destino. A renderização offline foi conferida com fontes de reserva.
- Sete unidades: Correntina, Samavi, Canápolis, Coribe, Cocos, Jaborandi e Santana. Correntina exibe endereço e horário fornecidos no projeto. As demais apresentam “Endereço em breve” e mensagem de atendimento dedicada.
- Sem formulários ou campos de escrita. Nenhuma gravação no armazenamento foi detectada durante abertura e interações.
- Tabulação, setas no filtro, Enter na FAQ e na unidade, Escape com retorno do foco no menu e pausa da faixa passaram. Escolher Moderno mantém um painel visível e inclui “moderno” na mensagem do WhatsApp.
- Com movimento permitido, a logo percorreu a abertura e a expansão do WhatsApp executou por 165 ms antes da navegação simulada. Foram verificadas 17 URLs com mensagens codificadas. Sem JavaScript, o slogan, quatro estilos e sete unidades continuam visíveis.
- Alvos primários, inclusive “Início”, passaram nos 44 px nas três larguras. Links dentro de frases da FAQ mantêm a altura da linha.
- Em uma cópia temporária, substituir os WebP da abertura, fachada e estilo clássico mostrou a foto e ocultou o grafismo.

## Correções integradas

O divisor ganhou traço explícito, o slogan foi ajustado à largura da coluna, a composição de tablet ficou mais compacta e a navegação desktop recebeu largura mínima de 44 px.

**Próximo material para o design:** fotos autorizadas de armações, fachada e equipe, nos formatos descritos em [Recursos](ASSETS.md).
