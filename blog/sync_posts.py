"""Build the static blog and sitemap from post sources.

Install dependencies with python -m pip install -r blog/requirements.txt,
then run python blog/sync_posts.py and commit the generated files.
"""
from html import escape
import json
from pathlib import Path
import re
from urllib.parse import quote
from xml.sax.saxutils import escape as xml_escape

import markdown


BLOG = Path(__file__).resolve().parent
ROOT = BLOG.parent
SITE = "https://dangnha.github.io/portfolio/"
AUTHOR = "Dang Nha Nguyen"
POST_LIST_START = "<!-- generated:post-list -->"
POST_LIST_END = "<!-- /generated:post-list -->"
STATIC_PATHS = ("", "papers/sage-au.html", "papers/ima.html", "papers/optimization.html", "blog/")


def parse_frontmatter(raw_text):
    meta = {}
    match = re.match(r"^---\s*\n(.*?)\n---\s*\n(.*)$", raw_text, re.DOTALL)
    if not match:
        return meta, raw_text.strip()

    frontmatter, body = match.groups()
    for line in frontmatter.splitlines():
        key, delimiter, value = line.partition(":")
        if not delimiter:
            continue
        value = value.strip()
        if value.startswith("[") and value.endswith("]"):
            try:
                meta[key.strip()] = json.loads(value)
            except json.JSONDecodeError:
                meta[key.strip()] = [item.strip().strip("\"'") for item in value[1:-1].split(",") if item.strip()]
        else:
            meta[key.strip()] = value.strip("\"'")
    return meta, body.strip()


def load_post(path):
    meta, body = parse_frontmatter(path.read_text(encoding="utf-8"))
    slug = path.stem
    words = len(body.split())
    return {
        "slug": slug,
        "title": meta.get("title", slug.replace("-", " ").title()),
        "date": meta.get("date", "2026-01-01"),
        "category": meta.get("category", "Research Notes"),
        "readTime": meta.get("readTime") or f"{max(1, round(words / 200))} min read",
        "summary": meta.get("summary") or f"{body[:177].rstrip()}…",
        "tags": meta.get("tags", []),
        "seoDescription": meta.get("seoDescription"),
        "seoTitle": meta.get("seoTitle"),
        "updated": meta.get("updated"),
        "image": meta.get("image"),
        "deck": meta.get("deck"),
        "featured": meta.get("featured", "").lower() == "true",
        "body": body,
        "format": meta.get("format", "markdown"),
    }


def post_filename(post):
    return f'{quote(post["slug"])}.html'


def write_text(path, content):
    if not path.exists() or path.read_text(encoding="utf-8") != content:
        path.write_text(content, encoding="utf-8", newline="\n")


def render_body(body):
    math = []
    # Protect TeX before Markdown handles backslashes and underscores.
    pattern = re.compile(
        r"(?P<code>^ {0,3}(" + chr(96) * 3 + r"+|~~~+)[^\n]*\n.*?^ {0,3}\2[ \t]*(?=\n|$)|(" + chr(96) + r"+)[^\n]*?\3)"
        r"|(?P<math>(?<!\\)\$\$[\s\S]+?(?<!\\)\$\$|(?<!\\)\$[^\n$]+?(?<!\\)\$)",
        re.MULTILINE | re.DOTALL,
    )

    def protect(match):
        if match.group("code"):
            return match.group(0)
        math.append(match.group(0))
        return f"TEXPLACEHOLDER{len(math) - 1}END"

    md = markdown.Markdown(
        extensions=["fenced_code", "tables", "toc", "md_in_html"],
        extension_configs={"toc": {"toc_depth": "2-3"}},
    )
    html = md.convert(pattern.sub(protect, body))
    # Keep the old #sec-N links working alongside descriptive heading IDs.
    legacy_ids = iter(range(len(re.findall(r'<h[23] id="', html))))
    html = re.sub(r'<h[23] id="', lambda match: f'<span id="sec-{next(legacy_ids)}"></span>{match[0]}', html)

    def restore(text):
        return re.sub(r"TEXPLACEHOLDER(\d+)END", lambda match: escape(math[int(match[1])]), text)

    return restore(html), restore(md.toc) if md.toc_tokens else ""


