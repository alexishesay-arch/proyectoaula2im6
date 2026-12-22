import turtle
import math

# Ramo interactivo para Sakura
screen = turtle.Screen()
screen.setup(850, 750)
screen.bgcolor("#fff0f6")
screen.title("Un ramo para Sakura")
screen.tracer(0)

pen = turtle.Turtle()
pen.hideturtle()
pen.speed(0)

flowers = [
    (-145, 155, "#ff5c8a"),
    (-55, 205, "#b47aea"),
    (55, 205, "#ffbd4a"),
    (145, 155, "#ff77b7"),
    (-175, 55, "#ff8a65"),
    (-60, 90, "#e879f9"),
    (60, 90, "#fb7185"),
    (175, 55, "#facc15"),
]
pressed = set()

def write_at(x, y, message, color, size, style="bold"):
    pen.penup()
    pen.goto(x, y)
    pen.color(color)
    pen.write(message, align="center", font=("Arial", size, style))

def draw_circle(x, y, radius, color):
    pen.penup()
    pen.goto(x, y - radius)
    pen.color(color)
    pen.pendown()
    pen.begin_fill()
    pen.circle(radius)
    pen.end_fill()
    pen.penup()

def draw_flower(x, y, color):
    for angle in range(0, 360, 45):
        px = x + math.cos(math.radians(angle)) * 23
        py = y + math.sin(math.radians(angle)) * 23
        draw_circle(px, py, 15, color)
    draw_circle(x, y, 12, "#ffdf70")

def draw_bouquet():
    write_at(0, 315, "Un ramo de flores para ti", "#ad356b", 25)
    write_at(0, 280, "Cada flor guarda un pedacito de lo que siento 💗", "#92506e", 13, "normal")

    # Tallos
    for x, y, color in flowers:
        pen.penup()
        pen.goto(x, y - 22)
        pen.pensize(5)
        pen.color("#39834a")
        pen.pendown()
        pen.goto(0, -205)
    pen.penup()

    # Envoltura del ramo
    pen.goto(-190, -175)
    pen.color("#d9a7e8")
    pen.pensize(2)
    pen.pendown()
    pen.begin_fill()
    pen.goto(190, -175)
    pen.goto(105, -345)
    pen.goto(-105, -345)
    pen.goto(-190, -175)
    pen.end_fill()
    pen.penup()

    # Listón
    pen.goto(-42, -245)
    pen.color("#e84d91")
    pen.pensize(9)
    pen.pendown()
    pen.goto(42, -245)
    pen.penup()
    draw_circle(-48, -245, 12, "#e84d91")
    draw_circle(48, -245, 12, "#e84d91")

    for x, y, color in flowers:
        draw_flower(x, y, color)

    write_at(0, -390, "Toca todas las flores 💐", "#ad356b", 16)
    write_at(0, -420, "Cuando las descubras, tendrás un mensaje especial.", "#92506e", 11, "normal")

def show_final_message():
    pen.clear()
    write_at(0, 130, "💗", "#e84d91", 55)
    write_at(0, 45, "Sakura, eres el amor de mi vida", "#ad356b", 25)
    write_at(0, -10, "No hay flor que se compare contigo.", "#92506e", 17, "normal")
    write_at(0, -65, "Gracias por hacer más bonito mi mundo. 🌷", "#92506e", 15, "normal")
    write_at(0, -145, "Con mucho cariño ❤️", "#ad356b", 17)

def handle_click(x, y):
    for index, (fx, fy, color) in enumerate(flowers):
        if index not in pressed and math.hypot(x - fx, y - fy) <= 42:
            pressed.add(index)
            draw_circle(fx, fy, 21, "#fff0f6")
            write_at(fx, fy - 12, "♥", "#e84d91", 22)
            screen.update()
            if len(pressed) == len(flowers):
                show_final_message()
                screen.update()
            return

draw_bouquet()
screen.onscreenclick(handle_click)
screen.update()
turtle.done()
