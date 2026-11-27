# -*- coding: utf-8 -*-
"""Fase 0.2 — Varredura Completa de Despesas Municipais (Jul/2023 a Nov/2026) no NúcleoGov
(Empenhos, Liquidações, Pagamentos, Anulações e Retenções da CMT Engenharia e correlatos)
+ Série Histórica SICONFI/Tesouro Nacional (RGF Caixa Livre & Restos a Pagar 2023–2026)."""
import concurrent.futures
import hashlib
import json
import re
import ssl
import time
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
OUT_JSON = DATA_DIR / "despesas_siconfi.json"

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

BASE_NG = "https://acessoainformacao.valparaisodegoias.go.gov.br"
UA = "Mozilla/5.0 (X11; Linux x86_64) ProntoQuandoAuditoria/1.0"


def ng_call(params, ref="/cidadao/transparencia/sgdespesas", timeout=35, retries=3):
    body = urllib.parse.urlencode(
        {"multi_request": "true", "params": json.dumps(params)}
    ).encode("utf-8")
    for att in range(1, retries + 1):
        try:
            req = urllib.request.Request(
                BASE_NG + "/api",
                data=body,
                headers={
                    "User-Agent": UA,
                    "Accept": "application/json",
                    "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
                    "Referer": BASE_NG + ref,
                },
            )
            with urllib.request.urlopen(req, context=ctx, timeout=timeout) as r:
                return json.loads(r.read().decode("utf-8"))
        except Exception as e:
            if att == retries:
                raise
            time.sleep(1.5 * att)


