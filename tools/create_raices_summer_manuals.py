from __future__ import annotations

import math
import random
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfgen import canvas


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "descargas"
LOGO = ROOT / "assets" / "isotipo-raices.webp"
QUENAL = ROOT / "assets" / "personaje-quenal-v2.webp"
W, H = A4

INK = colors.HexColor("#123B4A")
TEAL = colors.HexColor("#07677B")
AQUA = colors.HexColor("#DCEFEB")
CREAM = colors.HexColor("#FBF7EE")
CORAL = colors.HexColor("#E97F5D")
GOLD = colors.HexColor("#EFB928")
VIOLET = colors.HexColor("#765488")
LINE = colors.HexColor("#B9D4D4")
GREEN = colors.HexColor("#5C9B6D")
PALETTE = [TEAL, CORAL, GOLD, VIOLET, GREEN]


def rounded(c, x, y, w, h, fill=colors.white, stroke=LINE, radius=12, width=1):
    c.setLineWidth(width)
    c.setStrokeColor(stroke)
    c.setFillColor(fill)
    c.roundRect(x, y, w, h, radius, fill=1, stroke=1)


def fit_text(c, text, x, y, max_width, size=10, font="Helvetica"):
    while size > 7 and stringWidth(text, font, size) > max_width:
        size -= 0.5
    c.setFont(font, size)
    c.drawString(x, y, text)


def page_frame(c, collection, number, title, instruction):
    c.setFillColor(CREAM)
    c.rect(0, 0, W, H, fill=1, stroke=0)
    c.setFillColor(TEAL)
    c.rect(0, H - 67, W, 67, fill=1, stroke=0)
    if LOGO.exists():
        c.drawImage(ImageReader(str(LOGO)), 27, H - 58, 42, 42, mask="auto", preserveAspectRatio=True)
    c.setFillColor(colors.white)
    c.setFont("Helvetica-Bold", 10)
    c.drawString(80, H - 31, "RAICES PERU")
    c.setFont("Helvetica", 8.4)
    c.drawString(80, H - 46, "La persona antes que el reto")
    c.setFont("Helvetica-Bold", 9)
    c.drawRightString(W - 28, H - 37, f"{collection.upper()}  {number:02d}")
    c.setFillColor(INK)
    fit_text(c, title, 31, H - 100, W - 62, 19, "Helvetica-Bold")
    c.setFillColor(colors.HexColor("#526F78"))
    fit_text(c, instruction, 31, H - 120, W - 62, 9.5)
    c.setStrokeColor(LINE)
    c.line(31, 42, W - 31, 42)
    c.setFillColor(colors.HexColor("#607A82"))
    c.setFont("Helvetica", 7.5)
    c.drawString(31, 27, "Puedes pausar, pedir apoyo o resolver de otra manera. Esta ficha queda sin responder.")
    c.drawRightString(W - 31, 27, f"RAICES  {number}")


def cover(c, title, subtitle, count, accent):
    c.setFillColor(CREAM)
    c.rect(0, 0, W, H, fill=1, stroke=0)
    c.setFillColor(TEAL)
    c.roundRect(28, 250, W - 56, H - 290, 26, fill=1, stroke=0)
    c.setFillColor(accent)
    c.circle(W - 78, H - 84, 62, fill=1, stroke=0)
    if LOGO.exists():
        c.drawImage(ImageReader(str(LOGO)), 51, H - 95, 64, 64, mask="auto", preserveAspectRatio=True)
    c.setFillColor(colors.white)
    c.setFont("Helvetica-Bold", 11)
    c.drawString(51, H - 120, "COLECCION RAICES")
    c.setFont("Helvetica-Bold", 31)
    words = title.split()
    y = H - 176
    line = ""
    for word in words:
        candidate = (line + " " + word).strip()
        if stringWidth(candidate, "Helvetica-Bold", 31) > 330 and line:
            c.drawString(51, y, line)
            y -= 38
            line = word
        else:
            line = candidate
    c.drawString(51, y, line)
    y -= 34
    c.setFont("Helvetica", 12)
    c.drawString(51, y, subtitle)
    c.setFont("Helvetica-Bold", 12)
    c.drawString(51, y - 30, f"{count} actividades originales y sin resolver")
    if QUENAL.exists():
        c.drawImage(ImageReader(str(QUENAL)), W - 235, 274, 195, 280, mask="auto", preserveAspectRatio=True, anchor="c")
    rounded(c, 44, 106, W - 88, 104, fill=colors.white, stroke=LINE, radius=18)
    c.setFillColor(INK)
    c.setFont("Helvetica-Bold", 14)
    c.drawString(64, 177, "Como usar este manual")
    c.setFont("Helvetica", 10)
    c.drawString(64, 152, "Elige una ficha breve. Lee o escucha la consigna. Deja tiempo para observar.")
    c.drawString(64, 134, "La persona puede detenerse, usar apoyos o crear otra respuesta posible.")
    c.drawString(64, 116, "Las paginas no incluyen soluciones para que puedan imprimirse o venderse como cuaderno.")


