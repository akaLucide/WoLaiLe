import settings from "../config";
import { smoothLook } from "../utils/smoothRotate";
import { rightClick, swapToItem, hasItemInHotbar } from "../utils/functions.js";

let swapping = false

// AutoFishing including killing mobs. Registers off sound of catching fish (Must have sound on).
register("soundPlay", () => {
    if (!settings.autoFish) return
    if(swapping) return

    // Checks if player is holding fishing rod
    const holding = Player.getHeldItem();
    if (holding == null || holding.getRegistryName() !== "minecraft:fishing_rod" || Client.isInGui()) {
        return;
    }

    // When catch reel in rod
    const stand = World.getAllEntitiesOfType(Java.type("net.minecraft.entity.item.EntityArmorStand").class)
        .find(s => s.getName().includes("!!!"));
    if (!stand) {
        return;
    }
    swapping = true
    Client.scheduleTask(4, rightClick); 

    // Check if hype in hotbar
    if(!hasItemInHotbar("hyperion")) {
        ChatLib.chat(ChatLib.addColor("&b[WoLaiLe] &cNo Hyperion Found."));
        return swapping = false
    }

    // Saves pitch and yaw of player
    const oldPitch = Client.getMinecraft().field_71439_g.field_70125_A; // Pitch
    const oldYaw = Client.getMinecraft().field_71439_g.field_70177_z; // Yaw

    // Looks down
    let randomYawOffset = (Math.floor(Math.random() * 11) - 5)
    if(oldYaw + randomYawOffset > 180) randomYawOffset = randomYawOffset - 360
    else if(oldYaw + randomYawOffset < -180) randomYawOffset = randomYawOffset + 360
    Client.scheduleTask(5, () => smoothLook(oldYaw + randomYawOffset, 90, Math.floor(Math.random() * (300 - 100 + 1)) + 100))

    // Kill mob
    Client.scheduleTask(12, () => {
        if(Client.isInGui()) return swapping = false
        swapToItem("hyperion")
    })

    // Hypes 3 times
    Client.scheduleTask(13, rightClick)
    Client.scheduleTask(18, rightClick)
    Client.scheduleTask(23, rightClick)

    // Looks back up
    Client.scheduleTask(26, () => {
        if(Client.isInGui()) return swapping = false
        const randomOffset = () => (Math.random() * 0.5 - 0.25);
        smoothLook(oldYaw + randomOffset(), oldPitch + randomOffset(), Math.floor(Math.random() * (300 - 100 + 1)) + 100)
    })
    // Swaps back to fishing rod
    Client.scheduleTask(34, () => {
        if(Client.isInGui()) return swapping = false
        swapToItem("rod")
    })
    // Recasts rod
    Client.scheduleTask(36, () => {
        rightClick()
        swapping = false
    })
}).setCriteria("note.pling")

register("tick", () => {
    if(!settings.autoFish && swapping) swapping = false
})