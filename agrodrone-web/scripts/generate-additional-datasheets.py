"""Generate four-page Mavic 3E, Mavic 3T and AT2 MAX dossiers from official sources."""
import json,shutil
from pathlib import Path
from xml.sax.saxutils import escape
import importlib.util
spec=importlib.util.spec_from_file_location('layout',Path(__file__).with_name('generate-agras-datasheets.py'))
u=importlib.util.module_from_spec(spec);spec.loader.exec_module(u)
from reportlab.pdfgen import canvas
from reportlab.pdfbase.pdfdoc import PDFString
from reportlab.lib.utils import ImageReader
from reportlab.lib.colors import HexColor,white
ROOT=Path(__file__).resolve().parents[1]
W,H,M,CW=u.W,u.H,u.M,u.CW
PRODUCTS=json.loads((ROOT/'data/additional-products.json').read_text())


def header(c,p,title,cover=False):
    c.setFillColor(white);c.rect(0,0,W,H,fill=1,stroke=0)
    c.setFillColor(u.DARK);height=122 if cover else 82;c.rect(0,H-height,W,height,fill=1,stroke=0)
    c.setFillColor(u.GREEN);c.setFont('AgroSans-Bold',9);c.drawString(M,H-28,'AGRODRONE MÉXICO  /  '+('FJDYNAMICS' if p['brand']=='fjdynamics' else 'DJI ENTERPRISE'))
    c.setFillColor(white);c.setFont('AgroSans-Bold',30 if cover else 22);c.drawString(M,H-69,title)
    if cover:
        c.setFont('AgroSans',10);c.drawString(M,H-96,'FICHA TÉCNICA Y GUÍA DEL EQUIPO')
    u.footer(c,{'code':p['title'],'documentLabel':p['title']})
    return H-height-25


def photo(c,p,item,x,y,w,h):
    if p['brand']!='fjdynamics':
        return u.photo(c,item,x,y,w,h)
    im=ImageReader(str(ROOT/'public'/item['src'].lstrip('/')));iw,ih=im.getSize()
    scale=min((w-12)/iw,(h-27)/ih);dw,dh=iw*scale,ih*scale
    c.setFillColor(HexColor('#edf0ed'));c.rect(x,y,w,h,fill=1,stroke=0)
    c.drawImage(im,x+(w-dw)/2,y+19+(h-19-dh)/2,width=dw,height=dh,mask='auto')
    c.setFillColor(u.DARK);c.rect(x,y,w,19,fill=1,stroke=0)
    from reportlab.platypus import Paragraph
    cap=Paragraph(escape(item['caption']),u.STYLE['caption']);_,ch=cap.wrap(w-12,30);cap.drawOn(c,x+6,y+max(3,(19-ch)/2))


