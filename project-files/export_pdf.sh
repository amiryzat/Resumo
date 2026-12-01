#!/bin/sh
# Export one .docx to a PDF in the SAME folder, then check fonts and page count.
# Usage (from the project root): sh project-files/export_pdf.sh "Role/software-developer/<file>.docx"
# Uses LibreOffice with project-files/fonts.conf (real Times New Roman / Inter). Do not use Word.
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
IN="$1"
case "$IN" in *.docx) ;; *) echo "Give a .docx file"; exit 1;; esac
[ -f "$ROOT/$IN" ] || [ -f "$IN" ] || { echo "File not found: $IN"; exit 1; }
case "$IN" in /*) FULL="$IN";; *) FULL="$ROOT/$IN";; esac
case "$FULL" in "$ROOT"/*) ;; *) echo "File must be inside the project folder"; exit 1;; esac
DIR="$(dirname "$FULL")"
BASE="$(basename "$FULL" .docx)"
FONTCONFIG_FILE="$ROOT/project-files/fonts.conf" soffice --headless --convert-to pdf --outdir "$DIR" "$FULL" >/dev/null 2>&1
PDF="$DIR/$BASE.pdf"
[ -s "$PDF" ] || { echo "PDF was not created"; exit 1; }
python3 - "$PDF" <<'PY'
import re,sys,zlib
d=open(sys.argv[1],'rb').read()
fonts=set(re.findall(rb'/BaseFont\s*/([A-Za-z0-9+\-_,]+)',d))
for m in re.finditer(rb'stream\r?\n(.*?)endstream',d,re.S):
    try: fonts|=set(re.findall(rb'/BaseFont\s*/([A-Za-z0-9+\-_,]+)',zlib.decompress(m.group(1))))
    except Exception: pass
pages=len(re.findall(rb'/Type\s*/Page\b(?!s)',d))
names=sorted(f.decode().split('+')[-1] for f in fonts)
print('pages:', pages)
print('fonts:', ', '.join(names))
bad=[n for n in names if re.search(r'Liberation|Arial|Calibri|Cambria|Helvetica|DejaVu',n)]
if bad: print('WARNING: substituted fonts:', ', '.join(bad)); sys.exit(2)
print('fonts OK')
PY
echo "PDF: $PDF"
