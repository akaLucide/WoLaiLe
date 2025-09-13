import { @Vigilant, @SwitchProperty, @TextProperty, @SliderProperty } from "../Vigilance/index";

@Vigilant("WoLaiLe", "§b§lWoLaiLe", {
})
class Settings {
    @SwitchProperty({
        name: "AutoFish",
        description: "Toggles the autofishing feature",
        category: "Fishing"
    })
    autoFish = false;

    @SwitchProperty({
        name: "Auto Confirm",
        description: "Gimme dat sheep",
        category: "Community Shop"
    })
    autoConfirm = false;

    @TextProperty({
        name: "Item Name to Click",
        description: "The name of the item to automatically click in the Community Shop.",
        category: "Community Shop",
    })
    communityShopItemName = "Kismet Feather";

    @SliderProperty({
        name: "Slot to Check",
        description: "The inventory slot to check for the item (0-53).",
        category: "Community Shop",
        min: 0,
        max: 53,
    })
    communityShopSlot = 23;

    constructor() {
        this.initialize(this);
    }
}

export default new Settings();
