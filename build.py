import json
import os
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))

def load_json(rel_path):
    full = os.path.join(ROOT, rel_path)
    with open(full, "r", encoding="utf-8") as f:
        return json.load(f)

def load_text(rel_path):
    full = os.path.join(ROOT, rel_path)
    with open(full, "r", encoding="utf-8") as f:
        return f.read()

def main():
    chapters = load_json("data/chapters.json")
    questions = (
        load_json("data/part1_a.json")
        + load_json("data/part1_b.json")
        + load_json("data/part1_c.json")
        + load_json("data/part2.json")
    )

    # Strict Integrity Validation
    assert len(chapters) == 19, f"Expected 19 chapters, got {len(chapters)}"
    assert len(questions) == 325, f"Expected 325 questions, got {len(questions)}"

    ch_map = {c["id"]: c for c in chapters}
    seen_ids = set()
    type_counts = {}

    for idx, q in enumerate(questions, start=1):
        qid = q["id"]
        assert qid == idx, f"Sequential ID mismatch at index {idx}: got {qid}"
        assert qid not in seen_ids, f"Duplicate question ID: {qid}"
        seen_ids.add(qid)

        cid = q["chapterId"]
        assert cid in ch_map, f"Unknown chapterId {cid} in Q{qid}"
        lo, hi = ch_map[cid]["qRange"]
        assert lo <= qid <= hi, f"Q{qid} outside chapter {cid} range [{lo}, {hi}]"

        qtype = q["type"]
        type_counts[qtype] = type_counts.get(qtype, 0) + 1
        assert q.get("stem", "").strip(), f"Empty stem in Q{qid}"
        assert q.get("explanation", "").strip(), f"Empty explanation in Q{qid}"

        if qtype == "choice":
            assert len(q.get("options", [])) == 4, f"Q{qid} must have 4 options"
            assert q["answer"] in ("A", "B", "C", "D"), f"Q{qid} invalid choice answer: {q['answer']}"
        elif qtype == "judge":
            assert isinstance(q["answer"], bool), f"Q{qid} judge answer must be boolean"
        elif qtype == "fill":
            assert len(q.get("blanks", [])) >= 1, f"Q{qid} fill missing blanks array"
            blank_slots = q["stem"].count("____")
            if blank_slots != len(q["blanks"]):
                print(f"[WARN] Q{qid} stem has {blank_slots} '____' slots vs {len(q['blanks'])} blanks")
        else:
            assert isinstance(q.get("answer"), str) and q["answer"].strip(), f"Q{qid} missing answer"

    # Build single standalone HTML
    template = load_text("src/template.html")
    css = load_text("src/styles.css")
    diagrams_js = load_text("src/diagrams.js")
    app_js = load_text("src/app.js")

    data_json = json.dumps({"chapters": chapters, "questions": questions}, ensure_ascii=False)
    # Escape </script> defensively if ever present
    data_json = data_json.replace("</script>", "<\\/script>")

    out_html = (
        template
        .replace("/*__INLINE_CSS__*/", css)
        .replace("/*__INLINE_DATA__*/", data_json)
        .replace("/*__INLINE_DIAGRAMS__*/", diagrams_js)
        .replace("/*__INLINE_APP__*/", app_js)
    )

    out_path = os.path.join(ROOT, "工程热力学与传热学_可交互复习书.html")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(out_html)

    size_kb = os.path.getsize(out_path) / 1024
    print(f"SUCCESS: Built {out_path} ({size_kb:.1f} KB)")
    print(f"Verified: {len(chapters)} chapters, {len(questions)} sequential questions (1..325)")
    print("Type distribution:", type_counts)

if __name__ == "__main__":
    main()
