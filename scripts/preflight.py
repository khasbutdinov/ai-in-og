"""Fail closed on private material in public files. Never echo a match."""
import html
import json
import re
import struct
import sys
import unicodedata
import zlib
from pathlib import Path
from zipfile import ZipFile
from xml.etree import ElementTree

from pypdf import PdfReader

BLOCKED = {
    "local path": r"(?<![A-Za-z0-9._-])(?:/Users/|/home/[^/]+/|/private/tmp/|[A-Z]:\\Users\\)",
    "internal instructions": r"\b(?:system|developer|internal|hidden|private)\s+(?:message|instruction|prompt)s?\b|<\|(?:im_start|system)|<think>|BEGIN (?:SYSTEM|INTERNAL)|turn\d+(?:view|search)\d+",
    "secret": r"-----BEGIN (?:[A-Z]+ )*PRIVATE KEY|\b(?:gh[pousr]_|github_pat_|sk-(?:proj-)?)[0-9A-Za-z_-]{20,}|AKIA[0-9A-Z]{16}|(?:api[_-]?key|client[_-]?secret|access[_-]?token)\s*['\"]?\s*[:=]\s*['\"]?[A-Za-z0-9_/-]{12,}",
    "embedded data": r"data:[^,;\s]+;base64,",
    "unexpected writing system": r"[\u0400-\u052f\u0590-\u08ff\u0900-\u0dff\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]",
}
FOREIGN = (
    {"del","las","los","para","con","una","que","por","como","esta","el","y","se","su","en"},
    {"les","des","pour","sur","avec","est","qui","une","que","dans","et","du","au","aux"},
    {"nicht","den","die","das","dem","der","aus","mit","ist","bei","von","ein","und","für"},
    {"com","das","não","uma","dos","para","que","como","por","em","são","nos","os"},
)
ENGLISH = set("a an in and the you your on one is are our at of from or with for this we where by to it each its which who if what as how".split())

def check_text(text):
    value = unicodedata.normalize("NFKC", html.unescape(text))
    value = re.sub(r"\\u([a-f0-9A-F]{4})", lambda m: chr(int(m[1], 16)), value)
    for label, pattern in BLOCKED.items():
        if re.search(pattern, value, re.I):
            raise ValueError(label)
    for line in value.splitlines():
        line = re.sub(r"https?://[^\s)]+", "", line)
        words = set(re.findall(r"[a-zÀ-ÿ]+", line.lower()))
        if not (words & ENGLISH) and any(len(words & group) >= 3 for group in FOREIGN):
            raise ValueError("non-English prose")

def check_report(source, pages, links):
    """Compare text, units and citation targets after removing running furniture."""
    def normalize(value):
        return re.sub(r"[^\w%+−./-]", "", unicodedata.normalize("NFKC", value)).lower()

    def visible(markup):
        return normalize(html.unescape(re.sub(r"<[^>]+>", "", markup)))

    expected = visible(source)
    actual = normalize("".join(page.split("AI IN OIL & GAS REPORT")[0] for page in pages))
    # Chrome repeats the header when a table spans two pages.
    for header in re.findall(r"<thead>.*?</thead>", source, re.S):
        heading = visible(header)
        expected = expected.replace(heading, "")
        actual = actual.replace(heading, "")
    if expected != actual:
        raise ValueError("report text and PDF differ")
    cited = {html.unescape(link) for link in re.findall(r'href="([^"]+)"', source)}
    if cited != links:
        raise ValueError("report and PDF citations differ")


def check_preview(data):
    """Only accept a 1200x630 canvas PNG, without metadata or trailing bytes."""
    if not data.startswith(b"\x89PNG\r\n\x1a\n") or len(data) > 5_000_000:
        raise ValueError("invalid preview")
    offset = 8
    tags = []
    while offset < len(data):
        size, tag = struct.unpack_from(">I4s", data, offset)
        end = offset + 8 + size
        checksum, = struct.unpack_from(">I", data, end)
        if checksum != zlib.crc32(data[offset + 4:end]):
            raise ValueError("damaged preview")
        if tag == b"IHDR" and (size != 13 or struct.unpack_from(">II", data, offset + 8) != (1200, 630)):
            raise ValueError("incorrect preview size")
        if tag == b"IEND" and size:
            raise ValueError("unexpected preview data")
        tags.append(tag)
        offset = end + 4
    if not re.fullmatch(b"IHDR(?:IDAT)+IEND", b"".join(tags)):
        raise ValueError("unexpected preview metadata")


