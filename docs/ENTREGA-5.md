# Entrega 5 — planejamento e acompanhamento

Registros da entrega e estimativas de esforço. A documentação de uso e desenvolvimento do fork está no [README principal](../README.md).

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

