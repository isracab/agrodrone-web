"""Build the four public Agrodrone dossiers from verified DJI data.

No private pricing bulletin is copied. Run with Python + ReportLab, Pillow,
and NumPy. Contacts are shared with the website. Output is also
copied into public/fichas so the existing download URLs remain stable.
"""
import base64
import io
import json
import re
import shutil
import xml.etree.ElementTree as ET
from pathlib import Path
from xml.sax.saxutils import escape

import numpy as np
from PIL import Image
from reportlab.lib.colors import HexColor, white
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.pdfdoc import PDFString
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph, Table, TableStyle

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'output/pdf'
OUTPUT.mkdir(parents=True, exist_ok=True)
W, H = 595.28, 841.89
M, CW, FLOOR = 36, W - 72, 145
DARK, GREEN, INK, MUTED = map(HexColor, ['#112318', '#b7e66b', '#203b2c', '#4d6255'])
pdfmetrics.registerFont(TTFont('AgroSans', '/System/Library/Fonts/Supplemental/Arial.ttf'))
pdfmetrics.registerFont(TTFont('AgroSans-Bold', '/System/Library/Fonts/Supplemental/Arial Bold.ttf'))
STYLE = {
    'body': ParagraphStyle('body', fontName='AgroSans', fontSize=10, leading=14.4, textColor=INK),
    'small': ParagraphStyle('small', fontName='AgroSans', fontSize=8, leading=11.2, textColor=MUTED),
    'cell': ParagraphStyle('cell', fontName='AgroSans', fontSize=9, leading=12.1, textColor=INK),
    'label': ParagraphStyle('label', fontName='AgroSans-Bold', fontSize=8.5, leading=11.5, textColor=MUTED),
    'h2': ParagraphStyle('h2', fontName='AgroSans-Bold', fontSize=15.5, leading=19, textColor=INK),
    'caption': ParagraphStyle('caption', fontName='AgroSans', fontSize=7, leading=8.5, textColor=white),
}
CONTACTS = json.loads((ROOT / 'data/company-contacts.json').read_text())
DETAILS = json.loads((ROOT / 'data/agras-datasheets.json').read_text())
PRODUCTS = json.loads((ROOT / 'data/agras-products.json').read_text())


def para(c, text, y, style='body', x=M, width=CW):
    p = Paragraph(text, STYLE[style]); _, h = p.wrap(width, H)
    if y - h < FLOOR:
        raise ValueError(f'Content overflow on page {c.getPageNumber()}: {text[:65]} ({y-h:.1f})')
    p.drawOn(c, x, y-h)
    return y-h


def section(c, title, text, y):
    y = para(c, escape(title), y, 'h2') - 7
    return para(c, escape(text), y) - 19


def table(c, rows, y, first=199):
    values = [[Paragraph(escape(str(a)), STYLE['label']), Paragraph(escape(str(b)), STYLE['cell'])] for a,b in rows]
    t = Table(values, colWidths=[first, CW-first])
    t.setStyle(TableStyle([
        ('ROWBACKGROUNDS',(0,0),(-1,-1),[HexColor('#f0f5ee'),white]),
        ('LINEBELOW',(0,0),(-1,-1),.4,HexColor('#dce6da')),
        ('TOPPADDING',(0,0),(-1,-1),7),('BOTTOMPADDING',(0,0),(-1,-1),7),
        ('LEFTPADDING',(0,0),(-1,-1),10),('RIGHTPADDING',(0,0),(-1,-1),10),
        ('VALIGN',(0,0),(-1,-1),'TOP')]))
    _, h = t.wrap(CW, H)
    if y-h < FLOOR: raise ValueError(f'Table overflow on page {c.getPageNumber()}: {y-h}')
    t.drawOn(c,M,y-h)
    return y-h-15


def website_logo(name):
    # Match the white-mark SVG filter and its exact viewBox used by the site.
    svg = ET.parse(ROOT / f'public/images/{name}-clean.svg').getroot()
    imnode = svg.find('{http://www.w3.org/2000/svg}image')
    raw = imnode.attrib['{http://www.w3.org/1999/xlink}href'].split(',',1)[1]
    im = Image.open(io.BytesIO(base64.b64decode(raw))).convert('RGB')
    pixels = np.asarray(im).astype(float)
    lum = pixels @ np.array([.2126,.7152,.0722])
    alpha = lum if name == 'dji-agriculture' else 255-lum
    rgba = Image.new('RGBA', im.size, (255,255,255,255))
    rgba.putalpha(Image.fromarray(np.clip(alpha,0,255).astype('uint8')))
    x,y,w,h = map(float, svg.attrib['viewBox'].split())
    return ImageReader(rgba.crop((int(x),int(y),int(x+w),int(y+h))))


