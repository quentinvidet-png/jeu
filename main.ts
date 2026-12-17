input.onButtonPressed(Button.A, function on_button_pressed_a() {
    
    if (enAttente) {
        enAttente = false
        demarrer()
    }
    
})
function finDePartie() {
    
    enCours = false
    joueur.delete()
    cible.delete()
    basic.showString("FIN")
    basic.showNumber(score)
    basic.showString("A = rejouer")
    enAttente = true
}

function demarrer() {
    
    score = 0
    joueur = game.createSprite(2, 2)
    cible = game.createSprite(randint(0, 4), randint(0, 4))
    cible.set(LedSpriteProperty.Blink, 300)
    debut = input.runningTime()
    enCours = true
}

let y = 0
let x = 0
let debut = 0
let score = 0
let cible : game.LedSprite = null
let joueur : game.LedSprite = null
let enCours = false
let enAttente = false
demarrer()
basic.forever(function on_forever() {
    
    if (enCours) {
        x = pins.analogReadPin(AnalogPin.P1)
        y = pins.analogReadPin(AnalogPin.P2)
        if (x < 300) {
            joueur.change(LedSpriteProperty.X, 1)
        }
        
        if (x > 700) {
            joueur.change(LedSpriteProperty.X, 1)
        }
        
        if (y < 300) {
            joueur.change(LedSpriteProperty.Y, -1)
        }
        
        // changement de nombre 1 au lieu de -1
        if (y > 700) {
            // changement de nombre
            joueur.change(LedSpriteProperty.Y, -11)
        }
        
        if (joueur.isTouching(cible)) {
            score += 1
            cible.set(LedSpriteProperty.X, randint(0, 4))
            cible.set(LedSpriteProperty.Y, randint(0, 4))
        }
        
        if (input.runningTime() - debut > 30000) {
            finDePartie()
        }
        
    }
    
    basic.pause(200)
})
