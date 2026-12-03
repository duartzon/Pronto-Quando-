# -*- coding: utf-8 -*-
"""Consolidador enxuto e objetivo: textos curtos, diretos e escaneáveis em 5 segundos."""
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
    1: 3.83, 2: 5.10, 3: 5.67, 4: 11.51, 5: 29.06, 6: 45.77,
    7: 64.91, 8: 75.94, 9: 87.38, 10: 93.39, 11: 97.13, 12: 100.00,
}

PLANILHA_GRUPOS_CURVA_ABC = [
    {"item": "3", "grupo": "Vigas, pilares e fundações", "valorReais": 16655979.77, "pesoPct": 49.00, "destaqueSubitem": "R$ 8,39 mi só em vigas"},
    {"item": "4", "grupo": "Rampas e muros laterais", "valorReais": 8662576.14, "pesoPct": 25.48, "destaqueSubitem": "R$ 7,67 mi em placas de concreto"},
    {"item": "5", "grupo": "Asfalto e pistas (inacabado)", "valorReais": 4856680.62, "pesoPct": 14.29, "destaqueSubitem": "Onde a obra travou"},
    {"item": "1", "grupo": "Canteiro e administração", "valorReais": 1921474.09, "pesoPct": 5.65, "destaqueSubitem": "Instalação inicial"},
    {"item": "2", "grupo": "Projeto feito pela construtora", "valorReais": 893870.40, "pesoPct": 2.63, "destaqueSubitem": "Pago nos 3 primeiros meses"},
    {"item": "7", "grupo": "Acabamentos finais", "valorReais": 771463.50, "pesoPct": 2.27, "destaqueSubitem": "Pendente"},
    {"item": "6", "grupo": "Placas e pintura de faixas", "valorReais": 231432.70, "pesoPct": 0.68, "destaqueSubitem": "Pendente"},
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
        "Empenho": "Reservado",
        "Liquidação": "Conferido",
        "Pagamento": "Pago",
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
                "descricao": desc_clean[:160],
                "tag": "CMT",
            })

    rotulos_anul = {
        "3": "Cancelado",
        "4": "Estornado",
        "5": "Estorno Pag.",
        "6": "Retenção",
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
                "descricao": desc_clean[:160],
                "tag": "CMT_AJUSTE",
            })

    serie_mensal = []
    acum_pag_c = 0
    idx_mes_contrato = 0
    for comp in sorted(por_mes.keys()):
        d = por_mes[comp]
        if comp >= "2023-08":
            idx_mes_contrato += 1
        prev_pct = EVENTOGRAMA_PCT_POR_MES_OBRA.get(idx_mes_contrato, 100.0 if idx_mes_contrato > 12 else 0.0)
        acum_pag_c += d["pag"]
        lbl = f"{MESES_PT[d['mes'] - 1]}/{str(d['ano'])[2:]}"
        serie_mensal.append({
            "competencia": comp,
            "label": lbl,
            "ano": d["ano"],
            "mes": d["mes"],
            "empenhadoReais": round(d["emp"] / 100, 2),
            "liquidadoReais": round(d["liq"] / 100, 2),
            "pagoReais": round(d["pag"] / 100, 2),
            "pagoAcumuladoReais": round(acum_pag_c / 100, 2),
            "previstoEventogramaAcumuladoPct": prev_pct,
        })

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

    # 12 Perguntas ultra-enxutas: leitura imediata!
    achados = [
        {
            "codigo": "P-01",
            "ordem": 1,
            "eixoNum": 3,
            "eixoNome": "Preço",
            "pergunta": "Tinha construtora mais barata?",
            "respostaCurta": "Sim. Outro grupo cobrou R$ 31,88 mi, mas venceu a de R$ 33,99 mi.",
            "classificacaoJuridica": "Ponto de Atenção",
            "severidade": "ALTA",
            "metricaDestaque": "+R$ 2,11 mi",
            "metricaLegenda": "Pago a mais que a menor proposta",
            "detalhamentoTecnico": "O Consórcio Elevado BR-040 cobrou R$ 31,88 mi. A CMT pediu R$ 35,97 mi, ganhou pelos pontos de nota técnica (peso 70%) e fechou por R$ 33,99 mi.",
            "baseLegal": "Lei 12.462/2011 e dever de economicidade",
            "documentoProvaId": "DOC:LIC:2194:08",
            "fontePrimaria": "Atas de preços (06/06/2023 e 10/07/2023)",
        },
        {
            "codigo": "P-02",
            "ordem": 2,
            "eixoNum": 1,
            "eixoNome": "Projeto",
            "pergunta": "Tinha projeto pronto na licitação?",
            "respostaCurta": "Não. Pagaram R$ 893 mil para a própria construtora desenhar.",
            "classificacaoJuridica": "Ponto de Atenção",
            "severidade": "ALTA",
            "metricaDestaque": "Sem projeto",
            "metricaLegenda": "Apenas esboço inicial no edital",
            "detalhamentoTecnico": "A obra foi licitada às pressas na lei antiga (RDC), delegando o projeto executivo à construtora. O prazo saiu como 9 meses por erro e virou 12 meses.",
            "baseLegal": "Lei 12.462/2011 (Contratação Integrada)",
            "documentoProvaId": "DOC:LIC:2194:13",
            "fontePrimaria": "Edital RDC 001/2023 e Errata 001",
        },
        {
            "codigo": "P-03",
            "ordem": 3,
            "eixoNum": 2,
            "eixoNome": "Orçamento",
            "pergunta": "Teve planejamento orçamentário?",
            "respostaCurta": "O edital citou uma lei de orçamento vencida de 2021.",
            "classificacaoJuridica": "Divergência Contábil/Formal",
            "severidade": "ALTA",
            "metricaDestaque": "Lei de 2021",
            "metricaLegenda": "Corrigida às pressas 7 dias depois",
            "detalhamentoTecnico": "Publicaram o edital usando a LOA de 2021. Uma semana depois, soltaram errata incluindo dependência de emendas externas e empréstimos.",
            "baseLegal": "Lei de Responsabilidade Fiscal, Art. 16",
            "documentoProvaId": "DOC:LIC:2194:14",
            "fontePrimaria": "Errata 002 (10/04/2023)",
        },
        {
            "codigo": "P-04",
            "ordem": 4,
            "eixoNum": 2,
            "eixoNome": "Caixa",
            "pergunta": "Por que a obra parou em 2025?",
            "respostaCurta": "A Prefeitura fechou 2024 com só R$ 1,20 milhão livre em caixa.",
            "classificacaoJuridica": "Indício que Merece Verificação",
            "severidade": "CRITICA",
            "metricaDestaque": "R$ 1,20 mi",
            "metricaLegenda": "Sobra livre para a cidade inteira em 31/12/2024",
            "detalhamentoTecnico": "Dados enviados ao Tesouro Nacional mostram caixa livre quase zerado após as eleições de 2024 e R$ 36,95 mi em reservas da obra canceladas.",
            "baseLegal": "Lei de Responsabilidade Fiscal, Art. 42",
            "documentoProvaId": "DOC:CNT:19522:01",
            "fontePrimaria": "Tesouro Nacional (SICONFI — Dez/2024)",
        },
        {
            "codigo": "P-05",
            "ordem": 5,
            "eixoNum": 4,
            "eixoNome": "Gastos",
            "pergunta": "Pagaram mesmo os R$ 24 milhões anunciados?",
            "respostaCurta": "Não. Nos recibos oficiais saíram R$ 23,05 milhões.",
            "classificacaoJuridica": "Divergência Contábil/Formal",
            "severidade": "ALTA",
            "metricaDestaque": "R$ 23,05 mi",
            "metricaLegenda": "R$ 952 mil a menos que o divulgado",
            "detalhamentoTecnico": "Somando todas as transferências da Prefeitura à CMT Engenharia entre 2023 e 2026 (incluindo a passarela), o valor pago real é R$ 23.047.484,46.",
            "baseLegal": "Lei 4.320/1964 e Lei de Acesso à Informação",
            "documentoProvaId": "DOC:CNT:19522:01",
            "fontePrimaria": "Portal da Transparência Municipal (2023–2026)",
        },
        {
            "codigo": "P-06",
            "ordem": 6,
            "eixoNum": 4,
            "eixoNome": "Prazos",
            "pergunta": "As prorrogações seguiram a regra?",
            "respostaCurta": "A 1ª atrasou 42 dias; a 2ª tem datas diferentes no papel e no site.",
            "classificacaoJuridica": "Divergência Contábil/Formal",
            "severidade": "ALTA",
            "metricaDestaque": "2 datas",
            "metricaLegenda": "PDF diz 31/10/2025; site diz 29/01/2026",
            "detalhamentoTecnico": "A 1ª prorrogação só foi publicada 42 dias após o contrato vencer. Na 2ª, o PDF assinado termina em out/2025, mas o portal registra jan/2026.",
            "baseLegal": "Lei 8.666/1993, Art. 61",
            "documentoProvaId": "DOC:ADT:6058:01",
            "fontePrimaria": "PDFs do 1º e 2º Termos Aditivos",
        },
        {
            "codigo": "P-07",
            "ordem": 7,
            "eixoNum": 3,
            "eixoNome": "Gasto Extra",
            "pergunta": "Por que pagaram R$ 116 mil extras na passarela?",
            "respostaCurta": "Contrataram a mesma empresa sem licitação usando verba de praças.",
            "classificacaoJuridica": "Indício que Merece Verificação",
            "severidade": "CRITICA",
            "metricaDestaque": "R$ 116,3 mil",
            "metricaLegenda": "Fiscal '.' e divulgado 9 meses atrasado",
            "detalhamentoTecnico": "Em dez/2025, pagaram extra à CMT na conta de 'Parques e Praças', erraram o nº da lei, puseram '.' no nome do fiscal e publicaram 9 meses depois no PNCP.",
            "baseLegal": "Lei 14.133/2021, Arts. 75, 94 e 117",
            "documentoProvaId": "DOC:LIC:3503:05",
            "fontePrimaria": "Dispensa 060/2025 e Contrato 100.207/2025",
        },
        {
            "codigo": "P-08",
            "ordem": 8,
            "eixoNum": 4,
            "eixoNome": "Andamento",
            "pergunta": "Por que travou na hora de asfaltar?",
            "respostaCurta": "74,5% do dinheiro estava nas vigas e muros iniciais.",
            "classificacaoJuridica": "Ponto de Atenção",
            "severidade": "MEDIA",
            "metricaDestaque": "74,5%",
            "metricaLegenda": "Concentrados antes da etapa de asfalto",
            "detalhamentoTecnico": "Vigas e rampas concentravam a maior fatia financeira. Quando restou asfaltar e sinalizar (fatia menor), o ritmo caiu até o encerramento do contrato.",
            "baseLegal": "Equilíbrio físico-financeiro (TCU)",
            "documentoProvaId": "DOC:CNT:19522:01",
            "fontePrimaria": "Planilha do Contrato 100.137/2023 (págs. 9–11)",
        },
        {
            "codigo": "P-09",
            "ordem": 9,
            "eixoNum": 5,
            "eixoNome": "Custo Final",
            "pergunta": "Vai custar mais que os R$ 33,99 milhões?",
            "respostaCurta": "Sim. Prefeitura + PAC já passam de R$ 35 mi, fora a nova empresa.",
            "classificacaoJuridica": "Ponto de Atenção",
            "severidade": "ALTA",
            "metricaDestaque": "> R$ 35,1 mi",
            "metricaLegenda": "Soma antes de contratar quem vai terminar",
            "detalhamentoTecnico": "O contrato proibia reajuste fora da matriz de risco, mas já soma R$ 23,05 mi municipais + R$ 12 mi federais, faltando licitar os 15% finais.",
            "baseLegal": "Cláusula 12.1 do Contrato 100.137/2023",
            "documentoProvaId": "DOC:CNT:19522:01",
            "fontePrimaria": "Contrato 100.137/2023 e dados Novo PAC",
        },
        {
            "codigo": "P-10",
            "ordem": 10,
            "eixoNum": 5,
            "eixoNome": "Punição",
            "pergunta": "A construtora levou multa pelo atraso?",
            "respostaCurta": "O DNIT não divulgou; há pedido pronto aqui para cobrar.",
            "classificacaoJuridica": "Documento Sonegado (LAI)",
            "severidade": "ALTA",
            "metricaDestaque": "Multa 2%",
            "metricaLegenda": "Prevista em contrato, mas sem transparência",
            "detalhamentoTecnico": "A Cláusula 12.4 prevê multa de 2% por atraso. O DNIT precisa informar se multou a empresa ou se fez saída amigável sem punição.",
            "baseLegal": "Cláusula 12.4 e Lei de Acesso à Informação",
            "documentoProvaId": "DOC:CNT:19522:01",
            "fontePrimaria": "Contrato 100.137/2023 (pág. 6)",
        },
        {
            "codigo": "P-11",
            "ordem": 11,
            "eixoNum": 1,
            "eixoNome": "Autorização",
            "pergunta": "Tinha licença da BR-040 no edital?",
            "respostaCurta": "Anexaram só um manual genérico, não a licença assinada.",
            "classificacaoJuridica": "Indício que Merece Verificação",
            "severidade": "MEDIA",
            "metricaDestaque": "Só manual",
            "metricaLegenda": "Sem portaria autorizativa nos anexos",
            "detalhamentoTecnico": "No Anexo C do edital consta apenas um roteiro de como pedir acesso à rodovia federal depois, e não uma autorização prévia emitida pelo DNIT/ANTT.",
            "baseLegal": "Normas federais de faixa de domínio (DNIT/ANTT)",
            "documentoProvaId": "DOC:LIC:2194:20",
            "fontePrimaria": "Anexo C do Edital RDC 001/2023",
        },
        {
            "codigo": "P-12",
            "ordem": 12,
            "eixoNum": 6,
            "eixoNome": "Trânsito",
            "pergunta": "Quantos acidentes houve no trecho da obra?",
            "respostaCurta": "311 acidentes, 5 mortes e 44 feridos graves nos 5 km vizinhos.",
            "classificacaoJuridica": "Ponto de Atenção",
            "severidade": "CRITICA",
            "metricaDestaque": "311 batidas",
            "metricaLegenda": "70% dos acidentes da BR-040 na cidade (2024–2026)",
            "detalhamentoTecnico": "Dados oficiais da PRF mostram que 311 dos 439 acidentes da BR-040 em Valparaíso ocorreram entre o km 0 e o km 5 durante os anos de canteiro aberto.",
            "baseLegal": "Código de Trânsito Brasileiro, Art. 1º",
            "documentoProvaId": None,
            "fontePrimaria": "Polícia Rodoviária Federal (2024–2026)",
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
            "data": "Abr/2023",
            "dataISO": "2023-04-03",
            "esfera": "MUNICIPAL",
            "fase": "Edital",
            "titulo": "Licitado sem projeto pronto e com lei vencida de 2021",
            "resumo": "Edital de R$ 34,3 mi precisou de duas correções em 7 dias.",
            "valorDestaque": "R$ 34,34 mi",
            "statusTag": "PONTO DE ATENÇÃO",
            "provaDocId": "DOC:LIC:2194:02",
            "provaTitulo": "Edital e Erratas",
        },
        {
            "id": "TL-02",
            "data": "Jun/2023",
            "dataISO": "2023-06-06",
            "esfera": "MUNICIPAL",
            "fase": "Disputa",
            "titulo": "Proposta R$ 2,11 mi mais cara vence pela nota técnica",
            "resumo": "Outra empresa cobrou R$ 31,88 mi, mas a CMT levou por R$ 33,99 mi.",
            "valorDestaque": "+R$ 2,11 mi",
            "statusTag": "PONTO DE ATENÇÃO",
            "provaDocId": "DOC:LIC:2194:08",
            "provaTitulo": "Atas da disputa",
        },
        {
            "id": "TL-03",
            "data": "Jul/2023",
            "dataISO": "2023-07-18",
            "esfera": "MUNICIPAL",
            "fase": "Contrato",
            "titulo": "Contrato assinado prometendo entrega em 1 ano",
            "resumo": "Data final combinada no papel: 17 de julho de 2024.",
            "valorDestaque": "12 meses",
            "statusTag": "MARCO CONTRATUAL",
            "provaDocId": "DOC:CNT:19522:01",
            "provaTitulo": "Contrato 100.137/2023",
        },
        {
            "id": "TL-04",
            "data": "Jul/2024",
            "dataISO": "2024-07-17",
            "esfera": "MUNICIPAL",
            "fase": "1º Atraso",
            "titulo": "Prazo de 1 ano vence sem entrega da obra",
            "resumo": "Prorrogação só apareceu no site 42 dias depois.",
            "valorDestaque": "+10 meses",
            "statusTag": "DIVERGÊNCIA FORMAL",
            "provaDocId": "DOC:ADT:4297:01",
            "provaTitulo": "1º Aditivo",
        },
        {
            "id": "TL-05",
            "data": "Dez/2024",
            "dataISO": "2024-12-31",
            "esfera": "CONTROLE",
            "fase": "Caixa",
            "titulo": "Prefeitura fecha o ano com só R$ 1,20 mi livre",
            "resumo": "Faltou dinheiro em caixa na troca de prefeito.",
            "valorDestaque": "R$ 1,20 mi",
            "statusTag": "INDÍCIO P/ VERIFICAÇÃO",
            "provaDocId": "DOC:CNT:19522:01",
            "provaTitulo": "Tesouro Nacional",
        },
        {
            "id": "TL-06",
            "data": "Abr/2025",
            "dataISO": "2025-05-12",
            "esfera": "MUNICIPAL",
            "fase": "Parada",
            "titulo": "Obra para por falta de verba municipal",
            "resumo": "2ª prorrogação traz datas diferentes no PDF e no site.",
            "valorDestaque": "Paralisada",
            "statusTag": "DIVERGÊNCIA FORMAL",
            "provaDocId": "DOC:ADT:6058:01",
            "provaTitulo": "2º Aditivo",
        },
        {
            "id": "TL-07",
            "data": "Out/2025",
            "dataISO": "2025-10-15",
            "esfera": "FEDERAL",
            "fase": "DNIT",
            "titulo": "Governo Federal assume com +R$ 12 milhões",
            "resumo": "Contrato passa da Prefeitura para o DNIT (Novo PAC).",
            "valorDestaque": "+R$ 12 mi",
            "statusTag": "MARCO CONTRATUAL",
            "provaDocId": None,
            "provaTitulo": "Repasse ao DNIT",
        },
        {
            "id": "TL-08",
            "data": "Dez/2025",
            "dataISO": "2025-12-05",
            "esfera": "MUNICIPAL",
            "fase": "Passarela",
            "titulo": "Gasto extra de R$ 116 mil sem licitação na passarela",
            "resumo": "Pago com verba de praças, fiscal '.' e 9 meses oculto no PNCP.",
            "valorDestaque": "R$ 116 mil",
            "statusTag": "INDÍCIO P/ VERIFICAÇÃO",
            "provaDocId": "DOC:CNT:22062:01",
            "provaTitulo": "Contrato 100.207/2025",
        },
        {
            "id": "TL-09",
            "data": "Nov–Dez/2026",
            "dataISO": "2026-12-03",
            "esfera": "FEDERAL",
            "fase": "Hoje",
            "titulo": "Distrato aos 85% e meta parcial para 15/12/2026",
            "resumo": "Imprimação e asfalto em curso para liberar só a parte superior; obra completa segue sem data.",
            "valorDestaque": "15/12 (parcial)",
            "statusTag": "PONTO DE ATENÇÃO",
            "provaDocId": None,
            "provaTitulo": "Comunicados DNIT (Nov–Dez/2026)",
        },
    ]

    templates_lai_code = [
        {
            "codigo": "LAI-DNIT-01",
            "rotuloSelect": "1. Cobrar o DNIT (Governo Federal): Multa, pagamentos e nova data",
            "linguagem": "LAI • Fala.BR (Federal)",
            "orgaoDestino": "Site Fala.BR (gratuito)",
            "urlCanal": "https://falabr.cgu.gov.br",
            "resumoObjetivo": "Copie e envie no Fala.BR.",
            "conteudoCopiavel": """Ao DNIT (Superintendência GO/DF)
Pela Lei de Acesso à Informação (12.527/2011), solicito sobre o Viaduto da BR-040 (km 2+300, Valparaíso de Goiás):
1. Termo de transferência da obra e valores já pagos pelo DNIT à CMT Engenharia (17.194.077/0001-42);
2. Documento de encerramento do contrato em 2026, informando se houve multa de 2% ou uso do seguro;
3. Custo estimado e prazo oficial para contratar a nova empresa e liberar o viaduto.""",
        },
        {
            "codigo": "LAI-PMVG-02",
            "rotuloSelect": "2. Cobrar a Prefeitura: Medições dos R$ 23 milhões e fiscal da passarela",
            "linguagem": "LAI • e-SIC (Municipal)",
            "orgaoDestino": "Ouvidoria da Prefeitura (gratuito)",
            "urlCanal": "https://acessoainformacao.valparaisodegoias.go.gov.br/cidadao/ouvidoria/esic",
            "resumoObjetivo": "Copie e envie na Ouvidoria municipal.",
            "conteudoCopiavel": """À Prefeitura de Valparaíso de Goiás (SEINFRA)
Pela Lei de Acesso à Informação (12.527/2011), solicito em PDF sobre os Contratos 100.137/2023 (Viaduto) e 100.207/2025 (Passarela):
1. Boletins de Medição assinados que autorizaram os R$ 23.047.484,46 pagos à CMT Engenharia;
2. Projeto Executivo entregue pela empresa e licença do DNIT/ANTT para início da obra;
3. Nome e portaria do fiscal do Contrato 100.207/2025 (cadastrado apenas como '.' no portal).""",
        },
    ]

    con.execute("DELETE FROM pedidos_lai")
    for tl in templates_lai_code:
        con.execute(
            "INSERT INTO pedidos_lai VALUES (?,?,?,?,?,?,?,?,?,?)",
            (
                tl["codigo"], tl["orgaoDestino"],
                "FEDERAL" if "DNIT" in tl["codigo"] else "MUNICIPAL",
                tl["linguagem"], tl["urlCanal"], tl["rotuloSelect"],
                tl["resumoObjetivo"], "PRONTO PARA ENVIAR",
                "Lei 12.527/2011", tl["conteudoCopiavel"],
            ),
        )

    dias_atraso = max(867, (date.today() - date(2024, 7, 17)).days)

    memoria_citacoes = [
        {
            "id": "MQ-01",
            "dataDeclaracao": "2023 • Contrato Assinado",
            "autorCargo": "Promessa inicial",
            "orgao": "Contrato 100.137/2023",
            "citacaoResumo": "Entregar o viaduto 100% pronto em 12 meses (julho de 2024).",
            "confrontoFactual": f"Passaram-se mais de 3 anos (+{dias_atraso} dias além do prazo) e a entrega total segue pendente.",
            "fontePublica": "Cláusula 5.1 do Contrato",
        },
        {
            "id": "MQ-02",
            "dataDeclaracao": "2025 • Repasse Federal",
            "autorCargo": "Valor anunciado",
            "orgao": "Prefeitura e DNIT",
            "citacaoResumo": "Divulgaram R$ 24 milhões pagos pela Prefeitura + R$ 12 milhões federais para conclusão rápida.",
            "confrontoFactual": "No caixa saíram R$ 23,05 milhões (R$ 952 mil a menos) após 2024 fechar com só R$ 1,20 mi livre.",
            "fontePublica": "Portal da Transparência + SICONFI",
        },
        {
            "id": "MQ-03",
            "dataDeclaracao": "2026 • Reta Final",
            "autorCargo": "Previsão de abertura",
            "orgao": "DNIT",
            "citacaoResumo": "Liberar os carros por cima do viaduto entre setembro e outubro de 2026.",
            "confrontoFactual": "Outubro passou sem abertura; após distrato aos 85%, o DNIT agora promete só a parte superior + retorno provisório para 15/12/2026.",
            "fontePublica": "Comunicados DNIT (Nov–Dez/2026)",
        },
    ]

    con.commit()
    res_cmt = desp_sic["resumo_cmt_municipal"]
    trecho_prf = prf_fed["resumo_trecho_obra_km0_5"]

    bundle = {
        "geradoEm": agora,
        "obra": {
            "nome": "Viaduto da BR-040 (km 2+300)",
            "localizacao": "Shopping Sul / Etapa A — Valparaíso de Goiás",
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

    def sanitizar_celula_csv(valor):
        if isinstance(valor, str) and valor and valor[0] in ("=", "+", "-", "@", "\t", "\r"):
            return "'" + valor
        return valor

    def sanitizar_linha_csv(linha):
        return {k: sanitizar_celula_csv(v) for k, v in linha.items()}

    with open(WEB_PUB_DATA / "documentos_sha256.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["id", "instrumento", "categoria", "titulo", "paginas", "tamanhoBytes", "sha256", "urlPublicaBase"])
        w.writeheader()
        w.writerows([sanitizar_linha_csv(r) for r in docs_list])

    with open(WEB_PUB_DATA / "pagamentos_empenhos_cmt.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["data", "competencia", "movimento", "empenho", "ficha", "fornecedor", "valorReais", "tag", "descricao"])
        w.writeheader()
        w.writerows([sanitizar_linha_csv(r) for r in sorted(despesas_cmt_clean, key=lambda x: x["data"])])

    con.close()
    print(f"Bundle enxuto gerado! Dias de atraso={dias_atraso}", flush=True)


if __name__ == "__main__":
    main()
