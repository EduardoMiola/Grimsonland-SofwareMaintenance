# Entrega 5 — esforço e evidências

Responsável informado nos três formulários: **Eduardo Miola Ceron**. Não foram fornecidas contribuições de outros integrantes para estas três mudanças.

## Tabela de esforço

| Mudança prevista | Horas estimadas | Horas reais | Diferença |
| --- | ---: | --- | --- |
| Pausa completa | 12 h | Sem registro | Não calculável |
| Progressão das ondas | 16 h | Sem registro | Não calculável |
| Testes automatizados e atualização do build | 20 h | Sem registro | Não calculável |
| **Total** | **48 h** | **Sem registro** | **Não calculável** |

Fonte das estimativas e da identificação do responsável: informações da Entrega 5 e formulários fornecidas pelo autor em 10/12/2026. Não há apontamentos de esforço real disponíveis. Datas de commits, tempo do agente ou duração dos vídeos não representam horas de trabalho do integrante. Portanto, não é possível justificar desvios numéricos até que existam registros reais. As melhorias posteriores de interface, configurações e HUD não foram somadas retroativamente às 48 h.

## Mudanças da Entrega 5

- **Pausa:** P/Esc interrompe a atualização da batalha e o áudio; retomar mantém a partida; reinício limpa a camada; retorno ao menu e controle de áudio.
- **Ondas:** preservação das 12 metas originais; crescimento a partir da 13; teto de 25.000; limite de 100 inimigos/portais; chefe periódico a cada cinco ondas.
- **Testes/build:** cenários automatizados para as regras e verificação de tipos antes do empacotamento.

## Evolução posterior — revisão da interface

- Menus HTML responsivos em inglês para início, pausa, configurações e fim de partida, reutilizando os botões e texturas originais; navegação por teclado, foco visível, rolagem em janelas baixas e texto dentro dos botões.
- Área de jogo em 1024 × 768 com escala proporcional `SHOW_ALL`, sem alterar coordenadas da física.
- Volume geral, volume de música, detalhes visuais (sem névoa no modo reduzido) e tela cheia. Preferências locais validadas e persistidas quando o navegador permite.
- HUD com anúncio de onda, progresso da meta sem barra global de vida do chefe.
- Modo de demonstração explícito `?demo=1`, com seleção das ondas 1, 12, 13, 14 e 15. Sem esse parâmetro, a partida sempre começa na onda 1. Não há invulnerabilidade, mortes artificiais ou alteração das metas.

## Dificuldades e aprendizados concretos

1. **Coordenadas e tamanho da janela:** controles presos ao botão de início e textos com coordenadas fixas saíam da área visível. Os menus passaram para fluxo CSS; o canvas mantém uma resolução lógica estável e escala proporcionalmente. Aprendizado: layout de interface e coordenadas de mundo precisam ser tratados separadamente.
2. **Deslocamento duplicado dos textos:** a camada já aplicava a posição do objeto antes do renderer, mas `fillText` aplicava essa posição novamente. O renderer passou a desenhar na origem local, e o HUD ganhou espaçamento próprio. Aprendizado: conferir a cadeia de transformações antes de corrigir valores isolados.
3. **Persistência e compatibilidade:** JSON corrompido ou armazenamento bloqueado não pode impedir o jogo. A leitura recebe valores padrão e a gravação informa falha sem travar. Aprendizado: preferências são dados externos e precisam de validação e tratamento de erro.
4. **Distribuição local:** o servidor não declarava `text/css`, necessário para o novo menu. O tipo de conteúdo foi incluído; Phaser passou a ser copiado das dependências para dispensar CDN no navegador. Aprendizado: validar o aplicativo servido, além da compilação.

Esses itens descrevem problemas técnicos observados na implementação; não substituem um registro pessoal de horas nem atribuem experiências a integrantes não identificados.

## Comparação original e atualizado

Original: `BrooklynKing/Grimsonland`, revisão `a26bdf4d2ee18f79a0c6b4eeb8ca45dfb4dab75a`. Base anterior da manutenção: `94953126c62b8bac1e4044ade0ea53f22722998d` no fork de EduardoMiola.

Os vídeos foram gravados da tela do Chromium executando os jogos reais, em 1024 × 768, sem áudio. Nas duas versões, foi repetido o início da onda 1 com a mesma sequência de comandos: D (1,2 s), S (0,9 s), Espaço (1,5 s), P, espera (2,5 s), P e A (1,2 s). A semente aleatória é a mesma; diferenças de execução e de regras podem produzir inimigos e pontuações diferentes. A comparação não representa uma medição de desempenho.

A gravação adicional usa o modo de demonstração para iniciar diretamente na onda 15 e mostrar o chefe periódico, combate e pausa. Ela não representa uma partida concluída até a onda 15. Os arquivos são capturas reais do navegador, sem cenas desenhadas para substituir o jogo.

A cópia original publicada recebeu somente adaptação de empacotamento: caminhos relativos de recursos e biblioteca Phaser local. Suas regras, menus e resolução fixa permanecem as do código original.

## Verificação

- 33 cenários de regras/configurações e verificação de tipos.
- Sete janelas no Chromium: 320×568, 568×320, 640×400, 768×1024, 1024×768, 1366×768 e 1920×1080.
- Menus de início, configurações e pausa sem transbordamento horizontal; persistência, pausa/retomada, chefe na onda 15, reinício, retorno ao menu e derrota.
- Resultado estruturado em [evidencias/interface.json](evidencias/interface.json).

A verificação cobre essas configurações, não todos os navegadores e dispositivos existentes. O jogo continua exigindo teclado e mouse; esta revisão não adiciona controles de toque.
