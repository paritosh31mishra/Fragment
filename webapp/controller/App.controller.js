sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function(Controller) {

    "use strict";

    return Controller.extend("demo.xml.xmlcomp.controller.App", {

        onInit: function() {

        }

    });

});

// sap.ui.define([
//     "sap/ui/core/mvc/Controller",
//     "sap/m/MessagePopover",
//     "sap/m/MessageItem"
// ], function (Controller, MessagePopover, MessageItem) {
//     "use strict";

//     return Controller.extend("demo.first.firstproject.controller.App", {
//         onInit: function () {
//             this._oMessagePopover = new MessagePopover({
//                 items: []
//             });
//             this._oMessagePopover.attachAfterClose(function () {
//                 this._oMessagePopover.removeAllItems();
//             }, this);
//         },

//         _showMessage: function (sText, sType) {
//             var oMessageItem = new MessageItem({
//                 description: sText,
//                 type: sType || "Information"
//             });
//             this._oMessagePopover.addItem(oMessageItem);
//             this._oMessagePopover.openBy(this.byId("submitButton"));
//         },

//         onSubmit: function (oEvent) {
//             var oInput = this.byId("userNameInput");
//             var oPasswordInput = this.byId("passwordInput");
//             var userName = oInput.getValue();
//             var password = oPasswordInput.getValue();

//             if (!userName || !password) {
//                 this._showMessage("Please enter both username and password.", "Information");
//                 return;
//             }

//             if (userName === "admin" && password === "admin123") {
//                 this._showMessage("Login successful!", "Success");
//                 oInput.setValue("");
//                 oPasswordInput.setValue("");
//             } else {
//                 this._showMessage("Invalid credentials", "Error");
//             }
//         },

//         onCancel: function (oEvent) {
//             this.byId("userNameInput").setValue("");
//             this.byId("passwordInput").setValue("");
//         }
//     });
// });


