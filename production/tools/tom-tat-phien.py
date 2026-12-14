"""Tom tat cac phien Claude Code cua vault tu moc thoi gian: loi Duyen, file da ghi, ket luan cuoi luot.

Dung:  python production/tools/tom-tat-phien.py 2026-12-12
"""
import json,sys,io,datetime,re
sys.stdout=io.TextIOWrapper(sys.stdout.buffer,encoding='utf-8')
import os,glob
base=os.path.expanduser('~/.claude/projects/d--Sieu-Thi-VW-Online-DUYEN-S-BRAIN/')
since=sys.argv[1]  # UTC, vd 2026-12-12
for p in sorted(glob.glob(base+'*.jsonl'),key=os.path.getmtime):
    if datetime.datetime.fromtimestamp(os.path.getmtime(p),datetime.timezone.utc).isoformat()<since:continue
    print('=====',os.path.basename(p)[:8])
    for l in open(p,encoding='utf-8'):
        try:o=json.loads(l)
        except:continue
        ts=o.get('timestamp','')
        if ts<since or o.get('isSidechain') or o.get('isMeta'):continue
        m=o.get('message') or {}
        c=m.get('content')
        if o.get('type')=='user':
            if isinstance(c,str):t=c
            else:t=' '.join(x.get('text','') for x in c or [] if isinstance(x,dict) and x.get('type')=='text')
            t=re.sub(r'<(system-reminder|ide_opened_file|ide_selection)>.*?</\1>','',t,flags=re.S).strip()
            if t:print(ts[:16],'U:',t[:500].replace('\n',' '))
        elif o.get('type')=='assistant':
            for x in c or []:
                if x.get('type')=='tool_use':
                    i=x.get('input',{})
                    n=x['name']
                    if n in('Write','Edit') or 'Artifact' in n or 'publish' in n or 'Drive' in n and ('create' in n or 'update' in n):
                        print(ts[:16],'  T:',n,str(i.get('file_path') or i.get('title') or i.get('url') or '')[-110:])
                    elif n in('Bash','PowerShell') and 'git commit' in i.get('command',''):print(ts[:16],'  T: commit')
                elif x.get('type')=='text' and m.get('stop_reason')=='end_turn':
                    print(ts[:16],'A:',x['text'][:700].replace('\n',' '))
