# python3 tools/build.py <reel>  ->  <reel>.html (open it, or render it with tools/render.sh)
import sys
r=sys.argv[1];s=open('engine/shell.html').read()
open(f'{r}.html','w').write(s.replace('src="data.js"','src="research/data.js"').replace('/*BUILD*/',open('ui-kit/ui-kit.js').read()+open('ui-kit/shop-page.js').read()+open(f'reels/{r}/build.js').read()))
