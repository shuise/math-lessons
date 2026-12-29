#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""化学题库生成器。

从 chemistry/ 下已有课件（化合物、元素、概念、专题）中抽取知识点，生成
单选/多选选择题，追加写入 chemistry/bank/questions.json，并重建
chemistry/bank/index.html 互动题库页面。每次运行只新增题目，不删除旧题。

用法（在项目根目录运行）：
    python3 tools/chem-papergen.py                 # 新增 1000 题
    python3 tools/chem-papergen.py --count 1000    # 指定本次新增数量
    python3 tools/chem-papergen.py --rebuild       # 只重建页面，不加题
    python3 tools/chem-papergen.py --stats         # 查看题库统计
    python3 tools/chem-papergen.py --out /tmp/x    # 输出到临时目录（自检用）
"""

import argparse
import collections
import hashlib
import html
import json
import os
import random
import re
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CHEM = ROOT / "chemistry"

AREA_ORDER = ("compound", "element", "concept", "topic")
AREA_LABEL = {
    "compound": "化合物",
    "element": "元素",
    "concept": "化学概念",
    "topic": "化学专题",
}

# 每次 1000 题的配比：化合物与元素为主，概念与专题用于覆盖课本主线
QUOTAS = {"compound": 480, "element": 320, "concept": 110, "topic": 90}

MAX_OPTIONS = 6
DEFAULT_VARIANTS = 3


# ---------------------------------------------------------------------------
# 基础工具
# ---------------------------------------------------------------------------

def plain(s):
    """把一段含 sub/sup 等标签的 HTML 转成纯文本，用于比对与判重。"""
    if not s:
        return ""
    s = re.sub(r"<(sub|sup)>(.*?)</\1>", r"\2", s, flags=re.S | re.I)
    s = re.sub(r"<br\s*/?>", " ", s, flags=re.I)
    s = re.sub(r"<[^>]+>", "", s)
    s = html.unescape(s)
    return re.sub(r"\s+", " ", s).strip()


def read_text(path):
    return path.read_text(encoding="utf-8")


def sample(rng, items, k, exclude=()):
    """随机抽取 k 个不重复的条目（items 可能是字典，不能用 set 判重）。"""
    ex = list(exclude)
    cand = [x for x in items if x not in ex]
    rng.shuffle(cand)
    return cand[:k]


def dedupe(items):
    out, seen = [], set()
    for x in items:
        key = plain(x) if isinstance(x, str) else x
        if not key or key in seen:
            continue
        seen.add(key)
        out.append(x)
    return out


def first_number(text):
    m = re.search(r"-?\d+(?:\.\d+)?", plain(text))
    return float(m.group(0)) if m else None


def num_text(value, digits=2):
    """把数字格式化成选项文本。"""
    if abs(value - round(value)) < 1e-9:
        return str(int(round(value)))
    return f"{value:.{digits}f}".rstrip("0").rstrip(".")


def fingerprint(q):
    key = "|".join([
        q["type"],
        plain(q["stem"]),
        "|".join(sorted(plain(x) for x in q["options"])),
        ",".join(sorted(plain(q["options"][i]) for i in q["answer"])),
    ])
    return hashlib.sha1(key.encode("utf-8")).hexdigest()[:16]


def single(area, tag, stem, correct, distractors, rng, hint, explain, source, core,
           min_options=4):
    """组装一道单选题；选项不足 3 个时放弃。"""
    chosen = [correct]
    seen = {plain(correct)}
    for d in distractors:
        if len(chosen) >= min_options:
            break
        key = plain(d)
        if not key or key in seen:
            continue
        seen.add(key)
        chosen.append(d)
    if len(chosen) < 3:
        return None
    order = list(range(len(chosen)))
    rng.shuffle(order)
    options = [chosen[i] for i in order]
    return {
        "area": area,
        "tag": tag,
        "type": "single",
        "stem": stem,
        "options": options,
        "answer": [options.index(correct)],
        "hint": hint,
        "explain": explain,
        "source": source,
        "core": core,
    }


def multi(area, tag, stem, corrects, distractors, rng, hint, explain, source, core):
    """组装一道多选题；正确项 2～4 个、总选项 4～6 个。"""
    chosen = dedupe(corrects)[:4]
    if len(chosen) < 2:
        return None
    seen = {plain(x) for x in chosen}
    for d in distractors:
        if len(chosen) >= MAX_OPTIONS:
            break
        key = plain(d)
        if not key or key in seen:
            continue
        seen.add(key)
        chosen.append(d)
    if len(chosen) < 4:
        return None
    order = list(range(len(chosen)))
    rng.shuffle(order)
    options = [chosen[i] for i in order]
    right = {plain(x) for x in corrects}
    return {
        "area": area,
        "tag": tag,
        "type": "multi",
        "stem": stem,
        "options": options,
        "answer": [i for i, o in enumerate(options) if plain(o) in right],
        "hint": hint,
        "explain": explain,
        "source": source,
        "core": core,
    }


# ---------------------------------------------------------------------------
# 课件解析
# ---------------------------------------------------------------------------

def parse_compound(path):
    src = read_text(path)
    m = re.search(r"<h1>(.*?)<span class=\"en\">(.*?)</span></h1>", src, re.S)
    if not m:
        return None
    item = {
        "src": f"compounds/{path.name}",
        "name": plain(m.group(1)),
        "en": plain(m.group(2)),
    }
    for key, field in (("中文名", "name"), ("英文名", "en"), ("俗称", "common"),
                       ("化学式", "formula_html"), ("(?:分子量|相对式量)", "mw"), ("类别", "category")):
        mm = re.search(rf"<dt>{key}</dt><dd[^>]*>(.*?)</dd>", src, re.S)
        item[field] = mm.group(1).strip() if mm else ""

    item["common_list"] = [x.strip() for x in re.split(r"[、,，/]", plain(item["common"]))
                           if x.strip() and x.strip() not in ("-", "—") and "有效成分" not in x and "水合物" not in x]
    item["formula"] = plain(item["formula_html"])
    item["mw_text"] = plain(item["mw"])
    item["category"] = plain(item["category"])

    elems = re.search(r'<dd class="cmp-elems">(.*?)</dd>', src, re.S)
    item["elements"] = re.findall(r'<a href="\.\./elements/[a-z]+\.html">([A-Za-z]+)</a>',
                                  elems.group(1)) if elems else []

    props = re.search(r'<ul class="prop-list">(.*?)</ul>', src, re.S)
    item["props"] = [x.strip() for x in re.findall(r"<li>(.*?)</li>", props.group(1), re.S)] \
        if props else []

    use = re.search(r'<p class="use-box-text">(.*?)</p>', src, re.S)
    item["use"] = use.group(1).strip() if use else ""

    item["reactions"] = []
    for blk in re.findall(r'<details class="eq">(.*?)</details>', src, re.S):
        sides = re.findall(r'<span class="eq-side">(.*?)</span>', blk, re.S)
        if len(sides) < 2:
            continue
        cond = re.search(r'<span class="eq-cond">(.*?)</span>', blk, re.S)
        etype = re.search(r'<span class="eq-type">(.*?)</span>', blk, re.S)
        note = re.search(r'<span class="eq-note">(.*?)</span>', blk, re.S)
        ph = re.search(r'<p class="eq-ph">(.*?)</p>', blk, re.S)
        item["reactions"].append({
            "arrow": "⇌" if 'eq-ar">⇌' in blk else "→",
            "left": sides[0].strip(),
            "right": sides[1].strip(),
            "cond": cond.group(1).strip() if cond else "",
            "type": plain(etype.group(1)) if etype else "",
            "note": plain(note.group(1)) if note else "",
            "ph": plain(ph.group(1)) if ph else "",
        })
    return item


def parse_element(path):
    src = read_text(path)
    m = re.search(r'<span class="ht-num">(\d+)</span>\s*<span class="ht-sym">([A-Za-z]+)</span>\s*'
                  r'<span class="ht-zh">(.*?)</span>', src, re.S)
    if not m:
        return None
    item = {
        "src": f"elements/{path.name}",
        "z": int(m.group(1)),
        "sym": plain(m.group(2)),
        "name": plain(m.group(3)),
    }
    eyebrow = re.search(r'<p class="eyebrow">Element \d+ · (.*?)</p>', src, re.S)
    item["category"] = plain(eyebrow.group(1)) if eyebrow else ""

    for key, field in (("符号", "sym"), ("原子序数", "z"), ("相对原子质量", "mass"),
                       ("元素类别", "category"), ("族", "group"), ("周期", "period")):
        mm = re.search(rf"<dt>{key}</dt><dd[^>]*>(.*?)</dd>", src, re.S)
        if mm:
            item[field] = plain(mm.group(1))
    item["z"] = int(item["z"]) if str(item.get("z", "")).isdigit() else item["z"]

    item["phys"] = {}
    for key, value in re.findall(r'<div class="phys-item"><dt>(.*?)</dt><dd>(.*?)</dd></div>', src, re.S):
        item["phys"][plain(key)] = value.strip()

    iso = re.search(r"表中列出天然丰度的核素 <b>(\d+)</b> 种.*?已知同位素 <b>(\d+)</b> 种", src, re.S)
    item["iso_natural"] = int(iso.group(1)) if iso else None
    item["iso_known"] = int(iso.group(2)) if iso else None
    item["isotopes"] = []
    for nuc, mass, ab, note in re.findall(
            r'<td class="iso-nuc">(.*?)</td><td>(\d+)</td><td class="iso-ab">(.*?)</td>'
            r'<td class="iso-note">(.*?)</td>', src, re.S):
        item["isotopes"].append({
            "nuc_html": nuc.strip(),
            "mass": int(mass),
            "abundance": plain(ab),
            "note": plain(note),
        })

    item["compounds"] = []
    for row in re.findall(r'<tr class="row-link"[^>]*>(.*?)</tr>', src, re.S):
        cells = re.findall(r'<td[^>]*>(.*?)</td>', row, re.S)
        if len(cells) >= 3:
            item["compounds"].append({
                "name": plain(cells[0]),
                "common": plain(cells[1]),
                "formula_html": cells[2].strip(),
                "formula": plain(cells[2]),
            })
    return item


def parse_doc(path, area):
    src = read_text(path)
    title = re.search(r"<h1>(.*?)</h1>", src, re.S)
    doc = {
        "src": f"{path.parent.name}/{path.name}",
        "area": area,
        "title": plain(title.group(1)) if title else path.stem,
        "tables": [],
    }
    body = re.search(r'<div class="doc-body">(.*?)</div>\s*</section>', src, re.S)
    body = body.group(1) if body else src
    for tbl in re.findall(r"<table[^>]*>(.*?)</table>", body, re.S):
        heads = [plain(x) for x in re.findall(r"<th[^>]*>(.*?)</th>", tbl, re.S)]
        rows = []
        for tr in re.findall(r"<tr[^>]*>(.*?)</tr>", tbl, re.S):
            cells = [x.strip() for x in re.findall(r"<td[^>]*>(.*?)</td>", tr, re.S)]
            if cells:
                rows.append(cells)
        if heads and rows:
            doc["tables"].append({"heads": heads, "rows": rows})
    return doc


def load_data():
    compounds = []
    for path in sorted((CHEM / "compounds").glob("*.html")):
        item = parse_compound(path)
        if item:
            compounds.append(item)
    elements = []
    for path in sorted((CHEM / "elements").glob("*.html")):
        item = parse_element(path)
        if item:
            elements.append(item)
    concepts = [parse_doc(p, "concept") for p in sorted((CHEM / "concepts").glob("*.html"))]
    topics = [parse_doc(p, "topic") for p in sorted((CHEM / "topics").glob("*.html"))]
    return {"compounds": compounds, "elements": elements,
            "concepts": concepts, "topics": topics}

# ---------------------------------------------------------------------------
# 概念页精编题（严格依据 concepts/*.html 的正文）
# 元组格式：(题干, 选项, 正确答案下标, 解析, 标签)
# ---------------------------------------------------------------------------

CURATED = {
    "concepts/redox.html": [
        ("判断一个反应是否为氧化还原反应，主要依据是",
         ["反应前后是否有元素化合价发生变化", "反应是否放出热量",
          "反应物中是否含有单质", "反应是否在水溶液中进行"], [0],
         "化合价升降是氧化还原反应的特征，也是判断依据；其本质是电子的转移。", "特征与本质"),
        ("氧化还原反应的本质是",
         ["电子的转移（得失或共用电子对偏移）", "元素化合价发生变化",
          "有新物质生成", "反应放出热量"], [0],
         "化合价变化只是特征，电子转移才是本质。", "特征与本质"),
        ("下列基本反应类型中，一定属于氧化还原反应的是",
         ["置换反应", "复分解反应", "化合反应", "分解反应"], [0],
         "置换反应一定有单质参加并生成单质，元素化合价必然变化；复分解一定不是，化合与分解不一定。", "反应类型"),
        ("下列基本反应类型中，一定不属于氧化还原反应的是",
         ["复分解反应", "置换反应", "化合反应", "分解反应"], [0],
         "复分解反应只是相互交换成分，元素化合价不变。", "反应类型"),
        ("还原剂在反应中发生的变化是",
         ["失去电子、化合价升高、被氧化", "得到电子、化合价降低、被还原",
          "得到电子、化合价升高、被氧化", "失去电子、化合价降低、被还原"], [0],
         "口诀「升失氧」：化合价升高、失去电子、被氧化，作还原剂。", "概念对应"),
        ("氧化剂在反应中发生的变化是",
         ["得到电子、化合价降低、被还原", "失去电子、化合价升高、被氧化",
          "得到电子、化合价升高、被氧化", "失去电子、化合价降低、被还原"], [0],
         "口诀「降得还」：化合价降低、得到电子、被还原，作氧化剂。", "概念对应"),
        ("已知反应 Cl<sub>2</sub> + 2KI → 2KCl + I<sub>2</sub>，下列说法正确的是",
         ["氧化性：Cl<sub>2</sub> &gt; I<sub>2</sub>", "还原性：Cl<sub>2</sub> &gt; I<sub>2</sub>",
          "氧化性：I<sub>2</sub> &gt; Cl<sub>2</sub>", "Cl<sub>2</sub> 是还原剂"], [0],
         "氧化剂 Cl<sub>2</sub> 的氧化性大于氧化产物 I<sub>2</sub>；Cl<sub>2</sub> 得电子，是氧化剂。", "强弱规律"),
        ("下列物质中，常作氧化剂的是",
         ["O<sub>2</sub>", "Cl<sub>2</sub>", "KMnO<sub>4</sub>", "HNO<sub>3</sub>", "CO", "KI"],
         [0, 1, 2, 3],
         "常见氧化剂有 O<sub>2</sub>、Cl<sub>2</sub>、浓硫酸、HNO<sub>3</sub>、KMnO<sub>4</sub> 等；CO、KI 常作还原剂。", "常见试剂"),
        ("元素处于最高价态时，通常",
         ["只有氧化性", "只有还原性", "既有氧化性又有还原性", "既无氧化性也无还原性"], [0],
         "如 Fe<sup>3+</sup> 处于最高价，只有氧化性；最低价只有还原性，中间价态两者兼有。", "价态与性质"),
        ("关于双线桥法，下列说法正确的是",
         ["箭头从反应物指向生成物中的同种元素，并标出得失电子数",
          "箭头从还原剂直接指向氧化剂，只在桥头标电子总数",
          "只标化合价，不标电子数", "只能用于离子方程式"], [0],
         "双线桥用于分析同一元素的价态变化；单线桥才是从失电子元素指向得电子元素。", "电子转移表示"),
        ("下列反应属于歧化反应的是",
         ["Cl<sub>2</sub> + 2NaOH → NaCl + NaClO + H<sub>2</sub>O",
          "2H<sub>2</sub>S + SO<sub>2</sub> → 3S + 2H<sub>2</sub>O",
          "Fe + CuSO<sub>4</sub> → FeSO<sub>4</sub> + Cu",
          "CaCO<sub>3</sub> → CaO + CO<sub>2</sub>↑"], [0],
         "歧化反应是同种元素同一价态既升高又降低；B 项为归中反应。", "歧化与归中"),
        ("2H<sub>2</sub>S + SO<sub>2</sub> → 3S + 2H<sub>2</sub>O 属于",
         ["归中反应", "歧化反应", "复分解反应", "置换反应"], [0],
         "同种元素不同价态变为同一中间价态，价态只靠拢不交叉，属于归中反应。", "歧化与归中"),
        ("氧化还原反应配平时，必须遵循的原则是",
         ["还原剂失去的电子总数等于氧化剂得到的电子总数", "反应物与生成物的分子数相等",
          "各元素化合价都必须改变", "反应必须在水溶液中进行"], [0],
         "电子守恒是配平的核心；再结合原子守恒与电荷守恒检查。", "配平"),
        ("下列说法正确的是",
         ["有单质参加的反应不一定是氧化还原反应", "有单质参加的反应一定是氧化还原反应",
          "复分解反应一定是氧化还原反应", "化合反应一定不是氧化还原反应"], [0],
         "如 O<sub>2</sub> → O<sub>3</sub>，氧元素化合价未变，不是氧化还原反应。", "易错点"),
        ("Cu + 4HNO<sub>3</sub>(浓) → Cu(NO<sub>3</sub>)<sub>2</sub> + 2NO<sub>2</sub>↑ + 2H<sub>2</sub>O 中，氧化剂是",
         ["HNO<sub>3</sub>", "Cu", "Cu(NO<sub>3</sub>)<sub>2</sub>", "NO<sub>2</sub>"], [0],
         "N 由 +5 降到 +4，HNO<sub>3</sub> 得电子，是氧化剂；Cu 失电子，是还原剂。", "配平"),
    ],
    "concepts/acids-bases.html": [
        ("酸的定义是",
         ["电离时生成的阳离子全部是 H<sup>+</sup> 的化合物",
          "电离时生成的阴离子全部是 OH<sup>−</sup> 的化合物",
          "能与金属反应放出氢气的物质", "水溶液显酸性的物质"], [0],
         "「全部」是关键：阳离子必须全部是 H<sup>+</sup>，如 HCl、H<sub>2</sub>SO<sub>4</sub>。", "定义"),
        ("碱的定义是",
         ["电离时生成的阴离子全部是 OH<sup>−</sup> 的化合物",
          "电离时生成的阳离子全部是 H<sup>+</sup> 的化合物",
          "能使酚酞变红的物质", "能与酸反应的物质"], [0],
         "如 NaOH、Ba(OH)<sub>2</sub>；阴离子必须全部是 OH<sup>−</sup>。", "定义"),
        ("NaHSO<sub>4</sub> 属于",
         ["酸式盐", "酸", "碱", "氧化物"], [0],
         "它电离出的阳离子除 H<sup>+</sup> 外还有 Na<sup>+</sup>，不满足酸的定义，属于酸式盐。", "定义辨析"),
        ("Cu<sub>2</sub>(OH)<sub>2</sub>CO<sub>3</sub> 不属于碱，原因是",
         ["电离出的阴离子除 OH<sup>−</sup> 外还有 CO<sub>3</sub><sup>2−</sup>",
          "它不溶于水", "它含有金属元素", "它受热易分解"], [0],
         "碱要求阴离子全部是 OH<sup>−</sup>，该物质还含 CO<sub>3</sub><sup>2−</sup>。", "定义辨析"),
        ("下列酸中属于强酸的是",
         ["HCl", "H<sub>2</sub>SO<sub>4</sub>", "HNO<sub>3</sub>", "CH<sub>3</sub>COOH",
          "H<sub>2</sub>CO<sub>3</sub>", "HClO"], [0, 1, 2],
         "强酸完全电离，写 →；CH<sub>3</sub>COOH、H<sub>2</sub>CO<sub>3</sub>、HClO 都是弱酸。", "强弱与电离"),
        ("下列物质中属于弱碱的是",
         ["NH<sub>3</sub>·H<sub>2</sub>O", "NaOH", "KOH", "Ba(OH)<sub>2</sub>"], [0],
         "NH<sub>3</sub>·H<sub>2</sub>O 部分电离，是弱碱；其余三种都是强碱。", "强弱与电离"),
        ("酸溶液使指示剂变色的情况是",
         ["紫色石蕊变红，酚酞不变色", "紫色石蕊变蓝，酚酞变红",
          "紫色石蕊不变色，酚酞变红", "紫色石蕊变红，酚酞变红"], [0],
         "酸使紫色石蕊变红、酚酞不变色；碱使紫色石蕊变蓝、酚酞变红。", "酸的通性"),
        ("碱溶液使指示剂变色的情况是",
         ["紫色石蕊变蓝，无色酚酞变红", "紫色石蕊变红，酚酞不变色",
          "紫色石蕊变蓝，酚酞不变色", "紫色石蕊不变色，酚酞不变色"], [0],
         "碱的通性之一是与指示剂作用：石蕊变蓝、酚酞变红。", "碱的通性"),
        ("下列金属与酸反应时，不会放出氢气的是",
         ["铜与稀硝酸", "锌与稀盐酸", "铁与稀硫酸", "镁与稀盐酸"], [0],
         "硝酸具有强氧化性，与金属反应一般不放出氢气；浓硫酸与金属反应也不放氢气。", "酸的通性"),
        ("常温下，某溶液的 pH = 3，该溶液",
         ["显酸性", "显中性", "显碱性", "无法判断"], [0],
         "pH &lt; 7 显酸性；pH 越小酸性越强。", "pH"),
        ("中和反应的实质是",
         ["H<sup>+</sup> + OH<sup>−</sup> → H<sub>2</sub>O", "金属与酸反应放出氢气",
          "酸与盐反应生成新酸和新盐", "碱与酸性氧化物反应"], [0],
         "中和反应生成盐和水，实质是 H<sup>+</sup> 与 OH<sup>−</sup> 结合成水，属于放热反应。", "中和反应"),
        ("稀释浓硫酸的正确操作是",
         ["把浓硫酸沿器壁缓缓注入水中，并不断搅拌",
          "把水沿器壁缓缓注入浓硫酸中，并不断搅拌",
          "把浓硫酸与水同时倒入烧杯", "先加水，再快速倒入浓硫酸"], [0],
         "切不可把水倒入浓硫酸，否则局部放热会使酸液飞溅。", "稀释"),
        ("pH 相同的两种酸，稀释相同倍数后，pH 变化较小的是",
         ["弱酸", "强酸", "两者一样", "无法判断"], [0],
         "弱酸稀释时继续电离补充 H<sup>+</sup>，pH 变化较小。", "稀释"),
        ("等浓度、等体积的一元强酸与一元弱酸，分别与足量金属反应",
         ["产生的 H<sub>2</sub> 量相同，反应快慢不同", "产生的 H<sub>2</sub> 量不同，反应快慢相同",
          "产生的 H<sub>2</sub> 量相同，反应快慢相同", "产生的 H<sub>2</sub> 量不同，反应快慢不同"], [0],
         "H<sub>2</sub> 的量由酸的物质的量决定；快慢由 c(H<sup>+</sup>) 决定，强酸更快。", "强弱比较"),
        ("酚酞在 pH ≤ 8.2 时",
         ["无色", "红色", "蓝色", "紫色"], [0],
         "不能说「酚酞遇酸变红」；检验酸性应使用紫色石蕊。", "易错点"),
        ("浓硫酸的吸水性与脱水性的区别是",
         ["吸水性吸收现成的水，脱水性按 H : O = 2 : 1 夺取有机物中的氢氧",
          "吸水性夺取有机物中的氢氧，脱水性吸收现成的水",
          "两者完全相同", "吸水性只对气体有效，脱水性只对液体有效"], [0],
         "吸水性吸收现成的水分子，脱水性是把有机物中的 H、O 按 2 : 1 脱去。", "浓硫酸"),
    ],
}

CURATED.update({
    "concepts/chemical-bond.html": [
        ("化学键是",
         ["相邻原子（或离子）之间强烈的相互作用", "分子之间的作用力",
          "原子内部质子与中子之间的作用", "任何微粒之间的吸引力"], [0],
         "化学键存在于相邻微粒之间；水分子内 O—H 是化学键，水分子之间是分子间作用力。", "化学键"),
        ("离子键通常形成于",
         ["活泼金属与活泼非金属之间", "两种非金属原子之间", "同种原子之间", "稀有气体原子之间"], [0],
         "活泼金属易失电子，活泼非金属易得电子，通过电子得失形成离子键。", "离子键"),
        ("下列物质中，只含非极性共价键的是",
         ["N<sub>2</sub>", "HCl", "H<sub>2</sub>O", "CO<sub>2</sub>"], [0],
         "N≡N 是同种原子间的非极性键；其余都含不同种原子间的极性键。", "共价键"),
        ("离子化合物中",
         ["一定含离子键，可能含共价键", "一定只含离子键", "一定不含共价键", "一定含金属元素"], [0],
         "如 NaOH 含离子键与 O—H 共价键；NH<sub>4</sub>Cl 不含金属元素却是离子化合物。", "化合物类别"),
        ("共价化合物中",
         ["只含共价键，不含离子键", "一定含离子键", "可能含离子键", "熔融状态一定能导电"], [0],
         "判断口诀：含离子键 → 离子化合物；只含共价键 → 共价化合物。", "化合物类别"),
        ("下列物质中，熔融状态下能导电的是",
         ["NaCl", "HCl", "CO<sub>2</sub>", "CH<sub>4</sub>"], [0],
         "离子化合物熔融时离子可定向移动而导电；共价化合物熔融不导电。", "导电性"),
        ("AlCl<sub>3</sub> 由活泼金属与非金属组成，但它属于",
         ["共价化合物", "离子化合物", "单质", "混合物"], [0],
         "AlCl<sub>3</sub> 熔点低、熔融不导电，是共价化合物，属于需要记住的例外。", "例外"),
        ("NH<sub>4</sub>Cl 由非金属元素组成，但它属于",
         ["离子化合物", "共价化合物", "单质", "氧化物"], [0],
         "NH<sub>4</sub><sup>+</sup> 与 Cl<sup>−</sup> 之间是离子键，NH<sub>4</sub>Cl 是离子化合物。", "例外"),
        ("NaOH 中所含的化学键是",
         ["离子键和共价键", "只有离子键", "只有共价键", "金属键"], [0],
         "Na<sup>+</sup> 与 OH<sup>−</sup> 之间是离子键，O 与 H 之间是共价键。", "键型判断"),
        ("Na<sub>2</sub>O<sub>2</sub> 中两个氧原子之间的化学键是",
         ["非极性共价键", "极性共价键", "离子键", "金属键"], [0],
         "同种原子之间的共价键为非极性共价键；Na<sup>+</sup> 与 O<sub>2</sub><sup>2−</sup> 之间是离子键。", "键型判断"),
        ("离子键越强，物质的熔点通常",
         ["越高", "越低", "不变", "与键强无关"], [0],
         "离子电荷越多、半径越小，离子键越强；如 MgO 的熔点高于 NaCl。", "键强与性质"),
        ("关于键长与键能，下列说法正确的是",
         ["键长越短，键能越大，化学键越牢固", "键长越长，键能越大",
          "键长与键能无关", "键能越大，化学键越容易断裂"], [0],
         "键长越短、键能越大，化学键越牢固。", "键参数"),
        ("下列判断正确的是",
         ["含共价键的物质不一定是共价化合物", "含共价键的物质一定是共价化合物",
          "含离子键的物质一定是共价化合物", "共价化合物熔融时一定导电"], [0],
         "NaOH 含共价键但属于离子化合物，判断类别要看是否含离子键。", "易错点"),
    ],
    "concepts/element-groups.html": [
        ("元素是",
         ["质子数（核电荷数）相同的一类原子的总称", "中子数相同的一类原子",
          "相对原子质量相同的一类原子", "最外层电子数相同的一类原子"], [0],
         "质子数决定元素种类；元素只讲种类，不讲个数。", "元素与核素"),
        ("核素是",
         ["质子数和中子数都确定的一种原子", "质子数相同、中子数不同的一类原子",
          "同种元素组成的不同单质", "相对原子质量相同的一类原子"], [0],
         "如 <sup>1</sup>H、<sup>2</sup>H、<sup>3</sup>H 是三种核素。", "元素与核素"),
        ("同位素是",
         ["质子数相同、中子数不同的核素", "质子数不同、中子数相同的核素",
          "同种元素组成的不同单质", "化学性质完全不同的两种原子"], [0],
         "同位素化学性质几乎相同，物理性质有差异，天然丰度不同。", "元素与核素"),
        ("元素的相对原子质量",
         ["是各天然核素相对原子质量按丰度计算的加权平均值", "一定等于质量数",
          "一定等于质子数", "是各核素质量的简单平均值"], [0],
         "所以多数元素的相对原子质量不是整数。", "相对原子质量"),
        ("周期序数与原子结构的关系是",
         ["周期序数 = 电子层数", "周期序数 = 最外层电子数", "周期序数 = 质子数", "周期序数 = 中子数"], [0],
         "周期表把电子层数相同的元素排成横行。", "周期表结构"),
        ("主族序数与原子结构的关系是",
         ["主族序数 = 最外层电子数", "主族序数 = 电子层数", "主族序数 = 质子数", "主族序数 = 中子数"], [0],
         "主族把最外层电子数相同的元素排成纵列。", "周期表结构"),
        ("最外层电子数相同的元素，化学性质",
         ["通常相似", "一定完全相同", "一定不同", "与最外层电子数无关"], [0],
         "如碱金属最外层都是 1 个电子；但 He 与 Mg 都有 2 个最外层电子，却不是同族。", "结构决定性质"),
        ("元素周期表共有",
         ["7 个主族、7 个副族、VIII 族和 0 族", "7 个主族、7 个副族和 0 族",
          "8 个主族和 8 个副族", "16 个主族"], [0],
         "18 列共 16 个族：7 个主族、7 个副族、VIII 族（占 3 列）和 0 族。", "周期表结构"),
        ("碱金属元素（Li、Na、K）的金属性强弱顺序是",
         ["Li &lt; Na &lt; K", "Li &gt; Na &gt; K", "Na &gt; K &gt; Li", "K &lt; Na &lt; Li"], [0],
         "同主族从上到下金属性增强，与水反应越来越剧烈。", "同族递变"),
        ("卤素单质的氧化性强弱顺序是",
         ["F<sub>2</sub> &gt; Cl<sub>2</sub> &gt; Br<sub>2</sub> &gt; I<sub>2</sub>",
          "I<sub>2</sub> &gt; Br<sub>2</sub> &gt; Cl<sub>2</sub> &gt; F<sub>2</sub>",
          "Cl<sub>2</sub> &gt; F<sub>2</sub> &gt; I<sub>2</sub> &gt; Br<sub>2</sub>",
          "Br<sub>2</sub> &gt; Cl<sub>2</sub> &gt; I<sub>2</sub> &gt; F<sub>2</sub>"], [0],
         "同主族从上到下非金属性减弱，氢化物稳定性也依次减弱。", "同族递变"),
        ("稀有气体（0 族）的显著特点是",
         ["单原子分子，化学性质极不活泼", "双原子分子，化学性质活泼",
          "易失去电子形成阳离子", "一定能与氢气化合"], [0],
         "稀有气体最外层达到稳定结构，极难发生化学反应，可作保护气。", "0 族"),
        ("Cl<sub>2</sub> + 2NaBr → 2NaCl + Br<sub>2</sub> 说明",
         ["氧化性：Cl<sub>2</sub> &gt; Br<sub>2</sub>", "氧化性：Br<sub>2</sub> &gt; Cl<sub>2</sub>",
          "还原性：Cl<sub>2</sub> &gt; Br<sub>2</sub>", "Cl<sub>2</sub> 是还原剂"], [0],
         "强者能把弱者从其化合物中置换出来。", "置换规律"),
        ("把 K、Ca、Na 投入盐溶液时，首先发生的是",
         ["金属与水反应", "金属置换出溶液中的金属", "金属与盐直接化合", "无明显现象"], [0],
         "K、Ca、Na 过于活泼，先与水反应，不能置换出溶液中的金属。", "置换规律"),
        ("F<sub>2</sub> 投入 NaBr 溶液中，不能置换出 Br<sub>2</sub> 的原因是",
         ["F<sub>2</sub> 过于活泼，先与水反应生成 HF 和 O<sub>2</sub>", "F<sub>2</sub> 的氧化性比 Br<sub>2</sub> 弱",
          "F<sub>2</sub> 不溶于水", "Br<sup>−</sup> 不能被氧化"], [0],
         "2F<sub>2</sub> + 2H<sub>2</sub>O → 4HF + O<sub>2</sub>，因此不能从溶液中置换出其他卤素单质。", "置换规律"),
        ("下列各组物质互为同位素的是",
         ["<sup>1</sup>H 与 <sup>2</sup>H", "O<sub>2</sub> 与 O<sub>3</sub>",
          "金刚石与石墨", "H<sub>2</sub>O 与 H<sub>2</sub>O<sub>2</sub>"], [0],
         "同位素是质子数相同、中子数不同的核素；O<sub>2</sub> 与 O<sub>3</sub>、金刚石与石墨互为同素异形体。", "易错点"),
    ],
})

CURATED.update({
    "concepts/ionic-reaction.html": [
        ("电解质是",
         ["在水溶液里或熔融状态下能导电的化合物", "在水溶液里和熔融状态下都不导电的化合物",
          "能导电的单质", "能导电的混合物"], [0],
         "酸、碱、盐和部分金属氧化物都是电解质。", "电解质"),
        ("下列物质属于非电解质的是",
         ["蔗糖", "NaCl", "NaOH", "H<sub>2</sub>SO<sub>4</sub>"], [0],
         "蔗糖在水溶液和熔融状态下都不导电，是非电解质。", "电解质"),
        ("CO<sub>2</sub> 属于非电解质，是因为",
         ["它本身不电离，水溶液导电是因为生成了 H<sub>2</sub>CO<sub>3</sub>",
          "它不溶于水", "它的水溶液不导电", "它是气体"], [0],
         "SO<sub>2</sub>、NH<sub>3</sub> 同理，本身不电离，水溶液导电靠反应生成的电解质。", "电解质"),
        ("下列物质既不是电解质也不是非电解质的是",
         ["铜", "NaCl", "蔗糖", "CH<sub>3</sub>COOH"], [0],
         "单质与混合物既不是电解质也不是非电解质。", "电解质"),
        ("下列物质属于强电解质的是",
         ["BaSO<sub>4</sub>", "CH<sub>3</sub>COOH", "NH<sub>3</sub>·H<sub>2</sub>O", "H<sub>2</sub>CO<sub>3</sub>"], [0],
         "BaSO<sub>4</sub> 虽然难溶，但溶解的部分完全电离，是强电解质。", "强弱电解质"),
        ("弱电解质的电离方程式应使用",
         ["可逆符号 ⇌", "等号 →", "箭头 ↑", "双线桥"], [0],
         "强电解质完全电离写 →，弱电解质部分电离写 ⇌。", "强弱电解质"),
        ("离子方程式书写的一般步骤是",
         ["写、拆、删、查", "读、写、算、验", "取、量、溶、装", "加热、过滤、蒸发"], [0],
         "写化学方程式 → 拆易溶易电离物质 → 删相同离子 → 查原子与电荷守恒。", "离子方程式"),
        ("下列物质在离子方程式中应拆成离子的是",
         ["可溶性盐 NaCl", "弱酸 CH<sub>3</sub>COOH", "沉淀 CaCO<sub>3</sub>", "气体 CO<sub>2</sub>"], [0],
         "强酸、强碱、可溶性盐拆；弱电解质、沉淀、气体、氧化物、单质不拆。", "离子方程式"),
        ("大理石与盐酸反应的离子方程式是",
         ["CaCO<sub>3</sub> + 2H<sup>+</sup> → Ca<sup>2+</sup> + H<sub>2</sub>O + CO<sub>2</sub>↑",
          "CO<sub>3</sub><sup>2−</sup> + 2H<sup>+</sup> → H<sub>2</sub>O + CO<sub>2</sub>↑",
          "CaCO<sub>3</sub> + 2H<sup>+</sup> → Ca<sup>2+</sup> + H<sub>2</sub>CO<sub>3</sub>",
          "Ca<sup>2+</sup> + CO<sub>3</sub><sup>2−</sup> → CaCO<sub>3</sub>↓"], [0],
         "CaCO<sub>3</sub> 难溶，写离子方程式时保留化学式。", "离子方程式"),
        ("硫酸与氢氧化钡反应的离子方程式是",
         ["Ba<sup>2+</sup> + 2OH<sup>−</sup> + 2H<sup>+</sup> + SO<sub>4</sub><sup>2−</sup> → BaSO<sub>4</sub>↓ + 2H<sub>2</sub>O",
          "H<sup>+</sup> + OH<sup>−</sup> → H<sub>2</sub>O",
          "Ba<sup>2+</sup> + SO<sub>4</sub><sup>2−</sup> → BaSO<sub>4</sub>↓",
          "2H<sup>+</sup> + SO<sub>4</sub><sup>2−</sup> → H<sub>2</sub>SO<sub>4</sub>"], [0],
         "既要生成 BaSO<sub>4</sub> 沉淀，又要生成水，两个反应都要写入。", "离子方程式"),
        ("醋酸与氢氧化钠反应的离子方程式是",
         ["CH<sub>3</sub>COOH + OH<sup>−</sup> → CH<sub>3</sub>COO<sup>−</sup> + H<sub>2</sub>O",
          "H<sup>+</sup> + OH<sup>−</sup> → H<sub>2</sub>O",
          "CH<sub>3</sub>COOH + Na<sup>+</sup> → CH<sub>3</sub>COONa",
          "CH<sub>3</sub>COO<sup>−</sup> + H<sup>+</sup> → CH<sub>3</sub>COOH"], [0],
         "醋酸是弱酸，保留化学式，不能拆成 H<sup>+</sup>。", "离子方程式"),
        ("CO<sub>2</sub> 少量通入 NaOH 溶液的离子方程式是",
         ["CO<sub>2</sub> + 2OH<sup>−</sup> → CO<sub>3</sub><sup>2−</sup> + H<sub>2</sub>O",
          "CO<sub>2</sub> + OH<sup>−</sup> → HCO<sub>3</sub><sup>−</sup>",
          "CO<sub>2</sub> + H<sub>2</sub>O → H<sub>2</sub>CO<sub>3</sub>",
          "CO<sub>3</sub><sup>2−</sup> + H<sup>+</sup> → HCO<sub>3</sub><sup>−</sup>"], [0],
         "过量时生成 HCO<sub>3</sub><sup>−</sup>：CO<sub>2</sub> + OH<sup>−</sup> → HCO<sub>3</sub><sup>−</sup>。", "少量与过量"),
        ("下列离子组中，不能大量共存的是",
         ["Ba<sup>2+</sup> 与 SO<sub>4</sub><sup>2−</sup>", "H<sup>+</sup> 与 CO<sub>3</sub><sup>2−</sup>",
          "Fe<sup>3+</sup> 与 I<sup>−</sup>", "Na<sup>+</sup> 与 Cl<sup>−</sup>"], [0, 1, 2],
         "前三组分别生成沉淀、气体（弱电解质）与发生氧化还原；Na<sup>+</sup> 与 Cl<sup>−</sup> 可以共存。", "离子共存"),
        ("无色溶液中，一定不能大量存在的离子是",
         ["Cu<sup>2+</sup>", "Na<sup>+</sup>", "Cl<sup>−</sup>", "SO<sub>4</sub><sup>2−</sup>"], [0],
         "Cu<sup>2+</sup> 显蓝色；Fe<sup>3+</sup> 显黄色、Fe<sup>2+</sup> 浅绿色、MnO<sub>4</sub><sup>−</sup> 紫色。", "离子共存"),
        ("某溶液 pH = 1，下列离子中不能大量存在的是",
         ["OH<sup>−</sup>", "Na<sup>+</sup>", "Cl<sup>−</sup>", "NO<sub>3</sub><sup>−</sup>"], [0],
         "强酸性条件下 OH<sup>−</sup> 被中和，CO<sub>3</sub><sup>2−</sup>、HCO<sub>3</sub><sup>−</sup> 也不能大量存在。", "离子共存"),
        ("NaHSO<sub>4</sub> 在水溶液中的电离方程式是",
         ["NaHSO<sub>4</sub> → Na<sup>+</sup> + H<sup>+</sup> + SO<sub>4</sub><sup>2−</sup>",
          "NaHSO<sub>4</sub> → Na<sup>+</sup> + HSO<sub>4</sub><sup>−</sup>",
          "NaHSO<sub>4</sub> ⇌ Na<sup>+</sup> + HSO<sub>4</sub><sup>−</sup>",
          "NaHSO<sub>4</sub> → Na<sup>+</sup> + OH<sup>−</sup> + SO<sub>3</sub>"], [0],
         "水溶液中完全电离；熔融时电离为 Na<sup>+</sup> + HSO<sub>4</sub><sup>−</sup>。", "电离方程式"),
    ],
    "concepts/metals-alloys.html": [
        ("金属的通性不包括",
         ["常温下都是固体", "有金属光泽", "导电、导热", "有延展性"], [0],
         "汞常温下是液体，其余金属常温下多为固体。", "金属通性"),
        ("金属键是",
         ["金属阳离子与自由电子之间的强烈相互作用", "阴、阳离子之间的静电作用",
          "原子之间共用电子对", "分子之间的作用力"], [0],
         "自由电子定向移动 → 导电；碰撞传能 → 导热；原子层间滑动 → 延展性。", "金属键"),
        ("合金是",
         ["由两种或两种以上的金属（或金属与非金属）熔合而成的具有金属特性的物质",
          "两种金属形成的化合物", "纯净物", "金属与非金属形成的盐"], [0],
         "合金是混合物，没有固定熔点。", "合金"),
        ("合金的熔点、硬度与成分金属相比",
         ["熔点一般更低，硬度一般更大", "熔点更高，硬度更小",
          "熔点、硬度都更高", "熔点、硬度都更低"], [0],
         "原子排列改变，层间滑动受阻，硬度增大；熔点一般降低。", "合金"),
        ("生铁的含碳量约为",
         ["2%～4.3%", "0.03%～2%", "小于 0.03%", "10%～20%"], [0],
         "钢的含碳量为 0.03%～2%，又分碳素钢与合金钢。", "铁合金"),
        ("下列关于合金的说法正确的是",
         ["合金是混合物，没有固定熔点", "合金是化合物，有固定熔点",
          "合金一定只含金属元素", "合金的硬度一定小于成分金属"], [0],
         "合金由两种或两种以上金属（或金属与非金属）熔合而成，属于混合物。", "合金"),
        ("铝与氢氧化钠溶液反应，生成的气体是",
         ["H<sub>2</sub>", "O<sub>2</sub>", "CO<sub>2</sub>", "Cl<sub>2</sub>"], [0],
         "2Al + 2NaOH + 6H<sub>2</sub>O → 2Na[Al(OH)<sub>4</sub>] + 3H<sub>2</sub>↑。", "铝的两性"),
        ("常温下，铝制容器可用来盛装浓硝酸，原因是",
         ["铝表面生成致密氧化膜发生钝化", "铝不与硝酸反应",
          "硝酸不挥发", "铝的密度小"], [0],
         "常温下浓硝酸、浓硫酸使铝表面生成致密氧化膜，阻止反应继续。", "铝的钝化"),
        ("铝热反应常用于",
         ["焊接钢轨、冶炼难熔金属", "实验室制氧气", "检验二氧化碳", "软化硬水"], [0],
         "2Al + Fe<sub>2</sub>O<sub>3</sub> → Al<sub>2</sub>O<sub>3</sub> + 2Fe（高温）。", "铝热反应"),
        ("Al<sub>2</sub>O<sub>3</sub> 属于",
         ["两性氧化物", "碱性氧化物", "酸性氧化物", "单质"], [0],
         "既能与强酸反应，又能与强碱溶液反应生成四羟基合铝酸盐。", "两性"),
        ("实验室制备 Al(OH)<sub>3</sub> 时，应选用",
         ["铝盐溶液加氨水", "铝盐溶液加过量 NaOH", "铝与热水", "Al<sub>2</sub>O<sub>3</sub> 加水"], [0],
         "过量强碱会把 Al(OH)<sub>3</sub> 溶解，因此用氨水。", "两性"),
        ("Al(OH)<sub>3</sub> 可作抗酸药，是因为它能",
         ["与胃酸中的 HCl 反应", "与胃酸中的 NaOH 反应",
          "分解放出 O<sub>2</sub>", "中和胃酸并生成氢气"], [0],
         "Al(OH)<sub>3</sub> 是两性氢氧化物，能中和胃酸，且碱性较弱、刺激性小。", "两性"),
        ("Al<sup>3+</sup> 与氨水反应的离子方程式是",
         ["Al<sup>3+</sup> + 3NH<sub>3</sub>·H<sub>2</sub>O → Al(OH)<sub>3</sub>↓ + 3NH<sub>4</sub><sup>+</sup>",
          "Al<sup>3+</sup> + 3OH<sup>−</sup> → Al(OH)<sub>3</sub>↓",
          "Al<sup>3+</sup> + 4NH<sub>3</sub>·H<sub>2</sub>O → [Al(OH)<sub>4</sub>]<sup>−</sup> + 4NH<sub>4</sub><sup>+</sup>",
          "Al<sup>3+</sup> + 3H<sub>2</sub>O → Al(OH)<sub>3</sub>↓ + 3H<sup>+</sup>"], [0],
         "氨水是弱碱，写化学式；Al(OH)<sub>3</sub> 不溶于过量氨水。", "两性"),
        ("储氢合金的典型代表是",
         ["LaNi<sub>5</sub>", "Ti-Ni 形状记忆合金", "生铁", "铝合金"], [0],
         "LaNi<sub>5</sub> 能大量、可逆地吸收和释放氢气，用于储氢材料与氢燃料汽车。", "新型合金"),
        ("铝在空气中比较稳定，原因是",
         ["表面生成致密的氧化膜", "铝不活泼", "铝不与氧气反应", "铝的熔点高"], [0],
         "铝很活泼，但表面致密氧化膜阻止内部继续被氧化。", "易错点"),
    ],
})

CURATED.update({
    "concepts/periodic-law.html": [
        ("元素周期律的内容是",
         ["元素的性质随原子序数递增呈周期性变化", "元素的性质随相对原子质量递增呈周期性变化",
          "元素的性质完全相同", "元素的性质随中子数递增而变化"], [0],
         "现代周期律的排列依据是原子序数，不是相对原子质量。", "周期律"),
        ("元素周期律的本质是",
         ["核外电子排布随原子序数递增发生周期性重复", "相对原子质量周期性变化",
          "中子数周期性变化", "元素颜色周期性变化"], [0],
         "最外层电子数周期性变化，元素性质随之周期性变化。", "周期律"),
        ("现代元素周期表的排列依据是",
         ["原子序数（核电荷数）", "相对原子质量", "中子数", "最外层电子数"], [0],
         "门捷列夫时代按原子量排列；1913 年莫塞莱证明决定位置的是质子数。", "周期表结构"),
        ("前三周期（短周期）分别含有的元素种数是",
         ["2、8、8", "8、8、8", "2、8、18", "8、18、18"], [0],
         "后四个长周期分别为 18、18、32、32 种。", "周期表结构"),
        ("同周期元素从左到右，原子半径的变化是",
         ["逐渐减小", "逐渐增大", "先增大后减小", "不变"], [0],
         "电子层数相同，核电荷数增大，对电子的吸引增强，半径减小。", "递变规律"),
        ("同主族元素从上到下，原子半径的变化是",
         ["逐渐增大", "逐渐减小", "不变", "先减小后增大"], [0],
         "电子层数依次增多，原子半径逐渐增大。", "递变规律"),
        ("同周期元素从左到右，金属性与非金属性的变化是",
         ["金属性减弱，非金属性增强", "金属性增强，非金属性减弱",
          "两者都增强", "两者都减弱"], [0],
         "口诀：同周期「右高左低」，非金属性向右增强。", "递变规律"),
        ("同主族元素从上到下，金属性的变化是",
         ["逐渐增强", "逐渐减弱", "不变", "先增强后减弱"], [0],
         "口诀：同主族「下强上弱」，金属性向下增强。", "递变规律"),
        ("主族元素的最高正价一般等于",
         ["族序数", "周期序数", "最外层电子数的一半", "质子数"], [0],
         "O、F 例外：F 无正价，O 通常不显 +6 价。", "递变规律"),
        ("同周期元素从左到右，最高价氧化物对应水化物的酸碱性变化是",
         ["碱性减弱，酸性增强", "碱性增强，酸性减弱", "都增强", "都减弱"], [0],
         "金属性减弱、非金属性增强，因此碱性减弱、酸性增强。", "递变规律"),
        ("同主族元素从上到下，气态氢化物的稳定性变化是",
         ["逐渐减弱", "逐渐增强", "不变", "先增强后减弱"], [0],
         "非金属性依次减弱，气态氢化物稳定性依次减弱。", "递变规律"),
        ("判断金属性强弱的依据包括",
         ["单质与水或酸反应置换出氢气的难易", "最高价氧化物对应水化物的碱性强弱",
          "金属之间的置换反应", "气态氢化物的稳定性"], [0, 1, 2],
         "气态氢化物的稳定性用于判断非金属性，不能用来判断金属性。", "强弱判断"),
        ("半导体材料多位于周期表的",
         ["金属与非金属交界处", "左上角", "右上角", "最下方"], [0],
         "如 Si、Ge，位于金属与非金属分界线附近。", "周期律应用"),
        ("门捷列夫预言的「类铝」后来被发现为",
         ["镓（Ga）", "锗（Ge）", "钪（Sc）", "铟（In）"], [0],
         "1875 年布瓦博德朗发现镓；1886 年温克勒发现锗，对应「类硅」。", "周期律应用"),
        ("比较元素非金属性强弱时，应比较最高价含氧酸的酸性，例如应选",
         ["HClO<sub>4</sub>", "HClO", "HCl", "NaClO"], [0],
         "HClO 不是最高价含氧酸，不能用于比较非金属性强弱。", "易错点"),
        ("碲（52 号）排在碘（53 号）之前，说明",
         ["周期表按核电荷数（质子数）排列", "周期表按相对原子质量排列",
          "碲的原子量小于碘", "碘的金属性更强"], [0],
         "按原子量碲应排在碘之后，但核电荷数 52 &lt; 53，因此碲在前。", "周期表历史"),
    ],
    "concepts/chemical-energy.html": [
        ("下列反应属于放热反应的是",
         ["燃烧反应", "酸碱中和反应", "金属与酸的反应",
          "Ba(OH)<sub>2</sub>·8H<sub>2</sub>O 与 NH<sub>4</sub>Cl 的反应"], [0, 1, 2],
         "大多数化合反应、铝热反应也放热；Ba(OH)<sub>2</sub>·8H<sub>2</sub>O 与 NH<sub>4</sub>Cl 是吸热反应。", "吸热与放热"),
        ("下列反应属于吸热反应的是",
         ["C + CO<sub>2</sub> → 2CO（高温）", "盐酸与 NaOH 中和",
          "氢气燃烧", "铝热反应"], [0],
         "大多数分解反应也是吸热反应，如 CaCO<sub>3</sub> 分解。", "吸热与放热"),
        ("化学反应中能量变化的本质是",
         ["键的断裂与形成", "物质的状态改变", "分子间作用力变化", "催化剂的使用"], [0],
         "断键吸收能量，成键放出能量。", "能量本质"),
        ("当断键吸收的总能量小于成键放出的总能量时，反应",
         ["放热", "吸热", "不吸热也不放热", "无法判断"], [0],
         "成键放出的能量更多，多余部分以热的形式放出。", "能量本质"),
        ("需要加热才能发生的反应",
         ["不一定是吸热反应", "一定是吸热反应", "一定是放热反应", "一定不是化学反应"], [0],
         "煤燃烧需要点燃，但它是放热反应；加热只是引发条件。", "易错点"),
        ("书写热化学方程式时，必须注明",
         ["物质的聚集状态", "反应容器的形状", "催化剂的颜色", "溶液的体积"], [0],
         "状态不同，能量不同，因此要注明 s、l、g。", "热化学方程式"),
        ("热化学方程式中 ΔH 为负值表示",
         ["放热反应", "吸热反应", "反应不需要加热", "反应速率很快"], [0],
         "放热为负，吸热为正，单位是 kJ/mol。", "热化学方程式"),
        ("热化学方程式中化学计量数改变时",
         ["ΔH 按比例改变", "ΔH 不变", "ΔH 变号", "ΔH 变为 0"], [0],
         "方程式逆向书写时 ΔH 还要变号。", "热化学方程式"),
        ("构成原电池的条件包括",
         ["两个活泼性不同的电极", "电解质溶液", "形成闭合回路", "能自发进行的氧化还原反应"],
         [0, 1, 2, 3],
         "四个条件缺一不可。", "原电池"),
        ("原电池中，负极发生的反应是",
         ["氧化反应", "还原反应", "中和反应", "分解反应"], [0],
         "较活泼的金属作负极，失去电子，发生氧化反应。", "原电池"),
        ("原电池工作时，电子移动的方向是",
         ["由负极经导线流向正极", "由正极经导线流向负极",
          "由负极经溶液流向正极", "由正极经溶液流向负极"], [0],
         "电流方向与电子相反；溶液中靠离子定向移动导电。", "原电池"),
        ("原电池溶液中，阳离子移向",
         ["正极", "负极", "不移动", "两极都可能"], [0],
         "阳离子移向正极、阴离子移向负极，形成内电路。", "原电池"),
        ("锌铜原电池（稀硫酸）中，正极反应式是",
         ["2H<sup>+</sup> + 2e<sup>−</sup> → H<sub>2</sub>↑",
          "Zn − 2e<sup>−</sup> → Zn<sup>2+</sup>",
          "O<sub>2</sub> + 4e<sup>−</sup> + 4H<sup>+</sup> → 2H<sub>2</sub>O",
          "Cu − 2e<sup>−</sup> → Cu<sup>2+</sup>"], [0],
         "负极：Zn − 2e<sup>−</sup> → Zn<sup>2+</sup>；正极：2H<sup>+</sup> + 2e<sup>−</sup> → H<sub>2</sub>↑。", "原电池"),
        ("氢氧燃料电池中，通入氢气的电极是",
         ["负极", "正极", "阴极", "无法确定"], [0],
         "氢气被氧化，作负极；氧气作正极，产物只有水。", "化学电源"),
        ("锂离子电池相比传统电池的突出特点是",
         ["能量密度高、无记忆效应", "一次性使用", "必须加水", "产物只有水"], [0],
         "Li<sup>+</sup> 在正负极之间嵌入与脱嵌，不发生剧烈氧化还原。", "化学电源"),
        ("提高燃料燃烧效率的措施是",
         ["增大燃料与空气的接触面积，通入适量空气", "减少空气通入量",
          "降低燃料温度", "把燃料压实成块"], [0],
         "煤粉、喷雾可增大接触面积，使燃料充分燃烧，减少 CO 与碳粒排放。", "能源利用"),
    ],
})

CURATED.update({
    "topics/astrochemistry.html": [
        ("氦元素最早是在",
         ["太阳光谱中发现的", "地球大气中发现的", "陨石中发现的", "海水中发现的"], [0],
         "1868 年在太阳光谱中发现，名字取自太阳，二十多年后才在地球上找到。", "光谱"),
        ("氢原子的 21 cm 谱线由",
         ["电子自旋翻转产生", "原子核裂变产生", "分子振动产生", "电子跃迁到基态产生"], [0],
         "21 cm 谱线是射电天文观测星际氢云的主要手段。", "光谱"),
        ("按质量计，宇宙中含量最多的两种元素是",
         ["氢和氦", "氧和碳", "氢和氧", "铁和镍"], [0],
         "约 74% 氢、24% 氦，其余所有元素合计约 2%。", "元素丰度"),
        ("太初核合成主要造出的元素是",
         ["氢、氦和极少量锂", "铁和镍", "金和铀", "碳和氧"], [0],
         "大爆炸后几分钟只来得及造出氢、氦和极少量锂。", "元素丰度"),
        ("恒星核聚变的终点附近最稳定的核是",
         ["铁核（<sup>56</sup>Fe）", "氦核", "碳核", "铀核"], [0],
         "铁附近有明显的元素丰度峰；铁以前聚变放能，铁以后聚变吸能。", "核合成"),
        ("恒星靠聚变「燃烧」到铁后，会",
         ["核心坍缩并可能发生超新星爆发", "继续聚变生成金", "变成行星", "停止发光但保持稳定"], [0],
         "铁以后聚变吸能，恒星失去能量来源，核心坍缩、超新星爆发。", "核合成"),
        ("s 过程（慢中子俘获）主要发生在",
         ["老年恒星（AGB 星）内部", "中子星并合时", "地球大气中", "实验室加速器中"], [0],
         "生成锶、钡、铅等元素。", "重元素来源"),
        ("r 过程（快中子俘获）可以生成",
         ["金、铂、铀等重元素", "氢和氦", "锂和铍", "碳和氧"], [0],
         "需要极高的中子通量，主要场所是中子星并合与部分超新星。", "重元素来源"),
        ("2017 年 GW170817 事件的观测为哪一过程提供了直接证据",
         ["r 过程", "s 过程", "氢燃烧", "碳燃烧"], [0],
         "光谱显示抛射物中合成了大量铂、金一类重元素。", "重元素来源"),
        ("金星大气的主要成分及导致高温的原因是",
         ["CO<sub>2</sub> 为主，温室效应强", "O<sub>2</sub> 为主，臭氧层厚",
          "N<sub>2</sub> 为主，气压低", "H<sub>2</sub> 为主，燃烧放热"], [0],
         "金星大气还含硫酸云，温室效应使地表约 460 ℃。", "行星大气"),
        ("地球大气的臭氧层主要作用是",
         ["吸收紫外线，保护地表生命", "吸收二氧化碳", "提供氧气", "反射可见光"], [0],
         "臭氧层也是光化学平衡的典型案例。", "行星大气"),
        ("碳质球粒陨石中可能含有",
         ["有机分子与氨基酸", "大量游离金", "液态水海洋", "纯硅单晶"], [0],
         "碳质球粒陨石是研究生命原料来源的重要样本。", "陨石"),
        ("天体的光谱能同时提供的信息是",
         ["成分与运动速度", "质量与体积", "温度与年龄", "硬度与密度"], [0],
         "特征谱线判断成分，多普勒频移给出运动速度。", "光谱"),
    ],
    "topics/chemistry-history.html": [
        ("工业合成氨的反应是",
         ["N<sub>2</sub> + 3H<sub>2</sub> ⇌ 2NH<sub>3</sub>", "N<sub>2</sub> + O<sub>2</sub> → 2NO",
          "2NH<sub>3</sub> → N<sub>2</sub> + 3H<sub>2</sub>", "NH<sub>3</sub> + HCl → NH<sub>4</sub>Cl"], [0],
         "1909 年哈伯在实验室实现，1913 年博施建成第一座合成氨工厂。", "合成氨"),
        ("合成氨工业的常见条件是",
         ["铁触媒、400～500 ℃、10～30 MPa", "铂触媒、常温常压",
          "浓硫酸催化、100 ℃", "电解、常压"], [0],
         "同时及时分离出氨并循环利用未反应气体。", "合成氨"),
        ("合成氨反应的特点是",
         ["放热、气体体积减小、可逆", "吸热、体积增大、不可逆",
          "放热、体积增大、不可逆", "吸热、体积减小、可逆"], [0],
         "N<sub>2</sub> + 3H<sub>2</sub> ⇌ 2NH<sub>3</sub>，正反应放热且气体分子数减少。", "合成氨"),
        ("侯德榜联合制碱法相比索尔维法的主要改进是",
         ["把制碱与合成氨联合，副产氯化铵作氮肥", "不再使用食盐",
          "不需要二氧化碳", "直接电解食盐水制纯碱"], [0],
         "1943 年实现，食盐利用率大幅提高，中国纯碱由进口转为出口。", "制碱"),
        ("索尔维制碱法中，先得到的中间产物是",
         ["NaHCO<sub>3</sub>", "NaOH", "CaO", "Na<sub>2</sub>SO<sub>4</sub>"], [0],
         "NaCl + NH<sub>3</sub> + CO<sub>2</sub> + H<sub>2</sub>O → NaHCO<sub>3</sub>↓ + NH<sub>4</sub>Cl，再煅烧得纯碱。", "制碱"),
        ("青霉素属于哪一类抗生素",
         ["β-内酰胺类", "四环素类", "氨基糖苷类", "大环内酯类"], [0],
         "青霉素通过抑制细菌细胞壁合成起效。", "青霉素"),
        ("青霉素对人体毒性较低，主要原因是",
         ["它抑制细菌细胞壁合成，而人体细胞没有细胞壁", "它不能进入人体细胞",
          "人体能迅速分解青霉素", "它只作用于病毒"], [0],
         "细菌有细胞壁，人体细胞没有，因此对人毒性低。", "青霉素"),
        ("1938 年发现铀核裂变的科学家是",
         ["哈恩与斯特拉斯曼", "居里夫妇", "门捷列夫", "拉瓦锡"], [0],
         "<sup>235</sup>U 吸收中子后分裂成两个中等质量核，同时放出 2～3 个中子。", "核裂变"),
        ("<sup>235</sup>U 吸收中子裂变时，通常放出",
         ["2～3 个中子", "1 个质子", "1 个电子", "1 个 α 粒子"], [0],
         "放出的中子可继续引发裂变，这是链式反应的基础。", "核裂变"),
        ("链式反应能够自持的关键是",
         ["中子增殖数大于损失数（达到临界质量）", "温度足够低", "压强足够大", "有催化剂"], [0],
         "临界质量是链式反应自持的条件。", "核裂变"),
        ("1 kg <sup>235</sup>U 完全裂变释放的能量约相当于",
         ["2700 吨标准煤", "27 吨标准煤", "270 吨标准煤", "27000 吨标准煤"], [0],
         "核能能量密度远高于化石燃料。", "核裂变"),
        ("1831 年接触法制硫酸的专利获得者是",
         ["Peregrine Phillips", "索尔维", "哈伯", "侯德榜"], [0],
         "接触法用铂催化 SO<sub>2</sub> 氧化为 SO<sub>3</sub>。", "硫酸工业"),
        ("接触法制硫酸时，吸收 SO<sub>3</sub> 采用",
         ["98.3% 浓硫酸", "水", "稀硫酸", "NaOH 溶液"], [0],
         "用水直接吸收会形成酸雾，吸收效率低；用浓硫酸吸收成发烟硫酸再稀释。", "硫酸工业"),
        ("青铜是",
         ["铜锡合金", "铜锌合金", "铁碳合金", "铝铜合金"], [0],
         "Cu-Sn 合金比纯铜硬度大、熔点低，公元前 3000 年进入青铜时代。", "材料史"),
        ("《寂静的春天》推动环保立法，书中关注的问题是",
         ["DDT 富集与生态危害", "酸雨", "臭氧空洞", "温室效应"], [0],
         "1962 年出版，揭示 DDT 在食物链中的富集与生态危害。", "环保史"),
    ],
})

CURATED.update({
    "topics/chemistry-in-archaeology.html": [
        ("碳-14 的半衰期约为",
         ["5730 年", "573 年", "57300 年", "45 亿年"], [0],
         "死亡后碳-14 按半衰期 5730 年不断减少，测剩余比例即可反推死亡时间。", "碳-14 定年"),
        ("碳-14 定年适用的时间范围约为",
         ["5 万年以内", "500 年以内", "100 万年以内", "10 亿年以内"], [0],
         "超过 5 万年误差过大。", "碳-14 定年"),
        ("碳-14 的产生方式是",
         ["宇宙射线产生的中子与氮-14 反应", "铀-238 衰变", "钾-40 衰变", "碳-12 俘获质子"], [0],
         "碳-14 随 CO<sub>2</sub> 进入植物，再进入动物与人。", "碳-14 定年"),
        ("生物死亡后，体内的碳-14",
         ["按半衰期不断减少", "保持不变", "不断增加", "立即消失"], [0],
         "活着时与外界交换碳，比例与大气一致；死亡后交换停止。", "碳-14 定年"),
        ("钾-氩法适用的对象和范围是",
         ["火山岩，百万年级", "骨骼，几百年", "纸张，几千年", "陶器，几十万年"], [0],
         "<sup>40</sup>K 衰变为 <sup>40</sup>Ar，半衰期约 12.5 亿年。", "其他定年方法"),
        ("铀-铅法常用于测定",
         ["锆石等含铀矿物的年龄", "陶器的烧制年代", "青铜器的铸造年代", "纸张的生产年代"], [0],
         "<sup>238</sup>U 衰变为 <sup>206</sup>Pb，半衰期约 45 亿年。", "其他定年方法"),
        ("热释光法特别适合测定",
         ["陶器、砖瓦的烧制年代", "金属器的冶炼年代", "骨骼的死亡年代", "海水的年龄"], [0],
         "陶器烧制时「清零」，之后受周围辐射累积能量，加热时以光的形式释放。", "其他定年方法"),
        ("测定青铜器中铅同位素比值，可以用来",
         ["判断矿料来源，复原贸易网络", "确定青铜器的硬度",
          "测定青铜器的密度", "判断青铜器的熔点"], [0],
         "不同矿区的铅同位素组成不同。", "溯源"),
        ("人骨与牙齿中的锶同位素可用于判断",
         ["个体是否为外来移民", "个体的死亡年龄", "个体的性别", "个体的身高"], [0],
         "锶同位素与当地地质相关。", "溯源"),
        ("青铜病的主要成分是",
         ["碱式氯化铜", "氧化铜", "硫酸铜", "碳酸铜"], [0],
         "氯化亚铜遇水和氧气生成粉状锈，会不断向内部蔓延。", "文物保护"),
        ("保护青铜器时常用的缓蚀剂是",
         ["苯并三唑（BTA）", "稀盐酸", "氢氧化钠", "高锰酸钾"], [0],
         "处理时还需除氯，常用浸泡或电解还原。", "文物保护"),
        ("老纸张脱酸常使用",
         ["氢氧化钙或碳酸氢钙溶液", "浓硫酸", "盐酸", "氯化钠溶液"], [0],
         "中和纸张中积累的酸性物质，延长寿命。", "文物保护"),
        ("兵马俑彩绘加固常使用的保湿材料是",
         ["PEG", "酒精", "汽油", "液氨"], [0],
         "配合纳米氢氧化钙把颜料层「粘」回原位。", "文物保护"),
        ("文物修复强调「最小干预」，其含义是",
         ["保留历史信息优先于外观漂亮", "尽可能把文物修复得像新的一样",
          "只修复最值钱的部分", "全部用现代材料替换"], [0],
         "机械、化学方法都要最小干预，保留历史信息。", "文物保护"),
        ("碳-14 定年不能直接用于",
         ["石器和金属器本身", "木炭", "骨骼", "丝织品"], [0],
         "碳-14 只能测含碳样品，石器和金属器需借助共存物。", "局限"),
    ],
    "topics/kitchen-chemistry.html": [
        ("小苏打的主要成分是",
         ["碳酸氢钠", "碳酸钠", "氯化钠", "氢氧化钠"], [0],
         "小苏打是碳酸氢钠，化学式 NaHCO<sub>3</sub>。", "厨房物质"),
        ("纯碱（苏打）的主要成分是",
         ["碳酸钠", "碳酸氢钠", "醋酸", "乙醇"], [0],
         "纯碱是碳酸钠，化学式 Na<sub>2</sub>CO<sub>3</sub>。", "厨房物质"),
        ("食醋的主要酸性成分是",
         ["醋酸（乙酸）", "乙醇", "蔗糖", "碳酸"], [0],
         "食醋的主要酸性成分是醋酸，化学式 CH<sub>3</sub>COOH。", "厨房物质"),
        ("白糖的主要成分是",
         ["蔗糖", "葡萄糖", "麦芽糖", "淀粉"], [0],
         "蔗糖化学式 C<sub>12</sub>H<sub>22</sub>O<sub>11</sub>。", "厨房物质"),
        ("明矾的化学式是",
         ["KAl(SO<sub>4</sub>)<sub>2</sub>·12H<sub>2</sub>O", "Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub>",
          "K<sub>2</sub>SO<sub>4</sub>", "AlCl<sub>3</sub>"], [0],
         "明矾是十二水合硫酸铝钾。", "厨房物质"),
        ("小苏打受热分解的产物是",
         ["Na<sub>2</sub>CO<sub>3</sub>、H<sub>2</sub>O 和 CO<sub>2</sub>",
          "Na<sub>2</sub>O 和 CO<sub>2</sub>", "NaOH 和 CO<sub>2</sub>",
          "NaCl 和 H<sub>2</sub>O"], [0],
         "2NaHCO<sub>3</sub> —Δ→ Na<sub>2</sub>CO<sub>3</sub> + H<sub>2</sub>O + CO<sub>2</sub>↑，气体让面团膨松。", "发面"),
        ("发面时小苏打与面团中的酸反应，产生使面团膨松的气体是",
         ["CO<sub>2</sub>", "O<sub>2</sub>", "H<sub>2</sub>", "NH<sub>3</sub>"], [0],
         "NaHCO<sub>3</sub> + CH<sub>3</sub>COOH → CH<sub>3</sub>COONa + H<sub>2</sub>O + CO<sub>2</sub>↑。", "发面"),
        ("与碳酸氢钠相比，碳酸钠的碱性",
         ["更强", "更弱", "相同", "无法比较"], [0],
         "纯碱碱性更强，常用于中和老面的酸味；用量过多会使馒头带碱味、发黄。", "发面"),
        ("水垢的主要成分是",
         ["CaCO<sub>3</sub> 与 Mg(OH)<sub>2</sub>", "NaCl 与 KCl",
          "CaO 与 MgO", "Na<sub>2</sub>CO<sub>3</sub> 与 NaHCO<sub>3</sub>"], [0],
         "水垢的主要成分是碳酸钙与氢氧化镁，都能被醋酸溶解。", "除垢"),
        ("用食醋除水垢，利用的是醋酸能与",
         ["碳酸钙、氢氧化镁反应", "氯化钠反应", "蔗糖反应", "乙醇反应"], [0],
         "CaCO<sub>3</sub> + 2CH<sub>3</sub>COOH → (CH<sub>3</sub>COO)<sub>2</sub>Ca + H<sub>2</sub>O + CO<sub>2</sub>↑。", "除垢"),
        ("食醋能去腥，是因为腥味物质（胺类）与醋酸反应",
         ["生成盐，挥发性降低", "生成气体逸出", "被氧化为二氧化碳", "发生酯化反应"], [0],
         "胺类与醋酸成盐后挥发性降低，腥味减弱。", "去腥"),
        ("煎蛋时蛋白质凝固、颜色变白，属于",
         ["蛋白质变性", "蛋白质水解", "焦糖化反应", "美拉德反应"], [0],
         "加热使蛋白质空间结构被破坏而凝固，并非「营养被破坏」。", "加热变化"),
        ("蔗糖加热到 160 ℃ 以上颜色由白转黄褐并产生焦香，这一过程是",
         ["焦糖化", "美拉德反应", "蛋白质变性", "油脂氧化"], [0],
         "蔗糖分解、聚合，颜色由白转黄褐，产生焦香。", "加热变化"),
        ("烤面包、煎牛排产生香味的反应主要是",
         ["美拉德反应", "焦糖化反应", "皂化反应", "中和反应"], [0],
         "氨基酸与还原糖在加热时反应，生成褐色物质与香气。", "加热变化"),
        ("味精在 120 ℃ 以上部分失水生成焦谷氨酸钠，其影响是",
         ["鲜味下降，并非有毒", "产生剧毒物质", "完全失去营养价值", "变成食盐"], [0],
         "出锅前放味精更鲜；「高温有毒」是常见误区。", "常见误区"),
        ("反复使用的炸油不宜食用，主要原因是",
         ["油脂氧化、聚合产生醛酮等物质", "油脂完全挥发", "油脂变成蛋白质", "油脂中的水增多"], [0],
         "长时间高温加热，油脂氧化、聚合，产生醛酮等物质。", "加热变化"),
    ],
})

CURATED.update({
    "topics/lab-operations.html": [
        ("实验室药品取用的「三不原则」是",
         ["不能用手接触药品，不要把鼻孔凑到容器口直接闻气味，不准尝任何药品的味道",
          "可以用手取用固体药品", "可以品尝无毒药品的味道", "可以把鼻孔凑到瓶口闻气味"], [0],
         "未知或有毒气体禁止嗅闻，不可将鼻孔凑到容器口。", "药品取用"),
        ("未指明用量时，液体药品一般取",
         ["1～2 mL", "5～10 mL", "20 mL", "半试管"], [0],
         "固体只需盖满试管底部。", "药品取用"),
        ("实验剩余药品的处理方法是",
         ["放入指定容器，不放回原瓶、不随意丢弃、不带出实验室",
          "倒回原试剂瓶", "直接倒入下水道", "带回家继续使用"], [0],
         "剩余药品要放入指定容器。", "药品取用"),
        ("把块状固体装入试管时，正确的操作是",
         ["一横二放三慢竖", "一斜二送三直立", "直接投入", "用玻璃棒推到管底"], [0],
         "防止块状固体打破试管底。", "药品取用"),
        ("把粉末状固体装入试管时，正确的操作是",
         ["一斜二送三直立", "一横二放三慢竖", "直接倒入", "用镊子夹取"], [0],
         "用药匙或纸槽，让药品落入试管底部。", "药品取用"),
        ("倾倒液体时，正确的操作是",
         ["瓶塞倒放，标签向着手心，瓶口紧靠试管口", "瓶塞正放，标签朝外",
          "试管口远离瓶口", "用手扶住瓶塞"], [0],
         "瓶塞倒放防止污染，标签向手心防止腐蚀。", "药品取用"),
        ("用量筒量取液体时，仰视读数会导致读数",
         ["偏小", "偏大", "不变", "先大后小"], [0],
         "视线应与凹液面最低处相平；俯视读数偏大。", "量取"),
        ("使用胶头滴管滴加液体时，正确的做法是",
         ["垂直悬空滴加，不伸入试管、不接触内壁", "伸入试管内滴加",
          "接触试管内壁滴加", "倒持滴管"], [0],
         "滴瓶上的滴管用完不放洗。", "药品取用"),
        ("酒精灯加热应使用",
         ["外焰", "内焰", "焰心", "灯芯"], [0],
         "外焰温度最高。", "加热"),
        ("酒精灯中酒精的量不应超过容积的",
         ["2/3", "1/3", "1/2", "4/5"], [0],
         "不可用一只灯点燃另一只，应用灯帽盖灭，不可吹灭。", "加热"),
        ("给试管中的液体加热时，液体体积不应超过试管容积的",
         ["1/3", "1/2", "2/3", "3/4"], [0],
         "先预热再集中加热，管口不对着人。", "加热"),
        ("加热试管中的固体时，试管口应",
         ["略向下倾斜", "略向上倾斜", "垂直向上", "水平放置"], [0],
         "防止冷凝水回流使试管炸裂。", "加热"),
        ("下列仪器中，用酒精灯加热时通常需要垫陶土网的是",
         ["烧杯", "蒸发皿", "坩埚", "试管"], [0],
         "蒸发皿、坩埚可直接加热。", "加热"),
        ("过滤操作中的「一贴二低三靠」，「一贴」指的是",
         ["滤纸紧贴漏斗内壁", "烧杯紧靠玻璃棒",
          "漏斗紧靠烧杯内壁", "玻璃棒紧靠滤纸"], [0],
         "二低：滤纸边缘低于漏斗口、液面低于滤纸边缘；三靠：烧杯口靠玻璃棒、玻璃棒靠三层滤纸、漏斗下端靠烧杯内壁。", "过滤与蒸发"),
        ("蒸发操作中，出现较多固体时应",
         ["停止加热，用余热蒸干", "继续大火加热至完全干燥",
          "立即加入冷水", "把蒸发皿取下冷却后继续加热"], [0],
         "蒸发皿中液体不超过容积的 2/3，加热时用玻璃棒不断搅拌。", "过滤与蒸发"),
        ("蒸馏时，温度计水银球应放在",
         ["蒸馏烧瓶支管口处", "液面以下", "烧瓶底部", "冷凝管中"], [0],
         "用于测量蒸气温度；冷凝水下进上出，加碎瓷片防暴沸。", "蒸馏与分液"),
        ("分液时，下层液体和上层液体的放出方式是",
         ["下层从下口放出，上层从上口倒出", "都从下口放出",
          "都从上口倒出", "上层从下口放出，下层从上口倒出"], [0],
         "分液漏斗使用前要检漏，放液时保持气压平衡。", "蒸馏与分液"),
        ("检查装置气密性的微热法是",
         ["把导管一端浸入水中，双手捂热容器，导管口有气泡冒出，松手后形成一段水柱",
          "向容器中加水观察是否漏水", "用嘴向容器中吹气", "加热容器观察是否炸裂"], [0],
         "带长颈漏斗的装置可用液差法。", "气密性"),
        ("用 pH 试纸测定溶液 pH 时，正确的操作是",
         ["用玻璃棒蘸取待测液点在试纸中部，再与标准比色卡对照",
          "把试纸直接伸入溶液", "先用水润湿试纸再蘸取溶液", "把溶液倒在试纸上"], [0],
         "测溶液 pH 时试纸不能润湿；测气体时才先润湿。", "试纸使用"),
        ("浓酸沾到皮肤上，正确的处理方法是",
         ["立即用大量流动清水持续冲洗，边冲洗边脱去受污染衣物，同时呼救并紧急就医，不自行中和",
          "立即涂浓碱中和", "用毛巾擦干", "用酒精清洗"], [0],
         "酸碱中和可能放热，加重损伤。应立即持续冲洗并紧急就医。", "安全处理"),
        ("浓碱沾到皮肤上，正确的处理方法是",
         ["立即用大量流动清水持续冲洗，边冲洗边脱去受污染衣物，同时呼救并紧急就医，不自行中和", "等待疼痛消失", "仅用纸擦拭", "直接包扎"], [0],
         "酸碱中和可能放热，加重损伤。应立即持续冲洗并紧急就医。", "安全处理"),
        ("少量汞洒落时，应",
         ["远离泄漏区，提醒他人避开并报告教师，由专业人员清理", "用水冲入下水道",
          "用嘴吹散", "直接用手收集"], [0],
         "汞蒸气有毒，不可触碰、扫除、吸尘或冲入下水道。", "安全处理"),
    ],
    "topics/origin-of-gold.html": [
        ("金的原子序数是",
         ["79", "47", "78", "80"], [0],
         "金（Au）原子序数 79，密度 19.3 g/cm³。", "金的性质"),
        ("金能溶于王水，是因为王水具有",
         ["强氧化性并提供配位能力", "强碱性", "强还原性", "强酸性但无氧化性"], [0],
         "硝酸把金氧化，盐酸提供配位能力，二者缺一不可。", "金的化学性质"),
        ("金在自然界中能以单质形式存在，主要因为",
         ["化学性质极不活泼", "熔点很低", "密度很小", "含量很高"], [0],
         "金不与氧气、水以及常见酸、碱反应。", "金的性质"),
        ("普通恒星内部难以通过持续放能的核聚变合成金，主要原因是",
         ["聚变到铁附近不再放能", "恒星温度太低", "恒星中没有中子", "金太轻"], [0],
         "金比铁重得多，需要大量中子被快速俘获。", "金的来源"),
        ("金等重元素主要通过什么过程合成",
         ["r 过程（快中子俘获）", "s 过程（慢中子俘获）", "氢燃烧", "碳燃烧"], [0],
         "需要高中子通量，主要发生在中子星并合与部分超新星中。", "金的来源"),
        ("地球早期熔融分异时，金倾向于",
         ["随铁镍一起下沉进入地核", "富集在地壳表层", "溶于海水", "挥发到大气中"], [0],
         "金是亲铁元素，绝大部分进入地核，人类无法开采。", "地球分异"),
        ("地壳中金的丰度约为",
         ["4 ppb", "4%", "400 ppm", "40%"], [0],
         "每吨岩石约 4 mg；海水中的金浓度更低。", "地球分异"),
        ("砂金形成的主要原因是",
         ["金密度大，岩石风化后在河床富集", "金溶于水后沉淀",
          "细菌制造了金", "河水中的金离子被还原"], [0],
         "砂金只是水流按密度分选的结果。", "金矿类型"),
        ("王水溶解金的化学方程式中，氧化剂是",
         ["HNO<sub>3</sub>", "HCl", "HAuCl<sub>4</sub>", "NO"], [0],
         "Au + HNO<sub>3</sub> + 4HCl → HAuCl<sub>4</sub> + NO↑ + 2H<sub>2</sub>O。", "提金化学"),
        ("氰化提金中，最终用哪种金属置换出金",
         ["锌", "铜", "铁", "铝"], [0],
         "4Au + 8NaCN + O<sub>2</sub> + 2H<sub>2</sub>O → 4Na[Au(CN)<sub>2</sub>] + 4NaOH，再用锌置换。", "提金化学"),
        ("电解精炼可以得到纯度约为",
         ["99.99% 以上的金", "95% 的金", "80% 的金", "50% 的金"], [0],
         "金的化学惰性使它在多数环境中长期不变。", "提纯"),
        ("炼金术不能把铅变成金，根本原因是",
         ["化学变化不能改变原子核", "铅的密度太大", "金的熔点太高", "缺少催化剂"], [0],
         "要把铅变成金只能靠核反应，成本远高于金本身的价值。", "炼金术"),
        ("某些微生物能使金离子还原为单质金颗粒，这说明",
         ["微生物能富集已有的金，但不能创造金元素", "微生物能制造金元素",
          "金可以由细菌大量生产", "金的原子序数会改变"], [0],
         "只是把已有的金富集出来，并不能创造金元素。", "常见疑问"),
        ("地球上的金",
         ["部分来自地球形成后期的陨石轰击与地幔岩浆活动", "全部集中在地壳表层",
          "主要由海水蒸发形成", "由岩石中的铅衰变而来"], [0],
         "可采的金只占地壳的极小部分。", "金的来源"),
    ],
})

CURATED.update({
    "topics/periodic-table-story.html": [
        ("1789 年列出 33 种「简单物质」的科学家是",
         ["拉瓦锡", "门捷列夫", "道尔顿", "莫塞莱"], [0],
         "这是近代元素表的雏形。", "周期表前史"),
        ("1829 年提出「三元素组」的科学家是",
         ["德贝赖纳", "纽兰兹", "门捷列夫", "拉姆齐"], [0],
         "如 Li/Na/K、Ca/Sr/Ba、Cl/Br/I 性质相似。", "周期表前史"),
        ("1865 年提出「八音律」的科学家是",
         ["纽兰兹", "德贝赖纳", "莫塞莱", "西博格"], [0],
         "发现性质每八个元素重复一次。", "周期表前史"),
        ("1869 年门捷列夫排列元素时依据的是",
         ["相对原子质量", "核电荷数", "中子数", "最外层电子数"], [0],
         "他留出空位并预言了「类铝」「类硅」「类硼」。", "门捷列夫的贡献"),
        ("门捷列夫预言的「类铝」对应后来发现的",
         ["镓", "锗", "钪", "铟"], [0],
         "1875 年布瓦博德朗发现镓，性质与预言高度吻合。", "门捷列夫的贡献"),
        ("门捷列夫预言的「类硅」对应后来发现的",
         ["锗", "镓", "锡", "铅"], [0],
         "1886 年温克勒发现锗，证实「类硅」的预言。", "门捷列夫的贡献"),
        ("1894—1898 年陆续发现稀有气体，周期表由此新增",
         ["0 族", "VIII 族", "IA 族", "镧系"], [0],
         "拉姆齐等人的工作。", "周期表演进"),
        ("1913 年用 X 射线证明原子序数等于核电荷数的科学家是",
         ["莫塞莱", "门捷列夫", "拉瓦锡", "居里"], [0],
         "从此周期律的表述改为随原子序数递增呈周期性变化。", "周期表演进"),
        ("按相对原子质量碲应排在碘之后，但实际碲在碘之前，原因是",
         ["碲的核电荷数（52）小于碘（53）", "碲的原子量测错了",
          "碲的密度更大", "碘的化合价更高"], [0],
         "决定元素位置的是质子数，不是原子量。", "周期表演进"),
        ("主持测定多种元素相对原子质量国际标准值的中国科学家是",
         ["张青莲", "侯德榜", "钱学森", "屠呦呦"], [0],
         "多项数据被 IUPAC 采纳，保证了国际原子量标准中有「中国数据」。", "中国贡献"),
        ("门捷列夫时代周期表上只有 63 种元素，如今已确认",
         ["118 种", "92 种", "100 种", "150 种"], [0],
         "其中 94 种存在于自然界，其余为人工合成。", "周期表演进"),
        ("2016 年获得正式名称的 113、115、117、118 号元素依次是",
         ["鉨、镆、鿬、鿫", "镆、鉨、鿫、鿬", "鿬、鿫、鉨、镆", "鿫、鿬、镆、鉨"], [0],
         "新元素的合成与命名都要经 IUPAC 审核。", "周期表演进"),
        ("新元素的合成与命名需要经过哪一机构的审核",
         ["IUPAC", "ISO", "WHO", "NASA"], [0],
         "名字常取自地名、科学家或实验室。", "周期表演进"),
        ("现代周期律的表述是",
         ["元素的性质随原子序数递增呈周期性变化", "元素的性质随相对原子质量递增呈周期性变化",
          "元素的性质随密度递增呈周期性变化", "元素的性质随中子数递增呈周期性变化"], [0],
         "莫塞莱的工作确立了现代周期律。", "周期表演进"),
    ],
    "topics/sand-and-chips.html": [
        ("普通沙子的主要成分是",
         ["二氧化硅（SiO<sub>2</sub>）", "碳酸钙", "氯化钠", "氧化铝"], [0],
         "普通沙子的主要成分是石英，即二氧化硅。", "沙子与硅"),
        ("硅在地壳中的丰度",
         ["仅次于氧，居第二位", "居第一位", "居第三位", "很低"], [0],
         "自然界几乎没有游离态硅，它总以氧化物形式存在。", "沙子与硅"),
        ("芯片用电子级硅的纯度达到",
         ["99.9999999%（9N）以上", "99%", "99.9%", "99.99%"], [0],
         "杂质要控制在十亿分之一量级。", "沙子与硅"),
        ("用焦炭还原石英砂制粗硅的化学方程式是",
         ["SiO<sub>2</sub> + 2C → Si + 2CO↑（高温）", "SiO<sub>2</sub> + C → Si + CO<sub>2</sub>↑",
          "Si + O<sub>2</sub> → SiO<sub>2</sub>", "SiO<sub>2</sub> + 2H<sub>2</sub> → Si + 2H<sub>2</sub>O"], [0],
         "碳的还原性强于硅，高温下把硅从其氧化物中置换出来。", "粗硅制备"),
        ("电弧炉中制得的粗硅纯度约为",
         ["98%～99%", "99.9999%", "50%", "100%"], [0],
         "粗硅还远不能做芯片，需要进一步提纯。", "粗硅制备"),
        ("西门子法中，SiCl<sub>4</sub> 与氢气反应的产物是",
         ["Si 和 HCl", "Si 和 H<sub>2</sub>O", "SiH<sub>4</sub> 和 Cl<sub>2</sub>",
          "SiO<sub>2</sub> 和 HCl"], [0],
         "SiCl<sub>4</sub> + 2H<sub>2</sub> → Si + 4HCl（约 1100 ℃）。", "提纯"),
        ("粗硅氯化后通过分馏提纯，利用的是",
         ["各氯化物沸点不同", "各氯化物密度不同", "各氯化物颜色不同", "各氯化物溶解度不同"], [0],
         "通过分馏把铁、硼等杂质的氯化物分离出去。", "提纯"),
        ("制备单晶硅常用的方法是",
         ["直拉法（CZ）", "电解法", "煅烧法", "过滤法"], [0],
         "籽晶插入熔体后缓慢旋转上提，长成圆柱形单晶硅锭。", "单晶硅"),
        ("目前主流硅片的尺寸是",
         ["12 英寸（300 mm）", "2 英寸", "6 英寸", "24 英寸"], [0],
         "硅片厚度约 0.7 mm，表面要求原子级平整。", "单晶硅"),
        ("向硅中引入第ⅤA 族元素（如 P、As），得到的是",
         ["N 型半导体", "P 型半导体", "绝缘体", "超导体"], [0],
         "引入第ⅢA 族元素（如 B）得到 P 型半导体。", "掺杂"),
        ("N 型与 P 型半导体接触形成的结构是",
         ["PN 结", "离子键", "金属键", "氢键"], [0],
         "PN 结是二极管、三极管与几乎所有芯片的基本结构。", "掺杂"),
        ("硅表面热氧化生成的物质是",
         ["SiO<sub>2</sub>", "SiCl<sub>4</sub>", "SiC", "SiH<sub>4</sub>"], [0],
         "Si + O<sub>2</sub> → SiO<sub>2</sub>（高温），可作栅氧化层与掩蔽层。", "氧化"),
        ("刻蚀二氧化硅常用的化学反应是",
         ["SiO<sub>2</sub> + 4HF → SiF<sub>4</sub>↑ + 2H<sub>2</sub>O",
          "SiO<sub>2</sub> + 2NaOH → Na<sub>2</sub>SiO<sub>3</sub> + H<sub>2</sub>O",
          "SiO<sub>2</sub> + 2C → Si + 2CO↑",
          "SiO<sub>2</sub> + CaCO<sub>3</sub> → CaSiO<sub>3</sub> + CO<sub>2</sub>↑"], [0],
         "二氧化硅能与氢氟酸反应，这是刻蚀工艺的化学基础。", "光刻与刻蚀"),
        ("光刻胶在曝光后发生的变化是",
         ["溶解度改变，形成潜影", "变成金属", "完全挥发", "变成二氧化硅"], [0],
         "再用碱性溶液显影，把图形转移到 SiO<sub>2</sub> 或硅上。", "光刻与刻蚀"),
        ("芯片工业选择硅的原因不包括",
         ["硅的密度特别大", "来源广、原料便宜", "SiO<sub>2</sub> 致密可作绝缘层",
          "禁带宽度约 1.12 eV，工艺成熟"], [0],
         "来源广、氧化物稳定致密、能带合适、工艺成熟才是选择硅的原因。", "为什么选硅"),
    ],
})

# ---------------------------------------------------------------------------
# 题目工厂：化合物
# ---------------------------------------------------------------------------

BASIC_TYPES = ("复分解反应", "化合反应", "分解反应", "置换反应")
CATEGORY_OPTIONS = ("氧化物", "碱", "盐", "酸", "有机物", "单质")

# 这些「俗称」指向水合物、混合物或系统名，直接拿来问化学式会产生歧义
COMMON_SKIP_TOKENS = ("（", "(", "主要成分", "水溶液", "水合物")
COMMON_SKIP = {"石膏", "熟石膏", "生石膏", "海波", "皓矾", "氨水", "氨气",
               "硫化氢水溶液", "煤气主要成分", "沼气", "天然气主要成分",
               "漂白粉的有效成分", "胆矾", "绿矾", "芒硝"}


def usable_common(c):
    out = []
    for name in c["common_list"]:
        if name in COMMON_SKIP or name == c["name"]:
            continue
        if any(tok in name for tok in COMMON_SKIP_TOKENS):
            continue
        out.append(name)
    return out


def _formula_distractors(c, cs, rng, k=4):
    same = [x for x in cs if x["category"] == c["category"] and x["formula"] != c["formula"]]
    other = [x for x in cs if x["category"] != c["category"]]
    ds = [x["formula_html"] for x in sample(rng, same, k)]
    ds += [x["formula_html"] for x in sample(rng, other, 2)]
    return ds


def _name_distractors(c, cs, rng, k=5):
    same = [x for x in cs if x["category"] == c["category"] and x["name"] != c["name"]]
    other = [x for x in cs if x["category"] != c["category"] and x["name"] != c["name"]]
    ds = [x["name"] for x in sample(rng, same, k)]
    ds += [x["name"] for x in sample(rng, other, 2)]
    return ds


def _mw_distractors(c, cs, rng):
    if not re.fullmatch(r"\d+(?:\.\d+)?", c["mw_text"]):
        return None
    value = float(c["mw_text"])
    cands = []
    for x in cs:
        if x is c or not re.fullmatch(r"\d+(?:\.\d+)?", x["mw_text"]):
            continue
        cands.append((abs(float(x["mw_text"]) - value), x["mw_text"]))
    cands.sort()
    near = [v for _, v in cands[:8]]
    rng.shuffle(near)
    return near


def _prop_distractors(c, cs, rng):
    out = []
    for x in cs:
        if x is c:
            continue
        keys = [x["name"]] + x["common_list"]
        for p in x["props"]:
            t = plain(p)
            if 6 <= len(t) <= 80 and any(k and k in t for k in keys):
                out.append(p)
    rng.shuffle(out)
    return out


def _side_species(side):
    parts = re.split(r"\s+\+\s+", side or "")
    out = []
    for part in parts:
        part = part.strip().replace("↑", "").replace("↓", "")
        part = re.sub(r"^(?:\d+n?|n)(?=[A-Z(（\[])", "", part)
        if part:
            out.append(part)
    return out


def _product_species(reaction):
    return _side_species(reaction["right"])


def _shorten(text, limit=42):
    text = text.strip()
    if len(text) <= limit:
        return text
    cut = re.split(r"[，；。]", text)[0]
    return cut if 8 <= len(cut) <= limit else text[:limit] + "……"


def build_compound_pool(data):
    cs = data["compounds"]
    formula_count = collections.Counter(c["formula"] for c in cs)
    pool = []

    def name_formula(c, rng):
        return single("compound", "化学式",
                      f"「<b>{c['name']}</b>」的化学式是", c["formula_html"],
                      _formula_distractors(c, cs, rng), rng,
                      "先判断物质的类别与组成，再按化合价写出化学式。",
                      f"{c['name']}的化学式为 {c['formula_html']}，属于{c['category']}。",
                      c["src"], f"cmp:name2formula:{c['name']}")

    def formula_name(c, rng):
        # 同分异构体共用分子式时，不能由化学式唯一确定名称
        if formula_count[c["formula"]] > 1:
            return None
        return single("compound", "物质名称",
                      f"化学式 {c['formula_html']} 对应的物质是", c["name"],
                      _name_distractors(c, cs, rng), rng,
                      "先拆化学式判断类别，再由元素组合回忆名称。",
                      f"{c['formula_html']} 对应{c['name']}（{c['category']}）。",
                      c["src"], f"cmp:formula2name:{c['formula']}")

    def common_formula(c, rng):
        commons = usable_common(c)
        if not commons:
            return None
        common = commons[0]
        return single("compound", "俗名与化学式",
                      f"俗称「<b>{common}</b>」的物质，其化学式是", c["formula_html"],
                      _formula_distractors(c, cs, rng), rng,
                      "先由俗称锁定物质，再回忆它的化学式。",
                      f"「{common}」是{c['name']}的俗称，化学式为 {c['formula_html']}。",
                      c["src"], f"cmp:common2formula:{common}")

    def name_common(c, rng):
        commons = usable_common(c)
        if not commons:
            return None
        common = commons[0]
        ds = []
        for x in cs:
            if x is not c:
                ds.extend(usable_common(x))
        rng.shuffle(ds)
        return single("compound", "俗称",
                      f"下列俗称中，对应「<b>{c['name']}</b>」的是", common, ds, rng,
                      "把俗称与物质的组成、用途联系起来记忆。",
                      f"{c['name']}的常见俗称是{ '、'.join(commons) }。",
                      c["src"], f"cmp:name2common:{c['name']}")

    def mw(c, rng):
        ds = _mw_distractors(c, cs, rng)
        if not ds:
            return None
        return single("compound", "相对式量",
                      f"「<b>{c['name']}</b>」的相对式量约为", c["mw_text"], ds, rng,
                      "按各元素相对原子质量求和，注意括号与结晶水。",
                      f"{c['formula_html']} 的相对式量为 {c['mw_text']}。",
                      c["src"], f"cmp:mw:{c['name']}")

    def category(c, rng):
        if c["category"] not in ("氧化物", "碱", "盐"):
            return None
        ds = [x for x in CATEGORY_OPTIONS if x != c["category"]]
        return single("compound", "物质分类",
                      f"「<b>{c['name']}</b>」（{c['formula_html']}）属于下列哪一类物质",
                      c["category"], ds, rng,
                      "按组成与性质分类：酸、碱、盐、氧化物各有明确定义。",
                      f"{c['name']}属于{c['category']}。",
                      c["src"], f"cmp:category:{c['name']}")

    def elements(c, rng):
        elems = c["elements"]
        if not (2 <= len(elems) <= 4):
            return None
        all_syms = sorted({e["sym"] for e in data["elements"]} - set(elems))
        ds = sample(rng, all_syms, 6 - len(elems))
        return multi("compound", "组成元素",
                     f"「<b>{c['name']}</b>」（{c['formula_html']}）由哪些元素组成（多选）",
                     elems, ds, rng,
                     "化学式中出现的元素符号都要选上。",
                     f"{c['name']}由{'、'.join(elems)}等元素组成。",
                     c["src"], f"cmp:elements:{c['name']}")

    def props(c, rng):
        eligible = []
        keys = [c["name"], c["en"], c["formula"]] + c["common_list"]
        for p in c["props"]:
            t = plain(p)
            if 8 <= len(t) <= 80 and (any(k and k in t for k in keys) or re.search(r"\d", t)):
                eligible.append(p)
        if not eligible:
            return None
        correct = rng.choice(eligible)
        ds = _prop_distractors(c, cs, rng)
        return single("compound", "性质与用途",
                      f"关于「<b>{c['name']}</b>」的性质，下列说法正确的是", correct, ds, rng,
                      "只有明确指向该物质的性质才正确，注意区分相似物质。",
                      f"课件中{c['name']}的性质：{plain(correct)}",
                      c["src"], f"cmp:prop:{c['name']}:{plain(correct)[:16]}")

    pool.extend([lambda rng, c=c: name_formula(c, rng) for c in cs])
    pool.extend([lambda rng, c=c: formula_name(c, rng) for c in cs])
    pool.extend([lambda rng, c=c: common_formula(c, rng) for c in cs])
    pool.extend([lambda rng, c=c: name_common(c, rng) for c in cs])
    pool.extend([lambda rng, c=c: mw(c, rng) for c in cs])
    pool.extend([lambda rng, c=c: category(c, rng) for c in cs])
    pool.extend([lambda rng, c=c: elements(c, rng) for c in cs])
    pool.extend([lambda rng, c=c: props(c, rng) for c in cs])

    # 反应类题目
    all_reactions = [(c, r) for c in cs for r in c["reactions"]]
    all_products = []
    for c, r in all_reactions:
        for sp in _product_species(r):
            all_products.append(sp)
    all_lefts = [r["left"] for c, r in all_reactions]
    all_phs = [r["ph"] for c, r in all_reactions if len(r["ph"]) >= 8]

    def eq_html(r):
        return f"{r['left']} <span class=\"arw\">{r['arrow']}</span> {r['right']}"

    for c, r in all_reactions:
        def product_q(rng, c=c, r=r):
            species = _product_species(r)
            if not species:
                return None
            correct = rng.choice(species)
            mine = {plain(x) for x in species}
            mine |= {plain(x) for x in _side_species(r["left"])}
            ds = [x for x in all_products if plain(x) not in mine]
            rng.shuffle(ds)
            return single("compound", "反应产物",
                          f"{r['left']}（{r['cond'] or '适当条件'}）发生反应，生成物中包含下列哪种物质？", correct, ds, rng,
                          "先看反应物组成，再根据反应规律判断生成物。",
                          f"该反应为 {plain(r['left'])} {r['arrow']} {plain(r['right'])}。{r['note']}",
                          c["src"], f"cmp:product:{c['name']}:{plain(r['left'])}")

        def type_q(rng, c=c, r=r):
            raw = r["type"].split("·")[0].strip()
            if raw not in BASIC_TYPES:
                return None
            ds = [x for x in BASIC_TYPES if x != raw]
            return single("compound", "反应类型",
                          f"反应 {eq_html(r)} 属于下列哪种基本反应类型？", raw, ds, rng,
                          "看反应物与生成物的种类：一变多、多变一、单质换单质、互相交换成分。",
                          f"该反应在课件中记为「{r['type']}」，基本类型为{raw}。",
                          c["src"], f"cmp:rtype:{c['name']}:{plain(r['left'])}")

        def scene_q(rng, c=c, r=r):
            if len(r["ph"]) < 10:
                return None
            correct = _shorten(r["ph"])
            ds = [_shorten(x) for x in all_phs if x != r["ph"]]
            rng.shuffle(ds)
            note_part = f"；{r['note']}" if r["note"] and r["note"] not in r["ph"] else ""
            return single("compound", "反应现象",
                          f"下列情境中，与反应 {eq_html(r)} 对应的是", correct, ds, rng,
                          "结合反应物性质与生成物状态（沉淀、气体、颜色）判断。",
                          f"{r['ph']}{note_part}",
                          c["src"], f"cmp:scene:{c['name']}:{plain(r['left'])}")

        def left_q(rng, c=c, r=r):
            if not r["right"]:
                return None
            ds = [x for x in all_lefts if x != r["left"]]
            rng.shuffle(ds)
            return single("compound", "反应物",
                          f"要生成 {r['right']}，应选用下列哪组反应物？", r["left"], ds, rng,
                          "从生成物的元素组成反推反应物，注意常见反应规律。",
                          f"该反应为 {plain(r['left'])} {r['arrow']} {plain(r['right'])}。{r['note']}",
                          c["src"], f"cmp:left:{c['name']}:{plain(r['right'])}")

        pool.extend([
            lambda rng, q=product_q: q(rng),
            lambda rng, q=type_q: q(rng),
            lambda rng, q=scene_q: q(rng),
            lambda rng, q=left_q: q(rng),
        ])

    # 分类多选题：只选分类明确的氧化物/碱/盐/酸，避免有机物与酸的双重归类争议
    def category_multi(rng):
        targets = ["氧化物", "碱", "盐", "酸"]
        target = rng.choice(targets)
        right_pool = [x for x in cs if x["category"] == target]
        wrong_pool = [x for x in cs if x["category"] in targets and x["category"] != target]
        if len(right_pool) < 2 or len(wrong_pool) < 2:
            return None
        n_right = rng.randint(2, min(3, len(right_pool)))
        corrects = [x["formula_html"] for x in sample(rng, right_pool, n_right)]
        dists = [x["formula_html"] for x in sample(rng, wrong_pool, 6 - n_right)]
        names = "、".join(x["name"] for x in right_pool[:3])
        return multi("compound", "物质分类",
                     f"下列物质中，属于{target}的是（多选）", corrects, dists, rng,
                     "先按组成判断类别：氧化物只含两种元素且含氧，碱含 OH，盐由金属（或铵根）与酸根组成。",
                     f"{target}的例子有{names}等。",
                     right_pool[0]["src"],
                     f"cmp:catset:{target}:{','.join(sorted(plain(x) for x in corrects))}")

    def pairing(rng):
        usable = [x for x in cs if formula_count[x["formula"]] == 1]
        if len(usable) < 4:
            return None
        correct_items = sample(rng, usable, 2)
        rest = [x for x in usable if x not in correct_items]
        rng.shuffle(rest)
        corrects = [f"{x['formula_html']} — {x['name']}" for x in correct_items]
        dists = []
        for a, b in zip(rest[:2], reversed(rest[2:4])):
            if a["name"] != b["name"]:
                dists.append(f"{a['formula_html']} — {b['name']}")
        return multi("compound", "化学式与名称",
                     "下列物质与化学式的对应关系正确的是（多选）", corrects, dists, rng,
                     "逐项核对化学式里的元素与原子个数，再与名称比对。",
                     "正确的对应关系为：" +
                     "；".join(f"{x['formula_html']} 是{x['name']}" for x in correct_items) + "。",
                     "index.html#compounds",
                     f"cmp:pairing:{','.join(sorted(plain(x) for x in corrects))}")

    pool.append(category_multi)
    pool.append(pairing)
    return pool

# ---------------------------------------------------------------------------
# 题目工厂：元素
# ---------------------------------------------------------------------------

PHYS_KEYS = ("熔点", "沸点", "密度", "莫氏硬度")


def parse_phys(value):
    """解析物理特性数值，返回 (数值, 单位)；无法解析或为推算值时返回 None。"""
    text = plain(value)
    if not text or "—" in text or "推算" in text or "升华" in text:
        return None
    m = re.fullmatch(r"(-?\d+(?:\.\d+)?)\s*(°C|g/cm³|g/L)?", text)
    if not m:
        return None
    return float(m.group(1)), (m.group(2) or "")


def symbol_set(formula_html):
    return set(re.findall(r"[A-Z][a-z]?", plain(formula_html)))


def nuc_label(nuc_html, mass, z):
    """把核素卡片 HTML 转成可读的核素表达式，用于解析文字。"""
    m = re.search(r'nuc-sym">(.*?)</span>', nuc_html)
    sym = plain(m.group(1)) if m else ""
    return f"<sup>{mass}</sup><sub>{z}</sub>{sym}"


def build_element_pool(data):
    els = [e for e in data["elements"] if isinstance(e.get("z"), int)]
    pool = []
    categories = sorted({e["category"] for e in els if e["category"]})
    states = ("固态", "液态", "气态")

    def name_symbol(e, rng):
        ds = [x["sym"] for x in els if x is not e]
        rng.shuffle(ds)
        return single("element", "元素符号",
                      f"元素「<b>{e['name']}</b>」的符号是", e["sym"], ds, rng,
                      "元素符号首字母大写，第二个字母小写。",
                      f"{e['name']}的元素符号为 {e['sym']}，原子序数 {e['z']}。",
                      e["src"], f"ele:name2sym:{e['name']}")

    def symbol_name(e, rng):
        ds = [x["name"] for x in els if x is not e]
        rng.shuffle(ds)
        return single("element", "元素名称",
                      f"元素符号 <b>{e['sym']}</b> 表示的元素是", e["name"], ds, rng,
                      "由符号反推元素名称，注意与同族元素区分。",
                      f"{e['sym']} 是{e['name']}，原子序数 {e['z']}。",
                      e["src"], f"ele:sym2name:{e['sym']}")

    def atomic_number(e, rng):
        nums = [x["z"] for x in els if x is not e]
        rng.shuffle(nums)
        ds = [num_text(n) for n in nums]
        return single("element", "原子序数",
                      f"元素「<b>{e['name']}</b>」的原子序数是", str(e["z"]), ds, rng,
                      "按周期表的排列顺序回忆。",
                      f"{e['name']}的原子序数为 {e['z']}。",
                      e["src"], f"ele:z:{e['name']}")

    def atomic_mass(e, rng):
        text = plain(e.get("mass", ""))
        if not re.fullmatch(r"\d+(?:\.\d+)?", text):
            return None
        value = float(text)
        cands = []
        for x in els:
            t = plain(x.get("mass", ""))
            if x is e or not re.fullmatch(r"\d+(?:\.\d+)?", t):
                continue
            cands.append((abs(float(t) - value), t))
        cands.sort()
        ds = [t for _, t in cands[:8]]
        rng.shuffle(ds)
        return single("element", "相对原子质量",
                      f"「<b>{e['name']}</b>」的相对原子质量约为", text, ds, rng,
                      "相对原子质量是各天然核素按丰度计算的加权平均值。",
                      f"{e['name']}的相对原子质量为 {text}。",
                      e["src"], f"ele:mass:{e['name']}")

    def category(e, rng):
        if not e["category"]:
            return None
        ds = [x for x in categories if x != e["category"]]
        return single("element", "元素分类",
                      f"元素「<b>{e['name']}</b>」属于下列哪一类元素", e["category"], ds, rng,
                      "按周期表中的分区与族来分类。",
                      f"{e['name']}属于{e['category']}。",
                      e["src"], f"ele:category:{e['name']}")

    def group(e, rng):
        if not str(e.get("group", "")).startswith("第"):
            return None
        groups = sorted({x["group"] for x in els if str(x.get("group", "")).startswith("第")})
        ds = [x for x in groups if x != e["group"]]
        return single("element", "族",
                      f"元素「<b>{e['name']}</b>」位于元素周期表的第几族", e["group"], ds, rng,
                      "主族序数 = 最外层电子数；注意镧系、锕系单独排列。",
                      f"{e['name']}位于{e['group']}。",
                      e["src"], f"ele:group:{e['name']}")

    def period(e, rng):
        if not str(e.get("period", "")).startswith("第"):
            return None
        ds = [f"第 {n} 周期" for n in range(1, 8) if f"第 {n} 周期" != e["period"]]
        return single("element", "周期",
                      f"元素「<b>{e['name']}</b>」位于元素周期表的第几周期", e["period"], ds, rng,
                      "周期序数 = 电子层数。",
                      f"{e['name']}位于{e['period']}。",
                      e["src"], f"ele:period:{e['name']}")

    def state(e, rng):
        value = e["phys"].get("常温状态", "")
        text = plain(value)
        if text not in states:
            return None
        ds = [x for x in states if x != text]
        return single("element", "物理特性",
                      f"常温常压下，元素「<b>{e['name']}</b>」的状态是", text, ds, rng,
                      "注意汞是常温下唯一的液态金属。",
                      f"{e['name']}在常温常压下为{text}。",
                      e["src"], f"ele:state:{e['name']}")

    def phys_direct(e, rng, key):
        value = e["phys"].get(key, "")
        parsed = parse_phys(value)
        if not parsed:
            return None
        num, unit = parsed
        cands = []
        for x in els:
            if x is e:
                continue
            p = parse_phys(x["phys"].get(key, ""))
            if p and p[1] == unit:
                cands.append((abs(p[0] - num), x["phys"].get(key, "")))
        cands.sort()
        ds = [v for _, v in cands[:8]]
        rng.shuffle(ds)
        return single("element", "物理特性",
                      f"元素「<b>{e['name']}</b>」（{e['sym']}）的{key}约为", value, ds, rng,
                      "结合元素在周期表中的位置与状态判断。",
                      f"{e['name']}的{key}为 {plain(value)}。",
                      e["src"], f"ele:phys:{key}:{e['name']}")

    def isotope_count(e, rng):
        if e.get("iso_natural") is None:
            return None
        value = e["iso_natural"]
        ds = [str(x) for x in range(max(1, value - 4), value + 5) if x != value]
        rng.shuffle(ds)
        return single("element", "同位素",
                      f"元素「<b>{e['name']}</b>」在表中列出天然丰度的核素共有几种", str(value), ds, rng,
                      "统计相对丰度栏列出数值的核素，横线不计入。",
                      f"{e['name']}在表中列出天然丰度的核素共有 {value} 种，已知同位素 {e.get('iso_known')} 种。",
                      e["src"], f"ele:isonat:{e['name']}")

    def isotope_known(e, rng):
        if e.get("iso_known") is None:
            return None
        value = e["iso_known"]
        ds = [str(x) for x in range(max(1, value - 6), value + 7) if x != value]
        rng.shuffle(ds)
        return single("element", "同位素",
                      f"元素「<b>{e['name']}</b>」在课件中列出的已知同位素总数是多少",
                      str(value), ds, rng,
                      "已知同位素包括人工合成的核素。",
                      f"{e['name']}在课件中列出的已知同位素共 {value} 种。",
                      e["src"], f"ele:isoknown:{e['name']}")

    def abundance(e, rng):
        rows = []
        for iso in e["isotopes"]:
            m = re.fullmatch(r"([\d.]+)%", iso["abundance"])
            if m:
                rows.append((float(m.group(1)), iso))
        if len(rows) < 2:
            return None
        rows.sort(reverse=True)
        if abs(rows[0][0] - rows[1][0]) < 1e-9:
            return None
        correct = rows[0][1]
        ds = [x["nuc_html"] for _, x in rows[1:]]
        return single("element", "同位素",
                      f"元素「<b>{e['name']}</b>」的天然核素中，相对丰度最大的是",
                      correct["nuc_html"], ds, rng,
                      "比较各核素的相对丰度百分比。",
                      f"相对丰度最大的核素为 {nuc_label(correct['nuc_html'], correct['mass'], e['z'])}，"
                      f"丰度 {correct['abundance']}。",
                      e["src"], f"ele:abundance:{e['name']}")

    def neutron(e, rng):
        rows = [x for x in e["isotopes"] if isinstance(x.get("mass"), int)]
        if not rows:
            return None
        iso = rng.choice(rows)
        value = iso["mass"] - e["z"]
        ds = [str(n) for n in range(max(0, value - 5), value + 6) if n != value]
        rng.shuffle(ds)
        return single("element", "同位素",
                      f"核素 {iso['nuc_html']} 的中子数为", str(value), ds, rng,
                      "质量数 = 质子数 + 中子数，质子数等于原子序数。",
                      f"该核素质量数 {iso['mass']}，质子数 {e['z']}，中子数 = {iso['mass']} − {e['z']} = {value}。",
                      e["src"], f"ele:neutron:{e['name']}:{iso['mass']}")

    def member(e, rng):
        corrects = [x["formula_html"] for x in e["compounds"] if e["sym"] in symbol_set(x["formula_html"])]
        if not corrects:
            return None
        rng.shuffle(corrects)
        corrects = corrects[:2]
        pool_ds = []
        for x in els:
            if x is e:
                continue
            for cmp_ in x["compounds"]:
                if e["sym"] in symbol_set(cmp_["formula_html"]):
                    continue
                pool_ds.append(cmp_["formula_html"])
        rng.shuffle(pool_ds)
        return multi("element", "常见化合物",
                     f"下列化合物中，含有{e['name']}元素的是（多选）",
                     corrects, pool_ds[:6], rng,
                     "看化学式中的元素符号，注意括号与结晶水中的元素。",
                     f"这些化合物中都含有{e['name']}元素（{e['sym']}）。",
                     e["src"], f"ele:member:{e['name']}")

    def compare_factory(key, want_max):
        def factory(rng):
            by_unit = collections.defaultdict(list)
            for e in els:
                p = parse_phys(e["phys"].get(key, ""))
                if p:
                    by_unit[p[1]].append(e)
            units = [u for u, group in by_unit.items() if len(group) >= 8]
            if not units:
                return None
            unit = rng.choice(units)
            group = by_unit[unit]
            for _ in range(12):
                chosen = sample(rng, group, 4)
                vals = [parse_phys(x["phys"][key])[0] for x in chosen]
                if len(set(vals)) == 4:
                    break
            else:
                return None
            target = max(chosen, key=lambda x: parse_phys(x["phys"][key])[0]) if want_max \
                else min(chosen, key=lambda x: parse_phys(x["phys"][key])[0])
            names = [x["name"] for x in chosen if x is not target]
            cond_text = "（101 kPa 下）" if key in ("熔点", "沸点") else ""
            stem = f"下列四种元素中，{key}{cond_text}{'最高' if want_max else '最低'}的是"
            core = f"ele:compare:{key}:{want_max}:{','.join(sorted(x['sym'] for x in chosen))}"
            return single("element", "元素性质递变", stem, target["name"], names, rng,
                          "先比较元素在周期表中的位置，再结合状态与结构判断。",
                          f"{target['name']}的{key}为 {plain(target['phys'][key])}，是四者中"
                          f"{'最高' if want_max else '最低'}的。",
                          target["src"], core)
        return factory

    for e in els:
        pool.append(lambda rng, e=e: name_symbol(e, rng))
        pool.append(lambda rng, e=e: symbol_name(e, rng))
        pool.append(lambda rng, e=e: atomic_number(e, rng))
        pool.append(lambda rng, e=e: atomic_mass(e, rng))
        pool.append(lambda rng, e=e: category(e, rng))
        pool.append(lambda rng, e=e: group(e, rng))
        pool.append(lambda rng, e=e: period(e, rng))
        pool.append(lambda rng, e=e: state(e, rng))
        for key in PHYS_KEYS:
            pool.append(lambda rng, e=e, key=key: phys_direct(e, rng, key))
        pool.append(lambda rng, e=e: isotope_count(e, rng))
        pool.append(lambda rng, e=e: isotope_known(e, rng))
        pool.append(lambda rng, e=e: abundance(e, rng))
        pool.append(lambda rng, e=e: neutron(e, rng))
        pool.append(lambda rng, e=e: member(e, rng))

    def category_set(rng):
        targets = ["碱金属", "碱土金属", "卤素", "稀有气体", "非金属"]
        target = rng.choice(targets)
        right_pool = [x for x in els if x["category"] == target]
        if target == "非金属":
            # 卤素、稀有气体、准金属在习惯上也属非金属，避免歧义，只用金属作干扰项
            wrong_pool = [x for x in els if x["category"] in
                          ("碱金属", "碱土金属", "过渡金属", "后过渡金属", "镧系", "锕系")]
        else:
            wrong_pool = [x for x in els if x["category"] in targets and x["category"] != target]
        if len(right_pool) < 2 or len(wrong_pool) < 2:
            return None
        n_right = rng.randint(2, min(3, len(right_pool)))
        corrects = [x["name"] for x in sample(rng, right_pool, n_right)]
        dists = [x["name"] for x in sample(rng, wrong_pool, 6 - n_right)]
        return multi("element", "元素分类",
                     f"下列元素中，属于{target}的是（多选）", corrects, dists, rng,
                     "按周期表的分区与族判断，注意同族元素最外层电子数相同。",
                     f"{target}包括{'、'.join(x['name'] for x in right_pool[:4])}等元素。",
                     right_pool[0]["src"],
                     f"ele:catset:{target}:{','.join(sorted(corrects))}")

    pool.append(category_set)

    for key in PHYS_KEYS:
        for _ in range(5):
            pool.append(compare_factory(key, True))
            pool.append(compare_factory(key, False))
    return pool

# ---------------------------------------------------------------------------
# 题目工厂：概念页与专题页（精编题 + 表格题）
# ---------------------------------------------------------------------------

def build_doc_pool(data, area):
    docs = data["concepts"] if area == "concept" else data["topics"]
    pool = []

    for doc in docs:
        items = CURATED.get(doc["src"], [])
        for idx, (stem, options, answer, explain, tag) in enumerate(items):
            def curated(rng, doc=doc, idx=idx, stem=stem, options=options,
                        answer=answer, explain=explain, tag=tag):
                order = list(range(len(options)))
                rng.shuffle(order)
                pos = {old: new for new, old in enumerate(order)}
                new_options = [options[i] for i in order]
                new_answer = sorted(pos[i] for i in answer)
                return {
                    "area": area,
                    "tag": tag,
                    "type": "multi" if len(answer) > 1 else "single",
                    "stem": stem,
                    "options": new_options,
                    "answer": new_answer,
                    "hint": "回忆课件中这一知识点的定义、条件与结论，注意区分易混概念。",
                    "explain": explain,
                    "source": doc["src"],
                    "core": f"doc:curated:{doc['src']}:{idx}",
                }
            pool.append(curated)

        for ti, table in enumerate(doc["tables"]):
            heads = table["heads"]
            if "处理方法" in heads:
                continue  # 多种事故的急救步骤相同，使用精编题
            rows = table["rows"]
            for ri, row in enumerate(rows):
                if not row:
                    continue
                first = plain(row[0])
                if not (2 <= len(first) <= 30):
                    continue
                for ci in range(1, min(len(row), len(heads))):
                    head = heads[ci].strip()
                    cell = row[ci].strip()
                    text = plain(cell)
                    if not head or not (2 <= len(text) <= 46):
                        continue
                    def table_q(rng, doc=doc, ti=ti, ri=ri, ci=ci, first=first,
                                head=head, cell=cell, rows=rows):
                        ds = []
                        for other in rows:
                            if len(other) <= ci:
                                continue
                            candidate = other[ci].strip()
                            if plain(candidate) != plain(cell):
                                ds.append(candidate)
                        rng.shuffle(ds)
                        return single(doc["area"], f"表格 · {head}",
                                      f"根据课件表格，「<b>{first}</b>」在「{head}」一列中对应的是",
                                      cell, ds, rng,
                                      "先定位表格中这一行，再对照列标题读取内容。",
                                      f"{first} · {head}：{plain(cell)}。",
                                      doc["src"], f"doc:table:{doc['src']}:{ti}:{ri}:{ci}")
                    pool.append(table_q)
    return pool


def build_pools(data):
    return {
        "compound": build_compound_pool(data),
        "element": build_element_pool(data),
        "concept": build_doc_pool(data, "concept"),
        "topic": build_doc_pool(data, "topic"),
    }


# ---------------------------------------------------------------------------
# 解析补充与知识点标签
# 解析统一写成「结论 + 【依据】(课件事实) + 【易错】」三段，可重复执行
# ---------------------------------------------------------------------------

NOTE_EVIDENCE = "【依据】"
NOTE_PITFALL = "【易错】"

KPT_MAP = {
    "element": {
        "原子序数": ("元素周期表", "原子序数"),
        "元素符号": ("元素周期表", "元素符号"),
        "元素名称": ("元素周期表", "元素名称"),
        "相对原子质量": ("元素周期表", "相对原子质量"),
        "周期": ("元素周期表", "周期与电子层"),
        "族": ("元素周期表", "族与最外层电子"),
        "元素分类": ("元素周期表", "元素分类"),
        "同位素": ("元素周期表", "同位素与核素"),
        "物理特性": ("元素性质", "物理特性"),
        "常见化合物": ("元素化合物", "常见化合物"),
        "元素性质递变": ("元素周期律", "性质递变"),
    },
    "compound": {
        "化学式": ("化合物", "化学式"),
        "物质名称": ("化合物", "化学式与名称"),
        "俗称": ("化合物", "俗名"),
        "俗名与化学式": ("化合物", "俗名与化学式"),
        "化学式与名称": ("化合物", "化学式与名称"),
        "相对式量": ("化合物", "相对式量"),
        "物质分类": ("化合物", "物质分类"),
        "组成元素": ("化合物", "组成元素"),
        "性质与用途": ("物质性质", "性质与用途"),
        "反应产物": ("化学反应", "生成物判断"),
        "反应物": ("化学反应", "反应物判断"),
        "反应类型": ("化学反应", "反应类型"),
        "反应现象": ("化学反应", "反应现象"),
    },
}

PITFALL = {
    ("element", "原子序数"): "原子序数＝核电荷数＝质子数，与相对原子质量、中子数无关。",
    ("element", "元素符号"): "元素符号首字母大写、第二字母小写，如 Cu、Zn 不能写成 CU、ZN。",
    ("element", "元素名称"): "元素符号与中文名称一一对应，注意形近字与生僻字。",
    ("element", "相对原子质量"): "相对原子质量是各天然同位素按丰度计算的加权平均值，不是质量数。",
    ("element", "周期"): "周期数＝电子层数，不要与最外层电子数（族序数）混淆。",
    ("element", "族"): "主族族序数＝最外层电子数；0 族是稀有气体，与第Ⅷ族不是同一概念。",
    ("element", "元素分类"): "金属、非金属、稀有气体的位置在周期表中有明确分界，可借助金属与非金属分界线判断。",
    ("element", "同位素"): "同位素质子数相同、中子数不同，化学性质几乎相同，物理性质有差异。",
    ("element", "物理特性"): "颜色、状态、熔沸点属于物理性质，不能据此判断化学性质。",
    ("element", "常见化合物"): "同一元素可有多种化合价，对应不同化合物，要按化合价核对。",
    ("element", "元素性质递变"): "同周期从左到右金属性减弱、非金属性增强；同主族从上到下金属性增强。",
    ("compound", "化学式"): "按化合价书写化学式，注意下标与括号，结晶水要写在化学式之后。",
    ("compound", "物质名称"): "要由元素组成和类别反推名称，不要只按字面拆读化学式。",
    ("compound", "俗称"): "俗称必须落到具体物质，如纯碱是碳酸钠、烧碱是氢氧化钠。",
    ("compound", "俗名与化学式"): "先把俗称还原为物质，再写化学式，避免直接按字面猜。",
    ("compound", "化学式与名称"): "先由元素组成判断类别，再确定物质名称。",
    ("compound", "相对式量"): "按相对原子质量求和，括号内要乘以括号外系数，结晶水也要计入。",
    ("compound", "物质分类"): "氧化物只含两种元素且其中一种是氧；酸、碱、盐按电离产物划分。",
    ("compound", "组成元素"): "化学式中出现的元素符号都要选上，不要按质量比判断。",
    ("compound", "性质与用途"): "只有明确指向该物质的性质才成立，注意相似物质的干扰表述。",
    ("compound", "反应产物"): "按质量守恒配平后再定生成物，注意水、气体与沉淀符号。",
    ("compound", "反应物"): "由生成物反推反应物时要满足元素守恒，并结合常见反应规律。",
    ("compound", "反应类型"): "化合、分解、置换、复分解按反应物与生成物的种类划分。",
    ("compound", "反应现象"): "现象只描述看得到、测得到的表现，结论不能混进现象里。",
}

PITFALL_AREA = {
    "concept": "先分清定义、条件与结论，再排除把「特征」「本质」互换的选项。",
    "topic": "表格与正文中的数据要逐格对应，注意区分现象、原理与用途。",
}


def strip_hash(value):
    return str(value or "").split("#")[0]


def build_index(data):
    """按页面路径与名称建立索引，供解析引用课件事实。"""
    idx = {"elements": {}, "compounds": {}, "docs": {}}
    for e in data["elements"]:
        idx["elements"][e["src"]] = e
        idx["elements"].setdefault("name:" + e["name"], e)
        idx["elements"].setdefault("sym:" + e["sym"], e)
    for c in data["compounds"]:
        idx["compounds"][c["src"]] = c
        idx["compounds"].setdefault("name:" + c["name"], c)
    for d in data["concepts"] + data["topics"]:
        idx["docs"][d["src"]] = d
    return idx


def _element_of(q, idx):
    e = idx["elements"].get(strip_hash(q.get("source")))
    if e:
        return e
    parts = q.get("core", "").split(":")
    if len(parts) >= 3:
        key = plain(parts[2])
        for prefix in ("name:", "sym:"):
            if prefix + key in idx["elements"]:
                return idx["elements"][prefix + key]
    return None


def element_evidence(e, q, base):
    bits = [f"{e['name']}（{e['sym']}）原子序数 {e['z']}"]
    if e.get("mass"):
        label = "代表性同位素质量数" if "[" in e["mass"] else "相对原子质量"
        bits.append(f"{label} {plain(e['mass'])}")
    if e.get("period"):
        bits.append(plain(e["period"]))
    if e.get("group"):
        bits.append(plain(e["group"]))
    if e.get("category"):
        bits.append(f"属于{plain(e['category'])}")
    text = "，".join(bits) + "。"
    if q["tag"] == "物理特性":
        phys = []
        for key, value in list(e.get("phys", {}).items())[:4]:
            k, v = plain(key), plain(value)
            if not v or v == "—" or v in plain(base):
                continue
            phys.append(k + " " + v)
        if phys:
            text += "课件物理数据：" + "、".join(phys[:3]) + "。"
    return text


def compound_evidence(c, q, base):
    bits = []
    if c.get("mw_text"):
        bits.append(f"相对式量 {plain(c['mw_text'])}")
    if c.get("elements"):
        bits.append("由" + "、".join(plain(x) for x in c["elements"]) + "组成")
    commons = [plain(x) for x in c.get("common_list", [])[:3]]
    if commons and not any(x in plain(base) for x in commons):
        bits.append("俗称" + "、".join(commons))
    text = f"{c['name']}（{c['formula']}）"
    text += ("，" + "，".join(bits) if bits else "") + "。"

    parts = q.get("core", "").split(":")
    target = plain(":".join(parts[3:])) if len(parts) >= 4 else ""
    if target and q["tag"] in ("反应产物", "反应类型", "反应现象", "反应物"):
        side = "right" if q["tag"] == "反应物" else "left"
        for r in c.get("reactions", []):
            if plain(r[side]) != target:
                continue
            if q["tag"] == "反应产物" and plain(r["right"]) not in plain(base):
                continue
            if q["tag"] in ("反应类型", "反应现象") and plain(r["right"]) not in plain(q["stem"]):
                continue
            extra = []
            if r.get("cond"):
                extra.append("反应条件：" + plain(r["cond"]))
            if r.get("type"):
                extra.append("属于" + plain(r["type"]))
            if r.get("ph") and q["tag"] != "反应现象":
                extra.append("现象或用途：" + plain(r["ph"]))
            if extra:
                text += "课件给出：" + "；".join(extra) + "。"
            break
    return text


def doc_evidence(doc, q):
    title = plain(doc["title"])
    m = re.match(r"doc:table:.+:(\d+):(\d+):(\d+)$", q.get("core", ""))
    if m:
        ti, ri, ci = int(m.group(1)), int(m.group(2)), int(m.group(3))
        try:
            table = doc["tables"][ti]
            row = table["rows"][ri]
            return f"该结论出自课件《{title}》表格「{plain(row[0])}」一行、" \
                   f"「{plain(table['heads'][ci])}」列。"
        except (IndexError, KeyError):
            pass
    return f"该结论出自课件《{title}》「{q['tag']}」一节。"


def kpt_of(q, doc_title=""):
    """知识点标签：元素/化合物用固定层级，概念与专题带上所属课件标题。"""
    if q["area"] in ("concept", "topic"):
        names = [AREA_LABEL[q["area"]], doc_title, q["tag"]]
    else:
        pair = KPT_MAP.get(q["area"], {}).get(q["tag"])
        names = list(pair) if pair else [AREA_LABEL[q["area"]], q["tag"]]
    out = []
    for name in names:
        name = plain(name).strip()
        if name and name not in out:
            out.append(name)
    return out


def enrich_question(q, idx):
    """重写解析：保留原有结论句，补上课件依据与易错提醒；同时写入知识点标签。"""
    base = q.get("explain", "")
    cut = len(base)
    for mark in (NOTE_EVIDENCE, NOTE_PITFALL):
        pos = base.find(mark)
        if pos > 0:
            cut = min(cut, pos)
    base = base[:cut].rstrip()

    src = strip_hash(q.get("source"))
    evidence = ""
    if q["area"] == "element":
        e = _element_of(q, idx)
        if e:
            evidence = element_evidence(e, q, base)
    elif q["area"] == "compound":
        c = idx["compounds"].get(src)
        if c:
            evidence = compound_evidence(c, q, base)
        elif "#compounds" in (q.get("source") or ""):
            evidence = "该结论出自课件首页「常见化合物」列表中化学式与名称的对应关系。"
    else:
        doc = idx["docs"].get(src)
        if doc:
            evidence = doc_evidence(doc, q)

    text = base
    if evidence:
        text = (text + " " if text else "") + NOTE_EVIDENCE + evidence
    pitfall = PITFALL.get((q["area"], q["tag"])) or PITFALL_AREA.get(q["area"], "")
    if pitfall:
        text += " " + NOTE_PITFALL + pitfall
    q["explain"] = text

    doc = idx["docs"].get(src, {}) if q["area"] in ("concept", "topic") else {}
    q["kpt"] = kpt_of(q, doc.get("title", ""))
    return q


def enrich_bank(bank, data, only_batch=None):
    idx = build_index(data)
    changed = 0
    for q in bank["questions"]:
        if only_batch and q.get("batch") != only_batch:
            continue
        enrich_question(q, idx)
        changed += 1
    return changed


# ---------------------------------------------------------------------------
# 题库增量写入
# ---------------------------------------------------------------------------

def load_bank(path):
    if not path.exists():
        return {"version": 1, "updated": "", "batches": [], "questions": []}
    try:
        bank = json.loads(path.read_text(encoding="utf-8"))
    except Exception as exc:
        raise SystemExit(f"题库文件无法解析：{path}（{exc}）")
    if not isinstance(bank.get("questions"), list):
        raise SystemExit(f"题库文件结构异常：{path}")
    return bank


def save_json(path, payload):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")),
                   encoding="utf-8")
    tmp.replace(path)


def generate_batch(bank, count, data, seed):
    rng = random.Random(seed)
    pools = build_pools(data)
    existing_fp = {q["fp"] for q in bank["questions"]}
    core_counts = collections.Counter(q.get("core", "") for q in bank["questions"])

    need = {a: int(round(count * QUOTAS[a] / 1000)) for a in AREA_ORDER}
    diff = count - sum(need.values())
    for a in AREA_ORDER:
        if diff <= 0:
            break
        need[a] += 1
        diff -= 1

    accepted = []
    # 先按约 12% 的比例投放多选题，其余名额再用单选/多选混合填满
    multi_budget = {a: max(1, int(round(need[a] * 0.12))) for a in AREA_ORDER}

    def fill(cap_limit, only_multi=False):
        cap = DEFAULT_VARIANTS
        while cap <= cap_limit and sum(need.values()) > 0:
            progressed = False
            for area in AREA_ORDER:
                if need[area] <= 0 or not pools[area]:
                    continue
                if only_multi and multi_budget[area] <= 0:
                    continue
                while need[area] > 0:
                    if only_multi and multi_budget[area] <= 0:
                        break
                    order = list(pools[area])
                    rng.shuffle(order)
                    inner = False
                    for factory in order:
                        if need[area] <= 0:
                            break
                        if only_multi and multi_budget[area] <= 0:
                            break
                        try:
                            q = factory(rng)
                        except Exception:
                            continue
                        if not q:
                            continue
                        if only_multi and q["type"] != "multi":
                            continue
                        fp = fingerprint(q)
                        core = q.get("core", "")
                        if fp in existing_fp or core_counts[core] >= cap:
                            continue
                        q["fp"] = fp
                        existing_fp.add(fp)
                        core_counts[core] += 1
                        accepted.append(q)
                        need[area] -= 1
                        progressed = True
                        inner = True
                        if only_multi:
                            multi_budget[area] -= 1
                    if not inner:
                        break
            if not progressed:
                cap += 2

    fill(8, only_multi=True)
    fill(40)

    if sum(need.values()) > 0:
        raise SystemExit("可用题目池不足，无法凑满本次数量：" +
                         "，".join(f"{AREA_LABEL[a]}缺 {n}" for a, n in need.items() if n > 0))

    rng.shuffle(accepted)
    start = len(bank["questions"]) + 1
    batch_id = len(bank["batches"]) + 1
    for i, q in enumerate(accepted):
        q["id"] = f"q{start + i:06d}"
        q["batch"] = batch_id
    bank["questions"].extend(accepted)
    bank["batches"].append({
        "id": batch_id,
        "created": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "count": len(accepted),
        "seed": seed,
    })
    bank["updated"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    return accepted, batch_id


def validate(bank):
    seen = set()
    for q in bank["questions"]:
        assert q["type"] in ("single", "multi"), q
        assert 2 <= len(q["options"]) <= MAX_OPTIONS, q["id"]
        keys = [plain(x) for x in q["options"]]
        assert len(keys) == len(set(keys)), q["id"]
        assert q["answer"], q["id"]
        assert all(0 <= i < len(keys) for i in q["answer"]), q["id"]
        if q["type"] == "single":
            assert len(q["answer"]) == 1, q["id"]
        else:
            assert 2 <= len(q["answer"]) <= 4, q["id"]
        assert q["fp"] not in seen, q["id"]
        seen.add(q["fp"])

# ---------------------------------------------------------------------------
# 题库页面
# ---------------------------------------------------------------------------

PAGE_HEAD = """<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#f7f4ec">
<title>化学题库 · 化学基础知识</title>
<link rel="icon" type="image/png" href="../assets/favicon.png?v=2">
<style>
:root{--paper:#f7f4ec;--card:#fffdf8;--ink:#24211c;--soft:#6e675c;--faint:#8b8377;
--line:#e4ddd0;--accent:#215c58;--accent-soft:#e7efec;--copper:#b05a33;
--good:#2f7d4f;--good-soft:#e8f4ec;--bad:#b3392e;--bad-soft:#fbeae7;
--serif:"Iowan Old Style","Songti SC","Noto Serif SC","STSong",Georgia,serif;
--sans:-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--paper);color:var(--ink);font-family:var(--sans);line-height:1.7;
background-image:radial-gradient(rgba(80,68,46,.05) 1px,transparent 1.2px);background-size:24px 24px}
.wrap{max-width:1000px;margin:0 auto;padding:0 22px}
.bank-head{padding:46px 0 12px}
.eyebrow{margin:0 0 8px;font-size:12px;letter-spacing:.24em;color:var(--copper);font-weight:600}
h1{margin:0 0 10px;font-family:var(--serif);font-size:36px;font-weight:600;letter-spacing:.04em}
.lede{margin:0;color:var(--soft);font-size:14px;max-width:760px}
.stats{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.chip{display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border:1px solid var(--line);
border-radius:999px;background:var(--card);font-size:12.5px;color:var(--soft)}
.chip b{color:var(--accent);font-size:13.5px}
.toolbar{position:sticky;top:0;z-index:20;display:flex;flex-wrap:wrap;gap:10px 14px;align-items:flex-end;
padding:12px 0;margin:8px 0 0;background:rgba(247,244,236,.94);backdrop-filter:blur(8px);
border-bottom:1px solid var(--line)}
.field{display:flex;flex-direction:column;gap:3px;font-size:11.5px;color:var(--faint)}
.field span{letter-spacing:.08em}
.field select,.field input{font:inherit;font-size:13px;color:var(--ink);background:var(--card);
border:1px solid var(--line);border-radius:8px;padding:6px 9px;min-width:110px;outline:none}
.field select:focus,.field input:focus{border-color:var(--accent)}
.field.grow{flex:1;min-width:180px}
.field.grow input{width:100%}
.scorebar{display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;padding:12px 0 2px;font-size:13px;color:var(--soft)}
.scorebar b{color:var(--accent)}
.scorebar .reset{margin-left:auto;font:inherit;font-size:12.5px;color:var(--soft);background:none;
border:1px solid var(--line);border-radius:8px;padding:4px 10px;cursor:pointer}
.scorebar .reset:hover{border-color:var(--bad);color:var(--bad)}
.resultline{color:var(--faint);font-size:12.5px;margin:6px 0 14px}
.list{display:flex;flex-direction:column;gap:16px}
.qcard{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:20px 22px 18px;
box-shadow:0 2px 10px rgba(62,50,32,.04)}
.qhead{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:10px;font-size:11.5px;color:var(--faint)}
.qno{font-family:var(--serif);font-size:15px;color:var(--copper);font-weight:600}
.qtag{padding:2px 8px;border:1px solid var(--line);border-radius:999px;background:var(--paper)}
.qtype{padding:2px 8px;border-radius:999px;background:var(--accent-soft);color:var(--accent)}
.qtype.multi{background:#f7ece2;color:var(--copper)}
.qb{margin-left:auto}
.stem{font-size:15.5px;line-height:1.95;margin:0 0 14px;word-break:break-word}
.stem sub,.stem sup{font-size:.72em}
.nuc{display:inline-flex;flex-direction:column;align-items:flex-end;margin-right:2px;
font-size:.72em;line-height:1.08;color:var(--soft);vertical-align:.05em}
.nuc-sym{font-family:var(--serif);font-size:15px;font-weight:700;color:var(--ink)}
.opt .nuc{font-size:.62em}
.opt .nuc-sym{font-size:13px}
.cond{font-size:11.5px;color:var(--copper);margin:0 4px;padding:0 4px;border:1px solid var(--line);
border-radius:4px;vertical-align:1px}
.arw{color:var(--copper);font-weight:600;margin:0 2px}
.opts{display:grid;grid-template-columns:1fr 1fr;gap:8px 12px}
.opt{display:flex;align-items:flex-start;gap:9px;text-align:left;font:inherit;font-size:14px;
line-height:1.75;color:var(--ink);background:#fff;border:1px solid var(--line);border-radius:10px;
padding:9px 12px;cursor:pointer;transition:border-color .15s,background .15s}
.opt:hover{border-color:#c9bfae}
.opt b{flex:0 0 auto;width:20px;height:20px;line-height:20px;text-align:center;border-radius:50%;
background:var(--paper);color:var(--soft);font-size:11.5px;margin-top:2px}
.opt.on{border-color:var(--accent);background:var(--accent-soft)}
.opt.on b{background:var(--accent);color:#fff}
.opt.ok{border-color:var(--good);background:var(--good-soft)}
.opt.ok b{background:var(--good);color:#fff}
.opt.bad{border-color:var(--bad);background:var(--bad-soft)}
.opt.bad b{background:var(--bad);color:#fff}
.opt[disabled]{cursor:default}
.qacts{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:13px}
.btn{font:inherit;font-size:13px;padding:6px 14px;border-radius:8px;border:1px solid var(--line);
background:var(--paper);color:var(--soft);cursor:pointer}
.btn:hover{border-color:var(--accent);color:var(--accent)}
.btn.primary{background:var(--accent);border-color:var(--accent);color:#fff}
.btn.primary:hover{background:#1a4a46;color:#fff}
.verdict{font-size:12.5px;margin-left:2px}
.verdict.good{color:var(--good)}
.verdict.bad{color:var(--bad)}
.hintbox,.ansbox{margin-top:11px;padding:11px 13px;border-radius:10px;font-size:13.5px;line-height:1.85}
.hintbox{background:#f6f1e4;border:1px dashed #d8c9a8;color:#5b4a2c}
.ansbox{background:var(--accent-soft);border:1px solid #c8dbd6;color:#1d4a46}
.hintbox b,.ansbox b{display:inline-block;margin-right:6px;color:var(--copper)}
.ansbox .ana{display:block;margin:5px 0 6px;color:#33544f}
.ansbox .note{color:var(--accent);font-weight:600;margin:0 2px}
.ansbox a{color:var(--accent);font-size:12.5px}
.pager{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;padding:26px 0 10px}
.pager button,.pager input{font:inherit;font-size:13px;padding:6px 12px;border-radius:8px;
border:1px solid var(--line);background:var(--card);color:var(--soft);cursor:pointer}
.pager button:hover:not(:disabled){border-color:var(--accent);color:var(--accent)}
.pager button:disabled{opacity:.45;cursor:default}
.pager input{width:64px;text-align:center;cursor:text}
.pager .pinfo{font-size:12.5px;color:var(--faint)}
.bank-foot{padding:26px 0 100px;font-size:12px;color:var(--faint);text-align:center}
.bank-foot code{font-family:"SF Mono",Menlo,monospace;font-size:11.5px;color:var(--soft)}
.empty{padding:60px 0;text-align:center;color:var(--faint);font-size:14px}
@media (max-width:720px){
.wrap{padding:0 12px}
.bank-head{padding:30px 0 8px}
h1{font-size:28px}
.lede{font-size:13px}
.toolbar{gap:8px 10px}
.field{flex:1 1 46%}
.field select,.field input{min-width:0;width:100%}
.field.grow{flex:1 1 100%}
.qcard{padding:16px 14px 15px;border-radius:12px}
.opts{grid-template-columns:1fr}
.stem{font-size:14.5px}
.bank-foot{padding-bottom:80px}
}
</style>
</head>
<body>
<header class="bank-head">
  <div class="wrap">
    <p class="eyebrow">CHEMISTRY · QUESTION BANK</p>
    <h1>化学题库</h1>
    <p class="lede">题目取自化学课件中的化合物、元素、概念与专题内容，全部为单项或多项选择题。每次运行脚本新增 1000 题，旧题保留；提交只判断对错，点「查看答案」才显示正确选项与解析。</p>
    <div class="stats" id="stats"></div>
  </div>
</header>
<main class="wrap">
  <div class="toolbar">
    <label class="field"><span>批次</span><select id="f-batch"></select></label>
    <label class="field"><span>知识点</span><select id="f-area"></select></label>
    <label class="field"><span>题型</span><select id="f-type"></select></label>
    <label class="field"><span>每页</span><select id="f-size"><option value="20">20 题</option><option value="50">50 题</option><option value="100">100 题</option></select></label>
    <label class="field grow"><span>搜索</span><input id="f-q" type="search" placeholder="输入物质、元素、关键词…"></label>
  </div>
  <div class="scorebar" id="scorebar"></div>
  <p class="resultline" id="resultline"></p>
  <div class="list" id="list"></div>
  <nav class="pager" id="pager"></nav>
</main>
<footer class="bank-foot">题库由 <code>tools/chem-papergen.py</code> 生成 · 内容来自《化学基础知识》课件</footer>
"""

PAGE_SCRIPT = r"""
const BANK = __DATA__;
const ITEMS = BANK.items;
const BYID = {};
ITEMS.forEach(function (q) { BYID[q.id] = q; });

const STATE = { batch: 'all', area: 'all', type: 'all', q: '', size: 20, page: 1 };
const STORE = 'chem-bank-v1:results';
let RESULTS = {};
try { RESULTS = JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch (e) { RESULTS = {}; }

const $ = function (id) { return document.getElementById(id); };
const listEl = $('list');
const pagerEl = $('pager');
const scoreEl = $('scorebar');

function saveResults() {
  try { localStorage.setItem(STORE, JSON.stringify(RESULTS)); } catch (e) { /* 忽略隐私模式限制 */ }
}

function initFilters() {
  const batches = ['<option value="all">全部批次</option>'];
  BANK.batches.forEach(function (b) {
    batches.push('<option value="' + b.id + '">第 ' + b.id + ' 批（' + b.count + ' 题）</option>');
  });
  $('f-batch').innerHTML = batches.join('');

  const areas = ['<option value="all">全部知识点</option>'];
  BANK.areas.forEach(function (a) {
    areas.push('<option value="' + a.key + '">' + a.label + '（' + a.count + '）</option>');
  });
  $('f-area').innerHTML = areas.join('');

  $('f-type').innerHTML = '<option value="all">全部题型</option>' +
    '<option value="single">单选</option><option value="multi">多选</option>';

  $('f-batch').addEventListener('change', function (e) { STATE.batch = e.target.value; STATE.page = 1; render(); });
  $('f-area').addEventListener('change', function (e) { STATE.area = e.target.value; STATE.page = 1; render(); });
  $('f-type').addEventListener('change', function (e) { STATE.type = e.target.value; STATE.page = 1; render(); });
  $('f-size').addEventListener('change', function (e) { STATE.size = parseInt(e.target.value, 10); STATE.page = 1; render(); });
  let timer = null;
  $('f-q').addEventListener('input', function (e) {
    clearTimeout(timer);
    const value = e.target.value;
    timer = setTimeout(function () { STATE.q = value; STATE.page = 1; render(); }, 180);
  });
}

function filtered() {
  const kw = STATE.q.trim().toLowerCase();
  return ITEMS.filter(function (q) {
    if (STATE.batch !== 'all' && String(q.batch) !== STATE.batch) return false;
    if (STATE.area !== 'all' && q.area !== STATE.area) return false;
    if (STATE.type !== 'all' && q.type !== STATE.type) return false;
    if (kw && q.search.indexOf(kw) < 0) return false;
    return true;
  });
}

function explainHTML(text) {
  return String(text || '')
    .replace(/【依据】/g, '<b class="note">依据</b>：')
    .replace(/【易错】/g, '<b class="note">易错</b>：');
}

function cardHTML(q) {
  const letters = 'ABCDEF';
  const opts = q.options.map(function (o, i) {
    return '<button type="button" class="opt" data-i="' + i + '"><b>' + letters[i] + '</b><span>' + o + '</span></button>';
  }).join('');
  return '<article class="qcard" data-id="' + q.id + '">' +
    '<div class="qhead"><span class="qno">' + parseInt(q.id.slice(1), 10) + '</span>' +
    '<span class="qtag">' + ((q.kpt && q.kpt.length) ? q.kpt.join(' · ') : (q.areaLabel + ' · ' + q.tag)) + '</span>' +
    '<span class="qtype ' + q.type + '">' + (q.type === 'multi' ? '多选' : '单选') + '</span>' +
    '<span class="qb">第 ' + q.batch + ' 批</span></div>' +
    '<p class="stem">' + q.stem + '</p>' +
    '<div class="opts">' + opts + '</div>' +
    '<div class="qacts"><button type="button" class="btn primary" data-act="submit">提交</button>' +
    '<button type="button" class="btn" data-act="hint">思路提示</button>' +
    '<button type="button" class="btn" data-act="ans">查看答案</button>' +
    '<span class="verdict"></span></div>' +
    '<div class="hintbox" hidden><b>思路提示</b>' + q.hint + '</div>' +
    '<div class="ansbox" hidden><b>正确答案</b>' +
    q.answer.map(function (i) { return letters[i]; }).join('、') +
    '<span class="ana">' + explainHTML(q.explain) + '</span>' +
    '<a href="../' + q.source + '" target="_blank" rel="noopener">查看课件原文 →</a></div></article>';
}

function setVerdict(card, text, cls) {
  const v = card.querySelector('.verdict');
  v.textContent = text;
  v.className = 'verdict' + (cls ? ' ' + cls : '');
}

function toggleOpt(card, opt) {
  if (card.classList.contains('revealed')) return;
  const q = BYID[card.dataset.id];
  if (q.type === 'single') {
    const wasOn = opt.classList.contains('on');
    card.querySelectorAll('.opt').forEach(function (o) { o.classList.remove('on'); });
    if (!wasOn) opt.classList.add('on');
  } else {
    opt.classList.toggle('on');
  }
}

function submitCard(card) {
  if (card.classList.contains('revealed')) return;
  const q = BYID[card.dataset.id];
  const sel = [];
  card.querySelectorAll('.opt.on').forEach(function (o) { sel.push(parseInt(o.dataset.i, 10)); });
  sel.sort(function (a, b) { return a - b; });
  if (!sel.length) { setVerdict(card, '请先选择答案', ''); return; }
  const ok = sel.length === q.answer.length && sel.every(function (i) { return q.answer.indexOf(i) >= 0; });
  card.querySelectorAll('.opt').forEach(function (o) {
    const i = parseInt(o.dataset.i, 10);
    o.classList.remove('ok', 'bad');
    if (sel.indexOf(i) >= 0) o.classList.add(q.answer.indexOf(i) >= 0 ? 'ok' : 'bad');
  });
  setVerdict(card, ok ? '回答正确' : '回答错误，可调整后再次提交', ok ? 'good' : 'bad');
  RESULTS[q.id] = { sel: sel, ok: ok, revealed: false };
  saveResults();
  renderScore(filtered());
}

function revealCard(card, record) {
  const q = BYID[card.dataset.id];
  card.classList.add('revealed');
  card.querySelectorAll('.opt').forEach(function (o) {
    const i = parseInt(o.dataset.i, 10);
    if (q.answer.indexOf(i) >= 0) { o.classList.add('ok'); o.classList.remove('bad'); }
    o.disabled = true;
  });
  card.querySelector('.ansbox').hidden = false;
  const rec = RESULTS[q.id];
  if (!rec || !rec.sel.length) {
    if (record) { RESULTS[q.id] = { sel: [], ok: false, revealed: true }; saveResults(); }
  } else if (record) {
    rec.revealed = true;
    saveResults();
  }
}

function restoreCard(card) {
  const q = BYID[card.dataset.id];
  const rec = RESULTS[q.id];
  if (!rec) return;
  const sel = rec.sel || [];
  card.querySelectorAll('.opt').forEach(function (o) {
    const i = parseInt(o.dataset.i, 10);
    if (sel.indexOf(i) >= 0) {
      o.classList.add('on');
      if (rec.sel.length) o.classList.add(q.answer.indexOf(i) >= 0 ? 'ok' : 'bad');
    }
  });
  if (sel.length) setVerdict(card, rec.ok ? '已答对（记录）' : '已答错（记录）', rec.ok ? 'good' : 'bad');
  if (rec.revealed) revealCard(card, false);
}

function renderScore(shown) {
  const answered = Object.keys(RESULTS).filter(function (id) {
    return BYID[id] && RESULTS[id].sel && RESULTS[id].sel.length;
  });
  const correct = answered.filter(function (id) { return RESULTS[id].ok; }).length;
  const rate = answered.length ? Math.round(correct / answered.length * 100) : 0;
  const inView = shown ? shown.filter(function (q) {
    return RESULTS[q.id] && RESULTS[q.id].sel && RESULTS[q.id].sel.length;
  }).length : 0;
  scoreEl.innerHTML = '<span>已答 <b>' + answered.length + '</b> 题</span>' +
    '<span>答对 <b>' + correct + '</b> 题</span>' +
    '<span>正确率 <b>' + rate + '%</b></span>' +
    (shown ? '<span>当前筛选已答 <b>' + inView + '</b> / ' + shown.length + '</span>' : '') +
    '<button type="button" class="reset" data-act="reset">清空答题记录</button>';
}

function renderPager(total, pages) {
  const page = STATE.page;
  pagerEl.innerHTML = '<button type="button" data-page="prev"' + (page <= 1 ? ' disabled' : '') + '>上一页</button>' +
    '<span class="pinfo">第 ' + page + ' / ' + pages + ' 页</span>' +
    '<input type="number" min="1" max="' + pages + '" value="' + page + '" aria-label="跳转页码">' +
    '<button type="button" data-page="next"' + (page >= pages ? ' disabled' : '') + '>下一页</button>';
}

function render() {
  const shown = filtered();
  const pages = Math.max(1, Math.ceil(shown.length / STATE.size));
  STATE.page = Math.min(Math.max(1, STATE.page), pages);
  const start = (STATE.page - 1) * STATE.size;
  const slice = shown.slice(start, start + STATE.size);
  listEl.innerHTML = slice.length ? slice.map(cardHTML).join('') :
    '<div class="empty">没有符合条件的题目，试试调整筛选条件。</div>';
  slice.forEach(function (q) {
    const card = listEl.querySelector('[data-id="' + q.id + '"]');
    if (card) restoreCard(card);
  });
  $('resultline').textContent = '筛选结果 ' + shown.length + ' 题' +
    (shown.length ? '，本页显示第 ' + (start + 1) + '～' + (start + slice.length) + ' 题' : '');
  renderPager(shown.length, pages);
  renderScore(shown);
}

listEl.addEventListener('click', function (e) {
  const opt = e.target.closest('.opt');
  if (opt && !opt.disabled) {
    toggleOpt(opt.closest('.qcard'), opt);
    return;
  }
  const act = e.target.closest('[data-act]');
  if (!act) return;
  const card = act.closest('.qcard');
  if (!card) return;
  if (act.dataset.act === 'submit') submitCard(card);
  if (act.dataset.act === 'hint') {
    const box = card.querySelector('.hintbox');
    box.hidden = !box.hidden;
  }
  if (act.dataset.act === 'ans') revealCard(card, true);
});

pagerEl.addEventListener('click', function (e) {
  const btn = e.target.closest('[data-page]');
  if (!btn || btn.disabled) return;
  const shown = filtered();
  const pages = Math.max(1, Math.ceil(shown.length / STATE.size));
  if (btn.dataset.page === 'prev') STATE.page = Math.max(1, STATE.page - 1);
  if (btn.dataset.page === 'next') STATE.page = Math.min(pages, STATE.page + 1);
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

pagerEl.addEventListener('change', function (e) {
  if (e.target.tagName !== 'INPUT') return;
  const shown = filtered();
  const pages = Math.max(1, Math.ceil(shown.length / STATE.size));
  const value = parseInt(e.target.value, 10) || 1;
  STATE.page = Math.min(Math.max(1, value), pages);
  render();
});

scoreEl.addEventListener('click', function (e) {
  if (!e.target.closest('[data-act="reset"]')) return;
  if (!window.confirm('清空本机保存的全部答题记录？')) return;
  RESULTS = {};
  saveResults();
  document.querySelectorAll('.qcard').forEach(function (card) {
    card.classList.remove('revealed');
    card.querySelectorAll('.opt').forEach(function (o) {
      o.classList.remove('on', 'ok', 'bad');
      o.disabled = false;
    });
    card.querySelector('.ansbox').hidden = true;
    setVerdict(card, '', '');
  });
  renderScore(filtered());
});

initFilters();
render();
"""

def page_payload(bank):
    counts = collections.Counter(q["area"] for q in bank["questions"])
    types = collections.Counter(q["type"] for q in bank["questions"])
    areas = [{"key": a, "label": AREA_LABEL[a], "count": counts.get(a, 0)} for a in AREA_ORDER]
    items = []
    for q in bank["questions"]:
        search = " ".join([
            plain(q["stem"]), " ".join(plain(x) for x in q["options"]),
            plain(q["explain"]), q["tag"], " ".join(q.get("kpt", [])),
            AREA_LABEL[q["area"]],
            f"第{q['batch']}批", q["id"],
        ]).lower()
        items.append({
            "id": q["id"], "batch": q["batch"], "area": q["area"],
            "areaLabel": AREA_LABEL[q["area"]], "tag": q["tag"], "type": q["type"],
            "kpt": q.get("kpt", []),
            "stem": q["stem"], "options": q["options"], "answer": q["answer"],
            "hint": q["hint"], "explain": q["explain"], "source": q["source"],
            "search": search,
        })
    stats = [
        ("总题数", len(bank["questions"])),
        ("批次", len(bank["batches"])),
        ("单选", types.get("single", 0)),
        ("多选", types.get("multi", 0)),
    ] + [(AREA_LABEL[a], counts.get(a, 0)) for a in AREA_ORDER]
    return {
        "batches": [{"id": b["id"], "count": b["count"], "created": b["created"]}
                    for b in bank["batches"]],
        "areas": areas,
        "items": items,
        "stats": stats,
    }


def render_page(bank, path):
    payload = page_payload(bank)
    stats_html = "".join(f'<span class="chip">{k} <b>{v}</b></span>' for k, v in payload["stats"])
    data_json = json.dumps(
        {"batches": payload["batches"], "areas": payload["areas"], "items": payload["items"]},
        ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    script = PAGE_SCRIPT.replace("__DATA__", data_json)
    page = PAGE_HEAD.replace('<div class="stats" id="stats"></div>',
                             f'<div class="stats" id="stats">{stats_html}</div>')
    page += "<script>\n" + script + "\n</script>\n"
    analytics = Path(os.path.relpath(ROOT / "dt.js", path.parent)).as_posix()
    widget = Path(os.path.relpath(CHEM / "assets/quiz-widget.js", path.parent)).as_posix()
    page += f'<script src="{html.escape(analytics)}"></script>\n'
    page += f'<script defer src="{html.escape(widget)}"></script>\n</body>\n</html>\n'
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(page, encoding="utf-8")
    tmp.replace(path)
    return len(page.encode("utf-8"))


def print_stats(bank):
    counts = collections.Counter(q["area"] for q in bank["questions"])
    types = collections.Counter(q["type"] for q in bank["questions"])
    print(f"题库共 {len(bank['questions'])} 题，{len(bank['batches'])} 批")
    print("  按知识点：" + "，".join(f"{AREA_LABEL[a]} {counts.get(a, 0)}" for a in AREA_ORDER))
    print(f"  按题型：单选 {types.get('single', 0)}，多选 {types.get('multi', 0)}")
    for b in bank["batches"]:
        print(f"  第 {b['id']} 批：{b['count']} 题（{b['created']}）")


def main():
    parser = argparse.ArgumentParser(description="化学题库生成器（增量追加）")
    parser.add_argument("--count", type=int, default=1000, help="本次新增题目数量，默认 1000")
    parser.add_argument("--seed", type=int, default=None, help="随机种子，默认取当前时间")
    parser.add_argument("--out", default=None, help="输出目录，默认 chemistry/bank")
    parser.add_argument("--rebuild", action="store_true", help="只重建页面，不新增题目")
    parser.add_argument("--refresh", action="store_true",
                        help="重写现有题目的解析与知识点标签（不新增题目）")
    parser.add_argument("--stats", action="store_true", help="只输出题库统计")
    args = parser.parse_args()

    if args.count <= 0:
        raise SystemExit("--count 必须为正整数")

    out_dir = Path(args.out).expanduser().resolve() if args.out else CHEM / "bank"
    data_path = out_dir / "questions.json"
    page_path = out_dir / "index.html"

    data = load_data()
    print(f"[1/4] 解析课件：{len(data['compounds'])} 个化合物页、{len(data['elements'])} 个元素页、"
          f"{len(data['concepts'])} 个概念页、{len(data['topics'])} 个专题页")

    bank = load_bank(data_path)
    if args.stats:
        print_stats(bank)
        return

    if args.refresh:
        if not bank["questions"]:
            raise SystemExit("题库为空，无法重写解析")
        changed = enrich_bank(bank, data)
        bank["updated"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        save_json(data_path, bank)
        print(f"[2/4] 重写解析与知识点标签：{changed} 题（不新增题目）")
        print(f"[3/4] 写入题库：{data_path}（累计 {len(bank['questions'])} 题）")
    elif args.rebuild:
        if not bank["questions"]:
            raise SystemExit("题库为空，无法只重建页面")
        print(f"[2/4] 跳过新增：沿用现有 {len(bank['questions'])} 题")
        print(f"[3/4] 题库文件：{data_path}")
    else:
        seed = args.seed if args.seed is not None else int(datetime.now().timestamp())
        new, batch_id = generate_batch(bank, args.count, data, seed)
        enrich_bank(bank, data, only_batch=batch_id)
        validate(bank)
        save_json(data_path, bank)
        counts = collections.Counter(q["area"] for q in new)
        print(f"[2/4] 生成第 {batch_id} 批：新增 {len(new)} 题（" +
              " / ".join(f"{AREA_LABEL[a]} {counts.get(a, 0)}" for a in AREA_ORDER) +
              f"），随机种子 {seed}")
        print(f"[3/4] 写入题库：{data_path}（累计 {len(bank['questions'])} 题）")

    size = render_page(bank, page_path)
    print(f"[4/4] 重建页面：{page_path}（{size / 1024:.1f} KB）")
    print_stats(bank)


if __name__ == "__main__":
    main()
