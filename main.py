def on_button_pressed_a():
    global enAttente
    if enAttente:
        enAttente = False
        demarrer()
input.on_button_pressed(Button.A, on_button_pressed_a)

def finDePartie():
    global enCours, enAttente
    enCours = False
    joueur.delete()
    cible.delete()
    basic.show_string("FIN")
    basic.show_number(score)
    basic.show_string("A = rejouer")
    enAttente = True
def demarrer():
    global score, joueur, cible, debut, enCours
    score = 0
    joueur = game.create_sprite(2, 2)
    cible = game.create_sprite(randint(0, 4), randint(0, 4))
    cible.set(LedSpriteProperty.BLINK, 300)
    debut = input.running_time()
    enCours = True
y = 0
x = 0
debut = 0
score = 0
cible: game.LedSprite = None
joueur: game.LedSprite = None
enCours = False
enAttente = False
demarrer()

def on_forever():
    global x, y, score
    if enCours:
        x = pins.analog_read_pin(AnalogPin.P1)
        y = pins.analog_read_pin(AnalogPin.P2)
        if x < 300:
            joueur.change(LedSpriteProperty.X, 1)
        if x > 700:
            joueur.change(LedSpriteProperty.X, 1)
        if y < 300:
            joueur.change(LedSpriteProperty.Y, -1) #changement de nombre 1 au lieu de -1
        if y > 700: #changement de nombre
            joueur.change(LedSpriteProperty.Y, -11)
        if joueur.is_touching(cible):
            score += 1
            cible.set(LedSpriteProperty.X, randint(0, 4))
            cible.set(LedSpriteProperty.Y, randint(0, 4))
        if input.running_time() - debut > 30000:
            finDePartie()
    basic.pause(200)
basic.forever(on_forever)
