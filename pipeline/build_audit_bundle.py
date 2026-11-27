# -*- coding: utf-8 -*-
"""Fase 0.4 — Consolidador em Linguagem Cidadã: popula o SQLite (`pronto_quando.sqlite`),
aplica higienização LGPD estrita, gera CSVs abertos e exporta `audit_bundle.json` com UX writing
acessível para qualquer morador, mantendo 100% do rigor documental e jurídico."""
import csv
import hashlib
import json
import re
import sqlite3
from datetime import date, datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
DB_PATH = DATA_DIR / "pronto_quando.sqlite"
WEB_SRC_DATA = ROOT / "web" / "src" / "data"
WEB_PUB_DATA = ROOT / "web" / "public" / "data"

WEB_SRC_DATA.mkdir(parents=True, exist_ok=True)
WEB_PUB_DATA.mkdir(parents=True, exist_ok=True)


def centavos(texto):
    if texto is None or str(texto).strip() == "":
        return 0
    s = str(texto).strip()
    if "," in s:
        s = s.replace(".", "").replace(",", ".")
    try:
        return int(round(float(s) * 100))
    except Exception:
        return 0


def data_iso(texto):
    if not texto:
        return ""
    s = str(texto).strip()[:10]
    if "-" in s and len(s) == 10:
        return s
    if "/" in s and len(s) == 10:
        d, m, y = s.split("/")
        return f"{y}-{m}-{d}"
    return s


def lgpd_mask(text):
    if not text:
        return ""
    t = str(text)
    t = re.sub(r"\b(\d{3})\.(\d{3})\.(\d{3})-(\d{2})\b", r"***.\\2.\\3-**", t)
    t = re.sub(r"(?<!\d)(\d{3})(\d{3})(\d{3})(\d{2})(?!\d)", r"***.\\2.\\3-**", t)
    return t


MESES_PT = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"]

EVENTOGRAMA_PCT_POR_MES_OBRA = {
    1: 3.83,
    2: 5.10,
    3: 5.67,
    4: 11.51,
    5: 29.06,
    6: 45.77,
    7: 64.91,
    8: 75.94,
    9: 87.38,
    10: 93.39,
    11: 97.13,
    12: 100.00,
}

PLANILHA_GRUPOS_CURVA_ABC = [
    {"item": "3", "grupo": "Estrutura pesada do viaduto (fundações, pilares, vigas e tabuleiro)", "valorReais": 16655979.77, "pesoPct": 49.00, "destaqueSubitem": "Só as vigas de concreto somam R$ 8,39 milhões (quase 1/4 da obra)"},
    {"item": "4", "grupo": "Rampas e muros laterais de contenção (terra armada)", "valorReais": 8662576.14, "pesoPct": 25.48, "destaqueSubitem": "Placas de concreto das rampas somam R$ 7,67 milhões"},
    {"item": "5", "grupo": "Asfalto, terraplenagem e meio-fio das pistas", "valorReais": 4856680.62, "pesoPct": 14.29, "destaqueSubitem": "Asfalto e piche somam R$ 4,49 milhões — justamente onde a obra travou"},
    {"item": "1", "grupo": "Instalação do canteiro, administração, demolições e desvios", "valorReais": 1921474.09, "pesoPct": 5.65, "destaqueSubitem": "Montagem do canteiro custou R$ 946,8 mil"},
    {"item": "2", "grupo": "Desenho dos projetos de engenharia pela própria construtora", "valorReais": 893870.40, "pesoPct": 2.63, "destaqueSubitem": "Pago nos 3 primeiros meses porque a Prefeitura licitou sem projeto pronto"},
    {"item": "7", "grupo": "Acabamentos finais e serviços complementares", "valorReais": 771463.50, "pesoPct": 2.27, "destaqueSubitem": "90% ficavam para o último mês e seguem pendentes"},
    {"item": "6", "grupo": "Placas, pintura de faixas e sinalização de trânsito", "valorReais": 231432.70, "pesoPct": 0.68, "destaqueSubitem": "Etapa final indispensável para liberar os carros com segurança"},
]


