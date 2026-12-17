import json,pathlib
p=pathlib.Path
data=[json.loads(p(x+'.json').read_text()) for x in ['law','finance','tech']]
html=p('layout.html').read_text().replace('/*styles*/',p('style.css').read_text()).replace('/*data*/','const db='+json.dumps(data,ensure_ascii=False)+';\n'+"\n".join(p(f+".js").read_text() for f in ["extra","bank","engineering","routes","visual","directory","shapes","employers"])).replace('/*app*/',p('mock.js').read_text()+'\n'+p('app.js').read_text())
p('index.html').write_text(html)
