// Credit: Hima

let canLook = true
let fromYaw
let fromPitch
let destYaw
let destPitch
let startTime
let time
const convertYawToInternal = (destinationYaw) => {
    let currentYaw = Player.getPlayer().field_70177_z
    let mcYaw = ((currentYaw + 180) % 360) - 180
    let deltaYaw = mcYaw - destinationYaw
    deltaYaw += (deltaYaw > 180) ? -360 : (deltaYaw < -180) ? 360 : 0
    return currentYaw - deltaYaw
}
const interpolate = (f, t, start, dur) => {
    let x = Date.now() - start
    let u = (f - t) / 2
    return u * Math.cos(((x * Math.PI) / dur)) - u + f
}

export const smoothLook = (dYaw, dPitch, dTime) => {
    if (!canLook) return
    time = dTime
    canLook = false
    shouldLook = true
    fromYaw = Player.getPlayer().field_70177_z
    fromPitch = Player.getPlayer().field_70125_A
    destYaw = dYaw
    destPitch = dPitch
    startTime = Date.now()
}

let shouldLook = false

register("renderWorld", () => {
    if (!shouldLook) return
    if (Date.now() <= (startTime + time)) {
        let newYaw = interpolate(fromYaw, convertYawToInternal(destYaw), startTime, time)
        let newPitch = interpolate(fromPitch, destPitch, startTime, time)
        Player.getPlayer().field_70177_z = newYaw
        Player.getPlayer().field_70125_A = newPitch
    } else {
        shouldLook = false
        canLook = true
        turning = false
    }
})