def main():
    agora = datetime.now(timezone.utc).isoformat()
    con = sqlite3.connect(DB_PATH)
    con.row_factory = sqlite3.Row
    con.executescript((ROOT / "pipeline" / "schema.sql").read_text(encoding="utf-8"))

    rfb = json.loads((DATA_DIR / "fornecedor_cmt_rfb.json").read_text(encoding="utf-8"))
    desp_sic = json.loads((DATA_DIR / "despesas_siconfi.json").read_text(encoding="utf-8"))
    prf_fed = json.loads((DATA_DIR / "prf_e_federal.json").read_text(encoding="utf-8"))

    con.execute("DELETE FROM despesas_movimentos")
    movs_principais = desp_sic["movimentos_principais"]
    anulacoes = desp_sic["anulacoes_retencoes"]

    despesas_cmt_clean = []
    por_mes = {}

    for y in range(2023, 2027):
        m_ini = 7 if y == 2023 else 1
        m_fim = 11 if y == 2026 else 12
        for m in range(m_ini, m_fim + 1):
            comp = f"{y}-{m:02d}"
            por_mes[comp] = {"ano": y, "mes": m, "emp": 0, "liq": 0, "pag": 0}

    traducao_mov = {
        "Empenho": "Reserva no orçamento (Empenho)",
        "Liquidação": "Serviço conferido (Liquidação)",
        "Pagamento": "Dinheiro pago (Pagamento)",
    }

    for idx, m in enumerate(movs_principais):
        if str(m.get("desativado") or "0") != "0":
            continue
        tag = m.get("_tag", "OUTROS")
        tp = str(m.get("tipo") or "")
        val_c = centavos(m.get("valor"))
        dt = data_iso(m.get("data"))
        c_ano = int(m.get("_comp_ano") or (dt[:4] if dt else 2024))
        c_mes = int(m.get("_comp_mes") or (dt[5:7] if len(dt) >= 7 else 1))
        comp = f"{c_ano}-{c_mes:02d}"
        desc_clean = lgpd_mask(m.get("descricao") or "")
        raw_h = hashlib.sha256(json.dumps(m, sort_keys=True, ensure_ascii=False).encode("utf-8")).hexdigest()
        pk = f"MOV:{m.get('chave_empenho')}:{m.get('numero')}:{tp}:{idx}"
        mov_raw = str(m.get("movimento") or "")
        mov_amigavel = traducao_mov.get(mov_raw, mov_raw)

        con.execute(
            "INSERT OR REPLACE INTO despesas_movimentos VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
            (
                pk, str(m.get("chave_empenho") or ""), str(m.get("numero") or ""), tp,
                mov_amigavel, c_ano, c_mes, dt, str(m.get("empenho") or ""),
                str(m.get("ficha") or ""), str(m.get("orgao_empenho") or ""),
                "17.194.077/0001-42" if tag == "CMT" else str(m.get("cpf_cnpj") or ""),
                lgpd_mask(m.get("fornecedor") or ""), val_c, str(m.get("licitacao") or ""),
                desc_clean, raw_h,
            ),
        )

        if tag == "CMT":
            if comp in por_mes:
                if tp == "0":
                    por_mes[comp]["emp"] += val_c
                elif tp == "1":
                    por_mes[comp]["liq"] += val_c
                elif tp == "2":
                    por_mes[comp]["pag"] += val_c
            despesas_cmt_clean.append({
                "data": dt,
                "competencia": comp,
                "movimento": mov_amigavel,
                "empenho": str(m.get("empenho") or ""),
                "ficha": str(m.get("ficha") or ""),
                "fornecedor": "CMT ENGENHARIA LTDA",
                "valorReais": round(val_c / 100, 2),
                "descricao": desc_clean[:240],
                "tag": "CMT",
            })

    rotulos_anul = {
        "3": "Reserva cancelada (Anulação de Empenho)",
        "4": "Conferência estornada (Anulação de Liquidação)",
        "5": "Pagamento estornado",
        "6": "Retenção de imposto/garantia",
    }
    for idx, a in enumerate(anulacoes):
        tag = a.get("_tag", "OUTROS")
        tp = str(a.get("tipo") or "")
        val_c = centavos(a.get("valor"))
        dt = data_iso(a.get("data"))
        c_ano = int(dt[:4]) if len(dt) >= 4 and dt[:4].isdigit() else 2024
        c_mes = int(dt[5:7]) if len(dt) >= 7 and dt[5:7].isdigit() else 12
        comp = f"{c_ano}-{c_mes:02d}"
        desc_clean = lgpd_mask(a.get("descricao") or "")
        raw_h = hashlib.sha256(json.dumps(a, sort_keys=True, ensure_ascii=False).encode("utf-8")).hexdigest()
        pk = f"ANUL:{a.get('_chave_pai')}:{tp}:{idx}"
        rot_amigavel = rotulos_anul.get(tp, f"Ajuste ({tp})")

        con.execute(
            "INSERT OR REPLACE INTO despesas_movimentos VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
            (
                pk, str(a.get("_chave_pai") or ""), str(a.get("numero") or ""), tp,
                rot_amigavel, c_ano, c_mes, dt, str(a.get("empenho") or ""),
                str(a.get("ficha") or ""), str(a.get("_pai_orgao") or ""),
                "17.194.077/0001-42" if tag == "CMT" else str(a.get("_pai_cnpj") or ""),
                lgpd_mask(a.get("_pai_fornecedor") or ""), val_c, str(a.get("_pai_licitacao") or ""),
                desc_clean, raw_h,
            ),
        )

        if tag == "CMT":
            if comp in por_mes:
                if tp == "3":
                    por_mes[comp]["emp"] -= val_c
                elif tp == "4":
                    por_mes[comp]["liq"] -= val_c
                elif tp == "5":
                    por_mes[comp]["pag"] -= val_c
            despesas_cmt_clean.append({
                "data": dt,
                "competencia": comp,
                "movimento": rot_amigavel,
                "empenho": str(a.get("empenho") or a.get("_chave_pai") or ""),
                "ficha": str(a.get("ficha") or ""),
                "fornecedor": "CMT ENGENHARIA LTDA",
                "valorReais": -round(val_c / 100, 2) if tp in ("3", "4", "5") else round(val_c / 100, 2),
                "descricao": desc_clean[:240],
                "tag": "CMT_AJUSTE",
            })

    marcos_mapa = {
        "2023-07": "Contrato assinado (entrega prometida p/ jul/2024)",
        "2023-11": "Início das obras na BR-040",
        "2024-07": "Venceu o prazo prometido de 1 ano",
        "2024-10": "Eleições municipais",
        "2024-12": "Caixa livre da Prefeitura cai para R$ 1,20 mi",
        "2025-04": "Obra para por falta de dinheiro municipal",
        "2025-10": "Governo Federal (DNIT) assume a obra",
        "2025-12": "Contrato extra sem licitação p/ passarela",
        "2026-09": "Novo prazo de entrega não é cumprido",
        "2026-11": "DNIT encerra contrato p/ trocar de empresa",
    }

    serie_mensal = []
    acum_pag_c = 0
    idx_mes_contrato = 0
    for comp in sorted(por_mes.keys()):
        d = por_mes[comp]
        if comp >= "2023-08":
            idx_mes_contrato += 1
        prev_pct = 0.0
        if 1 <= idx_mes_contrato <= 12:
            prev_pct = EVENTOGRAMA_PCT_POR_MES_OBRA[idx_mes_contrato]
        elif idx_mes_contrato > 12:
            prev_pct = 100.0

        acum_pag_c += d["pag"]
        lbl = f"{MESES_PT[d['mes'] - 1]}/{str(d['ano'])[2:]}"
        pt = {
            "competencia": comp,
            "label": lbl,
            "ano": d["ano"],
            "mes": d["mes"],
            "empenhadoReais": round(d["emp"] / 100, 2),
            "liquidadoReais": round(d["liq"] / 100, 2),
            "pagoReais": round(d["pag"] / 100, 2),
            "pagoAcumuladoReais": round(acum_pag_c / 100, 2),
            "previstoEventogramaAcumuladoPct": prev_pct,
        }
        if comp in marcos_mapa:
            pt["marcoEvento"] = marcos_mapa[comp]
        serie_mensal.append(pt)

    con.execute("DELETE FROM indicadores_fiscais_lrf")
    siconfi_map = {}
    for i, r in enumerate(desp_sic["siconfi_rgf"]):
        pk = f"SIC:{r['exercicio']}:Q{r['quadrimestre']}:{i}"
        con.execute(
            "INSERT OR REPLACE INTO indicadores_fiscais_lrf VALUES (?,?,?,?,?,?,?,?)",
            (pk, r["exercicio"], r["quadrimestre"], r["anexo"], r["conta"], r["coluna"], r["valor"], agora),
        )
        nomes_quad = {1: "Abr", 2: "Ago", 3: "Dez"}
        per = f"{nomes_quad.get(r['quadrimestre'], 'Q')}/{r['exercicio']}"
        sort_key = f"{r['exercicio']}-{r['quadrimestre']}"
        slot = siconfi_map.setdefault(sort_key, {
            "periodo": per,
            "caixaBrutoLivreReais": 0.0,
            "caixaLiquidoLivreReais": 0.0,
            "caixaLiquidoVinculadoReais": 0.0,
            "restosAPagarProcessadosReais": 0.0,
        })
        conta = r["conta"].upper()
        col = r["coluna"].upper()
        if "05" in r["anexo"]:
            if "NÃO VINCULADOS (I)" in conta and "BRUTA" in col:
                slot["caixaBrutoLivreReais"] = round(r["valor"], 2)
            elif "NÃO VINCULADOS (I)" in conta and "APÓS A INSCRIÇÃO" in col:
                slot["caixaLiquidoLivreReais"] = round(r["valor"], 2)
            elif "VINCULADOS (EXCETO AO RPPS) (II)" in conta and "APÓS A INSCRIÇÃO" in col:
                slot["caixaLiquidoVinculadoReais"] = round(r["valor"], 2)
        elif "02" in r["anexo"] and "RESTOS A PAGAR PROCESSADOS" in conta:
            if f"{r['quadrimestre']}º QUADRIMESTRE" in col:
                slot["restosAPagarProcessadosReais"] = round(r["valor"], 2)

    siconfi_serie = [v for _, v in sorted(siconfi_map.items()) if v["caixaBrutoLivreReais"] > 0 or v["restosAPagarProcessadosReais"] > 0]

    con.execute("DELETE FROM sinistros_br040")
    for ac in prf_fed["acidentes"]:
        con.execute(
            "INSERT OR REPLACE INTO sinistros_br040 VALUES (?,?,?,?,?,?,?,?,?,?,?,?)",
            (
                str(ac["id"]), ac["ano"], ac["data_iso"], ac["km"],
                ac["classificacao"], ac["tipo_acidente"], ac["causa_acidente"],
                ac["mortos"], ac["feridos_graves"], ac["feridos_leves"], ac["ilesos"], ac["fonte"],
            ),
        )

    prf_resumo_anual = []
    for yr in sorted(prf_fed["resumo_por_ano"].keys()):
        b = prf_fed["resumo_por_ano"][yr]
        prf_resumo_anual.append({
            "ano": yr,
            "acidentesTotal": b["acidentes"],
            "acidentesKm0a5": b["km0_a_5"],
            "mortos": b["mortos"],
            "feridosGraves": b["feridos_graves"],
            "feridosLeves": b["feridos_leves"],
        })

    docs_rows = con.execute(
        "SELECT id, instrumento, categoria, titulo, url_publica_base, tamanho_bytes, sha256, num_paginas FROM documentos_oficiais ORDER BY id"
    ).fetchall()
    docs_list = [
        {
            "id": r["id"],
            "instrumento": r["instrumento"],
            "categoria": r["categoria"],
            "titulo": r["titulo"],
            "urlPublicaBase": r["url_publica_base"],
            "tamanhoBytes": r["tamanho_bytes"] or 0,
            "sha256": r["sha256"] or "",
            "paginas": r["num_paginas"],
        }
        for r in docs_rows
    ]

    # 12 Perguntas escritas em Português claro, cotidiano e direto para qualquer cidadão!
    achados = [
        {
            "codigo": "PERGUNTA-01",
            "ordem": 1,
            "eixoNum": 3,
            "eixoNome": "Escolha da Construtora",
            "pergunta": "Teve outra construtora cobrando mais barato para fazer o viaduto?",
            "respostaCurta": "Sim. Outro grupo cobrou R$ 31,88 milhões, mas a Prefeitura escolheu uma proposta R$ 2,11 milhões mais cara.",
            "classificacaoJuridica": "Ponto de Atenção",
            "severidade": "ALTA",
            "metricaDestaque": "+R$ 2,11 mi",
            "metricaLegenda": "Valor pago a mais em relação à proposta concorrente",
            "detalhamentoTecnico": "Na disputa da obra em junho de 2023, apareceram dois concorrentes: o Consórcio Elevado BR-040 cobrou R$ 31,88 milhões, enquanto a CMT Engenharia pediu inicialmente R$ 35,97 milhões (acima até do limite permitido). Como a Prefeitura definiu uma regra em que a nota técnica valia 70% e o preço valia só 30%, a CMT ficou na frente e depois baixou o preço para R$ 33,99 milhões — um desconto de apenas 1% sobre o teto e R$ 2,11 milhões mais caro que o concorrente.",
            "baseLegal": "Lei 12.462/2011 (RDC) e dever de economia com dinheiro público (Constituição, Art. 70)",
            "documentoProvaId": "DOC:LIC:2194:08",
            "fontePrimaria": "Atas oficiais de abertura de preços (06/06/2023) e renegociação (10/07/2023)",
        },
        {
            "codigo": "PERGUNTA-02",
            "ordem": 2,
            "eixoNum": 1,
            "eixoNome": "Começo da Obra",
            "pergunta": "A Prefeitura já tinha o projeto completo do viaduto quando abriu a licitação?",
            "respostaCurta": "Não. A obra foi contratada apenas com um esboço inicial, pagando à própria construtora para fazer o projeto.",
            "classificacaoJuridica": "Ponto de Atenção",
            "severidade": "ALTA",
            "metricaDestaque": "Sem projeto",
            "metricaLegenda": "R$ 893,8 mil pagos para a construtora desenhar a obra",
            "detalhamentoTecnico": "A licitação saiu no dia 03/04/2023 aproveitando os últimos dias de uma lei antiga (chamada RDC). Nesse modelo, a Prefeitura não entrega o projeto executivo detalhado pronto: ela pagou R$ 893,8 mil para a própria empreiteira desenhar os projetos e executar tudo. Na pressa do lançamento, o edital falava em entregar tudo em 9 meses e precisou ser corrigido uma semana depois para 12 meses.",
            "baseLegal": "Lei 12.462/2011 (Contratação Integrada) e recomendações do Tribunal de Contas da União",
            "documentoProvaId": "DOC:LIC:2194:13",
            "fontePrimaria": "Termo de Referência e Errata 001 do Edital RDC 001/2023",
        },
        {
            "codigo": "PERGUNTA-03",
            "ordem": 3,
            "eixoNum": 2,
            "eixoNome": "Planejamento do Dinheiro",
            "pergunta": "Houve planejamento no orçamento antes de lançar uma obra de R$ 34 milhões?",
            "respostaCurta": "O edital saiu citando uma lei de orçamento vencida de 2021 e precisou ser remendado sete dias depois.",
            "classificacaoJuridica": "Divergência Contábil/Formal",
            "severidade": "ALTA",
            "metricaDestaque": "Orçamento 2021",
            "metricaLegenda": "Lei já vencida citada por engano no edital de 2023",
            "detalhamentoTecnico": "Quando o edital foi publicado em abril de 2023, ele dizia que o dinheiro sairia da Lei Orçamentária de 2021 (que já não valia mais) e apenas dos cofres da própria Prefeitura. Sete dias depois, publicaram uma correção às pressas trocando a lei e incluindo dependência de repasses externos (emendas parlamentares) e até empréstimos bancários no contrato.",
            "baseLegal": "Lei de Responsabilidade Fiscal (Art. 16 — exigência de previsão real de recursos)",
            "documentoProvaId": "DOC:LIC:2194:14",
            "fontePrimaria": "Errata 002 do Edital (10/04/2023) e Cláusula 4.2 do Contrato 100.137/2023",
        },
        {
            "codigo": "PERGUNTA-04",
            "ordem": 4,
            "eixoNum": 2,
            "eixoNome": "Planejamento do Dinheiro",
            "pergunta": "Por que a obra parou no começo de 2025? Sobrou dinheiro no caixa em 2024?",
            "respostaCurta": "A Prefeitura terminou o ano eleitoral de 2024 com apenas R$ 1,20 milhão livre em caixa para a cidade inteira.",
            "classificacaoJuridica": "Indício que Merece Verificação",
            "severidade": "CRITICA",
            "metricaDestaque": "R$ 1,20 mi",
            "metricaLegenda": "Dinheiro livre deixado em caixa em 31/12/2024",
            "detalhamentoTecnico": "Os relatórios oficiais enviados pela própria Prefeitura ao Tesouro Nacional mostram que, no último dia do mandato de 2024, só restavam R$ 1.200.839,43 livres (sem carimbo obrigatório como saúde ou educação) para todas as despesas da cidade. Ao mesmo tempo, R$ 36,95 milhões em reservas de dinheiro da obra foram cancelados na contabilidade, explicando por que o canteiro parou por falta de verba em abril de 2025.",
            "baseLegal": "Lei de Responsabilidade Fiscal, Art. 42 (proíbe deixar conta sem dinheiro no fim do mandato)",
            "documentoProvaId": "DOC:CNT:19522:01",
            "fontePrimaria": "Relatório Oficial no Tesouro Nacional (SICONFI — Dezembro/2024)",
        },
        {
            "codigo": "PERGUNTA-05",
            "ordem": 5,
            "eixoNum": 4,
            "eixoNome": "Dinheiro Pago",
            "pergunta": "A Prefeitura realmente pagou os R$ 24 milhões que divulgou nas notícias?",
            "respostaCurta": "Nos comprovantes do Portal da Transparência, o valor realmente pago à construtora soma R$ 23,05 milhões.",
            "classificacaoJuridica": "Divergência Contábil/Formal",
            "severidade": "ALTA",
            "metricaDestaque": "R$ 23,05 mi",
            "metricaLegenda": "Total pago de verdade (R$ 952 mil a menos que o divulgado)",
            "detalhamentoTecnico": "Somando cada pagamento feito pela Prefeitura à CMT Engenharia entre julho de 2023 e novembro de 2026 no sistema oficial do Município, saíram efetivamente R$ 23.047.484,46 (já contando também o serviço extra da passarela). Ou seja: há uma diferença de quase R$ 1 milhão entre o número repetido nos anúncios políticos ('R$ 24 milhões') e o extrato real.",
            "baseLegal": "Lei 4.320/1964 (regras de contabilidade pública) e Lei de Acesso à Informação",
            "documentoProvaId": "DOC:CNT:19522:01",
            "fontePrimaria": "Portal da Transparência de Valparaíso (todos os pagamentos de 2023 a 2026)",
        },
        {
            "codigo": "PERGUNTA-06",
            "ordem": 6,
            "eixoNum": 4,
            "eixoNome": "Prazos e Prorrogações",
            "pergunta": "As prorrogações de prazo da obra foram publicadas dentro das regras?",
            "respostaCurta": "Não. A 1ª prorrogação saiu com 42 dias de atraso e a 2ª mostra datas diferentes no papel e no site.",
            "classificacaoJuridica": "Divergência Contábil/Formal",
            "severidade": "ALTA",
            "metricaDestaque": "2 datas",
            "metricaLegenda": "Papel assinado diz 31/10/2025; site oficial diz 29/01/2026",
            "detalhamentoTecnico": "O viaduto deveria ter ficado pronto em 17/07/2024. A 1ª prorrogação só apareceu publicada no site da Prefeitura 42 dias depois de o prazo vencer. Na 2ª prorrogação (maio de 2025), há uma contradição direta: o documento assinado em PDF dá prazo até 31/10/2025, mas o sistema do Portal da Transparência informa 29/01/2026.",
            "baseLegal": "Lei de Licitações (obrigatoriedade de publicação no prazo e fidelidade dos registros)",
            "documentoProvaId": "DOC:ADT:6058:01",
            "fontePrimaria": "PDF assinado do 2º Termo Aditivo comparado ao Portal da Transparência",
        },
        {
            "codigo": "PERGUNTA-07",
            "ordem": 7,
            "eixoNum": 3,
            "eixoNome": "Escolha da Construtora",
            "pergunta": "Por que fizeram um contrato extra sem licitação de R$ 116 mil para a passarela?",
            "respostaCurta": "Mesmo com a passarela prevista na obra original, pagaram extra à mesma empresa usando verba de 'Parques e Praças'.",
            "classificacaoJuridica": "Indício que Merece Verificação",
            "severidade": "CRITICA",
            "metricaDestaque": "R$ 116,3 mil",
            "metricaLegenda": "Contratado sem licitação e divulgado 9 meses atrasado",
            "detalhamentoTecnico": "O contrato principal já incluía mexer na passarela do km 2. Mesmo assim, em dezembro de 2025 (depois de passar o viaduto ao Governo Federal), a Prefeitura contratou sem licitação a mesma CMT Engenharia por R$ 116.311,67 para remontar a passarela. O documento erra o número da própria lei, tira dinheiro da conta de 'Parques e Praças', coloca apenas um ponto ('.') no nome do fiscal da obra e só foi publicado no Portal Nacional 9 meses depois de terminar.",
            "baseLegal": "Nova Lei de Licitações (Lei 14.133/2021, Arts. 75, 94 e 117)",
            "documentoProvaId": "DOC:LIC:3503:05",
            "fontePrimaria": "Dispensa nº 060/2025, Contrato 100.207/2025 e Portal Nacional (PNCP)",
        },
        {
            "codigo": "PERGUNTA-08",
            "ordem": 8,
            "eixoNum": 4,
            "eixoNome": "Andamento da Obra",
            "pergunta": "Por que a construtora fez a estrutura pesada e travou justo na hora de asfaltar?",
            "respostaCurta": "Porque 74,5% do dinheiro estava nas vigas e muros iniciais, enquanto o asfalto e a pintura valiam bem menos.",
            "classificacaoJuridica": "Ponto de Atenção",
            "severidade": "MEDIA",
            "metricaDestaque": "74,5%",
            "metricaLegenda": "Do valor total concentrado nas etapas de concreto e muros",
            "detalhamentoTecnico": "Na planilha assinada pela construtora, quase três quartos de todo o dinheiro da obra estavam concentrados nas etapas pesadas (vigas, pilares e muros de contenção). Já o asfalto das pistas, meio-fio, pintura e placas — que dão trabalho e são o que realmente libera o trânsito para o motorista — somavam a fatia final, exatamente onde o ritmo caiu até o contrato ser encerrado.",
            "baseLegal": "Regras de equilíbrio físico-financeiro de obras públicas (TCU)",
            "documentoProvaId": "DOC:CNT:19522:01",
            "fontePrimaria": "Cronograma de desembolso anexo ao Contrato 100.137/2023 (págs. 9 a 11)",
        },
        {
            "codigo": "PERGUNTA-09",
            "ordem": 9,
            "eixoNum": 5,
            "eixoNome": "Governo Federal & Troca de Empresa",
            "pergunta": "Quanto o viaduto vai custar no fim das contas? Vai passar do valor combinado?",
            "respostaCurta": "Sim. Somando os R$ 23,05 mi da Prefeitura com os R$ 12 mi federais e a nova empresa, já passa dos R$ 35 milhões.",
            "classificacaoJuridica": "Ponto de Atenção",
            "severidade": "ALTA",
            "metricaDestaque": "> R$ 35,1 mi",
            "metricaLegenda": "Custo já somado antes de contratar a nova construtora",
            "detalhamentoTecnico": "Pela lei usada na licitação (Cláusula 12.1 do contrato), o preço era fechado em R$ 33,99 milhões e a construtora não poderia pedir aumento. Porém, após a Prefeitura pagar R$ 23,05 milhões e o Governo Federal reservar mais R$ 12 milhões pelo Novo PAC, o DNIT ainda precisará contratar uma nova empresa para terminar os 10% a 20% que faltam — o que costuma encarecer ainda mais a conta final.",
            "baseLegal": "Contrato 100.137/2023 (Cláusula 12.1 — proibição de aditivo de preço)",
            "documentoProvaId": "DOC:CNT:19522:01",
            "fontePrimaria": "Contrato 100.137/2023 + Comunicados oficiais do DNIT e Novo PAC",
        },
        {
            "codigo": "PERGUNTA-10",
            "ordem": 10,
            "eixoNum": 5,
            "eixoNome": "Governo Federal & Troca de Empresa",
            "pergunta": "A construtora levou multa por atrasar a obra por mais de dois anos e não entregar?",
            "respostaCurta": "O DNIT ainda não divulgou se aplicou a multa prevista em contrato; qualquer cidadão pode cobrar essa resposta.",
            "classificacaoJuridica": "Documento Sonegado (LAI)",
            "severidade": "ALTA",
            "metricaDestaque": "Multa de 2%",
            "metricaLegenda": "Prevista no contrato em caso de atraso sem justificativa",
            "detalhamentoTecnico": "O contrato assinado prevê multa de 2% e acionamento do seguro da obra se a empresa atrasar ou abandonar o ritmo sem motivo justo. Como o DNIT anunciou em novembro de 2026 a saída da construtora faltando cerca de 15% da obra, deixamos pronto neste portal um pedido oficial de informação para obrigar o órgão a mostrar se houve punição ou saída amigável.",
            "baseLegal": "Cláusulas 5.1.2, 11.2 e 12.4 do Contrato + Lei de Acesso à Informação",
            "documentoProvaId": "DOC:CNT:19522:01",
            "fontePrimaria": "Contrato 100.137/2023 (págs. 5 e 6) — Aguardando documentos do DNIT",
        },
        {
            "codigo": "PERGUNTA-11",
            "ordem": 11,
            "eixoNum": 1,
            "eixoNome": "Começo da Obra",
            "pergunta": "A Prefeitura mostrou autorização federal para mexer na BR-040 quando abriu o edital?",
            "respostaCurta": "Nos anexos do edital colocaram apenas um manual genérico de como pedir autorização, e não a licença assinada.",
            "classificacaoJuridica": "Indício que Merece Verificação",
            "severidade": "MEDIA",
            "metricaDestaque": "Só o manual",
            "metricaLegenda": "Anexado no lugar do documento de autorização da rodovia",
            "detalhamentoTecnico": "Como a BR-040 é uma rodovia federal, nenhuma prefeitura pode construir nela sem autorização formal do DNIT e da agência reguladora (ANTT). Ao abrir o 'Anexo C' da licitação, descobre-se que não há nenhuma autorização assinada lá dentro — apenas uma cartilha antiga explicando quais papéis deveriam ser pedidos depois que a obra já estivesse contratada.",
            "baseLegal": "Regras federais de uso da faixa de domínio de rodovias (DNIT e ANTT)",
            "documentoProvaId": "DOC:LIC:2194:20",
            "fontePrimaria": "Anexo C e Item 12.5 do Edital RDC 001/2023",
        },
        {
            "codigo": "PERGUNTA-12",
            "ordem": 12,
            "eixoNum": 6,
            "eixoNome": "Impacto no Trânsito e Vidas",
            "pergunta": "Quantos acidentes aconteceram no trecho da obra enquanto o viaduto não fica pronto?",
            "respostaCurta": "Só nos 5 km ao redor da obra, foram 311 acidentes, 5 mortes e 44 feridos graves entre 2024 e 2026.",
            "classificacaoJuridica": "Ponto de Atenção",
            "severidade": "CRITICA",
            "metricaDestaque": "311 acidentes",
            "metricaLegenda": "7 em cada 10 acidentes da BR-040 na cidade ocorrem ali",
            "detalhamentoTecnico": "Os registros oficiais da Polícia Rodoviária Federal (2024, 2025 e 2026) mostram o peso humano da demora: de todos os 439 acidentes da BR-040 dentro de Valparaíso de Goiás, 311 aconteceram exatamente entre o km 0 e o km 5 — trecho dos desvios, estreitamentos de pista e retornos improvisados próximos ao Shopping Sul.",
            "baseLegal": "Código de Trânsito Brasileiro (direito ao trânsito seguro)",
            "documentoProvaId": None,
            "fontePrimaria": "Dados oficiais da Polícia Rodoviária Federal (2024 a 2026)",
        },
    ]

    con.execute("DELETE FROM achados_auditoria")
    for ac in achados:
        con.execute(
            "INSERT INTO achados_auditoria VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
            (
                ac["codigo"], ac["ordem"], ac["eixoNum"], ac["eixoNome"],
                ac["pergunta"], ac["respostaCurta"], ac["classificacaoJuridica"],
                ac["severidade"], ac["metricaDestaque"], ac["metricaLegenda"],
                ac["detalhamentoTecnico"], ac["baseLegal"], ac["documentoProvaId"], ac["fontePrimaria"],
            ),
        )

    linha_do_tempo = [
        {
            "id": "TL-01",
            "data": "03 Abr 2023",
            "dataISO": "2023-04-03",
            "esfera": "MUNICIPAL",
            "fase": "Lançamento",
            "titulo": "Prefeitura lança licitação de R$ 34,3 milhões sem projeto pronto e com lei de 2021 por engano",
            "resumo": "O edital sai aproveitando o fim de uma lei antiga, deixando para a construtora desenhar o projeto. Uma semana depois, a Prefeitura precisa corrigir o prazo (de 9 para 12 meses) e a lei do orçamento, que estava vencida.",
            "valorDestaque": "R$ 34,34 mi previstos",
            "statusTag": "PONTO DE ATENÇÃO",
            "provaDocId": "DOC:LIC:2194:02",
            "provaTitulo": "Edital RDC 001/2023 + Correções 001 e 002",
        },
        {
            "id": "TL-02",
            "data": "06 Jun 2023",
            "dataISO": "2023-06-06",
            "esfera": "MUNICIPAL",
            "fase": "Escolha da Empresa",
            "titulo": "Empresa que cobrou mais caro vence a disputa graças ao peso da nota técnica",
            "resumo": "Outro grupo ofereceu fazer a obra por R$ 31,88 milhões, mas a CMT Engenharia levou o contrato por R$ 33,99 milhões porque a nota técnica valia 70% da pontuação.",
            "valorDestaque": "+R$ 2,11 mi mais caro",
            "statusTag": "PONTO DE ATENÇÃO",
            "provaDocId": "DOC:LIC:2194:08",
            "provaTitulo": "Atas da disputa de preços e renegociação",
        },
        {
            "id": "TL-03",
            "data": "18 Jul 2023",
            "dataISO": "2023-07-18",
            "esfera": "MUNICIPAL",
            "fase": "Assinatura",
            "titulo": "Contrato é assinado prometendo entregar o viaduto pronto em 1 ano",
            "resumo": "Pelo contrato assinado com a CMT Engenharia, todo o complexo viário deveria estar concluído até 17 de julho de 2024. As máquinas começam no local em novembro de 2023.",
            "valorDestaque": "Prazo: 17/07/2024",
            "statusTag": "MARCO CONTRATUAL",
            "provaDocId": "DOC:CNT:19522:01",
            "provaTitulo": "Contrato nº 100.137/2023 assinado",
        },
        {
            "id": "TL-04",
            "data": "17 Jul 2024",
            "dataISO": "2024-07-17",
            "esfera": "MUNICIPAL",
            "fase": "1º Atraso",
            "titulo": "Chega a data prometida sem entrega; prorrogação só aparece no site 42 dias depois",
            "resumo": "O prazo original de 12 meses termina com a obra longe do fim. A primeira prorrogação joga a entrega para maio de 2025, mas só é publicada no portal em fim de agosto.",
            "valorDestaque": "+10 meses de prazo",
            "statusTag": "DIVERGÊNCIA FORMAL",
            "provaDocId": "DOC:ADT:4297:01",
            "provaTitulo": "1ª Prorrogação (Termo Aditivo 1/2024)",
        },
        {
            "id": "TL-05",
            "data": "31 Dez 2024",
            "dataISO": "2024-12-31",
            "esfera": "CONTROLE",
            "fase": "Fim de Mandato",
            "titulo": "Após as eleições, Prefeitura fecha 2024 com apenas R$ 1,20 milhão livre em caixa",
            "resumo": "Dados enviados ao Tesouro Nacional mostram que quase não sobrou dinheiro livre nos cofres municipais na troca de prefeito, preparando o terreno para a parada da obra.",
            "valorDestaque": "Só R$ 1,20 mi livre",
            "statusTag": "INDÍCIO P/ VERIFICAÇÃO",
            "provaDocId": "DOC:CNT:19522:01",
            "provaTitulo": "Balanço oficial no Tesouro Nacional (SICONFI)",
        },
        {
            "id": "TL-06",
            "data": "Abr – Mai 2025",
            "dataISO": "2025-05-12",
            "esfera": "MUNICIPAL",
            "fase": "Paralisação",
            "titulo": "Obra para por falta de dinheiro e 2ª prorrogação traz datas contraditórias",
            "resumo": "Prefeitura admite que não tem verba para terminar sozinha. Assina-se uma 2ª prorrogação que diz 31/10/2025 no PDF assinado, mas aparece como 29/01/2026 no site.",
            "valorDestaque": "Obra travada (~75%)",
            "statusTag": "DIVERGÊNCIA FORMAL",
            "provaDocId": "DOC:ADT:6058:01",
            "provaTitulo": "2ª Prorrogação (Termo Aditivo 2/2025)",
        },
        {
            "id": "TL-07",
            "data": "Out 2025",
            "dataISO": "2025-10-15",
            "esfera": "FEDERAL",
            "fase": "Passagem ao DNIT",
            "titulo": "Governo Federal (DNIT) assume a obra com promessa de mais R$ 12 milhões",
            "resumo": "Depois de a Prefeitura pagar R$ 23,05 milhões, o comando do contrato é transferido para o DNIT concluir o viaduto com dinheiro do Novo PAC.",
            "valorDestaque": "+R$ 12 mi federais",
            "statusTag": "MARCO CONTRATUAL",
            "provaDocId": None,
            "provaTitulo": "Acordo de transferência Prefeitura → DNIT",
        },
        {
            "id": "TL-08",
            "data": "05 Dez 2025",
            "dataISO": "2025-12-05",
            "esfera": "MUNICIPAL",
            "fase": "Gasto Extra",
            "titulo": "Prefeitura faz contrato extra sem licitação de R$ 116 mil para a passarela",
            "resumo": "Mesmo após passar o viaduto ao DNIT, a Prefeitura contrata a mesma CMT sem disputa usando verba de 'Parques e Praças', coloca um ponto '.' no nome do fiscal e publica 9 meses atrasado.",
            "valorDestaque": "R$ 116.311,67 extras",
            "statusTag": "INDÍCIO P/ VERIFICAÇÃO",
            "provaDocId": "DOC:CNT:22062:01",
            "provaTitulo": "Contrato Extra da Passarela (100.207/2025)",
        },
        {
            "id": "TL-09",
            "data": "Nov 2026",
            "dataISO": "2026-11-18",
            "esfera": "FEDERAL",
            "fase": "Troca de Empresa",
            "titulo": "Faltando cerca de 15% para acabar, DNIT decide encerrar contrato e trocar construtora",
            "resumo": "A promessa de liberar a pista em setembro/outubro de 2026 falha. Com o contrato vencido e o asfalto inacabado, o DNIT inicia a saída da CMT para contratar outra empresa — ainda sem nova data de inauguração.",
            "valorDestaque": "+863 dias de atraso",
            "statusTag": "PONTO DE ATENÇÃO",
            "provaDocId": None,
            "provaTitulo": "Processo de encerramento contratual no DNIT",
        },
    ]

    templates_lai_code = [
        {
            "codigo": "LAI-DNIT-01",
            "rotuloSelect": "1. Cobrar o Governo Federal (DNIT): Quanto já pagaram, por que não aplicaram multa e quando acaba?",
            "linguagem": "LAI • Fala.BR (Federal)",
            "orgaoDestino": "Enviar para: DNIT (pelo site gratuito Fala.BR do Governo Federal)",
            "urlCanal": "https://falabr.cgu.gov.br",
            "resumoObjetivo": "Qualquer cidadão pode copiar este texto pronto, entrar no Fala.BR e exigir que o DNIT mostre os pagamentos feitos, se multou a construtora e quando sai a nova empresa.",
            "conteudoCopiavel": """Ao Departamento Nacional de Infraestrutura de Transportes (DNIT — Superintendência GO/DF)

Como cidadão(ã) e com base na Lei de Acesso à Informação (Lei nº 12.527/2011), peço acesso digital aos seguintes documentos públicos sobre a obra do Viaduto da BR-040 (km 2+300), em Valparaíso de Goiás, iniciada pela empresa CMT Engenharia Ltda. (CNPJ 17.194.077/0001-42):

1. Cópia do documento que transferiu a obra da Prefeitura para o DNIT em 2025 e do relatório técnico mostrando o que já estava pronto e pago naquela data;
2. Todos os relatórios de medição e comprovantes de pagamento feitos pelo DNIT à construtora até hoje;
3. Documento de encerramento do contrato anunciado em novembro de 2026, informando de forma clara: a empresa recebeu multa pelo atraso ou o seguro da obra foi acionado?
4. Qual é o custo estimado e o novo cronograma oficial para contratar outra empresa e entregar o viaduto liberado ao trânsito?""",
        },
        {
            "codigo": "LAI-PMVG-02",
            "rotuloSelect": "2. Cobrar a Prefeitura de Valparaíso: Onde estão as medições dos R$ 23 milhões e quem fiscalizou a passarela?",
            "linguagem": "LAI • e-SIC (Municipal)",
            "orgaoDestino": "Enviar para: Prefeitura de Valparaíso de Goiás (Ouvidoria / e-SIC)",
            "urlCanal": "https://acessoainformacao.valparaisodegoias.go.gov.br/cidadao/ouvidoria/esic",
            "resumoObjetivo": "Texto pronto para exigir da Prefeitura os relatórios que aprovaram cada pagamento dos R$ 23,05 milhões, o diário da obra e o nome real do fiscal da passarela.",
            "conteudoCopiavel": """À Prefeitura Municipal de Valparaíso de Goiás — Secretaria de Infraestrutura

Como cidadão(ã) e com base na Lei de Acesso à Informação (Lei nº 12.527/2011), solicito cópia em PDF dos seguintes documentos públicos sobre o Viaduto da BR-040 (Contrato nº 100.137/2023) e a Passarela do km 2 (Contrato nº 100.207/2025):

1. Todos os Boletins de Medição assinados pelo engenheiro fiscal que autorizaram os R$ 23.047.484,46 pagos à empresa CMT Engenharia Ltda.;
2. O Projeto Executivo final entregue pela empresa (pelo qual foram previstos R$ 893,8 mil) e a licença oficial do DNIT/ANTT autorizando o início da obra em 2023;
3. O Diário de Obras com o registro do que motivou a paralisação de 2025;
4. O nome completo e portaria do fiscal responsável pelo Contrato nº 100.207/2025 (passarela de R$ 116.311,67), já que no Portal da Transparência o campo fiscal está preenchido apenas com um ponto ('.').""",
        },
        {
            "codigo": "SQL-AUDIT-03",
            "rotuloSelect": "3. Para jornalistas e técnicos (SQL): Conferir a soma exata dos pagamentos ano a ano",
            "linguagem": "SQL • Reprodutível",
            "orgaoDestino": "Roda direto no banco de dados aberto deste portal (pronto_quando.sqlite)",
            "urlCanal": "/data/pagamentos_empenhos_cmt.csv",
            "resumoObjetivo": "Comando aberto para qualquer jornalista ou pesquisador conferir nos centavos quanto foi reservado, cancelado e pago em cada ano.",
            "conteudoCopiavel": """-- Conferência aberta dos valores pagos pela Prefeitura à CMT Engenharia
SELECT
  competencia_ano AS ano,
  ROUND(SUM(CASE WHEN tipo = '0' THEN valor_centavos WHEN tipo = '3' THEN -valor_centavos ELSE 0 END) / 100.0, 2) AS reservado_liquido_reais,
  ROUND(SUM(CASE WHEN tipo = '1' THEN valor_centavos WHEN tipo = '4' THEN -valor_centavos ELSE 0 END) / 100.0, 2) AS servico_conferido_reais,
  ROUND(SUM(CASE WHEN tipo = '2' THEN valor_centavos WHEN tipo = '5' THEN -valor_centavos ELSE 0 END) / 100.0, 2) AS dinheiro_pago_reais
FROM despesas_movimentos
WHERE cnpj_favorecido = '17.194.077/0001-42'
GROUP BY competencia_ano
ORDER BY competencia_ano;""",
        },
        {
            "codigo": "PY-SICONFI-04",
            "rotuloSelect": "4. Para jornalistas e técnicos (Python): Conferir no Tesouro Nacional o caixa de R$ 1,20 mi em 2024",
            "linguagem": "Python • Verificação API",
            "orgaoDestino": "Consulta direta no sistema oficial do Tesouro Nacional (SICONFI)",
            "urlCanal": "https://apidatalake.tesouro.gov.br/ords/siconfi/tt/rgf?an_exercicio=2024&in_periodicidade=Q&nr_periodo=3&co_tipo_demonstrativo=RGF&co_poder=E&id_ente=5221858",
            "resumoObjetivo": "Pequeno script que baixa direto do Governo Federal o saldo de caixa deixado pela Prefeitura em 31/12/2024.",
            "conteudoCopiavel": """import json, urllib.request

url = (
    "https://apidatalake.tesouro.gov.br/ords/siconfi/tt/rgf"
    "?an_exercicio=2024&in_periodicidade=Q&nr_periodo=3"
    "&co_tipo_demonstrativo=RGF&co_poder=E&id_ente=5221858"
)
dados = json.loads(urllib.request.urlopen(url, timeout=20).read())
for linha in dados["items"]:
    if "Anexo 05" in str(linha.get("anexo")) and "NÃO VINCULADOS (I)" in str(linha.get("conta")):
        print(f"{linha['coluna']}: R$ {linha['valor']:,.2f}")""",
        },
    ]

    con.execute("DELETE FROM pedidos_lai")
    for tl in templates_lai_code[:2]:
        con.execute(
            "INSERT INTO pedidos_lai VALUES (?,?,?,?,?,?,?,?,?,?)",
            (
                tl["codigo"], tl["orgaoDestino"],
                "FEDERAL" if "DNIT" in tl["codigo"] else "MUNICIPAL",
                tl["linguagem"], tl["urlCanal"], tl["rotuloSelect"],
                tl["resumoObjetivo"], "TEXTO PRONTO PARA COPIAR E ENVIAR",
                "Lei de Acesso à Informação (Lei nº 12.527/2011)", tl["conteudoCopiavel"],
            ),
        )

    memoria_citacoes = [
        {
            "id": "MQ-01",
            "dataDeclaracao": "Julho e Novembro de 2023",
            "autorCargo": "O que dizia o Contrato Original",
            "orgao": "Prefeitura de Valparaíso • Contrato 100.137/2023",
            "citacaoResumo": "A obra inteira — incluindo projetos, viaduto, rampas, drenagem e asfalto — tinha prazo fechado de 12 meses para ficar pronta, com entrega prometida para 2024.",
            "confrontoFactual": "O prazo venceu em 17/07/2024. Já se passaram mais de 860 dias além do combinado, e o motorista continua preso no mesmo congestionamento.",
            "fontePublica": "Cláusula 5.1 do Contrato assinado (página 3)",
        },
        {
            "id": "MQ-02",
            "dataDeclaracao": "Abril a Outubro de 2025",
            "autorCargo": "O que foi anunciado na transferência da obra",
            "orgao": "Prefeitura de Valparaíso e Ministério dos Transportes / DNIT",
            "citacaoResumo": "Foi divulgado que a Prefeitura já tinha colocado cerca de R$ 24 milhões na obra e que mais R$ 12 milhões do Governo Federal garantiriam a entrega rápida pelo DNIT.",
            "confrontoFactual": "Nos comprovantes bancários do Portal da Transparência, a Prefeitura pagou R$ 23,05 milhões (quase R$ 1 milhão a menos que o anunciado), após fechar 2024 com só R$ 1,20 milhão livre em caixa.",
            "fontePublica": "Comparação entre comunicados oficiais e o Portal da Transparência",
        },
        {
            "id": "MQ-03",
            "dataDeclaracao": "Outubro a Dezembro de 2025",
            "autorCargo": "A justificativa para pagar mais R$ 116 mil na passarela",
            "orgao": "Secretaria Municipal de Infraestrutura",
            "citacaoResumo": "Alegou-se urgência para contratar diretamente a retirada e remontagem da passarela de pedestres em 7 dias porque ela atrapalhava os acessos do viaduto.",
            "confrontoFactual": "O contrato original de R$ 33,99 milhões já incluía mexer na passarela do km 2. Ainda assim, contrataram sem licitação a mesma empresa e só publicaram no Portal Nacional 9 meses depois.",
            "fontePublica": "Estudo Técnico da Dispensa 060/2025 e Portal Nacional de Contratações",
        },
        {
            "id": "MQ-04",
            "dataDeclaracao": "Setembro a Novembro de 2026",
            "autorCargo": "Da promessa de liberar a pista à troca de construtora",
            "orgao": "DNIT / Cobertura da Imprensa do Entorno",
            "citacaoResumo": "A previsão divulgada era liberar a parte de cima do viaduto entre setembro e outubro de 2026, mas em novembro veio o anúncio de encerramento do contrato com a construtora.",
            "confrontoFactual": "Com cerca de 85% feitos, a obra parou justo na fase de asfaltamento e sinalização. Agora será preciso contratar outra empresa, sem data oficial para inaugurar.",
            "fontePublica": "Comunicados do DNIT e imprensa local (Novembro/2026)",
        },
    ]

    con.commit()

    dias_atraso = (date(2026, 11, 27) - date(2024, 7, 17)).days
    res_cmt = desp_sic["resumo_cmt_municipal"]
    trecho_prf = prf_fed["resumo_trecho_obra_km0_5"]

    bundle = {
        "geradoEm": agora,
        "obra": {
            "nome": "Viaduto da BR-040 (km 2+300 — Shopping Sul / Etapa A)",
            "localizacao": "BR-040, km 2+300 — Entre a Etapa A e o Jardim Oriente, Valparaíso de Goiás",
            "municipio": "Valparaíso de Goiás / GO",
            "contratadaRazao": rfb.get("razao_social") or "CMT ENGENHARIA LTDA",
            "contratadaFantasia": rfb.get("nome_fantasia") or "CMT ENGENHARIA E AMBIENTAL",
            "contratadaCnpj": "17.194.077/0001-42",
            "capitalSocialReais": float(rfb.get("capital_social") or 49900000.0),
            "socioAdministrador": "FRANCISCO JOSE DE MOURA FILHO",
            "socioCpfMascarado": "***306074**",
        },
        "kpis": {
            "orcadoEditalReais": 34339805.00,
            "propostaMenorConcorrenteReais": 31883417.00,
            "propostaInicialCmtReais": 35970389.44,
            "contratadoPrincipalReais": 33993477.22,
            "contratadoPassarelaDispensaReais": 116311.67,
            "sobrecustoFrenteMenorPropostaReais": 2110060.22,
            "descontoRdcPct": 1.01,
            "aporteFederalPrevistoPacReais": 12000000.00,
            "empenhadoMunicipalLiquidoReais": res_cmt["empenhado_liquido_reais"],
            "liquidadoMunicipalLiquidoReais": res_cmt["liquidado_liquido_reais"],
            "pagoMunicipalLiquidoReais": res_cmt["pago_liquido_reais"],
            "retencoesMunicipaisReais": res_cmt["retencoes_reais"],
            "caixaLivreFimMandato2024Reais": 1200839.43,
            "diasAtrasoDesdePrazoOriginal": dias_atraso,
            "prazoOriginalEntrega": "17/07/2024",
            "execucaoFisicaEstimadaPct": 85,
            "totalDocumentosAuditados": len(docs_list),
            "acidentesTrechoObra2024a2026": trecho_prf["acidentes"],
            "mortosTrechoObra2024a2026": trecho_prf["mortos"],
            "feridosGravesTrechoObra2024a2026": trecho_prf["feridos_graves"],
        },
        "curvaAbcPlanilha": PLANILHA_GRUPOS_CURVA_ABC,
        "serieFinanceiraMensal": serie_mensal,
        "linhaDoTempo": linha_do_tempo,
        "achados": achados,
        "siconfiSerie": siconfi_serie,
        "prfResumoAnual": prf_resumo_anual,
        "despesasRecentes": sorted(despesas_cmt_clean, key=lambda x: x["data"], reverse=True),
        "documentosOficiais": docs_list,
        "templatesVerificacaoELai": templates_lai_code,
        "memoriaPublicaCitacoes": memoria_citacoes,
    }

    json_str = json.dumps(bundle, ensure_ascii=False, indent=2)
    (WEB_SRC_DATA / "audit_bundle.json").write_text(json_str, encoding="utf-8")
    (WEB_PUB_DATA / "audit_bundle.json").write_text(json_str, encoding="utf-8")

    with open(WEB_PUB_DATA / "documentos_sha256.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["id", "instrumento", "categoria", "titulo", "paginas", "tamanhoBytes", "sha256", "urlPublicaBase"])
        w.writeheader()
        w.writerows(docs_list)

    with open(WEB_PUB_DATA / "pagamentos_empenhos_cmt.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["data", "competencia", "movimento", "empenho", "ficha", "fornecedor", "valorReais", "tag", "descricao"])
        w.writeheader()
        w.writerows(sorted(despesas_cmt_clean, key=lambda x: x["data"]))

    con.close()
    print("Bundle em linguagem cidadã gerado com sucesso!", flush=True)


if __name__ == "__main__":
    main()
