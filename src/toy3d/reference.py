"""Render source references as stills through the Toy3D browser runtime."""
from __future__ import annotations

import argparse
import base64
import math
from pathlib import Path

import yaml

from .bank import default_root, load_bank
from .render import check_frame
from .runtime import PlaywrightPage, check_renderer, open_page

_MODULE = "/references/index.js"


def _browser_bank() -> dict:
    bank = load_bank()
    koala_path = default_root().parent / "references" / "koala.yaml"
    return {
        "style": bank.style.model_dump(mode="json"),
        "office": bank.sets["office"].model_dump(mode="json"),
        "tim": bank.characters["tim"].model_dump(mode="json"),
        "guo": bank.characters["guoguo"].model_dump(mode="json"),
        "koala": yaml.safe_load(koala_path.read_text()),
        "trace": bank.trace,
    }


def render_still(page: PlaywrightPage, reference: str, time: float, width: int, height: int) -> bytes:
    """Render a single source reference at a given point in its action."""
    result = page.evaluate(
        """async ([path, id, bank, t, width, height]) => {
            const { createReference, createRenderer } = await import(path);
            const renderer = createRenderer(width, height);
            const gl = renderer.getContext();
            const debug = gl.getExtension('WEBGL_debug_renderer_info');
            const gpu = debug && gl.getParameter(debug.UNMASKED_RENDERER_WEBGL);
            const { scene, camera, step } = createReference(id, bank, width, height);
            step(t);
            renderer.render(scene, camera);
            return { gpu: gpu || '', png: renderer.domElement.toDataURL().split(',')[1] };
        }""",
        [_MODULE, reference, _browser_bank(), time, width, height],
    )
    check_renderer(result["gpu"])
    png = base64.b64decode(result["png"])
    check_frame(png, 0, time, width, height)
    return png


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("reference", nargs="?", help="Reference ID, or omit to list available IDs")
    parser.add_argument("--time", type=float, default=0.0, help="Frame time in seconds")
    parser.add_argument("--out", type=Path, help="Output PNG path")
    parser.add_argument("--width", type=int, default=768)
    parser.add_argument("--height", type=int, default=432)
    args = parser.parse_args()
    if args.reference and not args.out:
        parser.error("--out is required when rendering a reference")
    if args.width < 1 or args.height < 1 or not math.isfinite(args.time) or args.time < 0:
        parser.error("width and height must be positive and time must be finite and nonnegative")
    with open_page(args.width, args.height) as page:
        catalog = page.evaluate(
            "async (path) => Array.from((await import(path)).references, ([id, r]) => [id, r.duration])",
            _MODULE,
        )
        if args.reference is None:
            for name, duration in catalog:
                print(f"{name} ({duration:g} s)")
            return
        duration = dict(catalog).get(args.reference)
        if duration is None:
            parser.error(f"unknown reference {args.reference!r}, available IDs are {', '.join(dict(catalog))}")
        if args.time >= duration:
            parser.error(f"time must be less than {duration:g} seconds for {args.reference}")
        png = render_still(page, args.reference, args.time, args.width, args.height)
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_bytes(png)
        print(args.out)


if __name__ == "__main__":
    main()
