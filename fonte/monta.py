"""Monta o Criador e a Campanha a partir das partes desta pasta."""
import os
F=os.path.dirname(os.path.abspath(__file__))+'/'; R=F+'../'
L=lambda n:open(F+n).read()
JS=['j1','j2','n1','n2','n3','recorte','icones','j3','j5','j6']
def faz(k,js,css,antes=''):
    s=L(k+'-cabeca.html')+'<style>\n'+css+'</style>\n<style id="cel">\n'+L('cel.css')+'</style>\n<style id="cssf">\n'+L('folha.css')+'</style>\n'+L(k+'-corpo.html')+antes+'<script>\n'+''.join(L(x+'.js') for x in js)+'</script>\n'+L(k+'-fim.html')
    open(R+k+'/index.html','w').write(s.rstrip('\n')+'\n')
faz('criador',JS+['j4'],L('ficha.css'))
faz('campanha',JS+['j7','j4'],L('ficha.css')+L('camp.css'),'<script>window.CAMP=1</script>\n')
