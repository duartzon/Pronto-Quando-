# Pronto Quando?

**Portal Independente de Auditoria Fiscal, Contábil e Legal — Complexo Viário (Viaduto) da BR-040 (km 2+300), Valparaíso de Goiás/GO.**

> Todos os apontamentos exibidos neste observatório constituem **pontos de atenção**, **indícios estatísticos/formais que merecem verificação** e **divergências contábeis** extraídos automaticamente de bases públicas oficiais (NúcleoGov, PNCP, SICONFI/Tesouro Nacional, DNIT, Receita Federal, CGU e PRF), com integridade criptográfica verificável via `SHA-256` e proteção integral à LGPD.

## Arquitetura

- `pipeline/`: Agente de coleta e auditoria em Python (extração dos 30 PDFs oficiais, varredura de empenhos/liquidações/pagamentos 2023–2026, conciliação SICONFI/LRF, DNIT/Novo PAC, PRF Datatran e motor dos 6 Eixos).
- `data/`: Banco auditável `pronto_quando.sqlite` + manifesto criptográfico `SHA-256` dos documentos primários.
- `web/`: Aplicação Next.js (TypeScript + Tailwind CSS) com design system fiel de ponta a ponta (16 seções interativas, linha do tempo forense, dossiês, explorador de provas e gerador de pedidos de LAI em 1 clique).
