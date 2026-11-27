# -*- coding: utf-8 -*-
"""Fase 0.1 — Coleta dos Contratos, Licitações, CNPJ/QSA e Download + Extração Forense
dos 30 PDFs Oficiais do S3 da Prefeitura de Valparaíso de Goiás com hash SHA-256."""
import hashlib
import json
import os
import re
import sqlite3
import ssl
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

try:
    from pypdf import PdfReader
except ImportError:
    PdfReader = None

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
PDF_DIR = DATA_DIR / "raw_pdfs"
DB_PATH = DATA_DIR / "pronto_quando.sqlite"

DATA_DIR.mkdir(parents=True, exist_ok=True)
PDF_DIR.mkdir(parents=True, exist_ok=True)

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

BASE_NG = "https://acessoainformacao.valparaisodegoias.go.gov.br"
UA = "Mozilla/5.0 (X11; Linux x86_64) ProntoQuandoAuditoria/1.0"


def ng_call(params, ref="/cidadao/transparencia/licitacoes", timeout=25):
    body = urllib.parse.urlencode(
        {"multi_request": "true", "params": json.dumps(params)}
    ).encode("utf-8")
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


def get_json(url, timeout=20):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
    with urllib.request.urlopen(req, context=ctx, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8", errors="replace"))


def centavos(val):
    if val is None or str(val).strip() == "":
        return None
    s = str(val).strip()
    if "," in s and "." in s:
        s = s.replace(".", "").replace(",", ".")
    elif "," in s:
        s = s.replace(",", ".")
    try:
        return int(round(float(s) * 100))
    except Exception:
        return None


def slugify(text):
    t = re.sub(r"[^a-zA-Z0-9._-]+", "_", str(text or "doc").strip())
    return t.strip("_")[:80] or "doc"


def mask_cpfs_in_text(text):
    """Proteção LGPD obrigatória: mascara qualquer padrão de CPF solto em texto extraído."""
    if not text:
        return text
    return re.sub(
        r"\b(\d{3})\.(\d{3})\.(\d{3})-(\d{2})\b",
        r"***.\\2.\\3-**",
        text,
    )


def main():
    agora = datetime.now(timezone.utc).isoformat()
    con = sqlite3.connect(DB_PATH)
    con.executescript((ROOT / "pipeline" / "schema.sql").read_text(encoding="utf-8"))

    print("1. Consultando Receita Federal (CNPJ 17.194.077/0001-42)...", flush=True)
    cnpj_data = get_json("https://brasilapi.com.br/api/cnpj/v1/17194077000142")
    (DATA_DIR / "fornecedor_cmt_rfb.json").write_text(
        json.dumps(cnpj_data, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(
        "   CNAE Principal:",
        cnpj_data.get("cnae_fiscal"),
        cnpj_data.get("cnae_fiscal_descricao"),
        "| CNAEs secundários:",
        len(cnpj_data.get("cnaes_secundarios") or []),
        flush=True,
    )
    for cs in (cnpj_data.get("cnaes_secundarios") or [])[:15]:
        print("    ->", cs.get("codigo"), cs.get("descricao"), flush=True)

    print("2. Consultando NúcleoGov (RDC 001/2023, Dispensa 60/2025, Contratos e Aditivos)...", flush=True)
    res = ng_call({
        "0-rdc": {"acao": "licitacoes/busca_avancada", "ano": "2023", "modalidade_id": "12", "limit": "0, 20", "order": {}},
        "1-disp25": {"acao": "licitacoes/busca_avancada", "ano": "2025", "modalidade_id": "9", "limit": "0, 100", "order": {}},
        "2-disp_el25": {"acao": "licitacoes/busca_avancada", "ano": "2025", "modalidade_id": "14", "limit": "0, 100", "order": {}},
        "3-cnt": {"acao": "contratos/busca_avancada", "tipos_id": "1", "busca": "CMT", "limit": "0, 30", "order": {}},
        "4-adt": {"acao": "contratos/busca_avancada", "tipos_id": "4", "busca": "CMT", "limit": "0, 30", "order": {}},
    })

    pdfs_to_download = []

    # Processa licitações (RDC 001/2023 id=2194 e Dispensa 60/2025 id=3503)
    for k in ("0-rdc", "1-disp25", "2-disp_el25"):
        for r in ((res.get(k) or {}).get("dados") or []):
            if str(r.get("id")) in ("2194", "3503"):
                lid = f"LIC:{r.get('id')}"
                inst_label = f"{r.get('modalidade')} {r.get('numero')}/{r.get('ano')}"
                raw_clean = dict(r)
                anexos = raw_clean.get("anexos") or []
                for idx, a in enumerate(anexos):
                    if isinstance(a, dict) and a.get("download_url"):
                        pdfs_to_download.append({
                            "id": f"DOC:LIC:{r.get('id')}:{idx+1:02d}",
                            "origem": "Portal da Transparência de Valparaíso (NúcleoGov/S3)",
                            "instrumento": inst_label,
                            "categoria": "LICITACAO_ANEXO",
                            "titulo": (a.get("descricao") or a.get("nome") or a.get("titulo") or f"Anexo {idx+1}").strip(),
                            "download_url": a["download_url"],
                        })
                raw_s = json.dumps(raw_clean, ensure_ascii=False, sort_keys=True)
                con.execute(
                    """INSERT OR REPLACE INTO contratos_instrumentos VALUES
                    (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)""",
                    (
                        lid, "MUNICIPAL", "LICITACAO", str(r.get("numero")), int(r.get("ano") or 0),
                        r.get("modalidade"), f"{r.get('numero')}/{r.get('ano')}",
                        "17.194.077/0001-42", "CMT ENGENHARIA LTDA",
                        centavos(r.get("valor_estimado")), centavos(r.get("valor_contratado_total")),
                        None, None, None, None, r.get("data_publicacao"), None,
                        None, None, r.get("situacao"), r.get("descricao"),
                        len(anexos), hashlib.sha256(raw_s.encode("utf-8")).hexdigest(), raw_s,
                    ),
                )

    # Processa Contratos e Aditivos
    for k, nat in (("3-cnt", "CONTRATO"), ("4-adt", "TERMO_ADITIVO")):
        for r in ((res.get(k) or {}).get("dados") or []):
            pk = f"CNT:{r.get('contrato_id') or r.get('id')}" if nat == "CONTRATO" else f"ADT:{r.get('aditivo')}"
            inst_label = (
                f"Contrato {r.get('numero')}/{r.get('ano')}"
                if nat == "CONTRATO"
                else f"{r.get('numero')}º Termo Aditivo ({r.get('ano')}) ao Contrato {r.get('contrato_numero')}/{r.get('contrato_ano')}"
            )
            anexos = r.get("anexos") or []
            for idx, a in enumerate(anexos):
                if isinstance(a, dict) and a.get("download_url"):
                    pdfs_to_download.append({
                        "id": f"DOC:{pk}:{idx+1:02d}",
                        "origem": "Portal da Transparência de Valparaíso (NúcleoGov/S3)",
                        "instrumento": inst_label,
                        "categoria": nat,
                        "titulo": (a.get("descricao") or a.get("nome") or a.get("titulo") or inst_label).strip(),
                        "download_url": a["download_url"],
                    })
            val_c = centavos(r.get("valor_total"))
            val_est = 3433980500 if str(r.get("licitacao_id")) == "2194" else None
            desc_pct = round((1.0 - (val_c / val_est)) * 100, 4) if (val_c and val_est) else None
            pncp_dt = "2026-09-30" if str(r.get("numero")) == "100.207" else None
            raw_s = json.dumps(r, ensure_ascii=False, sort_keys=True)
            con.execute(
                """INSERT OR REPLACE INTO contratos_instrumentos VALUES
                (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)""",
                (
                    pk, "MUNICIPAL", nat, str(r.get("numero")), int(r.get("ano") or 0),
                    r.get("modalidade"), f"{r.get('num_lic')}/{r.get('ano_lic')}",
                    r.get("cnpj_cpf"), r.get("nome"),
                    val_est, val_c, desc_pct,
                    r.get("inicio_vigencia"), r.get("final_vigencia"),
                    r.get("data_firmatura") or None, r.get("data_publicacao") or None, pncp_dt,
                    r.get("fiscal_contrato"), r.get("gestor_contrato"),
                    json.dumps(r.get("situacao"), ensure_ascii=False), r.get("descricao"),
                    len(anexos), hashlib.sha256(raw_s.encode("utf-8")).hexdigest(), raw_s,
                ),
            )

    con.commit()
    print(f"3. Baixando e auditando {len(pdfs_to_download)} documentos oficiais do S3...", flush=True)

    extracted_highlights = {}
    for i, item in enumerate(pdfs_to_download, 1):
        url_full = item["download_url"]
        url_base = url_full.split("?", 1)[0]
        ext = Path(urllib.parse.urlparse(url_base).path).suffix or ".pdf"
        fname = f"{item['id'].replace(':', '_')}_{slugify(item['titulo'])}{ext}"
        fpath = PDF_DIR / fname
        try:
            if not fpath.exists() or fpath.stat().st_size == 0:
                req = urllib.request.Request(url_full, headers={"User-Agent": UA})
                with urllib.request.urlopen(req, context=ctx, timeout=45) as resp:
                    data = resp.read()
                fpath.write_bytes(data)
            else:
                data = fpath.read_bytes()

            sha = hashlib.sha256(data).hexdigest()
            size_b = len(data)
            pages = None
            txt = ""
            if PdfReader is not None and ext.lower() == ".pdf":
                try:
                    reader = PdfReader(str(fpath))
                    pages = len(reader.pages)
                    # Extrai texto completo até 25 páginas (atas, contratos, aditivos, homologação, TR)
                    max_p = min(pages, 25)
                    chunks = []
                    for p_idx in range(max_p):
                        chunks.append(reader.pages[p_idx].extract_text() or "")
                    txt = mask_cpfs_in_text("\n".join(chunks).strip())
                except Exception as pe:
                    txt = f"[Aviso PDF: {pe}]"

            con.execute(
                """INSERT OR REPLACE INTO documentos_oficiais VALUES (?,?,?,?,?,?,?,?,?,?,?,?)""",
                (
                    item["id"], item["origem"], item["instrumento"], item["categoria"],
                    item["titulo"], f"data/raw_pdfs/{fname}", url_base,
                    size_b, sha, pages, txt[:60000], agora,
                ),
            )
            print(f"   [{i:02d}/{len(pdfs_to_download)}] OK {item['titulo'][:48]} ({size_b//1024} KB, {pages} pág, sha256={sha[:12]}...)", flush=True)

            # Guarda resumo dos documentos mais críticos para inspeção imediata
            t_up = item["titulo"].upper()
            if any(k in t_up for k in ("HOMOLOGA", "PROPOSTA", "HABILITA", "AVALIA", "100.137", "TA ", "100.207", "EVENTOGRAMA", "FAIXA DE DOM", "TERMO DE REFER")):
                extracted_highlights[item["id"] + " | " + item["titulo"]] = txt[:4500]
        except Exception as e:
            print(f"   [{i:02d}/{len(pdfs_to_download)}] ERRO {item['titulo']}: {e}", flush=True)

    con.commit()
    con.close()
    (DATA_DIR / "resumo_textos_pdfs_criticos.json").write_text(
        json.dumps(extracted_highlights, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print("Concluído Fase 0.1 com sucesso!", flush=True)


if __name__ == "__main__":
    main()
