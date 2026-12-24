"""Package the current source and real assets for a fresh GitHub repo."""

import argparse
from pathlib import Path
import subprocess
import zipfile


ROOT = Path(__file__).resolve().parents[1]
REFERENCE_IMAGES = {
    "src/imports/Safe_hirejpg.jpg",
    "src/imports/Safelog.ai2.jpg",
    "src/imports/landingpage.jpg",
    "src/imports/form_application.jpg",
}
TOP_LEVEL = {
    ".gitignore", ".mise.toml", ".npmrc", "ATTRIBUTIONS.md", "README.md",
    "default_shadcn_theme.css", "index.html", "package.json", "pnpm-lock.yaml",
    "pnpm-workspace.yaml", "postcss.config.mjs", "tsconfig.json",
    "vite.config.ts", "vite.figma.config.ts",
}
BUILD_METADATA = {
    ".figma/make/site.json",
    ".figma/make/migrated-package-aliases.json",
    ".figma/make/asset-filename-aliases.json",
    ".figma/make/source-path-aliases.json",
}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", nargs="?", type=Path, default=ROOT / "build/safe-hire-github.zip")
    output = parser.parse_args().output.resolve()
    tracked = subprocess.check_output(["git", "ls-files", "-z"], cwd=ROOT).decode().split("\0")
    # Some Make-supplied site images are present on disk but are not tracked.
    local_images = subprocess.check_output(
        ["git", "ls-files", "--others", "--exclude-standard", "-z", "--", "src/imports/safehire"],
        cwd=ROOT,
    ).decode().split("\0")
    files = sorted({
        name for name in tracked
        if name not in REFERENCE_IMAGES and (
            name in TOP_LEVEL or name in BUILD_METADATA or name.startswith(("src/", "public/"))
        )
    } | {
        name for name in local_images if Path(name).suffix.lower() in {".png", ".jpg", ".jpeg", ".webp", ".svg"}
    } | {"README.md", "scripts/export-github.py"})

    for name in files:
        path = ROOT / name
        if path.is_symlink() or not path.is_file():
            raise SystemExit(f"Expected a regular project file: {name}")
        if path.stat().st_size >= 25_000_000:
            raise SystemExit(f"{name} exceeds the GitHub browser upload limit.")
        with path.open("rb") as source:
            if source.read(42).startswith(b"version https://git-lfs.github.com/spec/v1"):
                raise SystemExit(f"{name} is a Git LFS pointer. Run `git lfs pull` and try again.")

    output.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(output, "w", compression=zipfile.ZIP_DEFLATED) as archive:
        for name in files:
            archive.write(ROOT / name, name)
    with zipfile.ZipFile(output) as archive:
        if (bad_file := archive.testzip()) is not None:
            raise SystemExit(f"Archive verification failed: {bad_file}")
    print(f"{output} — {len(files)} files, {output.stat().st_size / 1_000_000:.2f} MB")


if __name__ == "__main__":
    main()
