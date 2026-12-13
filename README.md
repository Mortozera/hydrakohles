<div align="center">

  <h1 align="center">Kohles Launcher</h1>

  <p align="center">
    <strong>Uma central de jogos para PC e consoles clássicos, baseada no Hydra Launcher e evoluída no fork Kohles.</strong>
  </p>

  <p>
    <a href="https://github.com/Mortozera/hydrakohles/actions">Builds e testes</a>
    ·
    <a href="https://github.com/Mortozera/hydrakohles/releases">Versões</a>
    ·
    <a href="https://github.com/Mortozera/hydrakohles/issues">Problemas e sugestões</a>
  </p>

</div>

## Sobre o Kohles Launcher

O Kohles Launcher é a evolução independente do Hydra Launcher neste repositório. A base original é preservada enquanto a identidade visual e os recursos próprios são desenvolvidos em etapas, com prioridade para estabilidade, compatibilidade e transparência sobre o que está realmente implementado.

## Recursos herdados da base Hydra

- Biblioteca de jogos com coleções, favoritos, pins e jogos personalizados.
- Importação de bibliotecas Steam e Epic, quando as integrações estiverem configuradas.
- Detecção de jogos instalados e acompanhamento de tempo de jogo.
- Gerenciador de downloads com fila, pausa e retomada.
- Biblioteca de clássicos e integração com emuladores compatíveis.
- Conquistas Steam, Epic e RetroAchievements.
- Recursos sociais, perfis, amigos e chat.
- Sincronização de saves e recursos de nuvem conforme disponibilidade do serviço.
- Big Picture, suporte a controles e temas personalizados.
- No Linux, recursos de compatibilidade como Proton e ferramentas relacionadas.

## Direção de desenvolvimento Kohles

Os módulos próprios serão implementados gradualmente, sem apresentar protótipos como recursos concluídos:

1. **Kohles Identity** — identidade visual própria, mantendo a estrutura e a acessibilidade da interface.
2. **Kohles Performance** — painel de monitoramento de CPU, GPU, memória, temperatura e FPS, exibindo somente métricas que o sistema operacional e o hardware realmente disponibilizarem.
3. **Kohles Controller** — central de controles, perfis por jogo e configuração de mapeamentos suportados.
4. **Kohles Library Pro** — filtros avançados, estatísticas, organização e detecção segura de entradas duplicadas.
5. **Kohles Save Manager** — backups locais versionados, restauração e avisos de conflito antes de sobrescrever saves.

Cada módulo deverá ter integração real com os serviços da aplicação, estados vazios e de erro, e testes adequados. Nenhum dado de hardware, sincronização ou progresso será simulado.

## Desenvolvimento

A aplicação desktop usa Rust e GPUI CE. A aplicação web fica em `web/` e usa React, TypeScript e Vite. O workspace Rust está na raiz.

Consulte a documentação da base Hydra para os requisitos e instruções de compilação: [Building from source](https://hydralauncher.gg/docs/building-from-source).

## Créditos e licença

Este projeto é um fork do [Hydra Launcher](https://github.com/hydralauncher/hydra). Os créditos, avisos de terceiros e condições legais da base original permanecem válidos. Consulte [LICENSE](LICENSE) e [NOTICE](NOTICE) antes de redistribuir.

A licença atual do Hydra inclui a Commons Clause, que restringe a venda do software. A existência deste fork não remove essas condições nem as licenças de componentes incorporados.
