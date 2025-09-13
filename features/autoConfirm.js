import settings from "../config";
import { registerWhen, cleanName } from "../utils/functions.js";

// Auto Confirm
registerWhen(register("guiOpened", () => {
    setTimeout(() => {
        const container = Player?.getContainer();
        const containerName = container?.getName();
        const confirmSlot = 11;
        
        // If the container is not found, exit to prevent errors
        if (!container) return;

        if (containerName === "Confirm") {
            const confirmBlock = container.getStackInSlot(confirmSlot);
            if (confirmBlock && confirmBlock.getName().includes("Confirm")) {
                container.click(confirmSlot);
                ChatLib.chat(ChatLib.addColor("&b[WoLaiLe] &aFound and clicked the green block!"));
            } else {
                ChatLib.chat(ChatLib.addColor("&b[WoLaiLe] &cOpened the Confirm menu, but the item was not the Confirm block."));
            }
        } else if (containerName === "Community Shop") {
            ChatLib.chat(ChatLib.addColor("&b[WoLaiLe] &fYou have opened the Community Shop."));

            // Get the item from the user-defined slot
            const slotIndex = settings.communityShopSlot - 1;
            const item = container.getStackInSlot(slotIndex);
            
            if (item) {
                // Get the cleaned name of the item
                const cleanedName = cleanName(item.getName());
                
                // Check if the cleaned name contains the user-defined item name
                if (cleanedName.toLowerCase().includes(settings.communityShopItemName.toLowerCase())) {
                    container.click(slotIndex);
                    ChatLib.chat(ChatLib.addColor(`&b[WoLaiLe] &aFound and clicking ${settings.communityShopItemName}!`));
                } else {
                    ChatLib.chat(ChatLib.addColor(`&b[WoLaiLe] &cItem in slot ${settings.communityShopSlot}: ${cleanedName} did not match '${settings.communityShopItemName}'.`));
                }
            } else {
                ChatLib.chat(ChatLib.addColor(`&b[WoLaiLe] &cNo item found in slot ${settings.communityShopSlot}.`));
            }
        }
    }, 25);
}), () => settings.autoConfirm)