#!/usr/bin/env python3
import sqlite3
import sys
import uuid
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path
import re

NS = {
    "a": "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
}


def load_shared_strings(archive: zipfile.ZipFile) -> list[str]:
    if "xl/sharedStrings.xml" not in archive.namelist():
        return []

    root = ET.fromstring(archive.read("xl/sharedStrings.xml"))
    strings: list[str] = []
    for item in root.findall("a:si", NS):
        text = "".join(node.text or "" for node in item.iterfind(".//a:t", NS))
        strings.append(text.strip())
    return strings


def read_sheet_rows(xlsx_path: Path) -> list[list[str]]:
    with zipfile.ZipFile(xlsx_path) as archive:
        shared_strings = load_shared_strings(archive)
        workbook = ET.fromstring(archive.read("xl/workbook.xml"))
        relations = ET.fromstring(archive.read("xl/_rels/workbook.xml.rels"))
        relation_map = {rel.attrib["Id"]: rel.attrib["Target"] for rel in relations}

        first_sheet = workbook.find("a:sheets", NS)[0]
        rel_id = first_sheet.attrib[
            "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"
        ]
        worksheet = ET.fromstring(archive.read("xl/" + relation_map[rel_id]))

        rows: list[list[str]] = []
        for row in worksheet.findall(".//a:sheetData/a:row", NS):
            values: list[str] = []
            for cell in row.findall("a:c", NS):
                cell_type = cell.attrib.get("t")
                value_node = cell.find("a:v", NS)
                value = ""

                if cell_type == "s" and value_node is not None:
                    value = shared_strings[int(value_node.text)]
                elif cell_type == "inlineStr":
                    value = "".join(node.text or "" for node in cell.iterfind(".//a:t", NS))
                elif value_node is not None and value_node.text is not None:
                    value = value_node.text

                values.append(value.strip())

            if any(values):
                rows.append(values)

        return rows


def normalize_brand(value: str) -> str:
    mapping = {
        "Bmw": "BMW",
        "OPEL": "Opel",
        "Hyundaı": "Hyundai",
        "Volswagen": "Volkswagen",
        "IVECO": "Iveco",
        "MANN": "Mann",
    }
    cleaned = " ".join(value.split()).strip()
    return mapping.get(cleaned, cleaned)


def infer_category(*codes: str) -> str:
    joined = " ".join(code for code in codes if code).upper().replace("İ", "I")
    if re.search(r"\b(CUK|CU|LAK|LA|FP)\s*\d", joined):
        return "Kabin Filtresi"
    if re.search(r"\b(WK|PU|KX|KL)\s*\d", joined):
        return "Yakıt Filtresi"
    if re.search(r"\b(LX|C|CF|E)\s*\d", joined):
        return "Hava Filtresi"
    if re.search(r"\b(HU|OX|W|H)\s*\d", joined):
        return "Yağ Filtresi"
    return "Filtre"


def pick_primary_code(mann: str, mahle: str, bosch: str, ufi: str, oem: str) -> str:
    for value in (mann, mahle, bosch, ufi, oem):
        if value:
            return " ".join(value.split())
    return "Kodsuz"


def build_description(brand: str, category: str, oem: str, mann: str, mahle: str, bosch: str, ufi: str) -> str:
    parts = [f"{brand} için {category.lower()} eşleştirme ürünü."]
    if oem:
        parts.append(f"OEM: {oem}.")
    if mann:
        parts.append(f"Mann: {mann}.")
    if mahle:
        parts.append(f"Mahle: {mahle}.")
    if bosch:
        parts.append(f"Bosch: {bosch}.")
    if ufi:
        parts.append(f"UFI: {ufi}.")
    return " ".join(parts)


def build_product_rows(sheet_rows: list[list[str]]) -> list[tuple]:
    products: list[tuple] = []
    for index, row in enumerate(sheet_rows[1:], start=1):
        padded = row + [""] * (6 - len(row))
        brand, oem, mann, mahle, bosch, ufi = [item.strip() for item in padded[:6]]
        if not any((brand, oem, mann, mahle, bosch, ufi)):
            continue

        brand = normalize_brand(brand or "Markasız")
        category = infer_category(mann, mahle, bosch, ufi, oem)
        primary_code = pick_primary_code(mann, mahle, bosch, ufi, oem)
        title = f"{brand} {category} - {primary_code}"
        description = build_description(brand, category, oem, mann, mahle, bosch, ufi)

        products.append(
            (
                str(uuid.uuid4()),
                brand,
                category,
                title,
                description,
                primary_code,
                oem or None,
                mann or None,
                mahle or None,
                bosch or None,
                ufi or None,
                "/hero1.png",
                index,
                1,
            )
        )

    return products


def import_products(xlsx_path: Path, sqlite_path: Path) -> int:
    rows = read_sheet_rows(xlsx_path)
    products = build_product_rows(rows)

    connection = sqlite3.connect(sqlite_path)
    try:
        cursor = connection.cursor()
        cursor.execute("DELETE FROM products")
        cursor.executemany(
            """
            INSERT INTO products (
              id, brand, category, title, description, productCode, oemNumbers,
              mannCode, mahleCode, boschCode, ufiCode, image, "order", active
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            products,
        )
        connection.commit()
    finally:
        connection.close()

    return len(products)


def main() -> int:
    if len(sys.argv) != 3:
        print("Kullanim: import_products_from_xlsx.py <xlsx_yolu> <sqlite_yolu>")
        return 1

    xlsx_path = Path(sys.argv[1]).expanduser().resolve()
    sqlite_path = Path(sys.argv[2]).expanduser().resolve()

    if not xlsx_path.exists():
        print(f"XLSX dosyasi bulunamadi: {xlsx_path}")
        return 1

    total = import_products(xlsx_path, sqlite_path)
    print(f"{total} urun ice aktarildi.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
