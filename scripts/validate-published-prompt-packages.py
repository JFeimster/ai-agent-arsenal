from pathlib import Path
import hashlib, json, re
from jsonschema import Draft202012Validator
root = Path("ai-tools/prompts")
all_ids = set()
all_slugs = set()
for name, prefix, count in [("loan-broker-ai-playbook", "LB", 25), ("business-funding-ai-prompts", "BF", 15)]:
    p = root / name
    def load(file): return json.loads((p / file).read_text(encoding="utf-8"))
    meta, pkg, schema, workflows = [load(f) for f in ["collection.json", "prompts.json", "prompts.schema.json", "workflows.json"]]
    Draft202012Validator.check_schema(schema)
    Draft202012Validator(schema).validate(pkg)
    c = pkg["collection"]
    assert all(c[k] == v for k,v in meta.items())
    assert hashlib.sha256((p / c["source"]["artifact"]).read_bytes()).hexdigest() == c["source"]["sha256"]
    assert len(pkg["prompts"]) == count
    assert [x["id"] for x in pkg["prompts"]] == [f"{prefix}-{i:03d}" for i in range(1,count+1)]
    ids = {x["id"] for x in pkg["prompts"]}
    slugs = {x["slug"] for x in pkg["prompts"]}
    assert len(slugs) == count and not ids & all_ids and not slugs & all_slugs
    all_ids.update(ids); all_slugs.update(slugs)
    by_id = {x["id"]:x for x in pkg["prompts"]}
    assert sorted(x for cat in c["categories"] for x in cat["prompt_ids"]) == sorted(ids)
    assert all(by_id[x]["category"] == cat["id"] for cat in c["categories"] for x in cat["prompt_ids"])
    def validate_fields(text, variables):
        tokens = set(re.findall(r"\[[^\]]+\]", text))
        assert tokens == {v["placeholder"] for v in variables}
        assert len(variables) == len(tokens) == len({v["key"] for v in variables})
    for row in pkg["prompts"]:
        validate_fields(row["template"], row["variables"])
        assert row["human_review_required"] is True
    master = c["master_prompt"]
    validate_fields("\n\n".join(master["paragraphs"]), master["variables"])
    assert all(x in (p / "master-prompt.md").read_text(encoding="utf-8") for x in master["paragraphs"])
    assert workflows["version"] == c["version"]
    for workflow in workflows["workflows"]:
        for i, step in enumerate(workflow["steps"],1):
            assert step["order"] == i and step["prompt_id"] in ids and step["human_review_required"]
    print(f"Validated {name}: {count} prompts")
assert hashlib.sha256((root / "loan-broker-ai-playbook/prompts.json").read_bytes()).hexdigest() == "382383896255e0adec483a044345e73f10806f7a5d9d340d90d5a8327e67d953"
assert len(all_ids) == 40
print("40 approved prompts; existing broker package unchanged.")
