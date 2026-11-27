# -*- coding: utf-8 -*-
"""Testes automatizados de conformidade LGPD, vocabulário técnico-jurídico e integridade SHA-256."""
import hashlib
import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BUNDLE_PATH = ROOT / "web" / "src" / "data" / "audit_bundle.json"
WEB_SRC = ROOT / "web" / "src"

TERMOS_PROIBIDOS = ("fraude", "falcatrua", "corrupção", "corrupcao", "roubo", "crime")


class TestIntegridadeProntoQuando(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.raw_text = BUNDLE_PATH.read_text(encoding="utf-8")
        cls.bundle = json.loads(cls.raw_text)

    def test_zero_cpf_exposto_no_bundle(self):
        # Qualquer padrão XXX.XXX.XXX-XX onde os 3 primeiros dígitos sejam numéricos é proibido
        matches = re.findall(r"\b\d{3}\.\d{3}\.\d{3}-\d{2}\b", self.raw_text)
        self.assertEqual(matches, [], f"CPFs não mascarados encontrados: {matches}")

    def test_linguagem_tecnica_sem_termos_acusatorios(self):
        low = self.raw_text.lower()
        for termo in TERMOS_PROIBIDOS:
            self.assertNotIn(termo, low, f"Termo proibido encontrado no bundle: {termo}")

        for tsx in WEB_SRC.rglob("*.tsx"):
            txt = tsx.read_text(encoding="utf-8").lower()
            for termo in TERMOS_PROIBIDOS:
                self.assertNotIn(termo, txt, f"Termo proibido '{termo}' em {tsx.name}")

    def test_hashes_sha256_validos_e_totais_contabeis(self):
        docs = self.bundle["documentosOficiais"]
        self.assertGreaterEqual(len(docs), 40)
        for d in docs:
            self.assertRegex(d["sha256"], r"^[0-9a-f]{64}$")

        kpis = self.bundle["kpis"]
        self.assertAlmostEqual(kpis["orcadoEditalReais"], 34339805.00, places=2)
        self.assertAlmostEqual(kpis["contratadoPrincipalReais"], 33993477.22, places=2)
        self.assertAlmostEqual(kpis["propostaMenorConcorrenteReais"], 31883417.00, places=2)
        self.assertAlmostEqual(kpis["pagoMunicipalLiquidoReais"], 23047484.46, places=2)
        self.assertEqual(len(self.bundle["achados"]), 12)


if __name__ == "__main__":
    unittest.main()
