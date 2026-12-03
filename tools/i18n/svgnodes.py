import re,sys
for line in open(sys.argv[1]):
    i,k,t=line.rstrip('\n').split('\t',2)
    if t.lstrip().startswith(('<rect','<svg','<g','<path','<ellipse','<circle','<defs','<text','<image')):
        nodes=re.findall(r'>([^<>]*[A-Za-zÀ-ÿ][^<>]*)<',t)
        if nodes: print(i,' | '.join(nodes))
