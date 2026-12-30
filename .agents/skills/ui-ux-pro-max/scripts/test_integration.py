"""Offline smoke tests. Run with python3 -B scripts/test_integration.py."""
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

from search import DOMAINS, STACKS, lookup, proposal, review

CLI = Path(__file__).resolve().with_name("search.py")


class Integration(unittest.TestCase):
    def test_search_every_included_catalog(self):
        queries = {"ux": "keyboard", "product": "education", "chart": "trend",
                   "style": "editorial", "color": "learning", "typography": "elegant",
                   "landing": "hero", "icons": "navigation", "react": "async",
                   "web": "accessibility"}
        self.assertEqual(set(queries), set(DOMAINS))
        for domain, query in queries.items():
            with self.subTest(domain=domain):
                self.assertEqual(lookup(domain, query, 1)["count"], 1)

    def test_native_and_react_stack(self):
        from core import search_stack
        for stack in STACKS:
            with self.subTest(stack=stack):
                self.assertGreater(search_stack("state", stack)["count"], 0)

    def test_identity_over_generic_recommendations(self):
        result = proposal("education language learning app")
        self.assertEqual(result["brand"]["colors"]["warm"], "#B9582D")
        self.assertGreaterEqual(result["brand"]["minimum"], 44)
        self.assertIn("Editorial", result["ideas"]["style"])
        self.assertNotIn("css_import", json.dumps(result))
        self.assertNotIn("#A78BFA", json.dumps(result))

    def test_screen_guidance(self):
        for screen in ["portada", "paso-0"]:
            result = review(screen)
            self.assertTrue(all(item["count"] for item in result["guidance"]))
            self.assertIn("stacks/react-native.csv", [g["file"] for g in result["guidance"]])
            self.assertIn("fr-CA", result["brand"]["locales"])
        self.assertIn("IPA", " ".join(review("paso-0")["checks"]))

    def test_cli_from_empty_directory(self):
        with tempfile.TemporaryDirectory() as work:
            def run(*args):
                return subprocess.run([sys.executable, "-B", str(CLI), *args],
                                      cwd=work, capture_output=True, text=True)
            self.assertEqual(json.loads(run("--screen", "portada").stdout)["screen"], "portada")
            self.assertEqual(json.loads(run("state", "--stack", "react").stdout)["domain"], "stack")
            self.assertEqual(json.loads(run("async", "--domain", "react").stdout)["domain"], "react")
            self.assertEqual(json.loads(run("zzyyxx999").stdout)["count"], 0)
            for args in [("x", "--persist"), ("--domain", "../file", "x"), ("--screen", "other")]:
                self.assertEqual(run(*args).returncode, 2)
            self.assertEqual(list(Path(work).iterdir()), [])


if __name__ == "__main__":
    unittest.main()
