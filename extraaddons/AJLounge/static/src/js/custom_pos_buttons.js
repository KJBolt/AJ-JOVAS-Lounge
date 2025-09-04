/** @odoo-module **/

import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { patch } from "@web/core/utils/patch";
import { usePos } from "@point_of_sale/app/store/pos_hook";

// Minimal patch: just add the click handler used by the XML button
patch(ProductScreen.prototype, {
    setup() {
        super.setup(...arguments);
        this.pos = usePos();
    },
    
    async onRedirectKitchenReceiptPage() {
        this.pos.showScreen("KitchenReceiptScreen");
    },

    onRedirectBarReceiptPage() {
        this.pos.showScreen("BarReceiptScreen");
    },

    onRedirectGrillReceiptPage() {
        this.pos.showScreen("GrillReceiptScreen");
    },
});
