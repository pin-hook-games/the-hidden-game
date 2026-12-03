import re,sys
APPS={'Messaggi','Telefono','Mail','Browser','Galleria','Mappe','Calendario','Note','Scatto','Banca','Drive','Social','Contatti'}
for line in open(sys.argv[1]):
    i,k,t=line.rstrip('\n').split('\t',2)
    s=t.lstrip()
    if s.startswith('linear-gradient') or re.fullmatch(r'#[0-9a-fA-F]{6}(,#[0-9a-fA-F]{6})?',s): continue
    if s.startswith(('<rect','<svg','<g','<path','<ellipse','<circle','<defs','<text','<image')):
        nodes=re.findall(r'>([^<>]*[A-Za-zÀ-ÿ][^<>]*)<',t)
        if nodes: print(f'{i}\tSVG\t'+' | '.join(nodes))
        continue
    if t in APPS and k in ('','msg','tel','mail','web','gal','map','cal','note','social','bank','drive'): 
        print(f'{i}\tAPP\t{t}'); continue
    print(f'{i}\t{k}\t{t}')
