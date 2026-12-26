# Control de todas las páginas en 4 anchos: errores, imágenes rotas, desbordes, textos raros, enlaces e ids. Uso: qa_paginas.py [base] [previa]
import sys,re,json,time
from playwright.sync_api import sync_playwright
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8811/'; PV=sys.argv[2] if len(sys.argv)>2 else ''
PAG='index precios navidad jadever club calculadora lista privacidad mi-cuenta obra-gruesa hierros chapas-y-techos construccion-en-seco pinturas sanitarios-y-griferias 404'.split()
JS='''()=>{const o=[];const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'};
 if(document.documentElement.scrollWidth>innerWidth+1){const w=[...document.querySelectorAll('body *')].filter(e=>vis(e)&&e.getBoundingClientRect().right>innerWidth+1&&!e.closest('.vidriera-rubros,.laminas,.cinta,.elige,.mini-tarjs,.regla,[data-regla]')).slice(0,3).map(e=>e.className||e.tagName);o.push('DESBORDA '+document.documentElement.scrollWidth+' '+w)}
 [...document.images].forEach(i=>{if(i.complete&&i.naturalWidth===0&&i.getAttribute('src'))o.push('IMAGEN ROTA '+i.getAttribute('src'))});
 const t=document.body.innerText;['undefined','NaN','null','[object','{{','Infinity'].forEach(x=>{if(t.includes(x))o.push('TEXTO '+x+': '+t.slice(Math.max(0,t.indexOf(x)-40),t.indexOf(x)+30).replace(/\\n/g,' '))});
 const ids={};document.querySelectorAll('[id]').forEach(e=>{ids[e.id]=(ids[e.id]||0)+1});Object.keys(ids).filter(k=>ids[k]>1).forEach(k=>o.push('ID REPETIDO '+k));
 const h=document.querySelectorAll('h1').length;if(h!==1)o.push('H1: '+h);
 document.querySelectorAll('a[href^="#"]').forEach(a=>{const id=a.getAttribute('href').slice(1);if(id&&!document.getElementById(id)&&!/precios|navidad/.test(location.pathname))o.push('ANCLA SIN DESTINO #'+id)});
 // texto cortado dentro de su caja
 document.querySelectorAll('.btn,.rub>span,.tira__op span,.nav a,.barra__op,.tarj__nombre,.placa,.px__num,.vidriera-rubros__tab,.ini__titulo,h1,h2,h3,.eje__op,.puesto,.filtro__op span,.reng__num,.carrusel__btn,.lam__titulo,.promo__plan').forEach(e=>{if(!vis(e))return;if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline'&&getComputedStyle(e).textOverflow!=='ellipsis')o.push('TEXTO CORTADO '+(e.className||e.tagName)+' «'+e.innerText.slice(0,40)+'» '+e.scrollWidth+'>'+e.clientWidth)});
 // letras chicas y toques chicos en celular
 if(innerWidth<500){let n=0;document.querySelectorAll('a.btn,button,select,input:not([type=radio]):not([type=checkbox]),.nav a,.barra__op').forEach(e=>{if(!vis(e))return;const r=e.getBoundingClientRect();if(r.height<34)n++});if(n)o.push('TOQUES CHICOS '+n);}
 document.querySelectorAll('img:not([alt])').forEach(i=>o.push('SIN ALT '+i.src));
 return [...new Set(o)].slice(0,14)}'''
LINK='''()=>[...document.querySelectorAll('a[href]')].map(a=>a.href)'''
mal=0; enlaces=set(); t0=time.time()
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,980,1440,2545):
        for n in PAG:
            c=b.new_context(viewport={'width':w,'height':900},has_touch=w<800,is_mobile=w<500); g=c.new_page(); er=[]
            g.on('pageerror',lambda e:er.append('JS '+str(e)[:160])); g.on('console',lambda m:er.append('CONSOLA '+m.text[:160]) if m.type=='error' else None); g.on('response',lambda r:er.append(f'HTTP {r.status} {r.url[-80:]}') if r.status>=400 and '404.html' not in r.url else None)
            try:
                g.goto(B+n+'.html'+(f'?previa={PV}' if PV else ''),wait_until='load',timeout=60000); g.wait_for_timeout(900)
                H=g.evaluate('document.documentElement.scrollHeight')
                for y in range(0,min(H,9000),1400): g.evaluate(f'window.scrollTo(0,{y})'); g.wait_for_timeout(60)
                g.wait_for_timeout(500); r=g.evaluate(JS); enlaces|=set(g.evaluate(LINK))
            except Exception as e: r=['EXCEPCION '+str(e)[:200]]
            r+=[x for x in dict.fromkeys(er)][:6]
            if r: mal+=len(r); print(w,n,'|',' ¦ '.join(r))
            c.close()
    print('avisos:',mal,'segundos',round(time.time()-t0))
    internos=sorted({x.split('#')[0].split('?')[0] for x in enlaces if x.startswith(B)}); g=b.new_page()
    for u in internos:
        r=g.request.get(u)
        if r.status>=400: print('ENLACE ROTO',r.status,u)
    print('enlaces internos',len(internos),'externos',len({x for x in enlaces if not x.startswith(B)}))
    json.dump(sorted(enlaces),open('/tmp/enlaces.json','w'))