AGRODRONE_LOGO = ImageReader(Image.open(ROOT/'public/images/agrodrone-logo.png').convert('RGBA').crop((641,1300,3525,2867)))
LOGOS = [website_logo(n) for n in ['dji-agriculture','dji-enterprise','fjdynamics']]
WA_PATH = ET.parse(ROOT/'public/images/icons/whatsapp.svg').getroot().find('{http://www.w3.org/2000/svg}path').attrib['d']


def icon_path(path, data):
    """Render the provided WhatsApp SVG's M/c/h/l/s/z commands as vectors."""
    tokens = re.findall(r'[A-Za-z]|[-+]?(?:\d*\.\d+|\d+)(?:[eE][-+]?\d+)?', data)
    i=0;x=y=sx=sy=0;control=None;command=None
    sizes={'m':2,'l':2,'h':1,'c':6,'s':4}
    while i<len(tokens):
        if tokens[i].isalpha():command=tokens[i];i+=1
        cmd=command.lower();relative=command.islower()
        if cmd=='z':path.close();x,y=sx,sy;control=None;continue
        if cmd not in sizes:raise ValueError(f'Unsupported SVG command {command}')
        values=list(map(float,tokens[i:i+sizes[cmd]]));i+=sizes[cmd]
        def point(a,b):return (a+x,b+y) if relative else (a,b)
        if cmd=='m':
            x,y=point(*values);sx,sy=x,y;path.moveTo(x,y);command='l' if relative else 'L';control=None
        elif cmd=='l':x,y=point(*values);path.lineTo(x,y);control=None
        elif cmd=='h':x=values[0]+x if relative else values[0];path.lineTo(x,y);control=None
        elif cmd=='c':
            a=point(*values[:2]);b=point(*values[2:4]);end=point(*values[4:]);path.curveTo(*a,*b,*end);control=b;x,y=end
        elif cmd=='s':
            a=(2*x-control[0],2*y-control[1]) if control else (x,y)
            b=point(*values[:2]);end=point(*values[2:]);path.curveTo(*a,*b,*end);control=b;x,y=end


def whatsapp(c,x,y,size=11):
    c.saveState(); c.translate(x,y+size);c.scale(size/32,-size/32)
    path=c.beginPath();icon_path(path,WA_PATH);c.setFillColor(GREEN);c.drawPath(path,fill=1,stroke=0)
    c.restoreState()


def footer(c,p):
    c.setFillColor(DARK);c.rect(0,0,W,132,fill=1,stroke=0)
    c.setFillColor(GREEN);c.setFont('AgroSans-Bold',8)
    c.drawString(M,116,'HABLEMOS DE TU PROYECTO  /  WHATSAPP')
    c.setFillColor(white);c.setFont('AgroSans',7)
    c.drawRightString(W-M,116,f'{p.get("documentLabel", "AGRAS " + p["code"])}  ·  {c.getPageNumber()} / 4')
    for i,contact in enumerate(CONTACTS):
        y=96-i*17;whatsapp(c,M,y-2)
        c.setFont('AgroSans-Bold',9.3);c.setFillColor(white);c.drawString(M+20,y,contact['name'])
        c.setFont('AgroSans',10);c.drawRightString(W-M,y,contact['phone'])
        c.linkURL('https://wa.me/'+contact['wa'],(M,y-4,W-M,y+11),relative=0)
    c.setStrokeColor(HexColor('#38513e'));c.setLineWidth(.4);c.line(M,52,W-M,52)
    for logo,x,maxw in zip(LOGOS,[M,224,414],[145,139,145]):
        iw,ih=logo.getSize();scale=min(maxw/iw,23/ih);dw,dh=iw*scale,ih*scale
        c.drawImage(logo,x,16+(23-dh)/2,width=dw,height=dh,mask='auto')


