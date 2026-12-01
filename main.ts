let mode = 0
let bollX = 2
let bollY = 2

// Prickmönster för tärningen (x, y)
const prickar = [
    [[2, 2]],
    [[0, 0], [4, 4]],
    [[0, 0], [2, 2], [4, 4]],
    [[0, 0], [4, 0], [0, 4], [4, 4]],
    [[0, 0], [4, 0], [2, 2], [0, 4], [4, 4]],
    [[0, 0], [0, 2], [0, 4], [4, 0], [4, 2], [4, 4]]
]

function visaTarning(n: number) {
    basic.clearScreen()
    for (let p of prickar[n - 1]) {
        led.plot(p[0], p[1])
    }
}

function rullaTarning() {
    for (let i = 0; i < 14; i++) {
        visaTarning(randint(1, 6))
        music.playTone(200 + i * 40, 40)
        basic.pause(40 + i * 12)
    }
    let svar = randint(1, 6)
    visaTarning(svar)
    music.playTone(Note.C5, 150)
    music.playTone(Note.G5, 250)
}

function reaktionsspel() {
    // Vänta tills knappen släpps
    while (input.buttonIsPressed(Button.A)) {
        basic.pause(10)
    }
    basic.clearScreen()
    let vanta = randint(1500, 4000)
    let t0 = input.runningTime()
    while (input.runningTime() - t0 < vanta) {
        if (input.buttonIsPressed(Button.A)) {
            basic.showIcon(IconNames.No)
            music.playTone(Note.C3, 400)
            basic.pause(600)
            basic.clearScreen()
            return
        }
        basic.pause(5)
    }
    // GO!
    basic.showLeds(`
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        # # # # #
    `)
    music.playTone(Note.A5, 100)
    let start = input.runningTime()
    while (!input.buttonIsPressed(Button.A)) {
        basic.pause(1)
    }
    let tid = input.runningTime() - start
    basic.showString("" + tid + "ms")
    basic.clearScreen()
}

input.onGesture(Gesture.Shake, function () {
    if (mode == 0) {
        rullaTarning()
    }
})

input.onButtonPressed(Button.A, function () {
    if (mode == 1) {
        reaktionsspel()
    }
})

input.onButtonPressed(Button.B, function () {
    mode = (mode + 1) % 3
    basic.showNumber(mode + 1)
    basic.pause(500)
    basic.clearScreen()
    if (mode == 2) {
        bollX = 2
        bollY = 2
    }
})

// Rullande boll styrs av lutning
basic.forever(function () {
    if (mode == 2) {
        led.unplot(bollX, bollY)
        bollX = Math.constrain(Math.round(Math.map(input.acceleration(Dimension.X), -1000, 1000, 0, 4)), 0, 4)
        bollY = Math.constrain(Math.round(Math.map(input.acceleration(Dimension.Y), -1000, 1000, 0, 4)), 0, 4)
        led.plot(bollX, bollY)
    }
    basic.pause(40)
})

basic.showIcon(IconNames.Heart)
basic.pause(800)
basic.clearScreen()