def check_feeds(root, library):
    pages = library["pages"]
    sitemap = ElementTree.parse(root / "sitemap.xml")
    urls = [node.text for node in sitemap.findall("{*}url/{*}loc")]
    if sorted(urls) != sorted(p["url"] for p in pages.values()):
        raise ValueError("sitemap differs from the page catalog")
    feed = ElementTree.parse(root / "rss.xml").getroot()
    if feed.tag != "rss" or feed.get("version") != "2.0":
        raise ValueError("invalid RSS channel")
    items = feed.findall("channel/item")
    links = [item.findtext("link") for item in items]
    expected = [p["url"] for p in pages.values() if "date" in p or "week" in p]
    if sorted(links) != sorted(expected) or any(
        item.findtext("guid") != item.findtext("link") or not item.findtext("title")
        or not item.findtext("description") for item in items
    ):
        raise ValueError("missing or inconsistent feed items")
    for key in pages:
        if not (root / ("index.html" if key == "home" else key + ".html")).is_file():
            raise ValueError("missing static page")
        if not (root / "previews" / (key + ".png")).is_file():
            raise ValueError("missing preview")


def inspect_file(path, reports):
    if path.suffix == ".png" and path.parent.name == "previews":
        check_preview(path.read_bytes())
    elif path.suffix == ".pdf":
        doc = PdfReader(path)
        if doc.is_encrypted or not doc.pages or doc.attachments:
            raise ValueError("unexpected PDF structure")
        check_text(str(doc.metadata))
        pages, links = [], set()
        for page in doc.pages:
            text = page.extract_text()
            if not text.strip():
                raise ValueError("no extractable text")
            pages.append(text)
            check_text(text)
            for link in page.get("/Annots", []):
                action = link.get_object().get("/A")
                if action:
                    action = action.get_object()
                    if action.get("/S") != "/URI" or not action.get("/URI", "").startswith("https://"):
                        raise ValueError("unexpected PDF link")
                    address = str(action.get("/URI"))
                    links.add(address)
                    check_text(address)
        if path.stem.isdigit():
            check_report(reports[int(path.stem)], pages, links)
    elif path.suffix == ".xlsx":
        with ZipFile(path) as book:
            if sum(f.file_size for f in book.infolist()) > 12_000_000:
                raise ValueError("workbook too large")
            for name in book.namelist():
                if not name.endswith((".xml", ".rels")):
                    raise ValueError("unexpected workbook attachment")
                source = book.read(name).decode("utf-8")
                check_text(source)
                tree = ElementTree.fromstring(source)
                for node in tree.iter():
                    if node.get("TargetMode") == "External" and not node.get("Target","").startswith("https://"):
                        raise ValueError("unexpected workbook link")
                    if node.tag.endswith("}f"):
                        raise ValueError("unexpected worksheet formula")
                if name.startswith("xl/worksheets/") or name.endswith("sharedStrings.xml"):
                    check_text("\n".join(tree.itertext()))
    else:
        check_text(path.read_text(encoding="utf-8"))

def main():
    root = Path("dist")
    if not (root / "index.html").is_file():
        sys.exit("Run npm run stage first")
    script = (root / "generated/library.js").read_text(encoding="utf-8")
    library = json.loads(script.split("const library = ", 1)[1].strip().removesuffix(";"))
    check_feeds(root, library)
    failures = []
    for path in sorted(root.rglob("*")):
        if path.is_file():
            try:
                inspect_file(path, library["reports"])
            except Exception as error:
                reason = str(error) if type(error) is ValueError else type(error).__name__
                failures.append(f"{path} — {reason}")
    if failures:
        sys.exit("\n".join(failures))
    print("Checked public text, report citations, PDFs, workbook, RSS, sitemap and previews")

if __name__ == "__main__":
    main()
