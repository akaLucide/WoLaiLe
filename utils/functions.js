// Register Functions
let registers = [];
export function registerWhen(trigger, dependency) {
    registers.push([trigger, dependency, false]);
}

export function setRegisters() {
    registers.forEach(trigger => {
        if (trigger[1]() && !trigger[2]) {
            trigger[0].register();
            trigger[2] = true;
        } else if (!trigger[1]() && trigger[2]) {
            trigger[0].unregister();
            trigger[2] = false;
        }
    });
}

// Use Function
export function rightClick() {
    if(Client.isInGui()) return
    const rightClickMethod = Client.getMinecraft().getClass().getDeclaredMethod("func_147121_ag", null);
    rightClickMethod.setAccessible(true);
    rightClickMethod.invoke(Client.getMinecraft(), null);
}
export function swapToItem(targetItemName) {
    const itemSlot = Player?.getInventory()?.getItems()?.findIndex(item => { return item?.getName()?.toLowerCase()?.includes(targetItemName.toLowerCase()) });
    if (itemSlot === -1 || itemSlot > 8) return;
    else Player.setHeldItemIndex(itemSlot);
}
export const hasItemInHotbar = (itemName) => {
    const index = Player?.getInventory()?.getItems()?.findIndex(a => a?.getName()?.toLowerCase()?.includes(itemName.toLowerCase()));
    ChatLib.chat(index);
    return (index !== -1 && index < 9);
}

// Remove color codes and whitespace
export function cleanName(name) {
    if (!name) return "";
    return name.replace(/§./g, "").trim();
}