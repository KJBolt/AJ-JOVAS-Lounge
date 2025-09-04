/** @odoo-module **/


import { registry } from "@web/core/registry";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { Component, useState } from "@odoo/owl";

export class KitchenReceiptScreen extends Component {

    setup() {
        super.setup(...arguments);
        this.pos = usePos();

        this.state = useState({
            order_lines: null,
            order: null,
            cashier: null,
            order_minute: null,
            order_hour: null,
        })

        const order = this.pos.get_order();
        if (order != null) {
            this.state.order_lines = order.orderlines;
            this.state.order = order;
            this.state.cashier = order.cashier.name;
            this.state.order_minute = order.date_order.c.minute;
            this.state.order_hour = order.date_order.c.hour;
            // order.orderlines.forEach(orderline => {
                console.log('Order:', order);
            //     console.log('Product Name: ', orderline.product.name);
            //     console.log('Product Quantity: ', orderline.quantity);
            //     console.log('Product Price: ', orderline.price);
            //     console.log('Note: ', orderline.note);

            // });
        } else {
            console.log("Order is null");
        }
    }

    back() {
        this.pos.showScreen("ProductScreen");
    }
}

KitchenReceiptScreen.template = "AJLounge.KitchenReceiptScreen";
registry.category("pos_screens").add("KitchenReceiptScreen", KitchenReceiptScreen);