"""Copies the manifesto from its Google Doc into content/manifesto.yml (run by .github/workflows/manifesto.yml).

In the doc: each "Heading 2" starts a section (a number in front, like "1.", is left off), the paragraphs
under it are the text, and **bold** words are the ones that pop out on the site. The big title is skipped.
If the doc can't be read, or looks empty or broken, nothing changes and the site keeps the current text."""
import json, re, sys, urllib.request

CONTENT = "content/content.yml"
OUT = "content/manifesto.yml"


def doc_id():
    m = re.search(r'^\s*google_doc:\s*"?([^"\s#]+)', open(CONTENT, encoding="utf-8").read(), re.M)
    if not m:
        sys.exit("no google_doc in content.yml > manifesto; nothing to do")
    v = m.group(1)
    m = re.search(r"/d/([\w-]+)", v)
    return m.group(1) if m else v


def fetch(i):
    if len(sys.argv) > 1:  # local test: python3 manifesto.py file.md
        return open(sys.argv[1], encoding="utf-8").read()
    url = "https://docs.google.com/document/d/%s/export?format=md" % i
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "manifesto-sync"}), timeout=60) as r:
        return r.read().decode("utf-8")


def clean(s):
    s = re.sub(r"\\([\\`*_{}\[\]()#+\-.!>~|=])", r"\1", s)  # Google escapes punctuation
    s = s.replace("\u00a0", " ")
    s = re.sub(r"\*\*\s*\*\*", "", s)  # empty bold
    s = re.sub(r"\*\*(\s+)", r"\1**", s)  # "** word**" -> " **word**"
    s = re.sub(r"(\S)(\s+)\*\*(?=\s|$|[.,!?:;])", r"\1**\2", s)
    return s.strip()


def parse(md):
    sections, cur = [], None
    for raw in md.splitlines():
        line = raw.rstrip()
        if line.startswith("## "):
            title = clean(line[3:]).replace("**", "").strip()
            title = re.sub(r"^\d+[.)]\s*", "", title)
            cur = {"title": title, "paras": []}
            sections.append(cur)
        elif line.startswith("#"):
            continue  # the doc's own title and other heading levels
        elif cur is not None and line.strip():
            cur["paras"].append(clean(line))
    return [s for s in sections if s["title"] and s["paras"]]


def old_stars():
    """Starred phrases on the site now, used only while the doc has no bold at all yet."""
    try:
        txt = open(OUT, encoding="utf-8").read()
    except OSError:
        txt = open(CONTENT, encoding="utf-8").read()
    return sorted(set(re.findall(r"\*\*(.+?)\*\*", txt)), key=len, reverse=True)


def main():
    try:
        md = fetch(doc_id())
    except Exception as e:  # noqa: BLE001
        print("could not read the doc, keeping the current manifesto:", e)
        return
    secs = parse(md)
    body = sum(len(p) for s in secs for p in s["paras"])
    if len(secs) < 2 or body < 300:
        print("the doc looks empty or broken (%d sections, %d characters), keeping the current manifesto" % (len(secs), body))
        return
    if not any("**" in p for s in secs for p in s["paras"]):
        for ph in old_stars():
            for s in secs:
                s["paras"] = [p.replace(ph, "**" + ph + "**", 1) if ("**" + ph) not in p else p for p in s["paras"]]
    out = ["# Made by a robot from the manifesto Google Doc (see google_doc in content.yml). Edit the doc, not this file:",
           "# changes here are overwritten on the next copy. Bold in the doc = words that pop out.", "sections:"]
    for s in secs:
        out.append("  - title: " + json.dumps(s["title"], ensure_ascii=False))
        out.append("    text: |")
        out.append("\n\n".join("      " + p for p in s["paras"]).replace("\n\n", "\n\n"))
    text = "\n".join(out) + "\n"
    try:
        same = open(OUT, encoding="utf-8").read() == text
    except OSError:
        same = False
    if same:
        print("no change")
        return
    open(OUT, "w", encoding="utf-8").write(text)
    print("updated %s: %d sections" % (OUT, len(secs)))


main()
