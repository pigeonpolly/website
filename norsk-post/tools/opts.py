#!/usr/bin/env python3
"""Неверные варианты в s-строках: показывает те, что выдают себя лишними словами. python3 norsk-post/tools/opts.py [a2 b1]"""
import re, sys, os
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for d in sys.argv[1:] or ['a1', 'a2', 'b1']:
    for f in '1234':
        if not os.path.exists(f'{P}/{d}/{f}.txt'): continue
        for n, l in enumerate(open(f'{P}/{d}/{f}.txt', encoding='utf-8'), 1):
            if l[:2] in ('s ', 's!'):
                o = re.search(r'\[([^\]]*)\]', l)[1].split('|')
                if len({x.lower() for x in o}) < 3 or any(len(x.split()) > len(o[0].split()) and not re.match('[åÅ] ', x) for x in o[1:]): print(f'{d}/{f}:{n}', re.sub(r' = .*', '', l.strip()))
