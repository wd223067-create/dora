input.onButtonPressed(Button.A, function () {
    basic.showString("Hello!")
    basic.showIcon(IconNames.Heart)
    for (let index = 0; index < 4; index++) {
        music.play(music.stringPlayable("C - C C - C C C ", 120), music.PlaybackMode.UntilDone)
    }
})
input.onButtonPressed(Button.AB, function () {
    basic.showString("Good Morning !")
    basic.showIcon(IconNames.Happy)
    for (let index = 0; index < 4; index++) {
        music.play(music.stringPlayable("C C - C C C - C ", 120), music.PlaybackMode.UntilDone)
    }
})
input.onButtonPressed(Button.B, function () {
    basic.showString("WeIcome")
    basic.showIcon(IconNames.Ghost)
    for (let index = 0; index < 4; index++) {
        music.play(music.stringPlayable("C C - C C C C C ", 120), music.PlaybackMode.UntilDone)
    }
})