def start(c,p,title,cover=False):
    c.setFillColor(white);c.rect(0,0,W,H,fill=1,stroke=0)
    if cover:
        c.setFillColor(DARK);c.rect(0,H-122,W,122,fill=1,stroke=0)
        c.drawImage(AGRODRONE_LOGO,M,H-82,width=90,height=90*1567/2884,mask='auto')
        c.setFillColor(white);c.setFont('AgroSans-Bold',32);c.drawString(M+110,H-55,f'AGRAS {p["code"]}')
        c.setFont('AgroSans',10);c.drawString(M+110,H-82,'FICHA TÉCNICA Y GUÍA DEL EQUIPO')
        logo=LOGOS[0];iw,ih=logo.getSize();c.drawImage(logo,W-M-140,H-108,width=140,height=140*ih/iw,mask='auto')
        y=H-145
    else:
        c.setFillColor(DARK);c.rect(0,H-77,W,77,fill=1,stroke=0)
        c.setFillColor(GREEN);c.setFont('AgroSans-Bold',8);c.drawString(M,H-23,f'AGRAS {p["code"]}  /  FICHA TÉCNICA')
        c.drawImage(AGRODRONE_LOGO,W-M-62,H-55,width=62,height=62*1567/2884,mask='auto')
        c.setFillColor(white);c.setFont('AgroSans-Bold',22);c.drawString(M,H-54,title)
        y=H-103
    footer(c,p)
    return y


def photo(c,item,x,y,w,h):
    im=ImageReader(str(ROOT/'public'/item['src'].lstrip('/')));iw,ih=im.getSize()
    scale=max(w/iw,h/ih);dw,dh=iw*scale,ih*scale
    # Keep aircraft near the upper part of landscape scenes visible.
    fy=.35 if ih/iw<.7 else .5
    c.saveState();path=c.beginPath();path.rect(x,y,w,h);c.clipPath(path,stroke=0,fill=0)
    c.drawImage(im,x+(w-dw)/2,y+(h-dh)*fy,width=dw,height=dh)
    c.setFillColor(DARK);c.setFillAlpha(.88);c.rect(x,y,w,19,fill=1,stroke=0);c.setFillAlpha(1)
    cap=Paragraph(escape(item['caption']),STYLE['caption']);_,ch=cap.wrap(w-12,30);cap.drawOn(c,x+6,y+max(3,(19-ch)/2))
    c.restoreState()