def cover(c,p):
    y=header(c,p,p['title'],True);h=248;gap=7;left=250;right=CW-left-gap;tile=(right-gap)/2
    photo(c,p,p['images'][0],M,y-h,left,h)
    for i,item in enumerate(p['images'][1:]):
        photo(c,p,item,M+left+gap+(i%2)*(tile+gap),y-(i//2+1)*((h-gap)/2)-(i//2)*gap,tile,(h-gap)/2)
    y-=h+13;y=u.para(c,'Imágenes oficiales del fabricante. Pueden mostrar accesorios opcionales.',y,'small')-18
    y=u.para(c,escape(p['summary']),y,'h2')-15
    y=u.para(c,'Explora las funciones del modelo, consulta sus especificaciones y prepara tu configuración con los asesores de Agrodrone. En las siguientes páginas encontrarás información de trabajo, condiciones de referencia y enlaces a la documentación del fabricante.',y)-22
    width=(CW-14)/3
    for i,(value,label) in enumerate(p['metrics']):
        x=M+i*(width+7);c.setFillColor(HexColor('#edf4e8'));c.roundRect(x,y-65,width,65,6,fill=1,stroke=0)
        c.setFillColor(u.MUTED);c.setFont('AgroSans-Bold',7);c.drawString(x+10,y-17,label)
        c.setFillColor(u.INK);c.setFont('AgroSans-Bold',18);c.drawString(x+10,y-45,value)
    assert y-65>=u.FLOOR
    c.showPage()


def functions(c,p):
    y=header(c,p,'Funciones y aplicaciones')
    for section in p['sections']:y=u.section(c,section['title'],section['text'],y)
    extra=('La importación de parámetros compatibles del tractor reduce la captura manual durante la puesta en marcha. El fabricante también describe soporte en línea y actualizaciones OTA. Los paquetes de actualización permiten evaluar el paso de AT2, AS2 o AH2 al AT2 MAX, previa revisión de compatibilidad.' if p['brand']=='fjdynamics' else 'El formato plegable facilita el transporte y la preparación entre misiones. La cámara visible, el posicionamiento y la planificación de rutas se integran en un flujo que incluye revisar el entorno, configurar la captura y comprobar los datos obtenidos. Los accesorios y el software deben seleccionarse según el resultado requerido.')
    y=u.section(c,'Configuración para tu operación',extra,y)
    u.para(c,'La configuración comercial se define con un asesor. Las funciones descritas no significan que todos los accesorios, implementos, servicios de corrección o licencias estén incluidos en cada kit.',y,'small')
    c.showPage()


def specifications(c,p):
    y=header(c,p,'Especificaciones de referencia')
    y=u.para(c,'Datos del modelo',y,'h2')-12
    y=u.table(c,p['specs'],y,first=185)
    u.para(c,'Los valores corresponden al modelo indicado y a las condiciones publicadas por el fabricante. Consulta la fuente oficial y sus notas antes de elegir una configuración. La disponibilidad de accesorios y servicios se confirma por separado.',y,'small')
    c.showPage()


def planning(c,p):
    y=header(c,p,'Preparación y asesoría')
    y=u.section(c,'Define tu escenario de trabajo',('Indica la marca y modelo del tractor, el implemento utilizado y las condiciones de señal de la parcela. Describe las líneas de trabajo, las cabeceras y las tareas que deseas organizar desde el terminal. Un asesor puede ayudarte a evaluar el AT2 MAX para esa configuración.' if p['brand']=='fjdynamics' else 'Describe el lugar de operación, el resultado requerido y el tipo de captura: cartografía, documentación visible o inspección térmica. Define los puntos de interés y las condiciones del entorno para evaluar las cámaras, los accesorios y el flujo de trabajo que requiere tu misión.'),y)
    y=u.section(c,'Confirma componentes y compatibilidad',('Solicita una configuración detallada del terminal, volante, receptor, conexiones y accesorios incluidos. Revisa la compatibilidad del vehículo y del implemento, así como los servicios de corrección disponibles. Consulta el proceso de instalación, configuración y puesta en marcha.' if p['brand']=='fjdynamics' else 'Solicita una configuración detallada con baterías, módulos, accesorios y software incluidos. Revisa qué componentes son opcionales y cuáles se necesitan para el resultado elegido. Consulta la documentación del modelo, la preparación del equipo y el procedimiento de operación antes de la misión.'),y)
    y=u.para(c,'Condiciones y notas del fabricante',y,'h2')-9
    for note in p['notes']:y=u.para(c,'• '+escape(note),y)-10
    y-=8;y=u.para(c,'Fuentes oficiales',y,'h2')-9
    for label,url in [('Producto',p['source']),('Especificaciones',p['specSource'])]:
        y=u.para(c,f'<b>{label}:</b> <link href="{escape(url)}" color="#315c24"><u>{escape(url)}</u></link>',y,'small')-7
    u.para(c,'Información revisada el 27 de noviembre de 2026. Resumen elaborado por Agrodrone a partir de la información oficial del fabricante. No sustituye manuales, notas técnicas ni procedimientos de operación.',y-3,'small')
    c.showPage()


for p in PRODUCTS:
    output=ROOT/'output/pdf'/f'{p["id"]}.pdf'
    c=canvas.Canvas(str(output),pagesize=(W,H),pageCompression=1)
    c.setTitle(p['title']+' - Ficha técnica Agrodrone');c.setAuthor('Agrodrone México');c.setSubject('Funciones, especificaciones, imágenes y contactos de asesoría')
    c._doc.Catalog.Lang=PDFString('es-MX');c.setViewerPreference('DisplayDocTitle','true')
    cover(c,p);functions(c,p);specifications(c,p);planning(c,p);c.save()
    shutil.copyfile(output,ROOT/'public/fichas'/output.name)
    print(output)

