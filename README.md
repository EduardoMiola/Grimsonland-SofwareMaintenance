# Grimsonland — fork

Jogo 2D de sobrevivência desenvolvido em TypeScript com Phaser. Este repositório é um fork de [BrooklynKing/Grimsonland](https://github.com/BrooklynKing/Grimsonland), com melhorias na pausa, progressão de ondas, interface e ferramentas de desenvolvimento.

[Jogar este fork](https://grimsonland-manutencao-eduardo.gladcashew.chatgpt.site/jogo/)

## O que muda neste fork

| Área | Projeto original | Este fork |
| --- | --- | --- |
| Pausa | Sem menu completo de pausa | P/Esc, retomada, reinício, áudio, configurações e retorno ao menu |
| Ondas | Metas definidas em uma tabela de 12 ondas | Progressão após a onda 12, teto de meta, limite de inimigos ativos e chefes periódicos |
| Interface | Controles em posições fixas | Menus responsivos com os sprites e a identidade visual originais |
| Configurações | Sem painel de preferências persistentes | Volume geral, música, detalhes visuais e tela cheia |
| HUD | Score, tempo, nível e recordes na tela | Medidor da onda durante a partida e pontuação ao final |
| Build | Fluxo legado com Yoshi | Checagem de tipos e build com webpack, incluindo Phaser local |
| Verificação | Sem os cenários adicionados neste fork | Testes de regras, persistência e interface no Chromium |

A interface do jogo está em inglês. O fork mantém a resolução lógica de 1024 × 768 e ajusta a escala para caber na janela. Os menus utilizam os botões, molduras e texturas do projeto original.

## Requisitos

- Node.js 22 LTS, indicado em `.nvmrc`.
- npm.
- Navegador moderno com suporte a Canvas e áudio.
- Teclado e mouse para jogar.

## Instalação e execução

```bash
npm install --legacy-peer-deps
npm run build
npm run servir
```

Abra <http://127.0.0.1:3188/>. Para encerrar o servidor, pressione `Ctrl+C`.

O build executa `tsc --noEmit` antes de gerar `dist/`. A biblioteca Phaser é copiada das dependências para os arquivos do jogo, dispensando CDN no navegador.

O comando `npm start` pertence ao fluxo legado com Yoshi. Para esta versão, utilize `npm run build` e `npm run servir`.

## Controles

| Ação | Controle |
| --- | --- |
| Mover | W, A, S, D |
| Mirar | Mouse |
| Lançar feitiço | Clique ou Espaço |
| Selecionar feitiço | 1, 2, 3, 4 |
| Pausar ou retomar | P ou Esc |

### Menu de pausa

A pausa suspende a atualização da batalha e o áudio, preservando o progresso. O menu oferece:

- **RESUME:** retoma a partida do mesmo ponto.
- **RESTART:** limpa a partida e inicia novamente.
- **SETTINGS:** abre as configurações.
- **AUDIO: ON/OFF:** liga ou desliga o áudio.
- **MAIN MENU:** encerra a batalha e retorna ao menu inicial.

### Configurações

Em **SETTINGS**, é possível ajustar o volume geral e da música, escolher detalhes visuais **Full** ou **Reduced** (sem névoa) e ativar **FULLSCREEN**.

Volumes e detalhes são salvos no navegador. Tela cheia depende de interação e suporte do navegador e não é persistida. Se o armazenamento estiver indisponível, o jogo continua funcionando; as preferências e os recordes não serão gravados de forma permanente.

## Sistema de ondas

As 12 primeiras metas do original são preservadas. A partir da onda 13, a meta cresce em 1.000 por onda até o teto de 25.000. No máximo 100 inimigos ou portais ficam ativos simultaneamente. A cada cinco ondas, o primeiro inimigo gerado é um chefe e conta na meta da onda.

Os parâmetros ficam em `WAVE_SETTINGS`, em `src/configs/rules/logic.ts`. O balanceamento de partidas longas ainda pode ser ajustado.

## Modo de demonstração

Abra <http://127.0.0.1:3188/?demo=1> para escolher a onda inicial entre **1, 12, 13, 14 e 15**. Também está disponível na [versão publicada](https://grimsonland-manutencao-eduardo.gladcashew.chatgpt.site/jogo/?demo=1).

O modo facilita reproduzir ondas avançadas e o chefe periódico. Ele altera somente a onda inicial: vida, dano, pontuação, metas e geração de inimigos continuam usando as regras normais. Reiniciar mantém a onda escolhida. Sem `?demo=1`, a partida começa na onda 1.

## Testes

```bash
npm test
npm run verificar-tipos
```

Os testes cobrem colisões, pausa, ondas, feitiços, pontuação, recordes e configurações. Os cenários de regras simulam os recursos do Phaser necessários à execução no Node. Consulte [tests/GUIA.md](tests/GUIA.md) para detalhes.

Para testar a interface, deixe o jogo servido e execute em outro terminal:

```bash
CHROMIUM_PATH=/usr/bin/chromium npm run test:interface
```

Ajuste `CHROMIUM_PATH` para o executável do Chromium no seu sistema. O pacote `playwright-core` não instala o navegador automaticamente. O teste verifica sete tamanhos de janela, menus, preferências, pausa, reinício, derrota, tela cheia, chefe da onda 15 e armazenamento bloqueado. As capturas e o relatório são salvos em `/tmp/grimsonland-evidence`, ou na pasta definida por `EVIDENCE_DIR`.

## Organização do código

- `src/states/`: carregamento, menu inicial e estado da batalha.
- `src/configs/`: objetos, regras, renderização e parâmetros das ondas.
- `src/engine/`: camadas, objetos, sprites e colisões.
- `src/ui/`: menus responsivos, HUD e preferências.
- `src/assets/`: sprites, imagens e áudio.
- `tests/`: cenários de regras e automação da interface.
- `scripts/`: build, servidor local e gravação de demonstrações.

## Créditos e licença

O jogo e seus recursos visuais e sonoros têm origem no projeto [BrooklynKing/Grimsonland](https://github.com/BrooklynKing/Grimsonland), de Oleksii Makodzeba. As alterações deste fork estão descritas acima e no histórico de commits.

O projeto mantém a licença MIT declarada em `package.json`.