def render_meta(post):
    title = f'{post["seoTitle"] or post["title"]} — {AUTHOR}'
    url = SITE + "blog/" + post_filename(post)
    description = post["seoDescription"] or post["summary"]
    structured = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "mainEntityOfPage": {"@type": "WebPage", "@id": url},
        "url": url,
        "headline": post["title"],
        "description": description,
        "datePublished": post["date"],
        "author": {"@type": "Person", "name": AUTHOR, "url": SITE},
        "inLanguage": "en",
    }
    extra_meta = []
    if post["updated"]:
        structured["dateModified"] = post["updated"]
        extra_meta.append(f'<meta property="article:modified_time" content="{escape(post["updated"])}">')
    if post["image"]:
        if not (ROOT / post["image"]).is_file():
            raise ValueError(f'Missing article image: {post["image"]}')
        image = SITE + quote(post["image"])
        structured["image"] = [image]
        extra_meta.extend((
            f'<meta property="og:image" content="{escape(image)}">',
            '<meta name="twitter:card" content="summary_large_image">',
        ))
    jsonld = json.dumps(structured, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    return "\n  ".join([
        f"<title>{escape(title)}</title>",
        f'<meta name="description" content="{escape(description)}">',
        f'<link rel="canonical" href="{escape(url)}">',
        '<meta property="og:type" content="article">',
        f'<meta property="og:url" content="{escape(url)}">',
        f'<meta property="og:title" content="{escape(post["title"])}">',
        f'<meta property="og:description" content="{escape(description)}">',
        f'<meta property="article:published_time" content="{escape(post["date"])}">',
        *extra_meta,
        f'<script type="application/ld+json">{jsonld}</script>',
    ])


def render_html_post(body):
    # An HTML post can point its h2 headings at enclosing section anchors.
    sections = re.findall(r'<h2 data-toc="([a-z0-9-]+)">([^<]+)</h2>', body)
    links = "\n".join(
        f'<li><a href="#{anchor}">{title}</a></li>' for anchor, title in sections
    )
    toc = f'<div class="toc"><ul>\n{links}\n</ul></div>' if links else ""
    return body, toc


def render_article(post, template):
    render = render_html_post if post["format"] == "html" else render_body
    body, toc = render(post["body"])
    slug = post["slug"]
    stylesheet = (
        "<style>\n" + (BLOG / f"{slug}.css").read_text(encoding="utf-8") + "\n  </style>"
        if (BLOG / f"{slug}.css").is_file()
        else ""
    )
    aside = (
        '<details class="toc-box">\n'
        '        <summary class="toc-box__title">On this page</summary>\n'
        f'        {toc}\n'
        '      </details>'
    ) if toc else ""
    fields = {
        "HEAD": render_meta(post),
        "POST_STYLES": stylesheet,
        "TITLE": escape(post["title"]),
        "CATEGORY": escape(post["category"]),
        "DATE": escape(post["date"]),
        "READ_TIME": escape(post["readTime"]),
        "AUTHOR": escape(AUTHOR),
        "SUMMARY": escape(post["deck"] or post["summary"]),
        "BODY": body,
        "TOC": aside,
    }
    return re.sub(r"\{\{([A-Z_]+)\}\}", lambda match: fields[match[1]], template)


def render_card(post, prefix):
    url = prefix + post_filename(post)
    title = escape(post["title"])
    search = escape(" ".join([post["title"], post["summary"], post["category"], *post["tags"]]))
    category = escape(post["category"])
    date = escape(post["date"])
    summary = escape(post["summary"])
    read_time = escape(post["readTime"])
    return f'''<article class="blog-card" data-category="{category}" data-search="{search}">
  <div>
    <div class="blog-card__meta">
      <span class="blog-cat">{category}</span>
      <time class="blog-date" datetime="{date}">{date}</time>
    </div>
    <h3 class="blog-card__title"><a href="{url}">{title}</a></h3>
    <p class="blog-card__excerpt">{summary}</p>
  </div>
  <div class="blog-card__footer">
    <span class="blog-readtime">{read_time}</span>
    <a class="blog-readmore" href="{url}" aria-label="Read: {title}">Read Article &rarr;</a>
  </div>
</article>'''


def update_post_list(path, posts, prefix):
    source = path.read_text(encoding="utf-8")
    before, marker, rest = source.partition(POST_LIST_START)
    _, end, after = rest.partition(POST_LIST_END)
    if not marker or not end:
        raise ValueError(f"Missing post list markers in {path}")
    indent = before.rsplit("\n", 1)[-1] + "  "
    cards = "\n".join(render_card(post, prefix) for post in posts)
    listing = "\n".join(indent + line for line in cards.splitlines())
    output = before + marker + "\n" + listing + "\n" + indent[:-2] + end + after
    if not prefix:
        output = re.sub(r'<div class="blog-controls"(?: hidden)?>', '<div class="blog-controls"' + (' hidden' if len(posts) < 2 else '') + '>', output)
    write_text(path, output)


def main():
    posts = [load_post(path) for path in sorted((BLOG / "posts").glob("*.md"))]
    posts.sort(key=lambda post: post["date"], reverse=True)

    template = (BLOG / "article.template").read_text(encoding="utf-8")
    for post in posts:
        write_text(BLOG / (post["slug"] + ".html"), render_article(post, template))

    update_post_list(ROOT / "index.html", posts[:3], "blog/")
    archive = sorted(posts, key=lambda post: post["featured"], reverse=True)
    update_post_list(BLOG / "index.html", archive, "")

    records = [{key: value for key, value in post.items() if key not in {"body", "format", "seoDescription", "seoTitle", "updated", "image", "deck", "featured"}} for post in posts]
    data = json.dumps(records, indent=2, ensure_ascii=False)
    write_text(BLOG / "posts.json", data + "\n")
    write_text(BLOG / "posts-data.js", "/* Auto-generated by blog/sync_posts.py */\nwindow.BLOG_POSTS = " + data + ";\n")

    urls = [(path, None) for path in STATIC_PATHS]
    urls.extend(("blog/" + post_filename(post), post["updated"] or post["date"]) for post in posts)
    entries = []
    for path, updated in urls:
        lastmod = f"<lastmod>{xml_escape(updated)}</lastmod>" if updated else ""
        entries.append(f"  <url><loc>{xml_escape(SITE + path)}</loc>{lastmod}</url>")
    entries = "\n".join(entries)
    write_text(ROOT / "sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n'
               '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries + '\n</urlset>\n')
    print(f"Generated {len(posts)} static articles and a sitemap with {len(urls)} URLs.")


if __name__ == "__main__":
    main()
