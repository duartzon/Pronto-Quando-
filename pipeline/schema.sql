-- Schema SQLite — Pronto Quando? (Auditoria Forense do Viaduto BR-040 km 2+300)

CREATE TABLE IF NOT EXISTS documentos_oficiais (
    id TEXT PRIMARY KEY,
    origem TEXT NOT NULL,
    instrumento TEXT NOT NULL,
    categoria TEXT NOT NULL,
    titulo TEXT NOT NULL,
    arquivo_local TEXT,
    url_publica_base TEXT NOT NULL,
    tamanho_bytes INTEGER,
    sha256 TEXT,
    num_paginas INTEGER,
    texto_extraido TEXT,
    coletado_em TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS contratos_instrumentos (
    id TEXT PRIMARY KEY,
    esfera TEXT NOT NULL,
    natureza TEXT NOT NULL,
    numero TEXT,
    ano INTEGER,
    modalidade TEXT,
    licitacao_ref TEXT,
    fornecedor_cnpj TEXT,
    fornecedor_nome TEXT,
    valor_estimado_centavos INTEGER,
    valor_contratado_centavos INTEGER,
    desconto_pct REAL,
    inicio_vigencia TEXT,
    fim_vigencia TEXT,
    data_firmatura TEXT,
    data_publicacao TEXT,
    data_publicacao_pncp TEXT,
    fiscal_contrato TEXT,
    gestor_contrato TEXT,
    situacao TEXT,
    objeto TEXT,
    qtd_anexos INTEGER,
    row_hash TEXT NOT NULL,
    raw_json TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS despesas_movimentos (
    id TEXT PRIMARY KEY,
    chave_empenho TEXT NOT NULL,
    numero TEXT NOT NULL,
    tipo TEXT NOT NULL,
    movimento TEXT NOT NULL,
    competencia_ano INTEGER NOT NULL,
    competencia_mes INTEGER NOT NULL,
    data_iso TEXT,
    empenho TEXT,
    ficha TEXT,
    orgao TEXT,
    cnpj_favorecido TEXT,
    fornecedor_nome TEXT,
    valor_centavos INTEGER NOT NULL,
    licitacao_ref TEXT,
    descricao TEXT,
    row_hash TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS indicadores_fiscais_lrf (
    id TEXT PRIMARY KEY,
    exercicio INTEGER NOT NULL,
    quadrimestre INTEGER NOT NULL,
    anexo TEXT NOT NULL,
    conta TEXT NOT NULL,
    coluna TEXT NOT NULL,
    valor_reais REAL NOT NULL,
    coletado_em TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sinistros_br040 (
    id TEXT PRIMARY KEY,
    ano INTEGER NOT NULL,
    data_iso TEXT,
    km REAL,
    classificacao TEXT,
    tipo_acidente TEXT,
    causa_acidente TEXT,
    mortos INTEGER DEFAULT 0,
    feridos_graves INTEGER DEFAULT 0,
    feridos_leves INTEGER DEFAULT 0,
    ilesos INTEGER DEFAULT 0,
    fonte TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS achados_auditoria (
    codigo TEXT PRIMARY KEY,
    ordem INTEGER NOT NULL,
    eixo_num INTEGER NOT NULL,
    eixo_nome TEXT NOT NULL,
    pergunta TEXT NOT NULL,
    resposta_curta TEXT NOT NULL,
    classificacao_juridica TEXT NOT NULL,
    severidade TEXT NOT NULL,
    metrica_destaque TEXT,
    metrica_legenda TEXT,
    detalhamento_tecnico TEXT NOT NULL,
    base_legal TEXT NOT NULL,
    documento_prova_id TEXT,
    fonte_primaria TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS pedidos_lai (
    codigo TEXT PRIMARY KEY,
    orgao_destino TEXT NOT NULL,
    esfera TEXT NOT NULL,
    canal_oficial TEXT NOT NULL,
    url_canal TEXT NOT NULL,
    documento_solicitado TEXT NOT NULL,
    por_que_importa TEXT NOT NULL,
    status_atual TEXT NOT NULL,
    base_legal TEXT NOT NULL,
    minuta_texto TEXT NOT NULL
);