def get_json(url, timeout=25):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
    with urllib.request.urlopen(req, context=ctx, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8", errors="replace"))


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
        return None
    s = str(texto).strip()[:10]
    if "-" in s and len(s) == 10:
        return s
    if "/" in s and len(s) == 10:
        d, m, y = s.split("/")
        return f"{y}-{m}-{d}"
    return None


def eh_alvo(row):
    doc = re.sub(r"\D", "", str(row.get("cpf_cnpj") or ""))
    forn = str(row.get("fornecedor") or "").lower()
    desc = str(row.get("descricao") or "").lower()
    lic = str(row.get("licitacao") or "").lower()
    if "17194077" in doc or "cmt engenharia" in forn or forn.startswith("cmt "):
        return "CMT"
    if "100.137" in desc or "100.207" in desc or "br-040" in desc or "br 040" in desc or "rdc 001/2023" in desc or "rdc 1/2023" in desc or "rdc" in lic:
        return "CORRELATO_BR040"
    if "viaduto" in desc:
        return "OUTROS_VIADUTOS"
    return None


def varrer_competencia(args):
    ano, mes = args
    tam = 300
    try:
        r0 = ng_call({
            "0-p": {"acao": "sgdespesas/listar", "ano": str(ano), "mes": f"{mes:02d}", "limit": f"0, {tam}", "order": {}}
        })
        b0 = (r0 or {}).get("0-p") or {}
        tot = int(b0.get("total") or 0)
        achados = []
        for row in (b0.get("dados") or []):
            tag = eh_alvo(row)
            if tag:
                row["_tag"] = tag
                row["_comp_ano"] = ano
                row["_comp_mes"] = mes
                achados.append(row)

        offsets = list(range(tam, tot, tam))
        # Lotes de até 4 páginas por chamada (1.200 linhas por request)
        for i in range(0, len(offsets), 4):
            chunk = offsets[i:i + 4]
            p = {
                f"{idx}-p": {"acao": "sgdespesas/listar", "ano": str(ano), "mes": f"{mes:02d}", "limit": f"{off}, {tam}", "order": {}}
                for idx, off in enumerate(chunk)
            }
            rn = ng_call(p)
            for idx in range(len(chunk)):
                for row in (((rn or {}).get(f"{idx}-p") or {}).get("dados") or []):
                    tag = eh_alvo(row)
                    if tag:
                        row["_tag"] = tag
                        row["_comp_ano"] = ano
                        row["_comp_mes"] = mes
                        achados.append(row)
        print(f"   Competência {ano}-{mes:02d}: total={tot:5d} | achados={len(achados)}", flush=True)
        return achados
    except Exception as e:
        print(f"   ERRO {ano}-{mes:02d}: {e}", flush=True)
        return []


def main():
    agora = datetime.now(timezone.utc).isoformat()
    competencias = (
        [(2023, m) for m in range(7, 13)]
        + [(2024, m) for m in range(1, 13)]
        + [(2025, m) for m in range(1, 13)]
        + [(2026, m) for m in range(1, 12)]
    )

    print(f"1. Varrendo {len(competencias)} competências de despesas municipais (2023-07 a 2026-11)...", flush=True)
    movs_principais = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as ex:
        for res_mes in ex.map(varrer_competencia, competencias):
            movs_principais.extend(res_mes)

    chaves_cmt = sorted({m.get("chave_empenho") for m in movs_principais if m.get("chave_empenho")})
    print(f"2. Consultando árvore completa de movimentações (anulações/retenções) para {len(chaves_cmt)} empenhos...", flush=True)

    anulacoes_retencoes = []
    meta_por_chave = {}
    for m in movs_principais:
        ch = m.get("chave_empenho")
        if ch and ch not in meta_por_chave:
            meta_por_chave[ch] = m

    for i in range(0, len(chaves_cmt), 20):
        batch = chaves_cmt[i:i + 20]
        pm = {
            f"{idx}-m": {"acao": "sgdespesas/movimentacoes", "empenho_chave": ch, "limit": "0, 200"}
            for idx, ch in enumerate(batch)
        }
        rm = ng_call(pm)
        for idx, ch in enumerate(batch):
            pai = meta_por_chave.get(ch, {})
            for mov in (((rm or {}).get(f"{idx}-m") or {}).get("dados") or []):
                tp = str(mov.get("tipo") or "")
                if tp in ("3", "4", "5", "6"):
                    mov["_pai_fornecedor"] = pai.get("fornecedor")
                    mov["_pai_cnpj"] = pai.get("cpf_cnpj")
                    mov["_pai_orgao"] = pai.get("orgao_empenho")
                    mov["_pai_licitacao"] = pai.get("licitacao")
                    mov["_tag"] = pai.get("_tag", "CMT")
                    mov["_chave_pai"] = ch
                    anulacoes_retencoes.append(mov)

    # Calcula resumo financeiro exato da CMT Engenharia
    tot_emp = tot_liq = tot_pag = tot_anul_emp = tot_anul_liq = tot_anul_pag = tot_ret = 0
    for m in movs_principais:
        if m.get("_tag") == "CMT" and str(m.get("desativado") or "0") == "0":
            v = centavos(m.get("valor"))
            tp = str(m.get("tipo"))
            if tp == "0":
                tot_emp += v
            elif tp == "1":
                tot_liq += v
            elif tp == "2":
                tot_pag += v
    for a in anulacoes_retencoes:
        if a.get("_tag") == "CMT":
            v = centavos(a.get("valor"))
            tp = str(a.get("tipo"))
            if tp == "3":
                tot_anul_emp += v
            elif tp == "4":
                tot_anul_liq += v
            elif tp == "5":
                tot_anul_pag += v
            elif tp == "6":
                tot_ret += v

    resumo_cmt = {
        "empenhado_bruto_reais": round(tot_emp / 100, 2),
        "anulado_empenho_reais": round(tot_anul_emp / 100, 2),
        "empenhado_liquido_reais": round((tot_emp - tot_anul_emp) / 100, 2),
        "liquidado_bruto_reais": round(tot_liq / 100, 2),
        "anulado_liquidacao_reais": round(tot_anul_liq / 100, 2),
        "liquidado_liquido_reais": round((tot_liq - tot_anul_liq) / 100, 2),
        "pago_bruto_reais": round(tot_pag / 100, 2),
        "anulado_pagamento_reais": round(tot_anul_pag / 100, 2),
        "pago_liquido_reais": round((tot_pag - tot_anul_pag) / 100, 2),
        "retencoes_reais": round(tot_ret / 100, 2),
        "qtd_movimentos_principais": sum(1 for m in movs_principais if m.get("_tag") == "CMT"),
        "qtd_empenhos_distintos_cmt": len({m.get("chave_empenho") for m in movs_principais if m.get("_tag") == "CMT"}),
    }
    print("RESUMO CONTÁBIL CMT ENGENHARIA (MUNICIPAL):", json.dumps(resumo_cmt, ensure_ascii=False, indent=2), flush=True)

    print("3. Coletando série fiscal SICONFI RGF (2023–2026)...", flush=True)
    siconfi_rows = []
    for ano in (2023, 2024, 2025, 2026):
        for q in (1, 2, 3):
            url = f"https://apidatalake.tesouro.gov.br/ords/siconfi/tt/rgf?an_exercicio={ano}&in_periodicidade=Q&nr_periodo={q}&co_tipo_demonstrativo=RGF&co_poder=E&id_ente=5221858"
            try:
                j = get_json(url, timeout=18)
                its = j.get("items") or []
                if its:
                    print(f"   SICONFI {ano} Q{q}: {len(its)} linhas", flush=True)
                for it in its:
                    anexo = str(it.get("anexo") or "")
                    conta = str(it.get("conta") or "")
                    if ("05" in anexo or "02" in anexo) and (
                        "total" in conta.lower() or "disponibilidade de caixa" in conta.lower() or "restos a pagar" in conta.lower()
                    ):
                        siconfi_rows.append({
                            "exercicio": ano,
                            "quadrimestre": q,
                            "anexo": anexo,
                            "conta": conta,
                            "coluna": str(it.get("coluna") or ""),
                            "valor": float(it.get("valor") or 0.0),
                        })
            except Exception as e:
                print(f"   SICONFI {ano} Q{q} aviso: {e}", flush=True)

    payload = {
        "coletado_em": agora,
        "resumo_cmt_municipal": resumo_cmt,
        "movimentos_principais": movs_principais,
        "anulacoes_retencoes": anulacoes_retencoes,
        "siconfi_rgf": siconfi_rows,
    }
    OUT_JSON.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Salvo em {OUT_JSON} com sucesso!", flush=True)


if __name__ == "__main__":
    main()
