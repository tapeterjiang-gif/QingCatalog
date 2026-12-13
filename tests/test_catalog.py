"""只读检查现库，在临时目录中重建数据库和公开数据。"""
import json
import sqlite3
import subprocess
import sys
import tempfile
import unittest
from contextlib import closing
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DB = ROOT / "db/qingcatalog.sqlite3"
DIST = ROOT / "dist"


def run_script(name, *args):
    subprocess.run([sys.executable, ROOT / "scripts" / name, *args],
                   check=True, stdout=subprocess.DEVNULL)


def documents(folder):
    result = {str(p.relative_to(folder)): json.loads(p.read_text())
              for p in folder.rglob("*.json")}
    result["index.json"].pop("generated_at")
    return result


class CatalogTests(unittest.TestCase):
    def test_pages(self):
        run_script("build.py", "--check")

    def test_integrity(self):
        run_script("validate_models.py")
        with closing(sqlite3.connect(DB.as_uri() + "?mode=ro", uri=True)) as db:
            self.assertEqual(db.execute("PRAGMA integrity_check").fetchall(), [("ok",)])
            self.assertEqual(db.execute("PRAGMA foreign_key_check").fetchall(), [])
            self.assertEqual(db.execute("""
                SELECT p.slug FROM products p JOIN product_model_links l
                ON l.product_id=p.id AND l.model_id=p.model_id
            """).fetchall(), [])
            for table in ("sensors", "assets"):
                self.assertEqual(db.execute(f"""
                    SELECT p.slug, item.model_id FROM {table} item
                    JOIN products p ON p.id=item.product_id
                    LEFT JOIN product_model_links l ON l.product_id=p.id AND l.model_id=item.model_id
                    WHERE item.model_id<>p.model_id AND l.model_id IS NULL
                """).fetchall(), [], table)

    def test_rebuild(self):
        with tempfile.TemporaryDirectory() as temp:
            temp_path = Path(temp)
            rebuilt = temp_path / "rebuilt.sqlite3"
            run_script("init_db.py", "--db", rebuilt)
            with closing(sqlite3.connect(DB.as_uri() + "?mode=ro", uri=True)) as db:
                db.execute("ATTACH DATABASE ? AS rebuilt", (str(rebuilt),))
                for table, in db.execute("SELECT name FROM main.sqlite_master WHERE type='table'"):
                    self.assertCountEqual(db.execute(f'SELECT * FROM main."{table}"'),
                                          db.execute(f'SELECT * FROM rebuilt."{table}"'), table)
            run_script("export_json.py", "--db", rebuilt, "--out", temp)
            self.assertEqual(documents(temp_path), documents(DIST))
            for folder in (DIST, temp_path):
                bundle = (folder / "catalog-data.js").read_text()
                data = json.loads(bundle.removeprefix("window.QINGCATALOG_DATA = ").rstrip(";\n"))
                data["index.json"].pop("generated_at")
                self.assertEqual(data, documents(folder))

    def test_overview(self):
        files = documents(DIST)
        overview = files["model-overview.json"]["products"]
        expected = [item["slug"] for group in files["index.json"]["products"]
                    for item in group["variants"]]
        self.assertEqual([item["slug"] for item in overview], expected)
        for item in overview:
            detail = files[f"products/{item['slug']}.json"]
            self.assertEqual([row["model"] for row in item["models"]], detail["models"])
            self.assertEqual(item["status"], detail["status"])
            for row in item["models"]:
                if row["model"].startswith("Q-"):
                    self.assertTrue(row["comm"], row["model"])

    def test_media(self):
        for path in (DIST / "products").glob("*.json"):
            product = json.loads(path.read_text())
            for section in ("assets", "compliance", "documents"):
                for item in product[section]:
                    for record in [item, *item.get("attachments", [])]:
                        if product["slug"] == "dany-2" and "sample-air-monitor/" in record["path"]:
                            continue
                        self.assertTrue((ROOT / record["path"]).is_file(), record["path"])


if __name__ == "__main__":
    unittest.main()
