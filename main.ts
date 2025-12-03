input.onGesture(Gesture.Shake, function () {
    basic.showString("Hello!")
})
basic.forever(function () {
    basic.showIcon(IconNames.House)
    basic.pause(100)
})
