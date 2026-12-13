"""更新公共页头、页脚和按内容版本化的静态资源引用，不改动页面正文。"""
import argparse
import hashlib
import re
from textwrap import indent
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PAGES = {
    "index": "catalog", "product": "product", "faqs": "faqs",
    "model-overview": "overview", "model-rules": "rules", "quote": "quote",
}


def asset(path):
    version = hashlib.sha256((ROOT / path).read_bytes()).hexdigest()[:10]
    return f"{path}?v={version}"


def resources(page):
    if page == "quote":
        styles = ["quote.css", "quote-print.css"]
        scripts = [f"js/quote/{name}.js" for name in ("catalog", "i18n", "storage", "export", "editor")]
    else:
        styles = ["css/base.css", "css/components.css"]
        scripts = ["js/core/i18n.js", "js/core/site.js"]
        if page != "rules":
            scripts.append("js/core/data.js")
        if page in ("product", "faqs"):
            styles.append("css/faq.css")
            scripts.append("js/core/faq.js")
        styles.extend([f"css/pages/{page}.css", "css/typography.css"])
        scripts.append(f"js/pages/{page}.js")
    links = []
    for path in styles:
        extra = ' media="print" id="print-styles"' if path == "quote-print.css" else ""
        links.append(f'<link rel="stylesheet" href="{asset(path)}"{extra}>')
    return "\n".join(links), "\n".join(f'<script src="{asset(path)}"></script>' for path in scripts)


def replace(html, pattern, block):
    result, count = re.subn(pattern, lambda _: block, html, flags=re.S)
    if count != 1:
        raise ValueError(f"Expected one block for {pattern}, found {count}")
    return result


def render(html, filename, page):
    buttons = (ROOT / "templates/language-buttons.html").read_text().rstrip()
    if page == "quote":
        buttons = buttons.replace("{{attribute}}", "data-lang").replace("{{chinese}}", "zh")
        html = replace(html, r'      <button type="button" data-lang="zh".*?</button>\n'
                       r'      <button type="button" data-lang="en".*?</button>', indent(buttons, " " * 6))
    else:
        buttons = buttons.replace("{{attribute}}", "data-set-lang").replace("{{chinese}}", "zh-Hans")
        header = (ROOT / "templates/header.html").read_text().rstrip()
        header = header.replace("{{language_buttons}}", indent(buttons, " " * 12))
        footer = (ROOT / "templates/footer.html").read_text().rstrip()
        header = re.sub(f'(<a href="{re.escape(filename)}" data-i18n="[^"]+")>',
                        r'\1 aria-current="page">', header)
        html = replace(html, '    <header class="site-header">.*?</header>', header)
        html = replace(html, '    <footer class="content-footer">.*?</footer>', footer)
    styles, scripts = resources(page)
    html = replace(html, r'(?:<link rel="stylesheet" [^>]+>\n)+', styles + "\n")
    return replace(html, r'(?:<script src="[^"]+"></script>\n)+', scripts + "\n")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="仅检查，不写文件")
    args = parser.parse_args()
    changed = []
    for name, page in PAGES.items():
        path = ROOT / f"{name}.html"
        html = path.read_text()
        output = render(html, path.name, page)
        if output != html:
            changed.append(path.name)
            if not args.check:
                path.write_text(output)
    if changed and args.check:
        raise SystemExit("请运行 python3 scripts/build.py 更新 " + ", ".join(changed))
    print("页面已更新 " + ", ".join(changed) if changed else "页面已同步")


if __name__ == "__main__":
    main()
