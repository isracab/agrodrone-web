"""Build branded two-page dossiers; commercial variants share base-model PDFs."""
import importlib.util,json,shutil
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor,white
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase.pdfdoc import PDFString
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('agro_layout',Path(__file__).with_name('generate-agras-datasheets.py'))
u=importlib.util.module_from_spec(spec);spec.loader.exec_module(u)
u.FLOOR=112
W,H,M,CW=u.W,u.H,u.M,u.CW
OUT=ROOT/'output/pdf/enterprise';OUT.mkdir(parents=True,exist_ok=True)
CONTACT=json.loads((ROOT/'data/company-contacts.json').read_text())[0]
CONTACTS=json.loads((ROOT/'data/company-contacts.json').read_text())
def header(c,p,subtitle):
 c.setFillColor(white);c.rect(0,0,W,H,fill=1,stroke=0)
 c.setFillColor(u.DARK);c.rect(0,H-105,W,105,fill=1,stroke=0)
 c.drawImage(u.AGRODRONE_LOGO,M,H-74,width=82,height=82*1567/2884,mask='auto')
 logo=u.LOGOS[1];lw,lh=logo.getSize();c.drawImage(logo,W-M-130,H-38,width=130,height=130*lh/lw,mask='auto')
 c.setFillColor(white);c.setFont('AgroSans-Bold',23);c.drawString(M+102,H-59,p['title'])
 c.setFillColor(u.GREEN);c.setFont('AgroSans',9);c.drawString(M+102,H-81,subtitle)
 contacts=CONTACTS if p['id']=='mavic-3-multiespectral' else [CONTACT]
 top=95+20*(len(contacts)-1)
 c.setFillColor(u.DARK);c.rect(0,0,W,top,fill=1,stroke=0)
 c.setFillColor(u.GREEN);c.setFont('AgroSans-Bold',9);c.drawString(M,top-19,'ASESORÍA Y COTIZACIÓN / AGRODRONE')
 for i,contact in enumerate(contacts):
  y=top-43-i*20
  u.whatsapp(c,M,y-4,14);c.setFillColor(white);c.setFont('AgroSans-Bold',11);c.drawString(M+23,y,contact['name'])
  c.setFont('AgroSans',11);c.drawRightString(W-M,y,contact['phone']);c.linkURL('https://wa.me/'+contact['wa'],(M,y-6,W-M,y+13),relative=0)
 c.setFont('AgroSans',7.5);c.drawString(M,18,'AGRODRONE MÉXICO · '+p['title']);c.drawRightString(W-M,18,f'{c.getPageNumber()} / 2')
 return H-124
def cover(c,p):
 if p['id']=='mavic-3-multiespectral':
  from mavic_multispectral_pdf import render
  render(c,p,u,ROOT,CONTACTS)
  return
 y=header(c,p,'FICHA TÉCNICA AGRODRONE · FUNCIONES Y APLICACIONES')
 im=ImageReader(str(ROOT/'public'/p['images'][0]['src'].lstrip('/')));iw,ih=im.getSize();h=195
 c.setFillColor(HexColor('#eef2ed'));c.roundRect(M,y-h,CW,h,5,fill=1,stroke=0)
 scale=min((CW-12)/iw,(h-12)/ih);dw,dh=iw*scale,ih*scale;c.drawImage(im,M+(CW-dw)/2,y-h+(h-dh)/2,width=dw,height=dh,mask='auto')
 y=u.para(c,'Imagen oficial DJI de referencia. Puede mostrar accesorios opcionales.',y-h-12,'small')-12
 y=u.para(c,escape(p['summary']),y)-14;width=(CW-14)/3
 for i,(value,label) in enumerate(p['metrics']):
  x=M+i*(width+7);c.setFillColor(HexColor('#edf4e8'));c.roundRect(x,y-54,width,54,5,fill=1,stroke=0)
  c.setFillColor(u.MUTED);c.setFont('AgroSans-Bold',7);c.drawString(x+9,y-15,label)
  c.setFillColor(u.INK);c.setFont('AgroSans-Bold',16);c.drawString(x+9,y-39,value)
 y-=72
 for s in p['sections']:y=u.section(c,s['title'],s['text'],y)
 c.showPage()
def specs_page(c,p):
 if p['id']=='mavic-3-multiespectral':return
 y=header(c,p,'ESPECIFICACIONES, CONDICIONES Y FUENTES')
 y=u.para(c,'Especificaciones de referencia',y,'h2')-12;y=u.table(c,p['specs'],y,first=195)
 y=u.para(c,'Condiciones de uso y configuración',y-4,'h2')-9
 for note in p['notes']:y=u.para(c,'• '+escape(note),y)-9
 y=u.para(c,'• Esta ficha describe el modelo base. Accesorios, cobertura Care, control y componentes de los paquetes Plus o con RC se confirman por separado con el ingeniero Tello.',y,'small')-18
 y=u.para(c,'Documentación oficial DJI',y,'h2')-9;source=p['source']
 y=u.para(c,'<b>Especificaciones y notas:</b><br/><link href="'+escape(source)+'" color="#315c24"><u>'+escape(source)+'</u></link>',y,'small')-12
 u.para(c,'Revisión: 30 de noviembre de 2026. Resumen elaborado por Agrodrone con información oficial DJI. Los valores máximos dependen de las condiciones de prueba del fabricante. Consulta las notas completas y el manual antes de operar.',y,'small');c.showPage()
def models():
 seen=set()
 for p in json.loads((ROOT/'data/enterprise-products.json').read_text()):
  if p['pdf'] in seen:continue
  seen.add(p['pdf']);p=dict(p);p['title']=p['pdfModel']
  if p['id'] in ['matrice-4d-plus','matrice-4td-plus']:p['sections']=[p['sections'][0],dict(title='Configuración de la solución',text='Elige entre operación desde Dock 3 y operación independiente con un control compatible. Solicita la lista de componentes incluidos en la cotización del equipo.')]
  yield p
if __name__=='__main__':
 import argparse
 parser=argparse.ArgumentParser();parser.add_argument('--model');parser.add_argument('--review',action='store_true');args=parser.parse_args()
 for p in models():
  if args.model and p['id']!=args.model:continue
  filename=Path(p['pdf']).name;path=OUT/filename;c=canvas.Canvas(str(path),pagesize=(W,H),pageCompression=1)
  c.setTitle(p['title']+' - Ficha técnica Agrodrone');c.setAuthor('Agrodrone México');c.setSubject('Funciones, especificaciones oficiales DJI y asesoría del Ing. Tello Abarca');c._doc.Catalog.Lang=PDFString('es-MX');c.setViewerPreference('DisplayDocTitle','true')
  cover(c,p);specs_page(c,p);c.save()
  if not args.review:shutil.copy2(path,ROOT/'public/fichas'/filename)
  print(path)
