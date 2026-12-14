"""Six-page Mavic 3M brochure. Sources checked 13 December 2026."""
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.lib.colors import HexColor, white
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph, Table, TableStyle
from reportlab.lib.utils import ImageReader


def render(c, p, u, root, contacts):
    W, H, M = u.W, u.H, 36
    CW = W - 2 * M
    dark, green, ink = u.DARK, u.GREEN, u.INK
    muted = HexColor('#4d6255')
    styles = {
        'body': ParagraphStyle('m-body', fontName='AgroSans', fontSize=10, leading=14, textColor=ink),
        'small': ParagraphStyle('m-small', fontName='AgroSans', fontSize=8, leading=11, textColor=muted),
        'h': ParagraphStyle('m-h', fontName='AgroSans-Bold', fontSize=15, leading=18, textColor=ink),
        'cell': ParagraphStyle('m-cell', fontName='AgroSans', fontSize=8.5, leading=11.5, textColor=ink),
    }

    def text(value, x, y, width=CW, style='body'):
        para = Paragraph(value, styles[style])
        _, height = para.wrap(width, H)
        if y-height < 149:
            raise ValueError(f'Mavic PDF overflow: {value[:60]}')
        para.drawOn(c, x, y-height)
        return y-height

    def frame(subtitle):
        c.setFillColor(white); c.rect(0, 0, W, H, fill=1, stroke=0)
        c.setFillColor(dark); c.rect(0, H-96, W, 96, fill=1, stroke=0)
        c.drawImage(u.AGRODRONE_LOGO, M, H-62, width=72, height=72*1567/2884, mask='auto')
        c.setFillColor(white); c.setFont('AgroSans-Bold', 23)
        c.drawString(126, H-42, 'DJI Mavic 3M')
        c.setFont('AgroSans', 12); c.drawString(126, H-61, 'Multiespectral')
        c.setFillColor(green); c.setFont('AgroSans', 8)
        c.drawString(126, H-80, subtitle)
        c.setFillColor(dark); c.rect(0, 0, W, 132, fill=1, stroke=0)
        c.setFillColor(green); c.setFont('AgroSans-Bold', 9)
        c.drawString(M, 113, 'ASESORÍA Y COTIZACIÓN / AGRODRONE')
        for i, contact in enumerate(contacts):
            y = 88-i*23
            u.whatsapp(c, M, y-3, 12)
            c.setFillColor(white); c.setFont('AgroSans-Bold', 10)
            c.drawString(M+22, y, contact['name'])
            c.setFont('AgroSans', 10); c.drawRightString(W-M, y, contact['phone'])
            c.linkURL('https://wa.me/'+contact['wa'], (M, y-5, W-M, y+13), relative=0)
        c.setFont('AgroSans', 7)
        c.drawString(M, 16, 'AGRODRONE MÉXICO · FICHA DE PRODUCTO · DICIEMBRE 2026')
        c.drawRightString(W-M, 16, f'{c.getPageNumber()} / 6')

    frame('CAPTURA RGB + MULTIESPECTRAL PARA OBSERVACIÓN DEL CAMPO')
    # Original DJI PNG has transparency; no artificial cutout or black box.
    im = ImageReader(str(root/'public/images/enterprise/mavic-3m/product.png'))
    c.setFillColor(HexColor('#edf2e9')); c.roundRect(M, 510, CW, 218, 8, fill=1, stroke=0)
    c.drawImage(im, M+14, 494, width=300, height=300, mask='auto')
    text('Dos formas de<br/>observar tu parcela', M+315, 697, 190, 'h')
    text('Imagen visible y cuatro bandas espectrales en una plataforma plegable para levantamiento y seguimiento de cultivos.', M+315, 645, 185)
    text('Imagen oficial DJI. Configuración ilustrativa.', M+315, 558, 185, 'small')
    for i, (value, label) in enumerate([('20 MP', 'RGB · SENSOR 4/3'), ('4 × 5 MP', 'G / R / RE / NIR'), ('43 min¹', 'VUELO MÁXIMO')]):
        x=M+i*(CW+12)/3; width=(CW-24)/3
        c.setFillColor(dark); c.roundRect(x, 442, width, 55, 5, fill=1, stroke=0)
        c.setFillColor(green); c.setFont('AgroSans-Bold', 21); c.drawString(x+12, 467, value)
        c.setFillColor(white); c.setFont('AgroSans', 8); c.drawString(x+12, 452, label)
    text('Captura con contexto y precisión', M, 423, style='h')
    text('<b>RGB:</b> documenta el aspecto visible del terreno. <b>Multiespectral:</b> aporta datos para analizar diferencias de vegetación mediante un flujo de procesamiento compatible.', M, 397)
    columns = [
        ('RTK y sincronización', 'Posicionamiento RTK y sincronización de captura para georreferenciar imágenes. La precisión final del mapa depende de la misión y el procesamiento.'),
        ('Luz y captura', 'Sensor de luz solar integrado para registrar iluminación. El obturador mecánico RGB apoya la captura de imágenes durante el levantamiento.'),
    ]
    for i,(title,body) in enumerate(columns):
        x=M+i*(CW+20)/2; width=(CW-20)/2
        c.setStrokeColor(HexColor('#b7c8ad')); c.line(x, 345, x+width, 345)
        text('<b>'+title+'</b>', x, 334, width)
        text(body, x, 312, width, 'small')
    text('Del vuelo al análisis', M, 246, style='h')
    text('<b>01 Capturar</b> imágenes de la parcela.  <b>02 Procesar</b> mapas e índices de vegetación.  <b>03 Revisar</b> zonas de interés y contrastarlas en campo.', M, 220)
    text('El equipo captura información; el análisis requiere software compatible e interpretación técnica. Componentes, licencias y servicios incluidos se confirman en la cotización.', M, 177, style='small')
    c.showPage()

    def section_table(title, rows, y):
        y=text(title,M,y,style='h')-10
        vals=[[Paragraph(escape(a),styles['cell']),Paragraph(escape(b),styles['cell'])] for a,b in rows]
        t=Table(vals,colWidths=[178,CW-178])
        t.setStyle(TableStyle([
            ('ROWBACKGROUNDS',(0,0),(-1,-1),[HexColor('#f0f4ed'),white]),
            ('TOPPADDING',(0,0),(-1,-1),8),('BOTTOMPADDING',(0,0),(-1,-1),8),
            ('LEFTPADDING',(0,0),(-1,-1),9),('VALIGN',(0,0),(-1,-1),'TOP')]))
        _,hh=t.wrap(CW,H)
        if y-hh<149:raise ValueError('Table overflow: '+title)
        t.drawOn(c,M,y-hh)
        return y-hh-20

    def source(y):
        return text('<link href="https://ag.dji.com/mavic-3-m/specs" color="#315c24"><u>Fuente: especificaciones oficiales DJI Mavic 3M</u></link> · Consulta: 13/12/2026.',M,y,style='small')

    frame('SENSORES, BANDAS ESPECTRALES Y CONDICIONES DE OPERACIÓN')
    text('Sensores para ver más allá del RGB', M, 727, style='h')
    # Detail image from DJI's own Mavic 3M page, fitted without distortion.
    c.drawImage(str(root/'public/images/enterprise/mavic-3m/cameras.jpg'), M, 560, width=176, height=149, mask='auto')
    text('<b>RGB</b> · 4/3 CMOS, 20 MP<br/>24 mm equivalentes; f/2.8-f/11<br/>Obturador mecánico: 8-1/2000 s<br/>JPEG / DNG (RAW)', M+193, 702, 328)
    text('<b>Multiespectral</b> · 4 sensores CMOS de 1/2.8&quot;<br/>5 MP por banda · imágenes TIFF', M+193, 632, 328)
    bands=[('G','Verde','560 ± 16 nm','#659c4b'),('R','Roja','650 ± 16 nm','#b35b4d'),('RE','Borde rojo','730 ± 16 nm','#96536c'),('NIR','Infrarrojo cercano','860 ± 26 nm','#686182')]
    for i,(short,label,nm,color) in enumerate(bands):
        x=M+i*(CW+8)/4; width=(CW-24)/4
        c.setFillColor(HexColor('#f0f4ed')); c.roundRect(x, 487, width, 59, 4, fill=1, stroke=0)
        c.setFillColor(HexColor(color)); c.rect(x, 541, width, 5, fill=1, stroke=0)
        text('<b>'+short+'</b> · '+label, x+7, 531, width-14, 'small')
        text(nm, x+7, 507, width-14, 'small')
    text('Datos de operación', M, 471, style='h')
    rows=[
        ('Peso / despegue máximo', '951 g con hélices y RTK / 1,050 g'),
        ('Vuelo / estacionario¹', 'Hasta 43 min / 37 min, sin viento'),
        ('Viento / temperatura', '12 m/s al despegar y aterrizar / -10 a 40 °C'),
        ('Dimensiones plegado²', '223 × 96.3 × 122.2 mm'),
        ('Batería / almacenamiento', '5,000 mAh; 77 Wh / microSD V30 o superior'),
        ('RTK fijo³', 'Horizontal: 1 cm + 1 ppm; vertical: 1.5 cm + 1 ppm'),
        ('Control compatible', 'DJI RC Pro Enterprise; pantalla de 5.5 pulgadas'),
    ]
    values=[[Paragraph(escape(a),styles['cell']),Paragraph(escape(b),styles['cell'])] for a,b in rows]
    table=Table(values,colWidths=[177,CW-177]); table.setStyle(TableStyle([
        ('ROWBACKGROUNDS',(0,0),(-1,-1),[HexColor('#f0f4ed'),white]),
        ('TOPPADDING',(0,0),(-1,-1),7),('BOTTOMPADDING',(0,0),(-1,-1),7),
        ('LEFTPADDING',(0,0),(-1,-1),9),('VALIGN',(0,0),(-1,-1),'TOP')]))
    _,height=table.wrap(CW,H); table.drawOn(c,M,444-height)
    y=444-height-12
    y=text('¹ Máximos de laboratorio, a nivel del mar y hasta agotar la batería; vuelo a 36 km/h. Planifica la reserva de retorno. ² Sin hélices. ³ Precisión de posicionamiento RTK fijo; no equivale a la precisión garantizada de un mapa.',M,y,style='small')-9
    y=text('<b>Fuentes oficiales DJI</b> · Consultadas el 13 de diciembre de 2026.<br/><link href="https://ag.dji.com/mavic-3-m/specs" color="#315c24"><u>Especificaciones y condiciones de ensayo</u></link> · <link href="https://ag.dji.com/mavic-3-m" color="#315c24"><u>Funciones del Mavic 3M</u></link>',M,y,style='small')
    c.showPage()

    frame('CÁMARAS Y FORMATOS DE CAPTURA')
    y=section_table('Cámara RGB · detalle de captura',[
        ('Sensor / resolución', 'CMOS 4/3; 20 MP; imagen máxima de 5280 × 3956 píxeles.'),
        ('Óptica', '24 mm equivalentes; campo de visión de 84°; f/2.8 a f/11; enfoque desde 1 m hasta infinito.'),
        ('Sensibilidad', 'ISO 100-6400.'),
        ('Obturadores', 'Mecánico: 8 a 1/2000 s. Electrónico: 8 a 1/8000 s.'),
        ('Fotografía', 'JPEG y DNG (RAW). Disparo individual, temporizado y panorama.'),
        ('Intervalos JPEG', '0.7 / 1 / 2 / 3 / 5 / 7 / 10 / 15 / 20 / 30 / 60 s.'),
        ('Intervalos JPEG + RAW', '3 / 5 / 7 / 10 / 15 / 20 / 30 / 60 s.'),
        ('Video', '4K 3840 × 2160 a 30 fps; FHD 1920 × 1080 a 30 fps. MP4 / H.264.'),
    ],727)
    y=section_table('Captura multiespectral',[
        ('Óptica / resolución', '25 mm equivalentes; f/2.0; enfoque fijo; 2592 × 1944 píxeles por banda.'),
        ('Obturador / ganancia', 'Electrónico: 1/30 a 1/12800 s. Ganancia: 1x a 32x.'),
        ('Imágenes / intervalos', 'TIFF; 2 / 3 / 5 / 7 / 10 / 15 / 20 / 30 / 60 s.'),
        ('Video de índices', 'FHD a 30 fps; NDVI, GNDVI y NDRE, según el modo de captura.'),
    ],y)
    source(y)
    c.showPage()

    frame('AERONAVE, POSICIONAMIENTO Y PERCEPCIÓN')
    y=section_table('Plataforma de vuelo',[
        ('Dimensiones sin hélices', 'Plegado: 223 × 96.3 × 122.2 mm. Desplegado: 347.5 × 283 × 139.6 mm (largo × ancho × alto).'),
        ('Ascenso / descenso', 'Ascenso: 6 m/s en Normal y 8 m/s en Sport. Descenso: 6 m/s en ambos modos.'),
        ('Velocidad horizontal', 'Normal: 15 m/s. Sport: hasta 21 m/s hacia delante, 20 m/s lateral y 19 m/s hacia atrás; sin viento, a nivel del mar. En la UE, máximo 19 m/s.'),
        ('Altitud de despegue', 'Hasta 6000 m sobre el nivel del mar, sin carga útil. No es altura de vuelo sobre el terreno.'),
        ('GNSS', 'GPS, Galileo y BeiDou; GLONASS con módulo RTK habilitado.'),
        ('RTK fijo', 'Horizontal: 1 cm + 1 ppm; vertical: 1.5 cm + 1 ppm. Requiere condiciones adecuadas de recepción y corrección.'),
    ],727)
    y=section_table('Percepción de obstáculos',[
        ('Sistema', 'Visión binocular omnidireccional e infrarrojo inferior.'),
        ('Rangos de medición', 'Frontal: 0.5-20 m; posterior: 0.5-16 m; lateral: 0.5-25 m; superior: 0.2-10 m; inferior: 0.3-18 m.'),
        ('Entorno de detección', 'Requiere iluminación suficiente, superior a 15 lux, y superficies con patrones reconocibles. La visión inferior necesita reflexión difusa y reflectividad superior al 20 %.'),
    ],y)
    y=text('La detección depende del entorno, la dirección y la velocidad. No sustituye la observación del piloto ni garantiza evitar todos los obstáculos.',M,y,style='small')-10
    source(y)
    c.showPage()

    frame('TRANSMISIÓN, CONTROL Y ENERGÍA')
    y=section_table('Enlace y control remoto',[
        ('Transmisión', 'DJI O3 Enterprise; visualización en el control a 1080p / 30 fps.'),
        ('Alcance de señal máximo', 'FCC: 15 km. CE / SRRC / MIC: 8 km. En exterior sin obstáculos ni interferencias; no es un radio operativo garantizado ni de ida y vuelta.'),
        ('Bandas de enlace', '2.400-2.4835 GHz y 5.725-5.850 GHz; disponibilidad sujeta a región.'),
        ('DJI RC Pro Enterprise', 'Pantalla táctil de 5.5 pulgadas, 1920 × 1080 y 1000 nits. Peso aproximado: 680 g.'),
        ('Autonomía / memoria', 'Control: aproximadamente 3 horas; 64 GB internos y ampliación microSD.'),
        ('Conectividad del control', 'Wi-Fi 802.11 a/b/g/n/ac/ax, Bluetooth 5.1 y salida mini-HDMI.'),
    ],727)
    y=section_table('Batería, carga y almacenamiento',[
        ('Batería de la aeronave', 'LiPo 4S; 5000 mAh; 15.4 V nominales; 77 Wh; peso de 335.5 g.'),
        ('Carga', 'Cargador de 100 W. Centro de carga con rotación de tres baterías; no carga las tres simultáneamente.'),
        ('Temperatura de carga', '5 a 40 °C para batería y centro de carga.'),
        ('Almacenamiento a bordo', 'Sin memoria interna para captura. Usar microSD V30 o superior y consultar las tarjetas recomendadas por DJI.'),
    ],y)
    y=text('El control, cargador, centro de carga, tarjetas y baterías adicionales descritos no constituyen una lista de componentes incluidos en el paquete de venta.',M,y,style='small')-10
    source(y)
    c.showPage()

    frame('APLICACIONES, CONFIGURACIÓN Y CONDICIONES DE REFERENCIA')
    y=text('Un flujo de trabajo para observar el campo',M,727,style='h')-14
    for title,body in [
        ('1. Planear la captura','Definir parcela, objetivo, resolución y condiciones de iluminación. Preparar batería, almacenamiento y posicionamiento para la misión.'),
        ('2. Registrar datos','Combinar fotografía RGB y bandas G/R/RE/NIR. El registro de iluminación y la sincronización de captura apoyan el procesamiento posterior.'),
        ('3. Procesar y revisar','Usar un flujo de software compatible para producir mapas e índices. Comparar zonas de interés y validar las observaciones en campo.'),
    ]:
        y=text(title,M,y,style='h')-7
        y=text(body,M,y)-17
    y=text('Confirmar con Agrodrone antes de comprar',M,y,style='h')-10
    y=text('Solicita una cotización con el control, número de baterías, cargador, centro de carga, memoria, solución de corrección RTK, licencias de procesamiento, capacitación y cobertura de servicio que requiera tu operación.',M,y)-18
    y=text('Cómo interpretar los máximos publicados',M,y,style='h')-10
    y=text('Los 43 minutos se midieron sin viento, a nivel del mar, a 36 km/h y hasta agotar la batería. Los 37 minutos corresponden al vuelo estacionario de ensayo. La autonomía real cambia con clima, carga y misión; contempla reserva de retorno.',M,y)-10
    y=text('Las distancias de transmisión son límites de laboratorio según región; no equivalen a una distancia segura de vuelo. La precisión RTK corresponde al posicionamiento y no garantiza por sí sola la exactitud del producto cartográfico.',M,y,style='small')-17
    y=text('Documentación y revisión',M,y,style='h')-9
    y=text('Resumen técnico y comercial elaborado por Agrodrone. Revisión: 13 de diciembre de 2026. Las imágenes son oficiales de DJI y muestran configuraciones de referencia. Consulta las especificaciones, notas y manual vigentes antes de operar.',M,y,style='small')-12
    y=text('<link href="https://ag.dji.com/mavic-3-m" color="#315c24"><u>Producto y funciones</u></link> · <link href="https://ag.dji.com/mavic-3-m/specs" color="#315c24"><u>Especificaciones completas</u></link> · <link href="https://ag.dji.com/mavic-3-m/downloads" color="#315c24"><u>Descargas y manuales</u></link>',M,y,style='small')
    c.showPage()