def grid(c, x, y, cols, rows, cell, stroke=LINE, width=0.8):
    c.setStrokeColor(stroke)
    c.setLineWidth(width)
    for i in range(cols + 1):
        c.line(x + i * cell, y, x + i * cell, y + rows * cell)
    for j in range(rows + 1):
        c.line(x, y + j * cell, x + cols * cell, y + j * cell)


def dot_grid(c, x, y, cols, rows, gap, color=LINE):
    c.setFillColor(color)
    for row in range(rows):
        for col in range(cols):
            c.circle(x + col * gap, y + row * gap, 1.8, fill=1, stroke=0)


def draw_matrix(c, x, y, seed, blank=False):
    cell = 34
    grid(c, x, y, 3, 3, cell, INK, 1)
    if blank:
        return
    rng = random.Random(seed)
    for row in range(3):
        for col in range(3):
            if rng.random() > .48:
                c.setFillColor(PALETTE[(row + col + seed) % len(PALETTE)])
                c.circle(x + col * cell + cell / 2, y + row * cell + cell / 2, 9, fill=1, stroke=0)


def attention_page(c, n):
    if n <= 5:
        page_frame(c, "Atencion", n, "Dos matrices, una nueva combinacion", "Observa las dos claves y completa una tercera matriz con tu propia regla coherente.")
        draw_matrix(c, 62, 430, n)
        c.setFillColor(INK); c.setFont("Helvetica-Bold", 24); c.drawCentredString(W / 2, 478, "+")
        draw_matrix(c, 362, 430, n + 10)
        c.setFont("Helvetica-Bold", 24); c.drawCentredString(W / 2, 365, "=")
        draw_matrix(c, W / 2 - 51, 220, n, True)
        c.setFont("Helvetica", 9); c.drawCentredString(W / 2, 202, "Completa sin copiar una respuesta resuelta")
    elif n == 6:
        page_frame(c, "Atencion", n, "La ruta de las flechas", "Sigue la clave de direccion y marca el destino al que llega Queñal.")
        arrows = [(1,0),(0,1),(1,0),(0,-1),(1,0),(1,0),(0,1)]
        x, y = 105, 350
        for i, (dx, dy) in enumerate(arrows):
            c.setFillColor(PALETTE[i % 4]); c.setFont("Helvetica-Bold", 26)
            c.drawCentredString(x + i * 55, 610, "R" if dx == 1 else "U" if dy == 1 else "D")
        grid(c, x, y, 8, 5, 48, INK, 1)
        c.setFillColor(GOLD); c.circle(x + 24, y + 24, 12, fill=1, stroke=0)
        for col, row, color in [(7,2,CORAL),(5,4,GREEN),(6,1,VIOLET)]:
            c.setFillColor(color); c.circle(x+col*48+24,y+row*48+24,14,fill=1,stroke=0)
    elif n <= 15:
        page_frame(c, "Atencion", n, "Copia la estructura", "Reconstruye el modelo en la cuadrícula vacia. Puedes empezar por una esquina.")
        cols = 7 + (n % 3); rows = 7 + (n % 2); gap = 26
        x1, x2, y = 70, 330, 310
        dot_grid(c, x1, y, cols, rows, gap); dot_grid(c, x2, y, cols, rows, gap)
        rng = random.Random(100+n)
        pts = [(x1+rng.randrange(cols)*gap, y+rng.randrange(rows)*gap) for _ in range(7+n%5)]
        c.setStrokeColor(PALETTE[n % len(PALETTE)]); c.setLineWidth(3)
        c.line(pts[0][0],pts[0][1],pts[1][0],pts[1][1])
        c.beginPath()
        p=c.beginPath(); p.moveTo(*pts[0])
        for pt in pts[1:]: p.lineTo(*pt)
        c.drawPath(p, stroke=1, fill=0)
        c.setFillColor(INK); c.setFont("Helvetica-Bold",9); c.drawString(x1, 285,"MODELO"); c.drawString(x2,285,"TU CONSTRUCCION")
    elif n == 16:
        page_frame(c,"Atencion",n,"Panal de decisiones","Marca solo las celdas que cumplen las dos pistas de forma y color.")
        rng=random.Random(n); x0,y0=105,270; r=26
        targets=0
        for row in range(6):
            for col in range(7):
                x=x0+col*45+(row%2)*22; y=y0+row*39
                c.setStrokeColor(INK); c.setFillColor(PALETTE[rng.randrange(5)] if rng.random()>.38 else colors.white)
                c.circle(x,y,r,fill=1,stroke=1)
                shape=(row+col)%3
                c.setFillColor(INK); c.setFont("Helvetica-Bold",14); c.drawCentredString(x,y-5,["O","X","+"][shape])
        rounded(c,80,560,435,48,fill=AQUA); c.setFillColor(INK); c.setFont("Helvetica-Bold",11); c.drawCentredString(W/2,579,"PISTA: color amarillo y simbolo +")
    elif n == 17:
        page_frame(c,"Atencion",n,"Giros que coinciden","Une cada figura con la misma pieza girada. No todas conservan la misma orientacion.")
        for row in range(4):
            y=560-row*105
            for side,x in enumerate([110,410]):
                c.saveState(); c.translate(x,y); c.rotate((row*45 if side==0 else row*45+90)%360)
                c.setFillColor(PALETTE[row]); c.rect(-28,-13,56,26,fill=1,stroke=0); c.setFillColor(GOLD); c.circle(20,0,8,fill=1,stroke=0); c.restoreState()
        c.setStrokeColor(LINE); c.setDash(3,4)
        for row in range(4): c.line(150,560-row*105,370,560-row*105)
        c.setDash()
    elif n == 18:
        page_frame(c,"Atencion",n,"Pixel Queñal","Colorea el tablero siguiendo la clave. Cada numero corresponde a un color.")
        rounded(c,70,585,455,40,fill=AQUA); c.setFillColor(INK); c.setFont("Helvetica-Bold",10); c.drawCentredString(W/2,601,"1 coral   2 azul   3 amarillo   4 verde   0 sin color")
        x,y,cell=148,225,30; grid(c,x,y,10,10,cell,INK,1)
        for row in range(10):
            for col in range(10):
                val=(row*3+col*2+n)%5
                c.setFillColor(INK); c.setFont("Helvetica",8); c.drawCentredString(x+col*cell+15,y+row*cell+11,str(val))
    elif n == 19:
        page_frame(c,"Atencion",n,"Bloques desde otra vista","Cuenta las caras visibles y dibuja cómo se vería la construcción desde arriba.")
        for row in range(3):
            for col in range(4-row):
                x=115+col*70+row*35; y=350+row*54
                c.setFillColor(PALETTE[(row+col)%5]); c.setStrokeColor(INK); c.rect(x,y,58,50,fill=1,stroke=1)
        rounded(c,355,260,155,210,fill=colors.white); grid(c,380,310,4,4,27,INK,1)
        c.setFillColor(INK); c.setFont("Helvetica-Bold",10); c.drawCentredString(432,285,"VISTA SUPERIOR")
    elif n == 20:
        page_frame(c,"Atencion",n,"Arcoiris por rutas","Sigue cada inicio hasta su final sin cruzar los caminos.")
        for i,color in enumerate(PALETTE):
            y=560-i*72; c.setStrokeColor(color); c.setLineWidth(5); c.circle(75,y,9,fill=0,stroke=1); c.circle(520,560-((i*2+1)%5)*72,9,fill=0,stroke=1)
        c.setStrokeColor(LINE); c.setLineWidth(1)
        for x in range(120,500,55): c.line(x,245,x,595)
    elif n == 21:
        page_frame(c,"Atencion",n,"Cuantas figuras hay","Cuenta cada tipo de figura y escribe la cantidad en el recuadro correspondiente.")
        rng=random.Random(n); shapes=["O","#","+","D"]
        for i in range(42):
            c.setFillColor(PALETTE[i%5]); c.setFont("Helvetica-Bold",18); c.drawCentredString(85+(i%7)*65,565-(i//7)*55,shapes[rng.randrange(4)])
        for i,s in enumerate(shapes):
            rounded(c,95+i*110,185,90,60,fill=colors.white); c.setFillColor(INK); c.setFont("Helvetica-Bold",16); c.drawString(105+i*110,215,s); c.line(135+i*110,210,173+i*110,210)
    elif n <= 24:
        titles={22:"Patron que crece",23:"Composicion en cuadrícula",24:"Transformacion visual"}
        page_frame(c,"Atencion",n,titles[n],"Observa la regla, completa los espacios vacíos y explica qué cambia.")
        for i in range(5):
            rounded(c,55+i*104,360,82,150,fill=colors.white)
            c.setFillColor(PALETTE[(i+n)%5]); c.circle(96+i*104,435,10+i*4,fill=1,stroke=0)
            if i>=3:
                c.setFillColor(colors.white); c.rect(68+i*104,385,56,100,fill=1,stroke=0)
                c.setFillColor(INK); c.setFont("Helvetica-Bold",28); c.drawCentredString(96+i*104,428,"?")
        rounded(c,95,205,405,75,fill=AQUA); c.setFillColor(INK); c.setFont("Helvetica",10); c.drawString(115,245,"Mi regla:"); c.line(175,242,475,242); c.drawString(115,220,"Otra posibilidad:"); c.line(215,217,475,217)
    elif n <= 31:
        page_frame(c,"Atencion",n,"Ruta numerada", "Empieza en 1 y llega al destino siguiendo solo numeros consecutivos.")
        rng=random.Random(500+n); x,y,cell=85,220,53; grid(c,x,y,8,7,cell,INK,1)
        nums=list(range(1,57)); rng.shuffle(nums)
        for row in range(7):
            for col in range(8):
                c.setFillColor(INK); c.setFont("Helvetica-Bold",10); c.drawCentredString(x+col*cell+cell/2,y+row*cell+19,str(nums[row*8+col]))
        c.setFillColor(GOLD); c.circle(x+cell/2,y+cell/2,8,fill=1,stroke=0)
    else:
        page_frame(c,"Atencion",n,"Codigo secreto", "Usa la tabla de referencia y escribe el codigo de cada figura en los casilleros vacios.")
        shapes=["O","D","#","+"]; codes=list("1234ABCD")
        x,y=105,500
        for row,s in enumerate(shapes):
            c.setFillColor(INK); c.setFont("Helvetica-Bold",18); c.drawCentredString(x,y-row*45,s)
            for col in range(4):
                rounded(c,x+35+col*70,y-row*45-18,58,34,fill=colors.white)
                c.setFillColor(PALETTE[col]); c.rect(x+42+col*70,y-row*45-11,12,12,fill=1,stroke=0)
                c.setFillColor(INK); c.setFont("Helvetica-Bold",9); c.drawCentredString(x+75+col*70,y-row*45-7,codes[(row*2+col)%8])
        rng=random.Random(700+n)
        for row in range(4):
            for col in range(6):
                c.setFillColor(PALETTE[(row+col+n)%5]); c.setFont("Helvetica-Bold",18); c.drawCentredString(70+col*50,270-row*48,shapes[rng.randrange(4)])
                rounded(c,390+col*27,255-row*48,23,25,fill=colors.white,stroke=INK,radius=3)


CONC_TITLES = [
    "Cuadrados concentricos", "Estrella radial", "Copia entre puntos", "Camino simetrico", "Numero escondido",
    "Serie con un espacio", "Cuenta y registra", "Clasifica simbolos", "Lineas que coinciden", "Flechas opuestas",
    "Trazo de formas", "Vocales a la vista", "Parejas de color", "Ruta consecutiva", "Une cada relacion",
    "Barrido visual", "Cuenta y colorea", "Suma con objetos", "Letras gemelas", "Patron en puntos",
    "Figura diferente", "Dos reglas", "Busca por filas", "Busca por columnas", "Secuencia alternada",
    "Orden creciente", "Orden decreciente", "Sombras y formas", "Rotacion breve", "Mitades iguales",
    "Mosaico atento", "Laberinto suave", "Clave de tres", "Memoria visual", "Posicion espacial",
    "Antes y despues", "Mayor o menor", "Cantidad exacta", "Correspondencia", "Ruta de vocales",
    "Ruta de numeros", "Simetria vertical", "Simetria horizontal", "Copia por partes", "Encuentra el intruso",
    "Completa el borde", "Agrupa por forma", "Agrupa por color", "Cambio de direccion", "Mapa de simbolos",
    "Patron doble", "Escaneo final", "Serie final", "Reto combinado", "Mi estrategia"
]


def concentration_page(c, n):
    title=CONC_TITLES[n-1]
    kind=9 if n==55 else (n-1)%10
    instructions=[
        "Copia el modelo en el espacio vacío, empezando por el centro.",
        "Busca el elemento que no sigue la misma regla y rodéalo.",
        "Completa la serie en los recuadros vacíos.",
        "Cuenta con calma y escribe cada cantidad.",
        "Une cada elemento con su pareja sin cruzar líneas si es posible.",
        "Sigue la dirección y marca solo las flechas indicadas.",
        "Observa por filas y encuentra todas las coincidencias.",
        "Ordena los números o letras según la consigna.",
        "Reconstruye la mitad que falta.",
        "Elige una estrategia y registra cómo resolviste el reto."
    ]
    page_frame(c,"Concentracion",n,title,instructions[kind])
    rng=random.Random(900+n)
    if kind in (0,8):
        dot_grid(c,75,250,8,10,28); dot_grid(c,340,250,8,10,28)
        c.setStrokeColor(PALETTE[n%5]); c.setLineWidth(3)
        cx,cy=173,375
        for r in range(25,110,20): c.rect(cx-r/2,cy-r/2,r,r,fill=0,stroke=1)
        c.setFillColor(INK); c.setFont("Helvetica-Bold",9); c.drawString(75,220,"MODELO"); c.drawString(340,220,"COPIA")
    elif kind == 1:
        symbols=["O","D","#","+","X"]
        odd=rng.randrange(30)
        for i in range(30):
            c.setFillColor(PALETTE[(i//6+n)%5]); c.setFont("Helvetica-Bold",24); c.drawCentredString(80+(i%6)*85,565-(i//6)*65,symbols[(n+(1 if i==odd else 0))%5])
        rounded(c,115,175,365,55,fill=AQUA); c.setFillColor(INK); c.setFont("Helvetica",10); c.drawString(135,199,"Lo encontre porque:"); c.line(240,196,455,196)
    elif kind == 2:
        start=n%7+1; step=n%4+1; vals=[start+i*step for i in range(9)]
        blanks={2,5,7}
        for i,v in enumerate(vals):
            rounded(c,52+i*58,420,48,58,fill=colors.white,stroke=INK,radius=8)
            if i not in blanks:
                c.setFillColor(INK); c.setFont("Helvetica-Bold",16); c.drawCentredString(76+i*58,441,str(v))
        rounded(c,90,250,415,90,fill=AQUA); c.setFillColor(INK); c.setFont("Helvetica",10); c.drawString(112,305,"La regla que observe:"); c.line(220,302,475,302); c.drawString(112,275,"Otra serie con la misma regla:"); c.line(265,272,475,272)
    elif kind == 3:
        shapes=["O","D","#","+"]
        for i in range(48):
            c.setFillColor(PALETTE[i%5]); c.setFont("Helvetica-Bold",16); c.drawCentredString(70+(i%8)*62,585-(i//8)*48,shapes[rng.randrange(4)])
        for i,s in enumerate(shapes):
            rounded(c,105+i*100,195,82,55,fill=colors.white); c.setFillColor(INK); c.setFont("Helvetica-Bold",15); c.drawString(118+i*100,218,s); c.line(145+i*100,213,176+i*100,213)
    elif kind == 4:
        for i in range(5):
            y=560-i*72; c.setFillColor(PALETTE[i]); c.circle(95,y,15,fill=1,stroke=0)
            c.setFillColor(PALETTE[(i*2+n)%5]); c.rect(470,y-15,30,30,fill=1,stroke=0)
            c.setStrokeColor(LINE); c.setDash(3,4); c.line(125,y,440,y); c.setDash()
    elif kind == 5:
        arrows=["U","R","D","L"]
        for i in range(35):
            c.setFillColor(PALETTE[(i+n)%5]); c.setFont("Helvetica-Bold",19); c.drawCentredString(78+(i%7)*70,570-(i//7)*65,arrows[rng.randrange(4)])
        rounded(c,120,190,355,55,fill=AQUA); c.setFillColor(INK); c.setFont("Helvetica-Bold",10); c.drawCentredString(W/2,213,"Marca solo: U y R del mismo color")
    elif kind == 6:
        target=str((n%9)+1)
        rounded(c,170,595,255,40,fill=AQUA); c.setFillColor(INK); c.setFont("Helvetica-Bold",11); c.drawCentredString(W/2,611,f"Busca el numero {target}")
        for i in range(56):
            c.setFillColor(PALETTE[(i//8)%5]); c.setFont("Helvetica-Bold",15); c.drawCentredString(70+(i%8)*65,545-(i//8)*45,str(rng.randrange(1,10)))
    elif kind == 7:
        vals=list(range(1,13)); rng.shuffle(vals)
        for i,v in enumerate(vals):
            rounded(c,92+(i%4)*105,485-(i//4)*90,82,62,fill=colors.white,stroke=INK)
            c.setFillColor(INK); c.setFont("Helvetica-Bold",18); c.drawCentredString(133+(i%4)*105,508-(i//4)*90,str(v))
        rounded(c,90,170,415,70,fill=AQUA); c.setFillColor(INK); c.setFont("Helvetica",10); c.drawString(112,209,"Escribe la secuencia ordenada:"); c.line(265,206,475,206)
    else:
        rounded(c,65,250,465,320,fill=colors.white)
        c.setFillColor(INK); c.setFont("Helvetica-Bold",13); c.drawString(90,535,"Mi estrategia antes de empezar")
        for y in [500,465,430]: c.line(90,y,505,y)
        c.setFont("Helvetica-Bold",13); c.drawString(90,385,"Lo que observe")
        for y in [350,315,280]: c.line(90,y,505,y)
        c.setFont("Helvetica",9); c.drawString(90,230,"Puedes dibujar, escribir o pedir a una persona adulta que registre tu idea.")


DRAW_TITLES = [
    "Cuadrado en espiral", "Escalera angular", "Estrella de cuatro puntas", "Molino sencillo", "Cubo frontal",
    "Rombos enlazados", "Cruz simetrica", "Estrella de cinco puntas", "Cubo en perspectiva", "Giro de cuadrados",
    "Flor de seis petalos", "Corazon geometrico", "Espiral doble", "Trama de triangulos", "Mosaico de rombos",
    "Escalera doble", "Ventana imposible", "Estrella en volumen", "Laberinto cuadrado", "Cubo abierto",
    "Flor radial", "Corazon simetrico", "Tejido de lineas", "Rosa de ocho puntas", "Hexagono interior",
    "Cubo escalonado", "Rombo con volumen", "Cruce entrelazado", "Mosaico creciente", "Estrella doble",
    "Espiral triangular", "Flor geometrica", "Corazon entrelazado", "Cubo imposible", "Trama isometrica",
    "Roseta de doce", "Escalera en espejo", "Rombos concentricos", "Estrella giratoria", "Puente geometrico",
    "Mosaico de cubos", "Flor en perspectiva", "Corazon con volumen", "Laberinto radial", "Trama de estrellas",
    "Cubo y sombra", "Roseta compleja", "Espiral de rombos", "Tejido diagonal", "Estrella isometrica",
    "Mosaico continuo", "Flor entrelazada", "Corazon modular", "Cubo doble", "Trama final",
    "Roseta libre", "Laberinto creativo", "Mosaico personal", "Mi figura imposible", "Creacion RAICES"
]


def pattern_points(n, x, y, w, h):
    kind=(n-1)%8; pts=[]; cx=x+w/2; cy=y+h/2; r=min(w,h)*.42
    if kind==0:
        for k in range(18+n//8):
            rr=r*(1-k/(20+n//8)); a=k*math.pi/2
            pts.append((cx+math.cos(a)*rr,cy+math.sin(a)*rr))
    elif kind==1:
        for k in range(14): pts.append((x+(k%2)*w,y+k*h/13))
    elif kind in (2,4,7):
        spikes=4+(n%5)
        for k in range(spikes*2+1):
            a=-math.pi/2+k*math.pi/spikes; rr=r if k%2==0 else r*.38
            pts.append((cx+math.cos(a)*rr,cy+math.sin(a)*rr))
    elif kind==3:
        for k in range(17):
            a=k*math.pi/4; rr=r*(k/16)
            pts.append((cx+math.cos(a)*rr,cy+math.sin(a)*rr))
    elif kind==5:
        for k in range(7):
            a=-math.pi/2+k*2*math.pi/6; pts.append((cx+math.cos(a)*r,cy+math.sin(a)*r))
        pts += [pts[0]]
    else:
        for k in range(9):
            a=k*math.pi/4; rr=r*(1 if k%2==0 else .52); pts.append((cx+math.cos(a)*rr,cy+math.sin(a)*rr))
    return pts


def drawing_page(c, n):
    page_frame(c,"Dibujo",n,DRAW_TITLES[n-1],"Observa la guia de puntos y reconstruye la figura. Cambia algo para crear una version propia.")
    rounded(c,42,185,242,400,fill=colors.white); rounded(c,311,185,242,400,fill=colors.white)
    dot_grid(c,65,220,8,12,27); dot_grid(c,334,220,8,12,27)
    pts=pattern_points(n,65,220,189,297)
    c.setStrokeColor(PALETTE[n%5]); c.setLineWidth(3)
    p=c.beginPath(); p.moveTo(*pts[0])
    for pt in pts[1:]: p.lineTo(*pt)
    c.drawPath(p,stroke=1,fill=0)
    c.setFillColor(INK); c.setFont("Helvetica-Bold",9); c.drawString(65,195,"GUIA"); c.drawString(334,195,"TU VERSION")
    rounded(c,86,105,423,48,fill=AQUA); c.setFillColor(INK); c.setFont("Helvetica",9); c.drawString(105,126,"Cambio que quiero probar:"); c.line(225,123,486,123)


def build(path, title, subtitle, count, accent, renderer):
    path.parent.mkdir(parents=True, exist_ok=True)
    c=canvas.Canvas(str(path), pagesize=A4, pageCompression=1)
    c.setTitle(title)
    c.setAuthor("RAICES PERU")
    cover(c,title,subtitle,count,accent); c.showPage()
    for n in range(1,count+1):
        renderer(c,n); c.showPage()
    c.save()


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    build(OUT/"raices-atencion-visual-11-2026.pdf","Atencion visual","Observar, comparar y decidir",35,CORAL,attention_page)
    build(OUT/"raices-concentracion-11-2026.pdf","Concentracion","Rutas breves para sostener el foco",55,GREEN,concentration_page)
    build(OUT/"raices-dibujo-geometrico-11-2026.pdf","Dibujo geometrico","Construcciones progresivas con Queñal",60,GOLD,drawing_page)
    print("Manuales RAICES creados: 35 + 55 + 60 actividades")


if __name__ == "__main__":
    main()
