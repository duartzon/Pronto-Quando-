# Diretrizes Permanentes — Pronto Quando? (Auditoria do Viaduto BR-040 km 2+300)

## 1. Proteção de Dados Pessoais (LGPD — Lei 13.709/2018)
- **CPFs de Pessoas Físicas:** Jamais expor CPFs integrais na base exportada para o front-end ou na interface. Aplicar mascaramento obrigatório no padrão `***.456.789-**`.
- **CNPJs e QSA:** Dados de pessoas jurídicas e quadros societários (já mascarados pela Receita Federal no padrão `***123456**`) são públicos por força da Lei de Acesso à Informação (Lei 12.527/2011).

## 2. Linguagem Técnica e Responsabilidade Jurídica
- Todos os achados e alertas apontam **fatos documentais, pontos de atenção, divergências contábeis/formais ou indícios estatísticos que merecem verificação**.
- **Termos obrigatórios:** *"ponto de atenção"*, *"indício que merece verificação"*, *"divergência contábil"*, *"inconsistência formal"*.
- **Termos proibidos:** NUNCA utilizar tipificações penais ou acusatórias como *"fraude"*, *"falcatrua"*, *"corrupção"*, *"roubo"*, *"desvio"* ou *"crime"*.

## 3. Integridade Documental (`SHA-256`)
- Todo documento primário baixado (editais, atas, contratos, termos aditivos) e todo snapshot JSON de API oficial tem seu hash `SHA-256` registrado em `data/pronto_quando.sqlite` (tabela `documentos_oficiais`), removendo query strings temporárias (`X-Amz-Signature`, `X-Amz-Date`) antes da indexação de URLs.

## 4. Identidade Visual e Arquitetura de Interface
- Não utilizar cores governamentais institucionais (verde/amarelo ou azul `.gov.br`) nem brasões oficiais.
- Seguir integralmente os tokens tipográficos (`Inter` + `IBM Plex Mono`), cromáticos (`#fafafa`, `#151e3d`, `#6e56cf`, `#f6f2fd`, trilho espectro de 12 paradas de `4px`) e a arquitetura sequencial das **16 seções** mapeadas da referência de design.
