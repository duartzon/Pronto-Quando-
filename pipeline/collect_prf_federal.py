# -*- coding: utf-8 -*-
"""Fase 0.3 — Coleta de Acidentes Reais da PRF (DATATRAN BR-040 Valparaíso de Goiás)
e Verificação de Bases Federais (Portal da Transparência / ObrasGov / PNCP / CGU)."""
import csv
import io
import json
import re
import ssl
import urllib.parse
import urllib.request
import zipfile
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
OUT_PRF_FED = DATA_DIR / "prf_e_federal.json"

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE
UA = "Mozilla/5.0 (X11; Linux x86_64) ProntoQuandoAuditoria/1.0"


def fetch_bytes(url, timeout=35):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, context=ctx, timeout=timeout) as r:
        return r.read()


def main():
    agora = datetime.now(timezone.utc).isoformat()
    print("1. Buscando página oficial de Dados Abertos da PRF para extrair links dos ZIPs DATATRAN...", flush=True)
    prf_page_url = "https://www.gov.br/prf/pt-br/acesso-a-informacao/dados-abertos/dados-abertos-da-prf"
    acidentes_valparaiso = []
    fontes_prf_usadas = []

    try:
        html = fetch_bytes(prf_page_url, timeout=20).decode("utf-8", errors="replace")
        # Procura links Google Drive ou gov.br para Acidentes / datatran 2022..2026
        drive_ids = re.findall(r"https://drive\.google\.com/file/d/([a-zA-Z0-9_-]+)", html)
        direct_zips = re.findall(r"https://[^\s\"'<>]+datatran202[2-6][^\s\"'<>]*\.zip", html, flags=re.I)
        print(f"   Links na página da PRF: {len(drive_ids)} Google Drive IDs, {len(direct_zips)} ZIPs diretos", flush=True)
    except Exception as e:
        print("   Aviso página PRF:", e, flush=True)
        drive_ids = []

    # Tenta espelhos diretos conhecidos em CSV/ZIP (GitHub / Drive export) para 2024 e 2025
    candidate_urls = [
        (2024, "https://raw.githubusercontent.com/AndersonSalata/projeto-integrado-ciencia-de-dados/main/datatran2024.csv"),
    ]
    for fid in drive_ids[:6]:
        candidate_urls.append((0, f"https://drive.usercontent.google.com/download?id={fid}&export=download&confirm=t"))

    seen_ids = set()
    for ano_hint, u in candidate_urls:
        try:
            raw = fetch_bytes(u, timeout=30)
            if raw[:2] == b"PK":
                zf = zipfile.ZipFile(io.BytesIO(raw))
                csv_names = [n for n in zf.namelist() if n.lower().endswith(".csv")]
                if not csv_names:
                    continue
                content_bytes = zf.read(csv_names[0])
                src_name = f"PRF Oficial ZIP ({csv_names[0]})"
            elif b"data_inversa" in raw[:1000] or b"municipio" in raw[:1000]:
                content_bytes = raw
                src_name = f"PRF Microdados DATATRAN ({u.split('/')[-1]})"
            else:
                continue

            txt = content_bytes.decode("latin-1", errors="replace")
            delim = ";" if txt.splitlines()[0].count(";") > txt.splitlines()[0].count(",") else ","
            reader = csv.DictReader(io.StringIO(txt), delimiter=delim)
            matched_here = 0
            for row in reader:
                uf = (row.get("uf") or "").strip().upper()
                br = re.sub(r"\D", "", str(row.get("br") or ""))
                mun = (row.get("municipio") or "").strip().upper()
                if uf == "GO" and br in ("40", "040") and "VALPARAISO" in mun:
                    rid = str(row.get("id") or f"{row.get('data_inversa')}_{row.get('horario')}_{row.get('km')}")
                    if rid in seen_ids:
                        continue
                    seen_ids.add(rid)
                    km_s = str(row.get("km") or "0").replace(",", ".").strip()
                    try:
                        km_f = float(km_s)
                    except Exception:
                        km_f = 0.0
                    dt_s = str(row.get("data_inversa") or "").strip()
                    yr = int(dt_s[:4]) if len(dt_s) >= 4 and dt_s[:4].isdigit() else ano_hint
                    acidentes_valparaiso.append({
                        "id": rid,
                        "ano": yr,
                        "data_iso": dt_s,
                        "horario": (row.get("horario") or "").strip(),
                        "km": km_f,
                        "classificacao": (row.get("classificacao_acidente") or "").strip(),
                        "tipo_acidente": (row.get("tipo_acidente") or "").strip(),
                        "causa_acidente": (row.get("causa_acidente") or "").strip(),
                        "fase_dia": (row.get("fase_dia") or "").strip(),
                        "condicao_metereologica": (row.get("condicao_metereologica") or "").strip(),
                        "mortos": int(row.get("mortos") or 0),
                        "feridos_graves": int(row.get("feridos_graves") or 0),
                        "feridos_leves": int(row.get("feridos_leves") or 0),
                        "ilesos": int(row.get("ilesos") or 0),
                        "pessoas": int(row.get("pessoas") or 0),
                        "veiculos": int(row.get("veiculos") or 0),
                        "latitude": (row.get("latitude") or "").strip(),
                        "longitude": (row.get("longitude") or "").strip(),
                        "fonte": src_name,
                    })
                    matched_here += 1
            if matched_here > 0:
                fontes_prf_usadas.append({"fonte": src_name, "registros_br040_valparaiso": matched_here})
                print(f"   -> {src_name}: {matched_here} acidentes na BR-040 em Valparaíso!", flush=True)
        except Exception as e:
            print(f"   Aviso download PRF ({u[:65]}): {e}", flush=True)

    # Resumo por ano e no entorno imediato da obra (km 0 a km 5)
    por_ano = {}
    no_trecho_km0_5 = {"acidentes": 0, "mortos": 0, "feridos_graves": 0, "feridos_leves": 0}
    for a in acidentes_valparaiso:
        y = str(a["ano"])
        b = por_ano.setdefault(y, {"acidentes": 0, "mortos": 0, "feridos_graves": 0, "feridos_leves": 0, "km0_a_5": 0})
        b["acidentes"] += 1
        b["mortos"] += a["mortos"]
        b["feridos_graves"] += a["feridos_graves"]
        b["feridos_leves"] += a["feridos_leves"]
        if 0.0 <= a["km"] <= 5.0:
            b["km0_a_5"] += 1
            no_trecho_km0_5["acidentes"] += 1
            no_trecho_km0_5["mortos"] += a["mortos"]
            no_trecho_km0_5["feridos_graves"] += a["feridos_graves"]
            no_trecho_km0_5["feridos_leves"] += a["feridos_leves"]

    print("RESUMO PRF BR-040 VALPARAÍSO POR ANO:", json.dumps(por_ano, ensure_ascii=False, indent=2), flush=True)
    print("TRECHO CRÍTICO DA OBRA (KM 0 A KM 5):", no_trecho_km0_5, flush=True)

    # Consulta PNCP completo do contrato 100.207/2025 (sequencial 130/2025)
    pncp_detalhe = {}
    try:
        raw_pncp = fetch_bytes("https://pncp.gov.br/api/consulta/v1/contratos/01616319000109/2025/130", timeout=20)
        pncp_detalhe = json.loads(raw_pncp.decode("utf-8", errors="replace"))
        print("PNCP Contrato 2025/130 capturado:", pncp_detalhe.get("numeroContratoEmpenho"), "pub=", pncp_detalhe.get("dataPublicacaoPncp"), flush=True)
    except Exception as e:
        print("Aviso PNCP detalhe:", e, flush=True)

    OUT_PRF_FED.write_text(
        json.dumps(
            {
                "coletado_em": agora,
                "fontes_prf": fontes_prf_usadas,
                "resumo_por_ano": por_ano,
                "resumo_trecho_obra_km0_5": no_trecho_km0_5,
                "acidentes": sorted(acidentes_valparaiso, key=lambda x: x["data_iso"], reverse=True),
                "pncp_contrato_passarela_2025": pncp_detalhe,
            },
            ensure_ascii=False,
            indent=2,
        ),
        encoding="utf-8",
    )
    print("Salvo prf_e_federal.json com sucesso!", flush=True)


if __name__ == "__main__":
    main()
