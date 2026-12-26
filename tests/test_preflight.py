import unittest
from scripts.preflight import check_text, check_report


class PreflightTests(unittest.TestCase):
    def test_stale_pdf_text_or_citation_blocks_publication(self):
        source = '<p>Pressure <a href="https://example.org/">25 bar</a></p>'
        links = {"https://example.org/"}
        check_report(source, ["Pressure 25 bar"], links)
        with self.assertRaises(ValueError):
            check_report(source, ["Pressure 25 kPa"], links)
        with self.assertRaises(ValueError):
            check_report(source, ["Pressure 25 bar"], set())

    def test_real_public_links(self):
        check_text("https://example.org/high-collision-risk-conditions-with-integrated-drilling")
        check_text("https://example.org/media/aspentech/home/resources/case-study")
        check_text("Field report from Vaca Muerta and Entre Ríos")

    def test_rejects_internal_text_and_credentials(self):
        for sample in [
            "developer " + "instructions",
            "turn235" + "search0",
            "/" + "Users/editor/" + "internal.md",
            "ghp_" + "x" * 30,
            "sk-" + "a" * 30,
            "api_key = " + "b" * 20,
        ]:
            with self.subTest(sample=sample[:3]), self.assertRaises(ValueError):
                check_text(sample)

    def test_rejects_other_languages_even_when_escaped(self):
        for sample in [r"\u041f\u0440", "&#1044;&#1072;", "Las mediciones de los pozos se toman con sensores"]:
            with self.assertRaises(ValueError):
                check_text(sample)