def cover(c,p,d):
    y=start(c,p,'',True);h=248;left=250;gap=7;right=CW-left-gap;tile=(right-gap)/2
    photo(c,d['photos'][0],M,y-h,left,h)
    for i,item in enumerate(d['photos'][1:]):
        photo(c,item,M+left+gap+(i%2)*(tile+gap),y-(i//2+1)*((h-gap)/2)-(i//2)*gap,tile,(h-gap)/2)
    y-=h+12
    y=para(c,'Imágenes oficiales DJI. Vistas de referencia; los accesorios pueden variar.',y,'small')-17
    y=para(c,escape(d['focus']),y,'h2')-8
    y=para(c,escape(p['paragraphs'][0]),y)-10
    # This cover introduces the model; detailed configurations follow.
    y=para(c,escape(p['paragraphs'][1]),y)-19
    metrics=[(f'{d["tank"]} L','PULVERIZACIÓN'),(f'{d["spreadload"]} kg','CARGA DE ESPARCIDO'),(f'{d["flow"]} L/min','CAUDAL ESTÁNDAR')]
    mw=(CW-14)/3
    if y-65<FLOOR: raise ValueError('Cover metrics overflow')
    for i,(value,label) in enumerate(metrics):
        x=M+i*(mw+7);c.setFillColor(HexColor('#edf4e8'));c.roundRect(x,y-65,mw,65,6,fill=1,stroke=0)
        c.setFillColor(MUTED);c.setFont('AgroSans-Bold',7);c.drawString(x+11,y-17,label)
        c.setFillColor(INK);c.setFont('AgroSans-Bold',21);c.drawString(x+11,y-47,value)
    c.showPage()


def applications(c,p,d):
    y=start(c,p,'Sistemas de aplicación')
    y=section(c,'Pulverización',d['spraying'],y)
    y=section(c,'Esparcido de materiales granulares',d['spreading'],y)
    y=section(c,d['thirdTitle'],d['thirdCopy'],y)
    y=section(c,'Percepción y asistencia al vuelo',d['sensorcopy'],y)
    y=para(c,'Control y posicionamiento',y,'h2')-9
    y=table(c,[['Control remoto','Pantalla táctil de 7 pulgadas; 1920 × 1200; 1400 cd/m²'],['Vuelo estacionario con RTK','±10 cm horizontal y vertical, con señal GNSS fuerte'],['Sin RTK','±0.6 m horizontal; ±0.3 m vertical']],y)
    para(c,'La precisión de vuelo estacionario describe una condición de navegación; no equivale a la precisión de deposición del producto. Las funciones asistidas requieren supervisión del piloto.',y,'small')
    c.showPage()


def specifications(c,p,d):
    y=start(c,p,'Especificaciones del equipo')
    y=para(c,'Aeronave y transporte',y,'h2')-10
    y=table(c,d['airframe'],y)
    y=para(c,'Pulverización y esparcido',y,'h2')-10
    y=table(c,d['applicationSpecs'],y)
    para(c,'L = volumen del depósito; kg = masa de material. El tanque puede alcanzar uno de sus límites antes que el otro. Las dimensiones indican largo × ancho × alto. Las cifras máximas están sujetas a la configuración y a las notas de DJI.',y,'small')
    c.showPage()


def configuration(c,p,d):
    y=start(c,p,'Energía, kit y asesoría')
    y=para(c,'Batería y carga',y,'h2')-9
    y=table(c,d['energy'],y)
    charge=('Tiempo de carga de referencia publicado por DJI. Varía con la potencia de entrada, la altitud, la temperatura y el estado inicial de la batería.' if p['id']=='t25p' else 'Carga de referencia entre 30 % y 95 %, al nivel del mar y con temperatura ambiente de 15 a 40 °C. Cambia con la potencia de entrada, la altitud y la temperatura de la batería.')
    y=para(c,escape(charge),y,'small')-17
    y=para(c,'Configuración comercial Agrodrone',y,'h2')-7
    for item in p['kit']:y=para(c,'• '+escape(item),y)-3
    y-=7
    y=para(c,f'<b>Precio público del kit: ${p["price"]:,} MXN</b>',y)-7
    y=para(c,'<link href="https://wa.me/5217352124994?text=Hola%2C%20quiero%20consultar%20promociones%20vigentes%20del%20Agras%20'+p['code']+'"><u>Consulta promociones vigentes vía WhatsApp</u></link>. Confirma disponibilidad, accesorios y condiciones comerciales con un asesor.',y,'small')-17
    y=para(c,'Condiciones para interpretar las cifras',y,'h2')-7
    notes=[
        f'Entorno de operación: 0 a 40 °C; resistencia al viento indicada por DJI: {d["wind"]}. La aplicación recomienda la carga según la aeronave, el entorno y la tarea; no debe superarse esa recomendación.',
        'Las anchuras de aplicación y las tasas máximas cambian con la altura, la velocidad, el material y el escenario. El caudal máximo no representa por sí solo la productividad por hectárea.',
        'La percepción depende de luz, lluvia, niebla, textura y forma de los obstáculos. Los cables y objetos lineales requieren identificación y planificación. Los sistemas de asistencia no sustituyen la inspección ni el manual.',
    ]
    for note in notes:y=para(c,'• '+escape(note),y,'small')-5
    y-=9;y=para(c,'Fuentes oficiales y documentación',y,'h2')-8
    for label,url in [('Producto y funciones',p['source']),('Especificaciones y notas',p['specSource']),('Manuales y descargas',p['source']+'/downloads')]:
        y=para(c,f'<b>{label}:</b> <link href="{escape(url)}" color="#315c24"><u>{escape(url)}</u></link>',y,'small')-5
    para(c,'Información revisada el 27 de noviembre de 2026. Documento elaborado por Agrodrone con información de DJI y el kit comercial suministrado. No sustituye los manuales del fabricante. Las imágenes pueden mostrar accesorios opcionales.',y-3,'small')
    c.showPage()


if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--model', choices=[p['id'] for p in PRODUCTS])
    args = parser.parse_args()
    for product in PRODUCTS:
        if args.model and product['id'] != args.model:
            continue
        detail=DETAILS['models'][product['id']]
        output=OUTPUT/f'dji-agras-{product["id"]}.pdf'
        c=canvas.Canvas(str(output),pagesize=(W,H),pageCompression=1)
        c.setTitle(f'DJI Agras {product["code"]} - Ficha técnica Agrodrone')
        c.setAuthor('Agrodrone México');c.setSubject('Galería oficial, sistemas, especificaciones y contactos de asesoría')
        c.setCreator('Agrodrone - Generador de fichas técnicas');c.setViewerPreference('DisplayDocTitle','true')
        c._doc.Catalog.Lang=PDFString('es-MX')
        cover(c,product,detail);applications(c,product,detail);specifications(c,product,detail);configuration(c,product,detail)
        c.save()
        public=ROOT/'public/fichas'/output.name;shutil.copyfile(output,public)
        print(f'{product["code"]}: 4 páginas -> {output}')
