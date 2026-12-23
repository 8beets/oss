import json
from pathlib import Path
html = Path('index.html').read_text()
Path('worker.mjs').write_text('export default {fetch(){return new Response('+json.dumps(html)+',{headers:{"Content-Type":"text/html;charset=utf-8","X-Content-Type-Options":"nosniff"}})}}')
