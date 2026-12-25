"""Read-only UI/UX Pro Max entry point for Fonolingua. Python standard library."""
import argparse
import json
import re
from pathlib import Path

from core import CSV_CONFIG, DATA_DIR, search, search_stack
from design_system import DesignSystemGenerator, REASONING_FILE, SEARCH_CONFIG

ROOT = Path(__file__).resolve().parents[4]
SCREENS = {
    "portada": [
        ("ux", "keyboard navigation focus states"),
        ("react-native", "accessibility labels roles"),
        ("ux", "touch target size"),
    ],
    "paso-0": [
        ("react-native", "support screen readers accessibility labels"),
        ("ux", "error messages recovery"),
        ("react-native", "touch feedback press"),
    ],
}
STACKS = ("react-native", "react")
DOMAINS = tuple(key for key in CSV_CONFIG if key != "google-fonts")


CHECKS = {
    "portada": [
        "Cambiar de idioma por teclado y comprobar el foco al cerrar el selector.",
        "Probar la invitación con el texto ampliado y verificar que se entienda el aviso.",
    ],
    "paso-0": [
        "Distinguir /aɪ/ de /ɪ/ con IPA, boca, voz humanizada y transcripción.",
        "Escuchar, repetir y volver sin audios superpuestos ni perder el idioma.",
        "Comprobar con lector de pantalla el nombre del sonido y el error de reproducción.",
    ],
}


def brand():
    # Read project values as text. Never execute app code or install dependencies.
    tokens = (ROOT / "src/theme/tokens.ts").read_text(encoding="utf-8")
    colors = dict(re.findall(r"""^\s*(\w+):\s*['"](#[\da-fA-F]{6})['"]""", tokens, re.M))
    minimum = re.search(r"minimum:\s*(\d+)", tokens)
    if not minimum or not {"text", "accent", "accentText", "warm", "canvas"} <= colors.keys():
        raise ValueError("Revisar el formato de src/theme/tokens.ts antes de usar los valores.")
    return {"colors": colors, "minimum": int(minimum.group(1)), "type": "src/theme/type.ts",
            "locales": ["fr-CA", "es", "en"]}


def lookup(source, query, limit, *, stack=False):
    result = (search_stack(query, source, limit) if stack
              else search(query, source, limit))
    if "error" in result:
        raise ValueError(result["error"])
    return result


def proposal(query):
    for name in [REASONING_FILE] + [CSV_CONFIG[k]["file"] for k in SEARCH_CONFIG]:
        if not (DATA_DIR / name).is_file():
            raise ValueError("Falta el catálogo " + name)
    result = DesignSystemGenerator().generate(query, "Fonolingua")
    # Generic palettes and remote fonts never replace the approved identity.
    styles = lookup("style", "editorial magazine", 1)["results"]
    if not styles:
        raise ValueError("Falta la referencia editorial del catálogo.")
    return {"brand": brand(), "ideas": {
        "category": result["category"],
        "style": styles[0]["Style Category"],
        "pattern": result["pattern"]["sections"],
        "avoid": result["anti_patterns"],
    }}


def review(screen):
    return {"screen": screen, "brand": brand(), "checks": CHECKS[screen],
            "guidance": [lookup(src, q, 2, stack=src in STACKS) for src, q in SCREENS[screen]]}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("query", nargs="?", help="Términos de búsqueda en inglés")
    modes = parser.add_mutually_exclusive_group()
    modes.add_argument("--screen", choices=SCREENS)
    modes.add_argument("--domain", "-d", choices=DOMAINS)
    modes.add_argument("--stack", "-s", choices=STACKS)
    modes.add_argument("--design-system", "-ds", action="store_true")
    parser.add_argument("-n", "--max-results", type=int, default=3, choices=range(1, 11))
    args = parser.parse_args()
    if args.screen and args.query:
        parser.error("Usa --screen sin texto adicional.")
    if not args.screen and not (args.query or "").strip():
        parser.error("Indica una consulta o una pantalla.")
    try:
        if args.screen:
            result = review(args.screen)
        elif args.design_system:
            result = proposal(args.query)
        else:
            result = lookup(args.stack or args.domain or "ux", args.query, args.max_results,
                            stack=bool(args.stack))
    except (OSError, ValueError) as exc:
        parser.error(str(exc))
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
