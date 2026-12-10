# Grimsonland

Jogo 2D de sobrevivência com manutenção de pausa, progressão de ondas e interface responsiva. Projeto original: [BrooklynKing/Grimsonland](https://github.com/BrooklynKing/Grimsonland).

- [Jogo atualizado](https://grimsonland-manutencao-eduardo.gladcashew.chatgpt.site/jogo/)
- [Jogo original usado na comparação](https://grimsonland-manutencao-eduardo.gladcashew.chatgpt.site/original/)
- [Apresentação com gravações reais](https://grimsonland-manutencao-eduardo.gladcashew.chatgpt.site/)

Este README reúne a documentação da Entrega 5 e das revisões posteriores: funcionamento, instalação, esforço, dificuldades, verificação e demonstração.

## Instalar e executar

Use Node.js 22 LTS, conforme `.nvmrc`. A revisão foi verificada com Node.js 24. A automação de navegador requer Node.js 18 ou superior; os tipos do Node permanecem na versão 14 para compatibilidade com o TypeScript legado.

```bash
npm install --legacy-peer-deps
npm test
npm run build
npm run servir
```

Abra <http://127.0.0.1:3188/>. O build verifica os tipos com `tsc --noEmit`, gera os arquivos com webpack e copia o Phaser instalado para `dist/assets/vendor/`; o navegador não depende de CDN. O comando substitui o build Yoshi anterior, que procurava uma pasta `app` ausente. `npm start` ainda utiliza o Yoshi legado; use os comandos acima.

## Pausa completa

Pressione **P** ou **Esc** para pausar e retomar. A pausa interrompe a atualização da batalha e suspende o áudio, mantendo o progresso. O menu oferece **RESUME**, **RESTART**, **SETTINGS**, **AUDIO: ON/OFF** e **MAIN MENU**. Reiniciar limpa a partida; retornar ao menu encerra o áudio da batalha.

## Progressão das ondas

As primeiras 12 metas do jogo original são preservadas. A partir da onda 13, a meta aumenta em 1.000 por onda até o teto de 25.000. No máximo 100 inimigos ou portais ficam ativos simultaneamente. A cada cinco ondas, o primeiro inimigo gerado é um chefe e conta na meta da onda.

Os valores estão em `WAVE_SETTINGS`, em `src/configs/rules/logic.ts`. São parâmetros iniciais de balanceamento; a revisão não comprova o equilíbrio de partidas longas.

## Interface e configurações

Os menus de início, pausa, configurações e derrota têm layout responsivo, quebra de texto, foco visível e rolagem em janelas baixas. A área de jogo mantém a resolução lógica 1024 × 768 com escala proporcional `SHOW_ALL`, sem alterar as coordenadas da física.

Todos os textos do jogo estão em inglês. Botões e seletores reutilizam `buttons.png`; painéis usam a moldura `borders.png` e a textura original de terreno. Os menus mantêm somente títulos, controles e informações úteis, sem frases decorativas.

Em **SETTINGS**, ajuste volume geral, volume da música e detalhes visuais (**Full** ou **Reduced**, sem névoa), ou ative **FULLSCREEN**. Volumes e detalhes são salvos neste navegador. Tela cheia depende de interação/permissão do navegador e não é persistida. Dados inválidos recebem valores padrão; armazenamento bloqueado gera uma mensagem sem interromper o jogo.

O HUD mostra apenas o medidor da onda e o anúncio de nova onda. Foram ocultados a barra global do chefe e o bloco de score, tempo, nível, experiência e recordes. Os cálculos continuam ativos e a pontuação aparece ao fim da partida. O jogo continua exigindo teclado e mouse; não foram adicionados controles de toque.

## Demonstração e vídeos reais

Abra <http://127.0.0.1:3188/?demo=1> ou a [demonstração publicada](https://grimsonland-manutencao-eduardo.gladcashew.chatgpt.site/jogo/?demo=1). Escolha a onda **1, 12, 13, 14 ou 15** e inicie a partida. A onda 15 gera o chefe periódico pelas regras reais. Reiniciar mantém a seleção; sem `?demo=1`, o jogo começa na onda 1.

O modo altera somente a onda inicial: não há invulnerabilidade, mortes artificiais nem redução das metas. A identificação **DEMO MODE** fica visível no HUD.

A apresentação compara capturas reais da tela do Chromium, em 1024 × 768, sem áudio. Nas duas versões, repetem-se D (1,2 s), S (0,9 s), Espaço (1,5 s), P, espera (2,5 s), P e A (1,2 s), com a mesma semente aleatória. Diferenças de execução e regras podem produzir inimigos e pontuações diferentes; não se trata de um benchmark. A gravação adicional começa diretamente na onda 15 e mostra combate e pausa, sem alegar uma partida concluída até essa onda.

A versão original corresponde à revisão `a26bdf4d2ee18f79a0c6b4eeb8ca45dfb4dab75a` de BrooklynKing/Grimsonland. Sua cópia publicada recebeu apenas adaptação de empacotamento, com caminhos relativos e Phaser local; regras, menus e resolução fixa permanecem originais. A base anterior da manutenção é `94953126c62b8bac1e4044ade0ea53f22722998d` no fork de EduardoMiola.

## Esforço da Entrega 5

Responsável informado nos três formulários: **Eduardo Miola Ceron**. Não foram fornecidos nomes ou contribuições de outros integrantes para estas mudanças.

| Mudança prevista | Estimativa original | Horas reais do integrante |
| --- | ---: | --- |
| Pausa completa | 12 h | Sem registro |
| Progressão das ondas | 16 h | Sem registro |
| Testes automatizados e atualização do build | 20 h | Sem registro |
| **Total** | **48 h** | **Sem registro** |

Fonte: informações da Entrega 5 e formulários fornecidas pelo autor em 10/12/2026. Sem apontamentos reais, não é possível calcular ou justificar desvios numéricos. As melhorias posteriores não foram somadas retroativamente às 48 h.

### Estimativa revisada de planejamento e desenvolvimento

A pedido do autor, a apresentação utiliza a seguinte **estimativa retrospectiva de esforço de projeto**, incluindo planejamento, implementação e validação. É uma proposta de esforço, não uma medição nem um apontamento de horas efetivamente trabalhadas. Ela substitui a estimativa anterior de duração da execução automatizada, que não era adequada para representar o esforço de um projeto.

| Atividade | Estimativa revisada |
| --- | ---: |
| Pausa completa, incluindo 4h30 de planejamento | 6h30 |
| Progressão das ondas, incluindo 4h30 de planejamento | 7h30 |
| Testes automatizados e atualização do build, incluindo 4h30 de planejamento | 8h30 |
| **Total estimado** | **22h30** |

Cada mudança incorpora 4h30 de planejamento, totalizando 13h30 de planejamento nas três atividades. O planejamento considera entendimento dos requisitos, análise do código existente, definição da abordagem e organização da demonstração. O desenvolvimento e a validação consideram implementação, depuração e conferência do comportamento. As estimativas são aproximadas e não comprovam dedicação efetiva do integrante.

A previsão original da Entrega 5 continua sendo **48 h**; o planejamento não foi discriminado como uma linha separada nessa previsão. Sem apontamentos de horas reais, não é possível calcular um desvio real entre o previsto e o realizado. Datas de commits ou duração da execução do assistente não substituem esses registros.

## Dificuldades e aprendizados

- **Controles fora da janela:** coordenadas absolutas e instruções presas ao botão de início dificultavam a adaptação. Os menus passaram para fluxo CSS, enquanto o canvas preserva uma resolução lógica estável. Aprendizado: separar layout de interface das coordenadas do mundo.
- **Textos deslocados:** a camada aplicava a posição e `fillText` a aplicava novamente. O renderer passou a desenhar na origem local. Aprendizado: conferir a cadeia de transformações antes de ajustar números isolados.
- **Persistência inválida:** JSON corrompido ou armazenamento bloqueado não pode impedir o jogo, inclusive na leitura e gravação de recordes. A leitura valida os dados e usa padrões; a gravação informa falhas. Aprendizado: tratar preferências como dados externos.
- **Distribuição local:** o servidor não declarava `text/css`. O tipo de conteúdo foi corrigido e o Phaser passou a ser incluído no build. Aprendizado: verificar a aplicação servida, além de sua compilação.

Os exemplos descrevem problemas técnicos observados na implementação; não atribuem experiências a integrantes não identificados.

## Testes e verificação

Leia [tests/GUIA.md](tests/GUIA.md). Os testes de regras usam código real do projeto e simulam Phaser, camadas e armazenamento quando necessário. Eles não comprovam gráficos, física e áudio reais nem todas as trajetórias visuais dos projéteis.

- `tests/collisions.test.cjs`: colisões, movimentação e 108 combinações de distância/tamanho.
- `tests/pausa.test.cjs`: pausa, retomada, áudio, reinício e menu.
- `tests/ondas.test.cjs`: criação, transição, limites e chefe periódico.
- `tests/dano-e-feiticos.test.cjs`: dano, projéteis, seleção e disparo.
- `tests/pontuacao.test.cjs`: pontuação e experiência.
- `tests/recordes.test.cjs`: persistência de recordes.
- `tests/configuracoes.test.cjs`: validação e persistência das preferências.
- `tests/apoio.cjs`: carregamento de TypeScript e simulações para execução no Node.

Foram verificados **35 cenários**, a compilação e os tipos. Os testes da interface no Chromium cobrem sete janelas: **320×568, 568×320, 640×400, 768×1024, 1024×768, 1366×768 e 1920×1080**. Também exercitam persistência, pausa/retomada, chefe na onda 15, reinício, retorno ao menu, derrota, tela cheia e início/fim de partida com armazenamento bloqueado. Isso não equivale a testar todos os navegadores e dispositivos existentes.

Com o jogo servido e Chromium instalado:

```bash
CHROMIUM_PATH=/usr/bin/chromium npm run test:interface
```

`playwright-core` não instala Chromium automaticamente. Ajuste `CHROMIUM_PATH` ao executável local. Evidências são salvas em `/tmp/grimsonland-evidence` ou `EVIDENCE_DIR`; o [relatório consolidado](docs/evidencias/interface.json) registra os fluxos verificados.

`scripts/gravar-demo.cjs` grava a tela real do Chromium e requer FFmpeg disponível para o Playwright, por exemplo com `npx playwright-core install ffmpeg`. Uma cópia original deve estar servida na porta 3189. `GAME_URL`, `ORIGINAL_URL` e `EVIDENCE_DIR` permitem ajustar os endereços e a saída.
