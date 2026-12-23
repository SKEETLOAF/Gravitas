"""Copy missing game craft skills to Codex and/or Claude Code. Python 3.9+."""
import argparse
import os
from pathlib import Path
import shutil
import sys

SOURCE = Path(__file__).resolve().parent / "Skills"
SKILLS = ("craft-ui-ux", "craft-modeling", "craft-vfx", "craft-animation",
          "craft-cutscenes", "craft-directing")
FILES = ("SKILL.md", "references/field-notes.md", "agents/openai.yaml")
AGENTS = {"codex": ".agents", "claude": ".claude"}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--agent", choices=(*AGENTS, "both"), default="both")
    parser.add_argument("--check", action="store_true", help="Report status without writing files")
    args = parser.parse_args()
    for name in SKILLS:
        for part in FILES:
            src = SOURCE / name / part
            if not src.is_file() or not src.resolve().is_relative_to(SOURCE.resolve()):
                parser.error(f"Missing or invalid source file: {src}")

    incomplete = False
    for agent, location in AGENTS.items():
        if args.agent not in (agent, "both"):
            continue
        for name in SKILLS:
            dest = Path.home() / location / "skills" / name
            if os.path.lexists(dest):
                if not (dest / "SKILL.md").is_file():
                    print(f"{agent}  {name}  existing path has no SKILL.md, left untouched")
                    incomplete = True
                elif all((dest / f).is_file() and (dest / f).read_bytes() ==
                         (SOURCE / name / f).read_bytes() for f in FILES):
                    print(f"{agent}  {name}  current")
                else:
                    print(f"{agent}  {name}  different version, kept existing copy")
                continue
            if args.check:
                print(f"{agent}  {name}  missing")
                incomplete = True
                continue
            dest.mkdir(parents=True, exist_ok=False)
            for part in FILES:
                out = dest / part
                out.parent.mkdir(parents=True, exist_ok=True)
                with (SOURCE / name / part).open("rb") as src, out.open("xb") as dst:
                    shutil.copyfileobj(src, dst)
            print(f"{agent}  {name}  installed")
    return 1 if incomplete else 0


if __name__ == "__main__":
    sys.exit(main())
