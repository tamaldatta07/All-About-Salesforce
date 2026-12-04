import { LightningElement } from "lwc";

export default class MerchantProductsPricing extends LightningElement {
  terminalsEnabled = false;
  gatewayEnabled = false;
  ecommerceRequired = "Yes";
  showFees = true;

  // Hardcoded terminal products
  terminalProducts = [
    {
      id: "A920MAX",
      name: "A920MAX",
      description:
        "Smart Android terminal with built-in printer — take payments at the counter or on the go.",
      isA920: true,
      quantity: 0
    },
    {
      id: "PAXA35",
      name: "PAX A35",
      description:
        "Compact smart PIN pad that pairs with your POS for fast, secure checkout.",
      isPAX: true,
      quantity: 0
    },
    {
      id: "P630",
      name: "P630 PIN Pad",
      description:
        "Customer-facing PIN pad for integrated, semi-integrated and ECR set-ups.",
      isP630: true,
      quantity: 0
    },
    {
      id: "T650",
      name: "T650 Counter Top",
      description: "Reliable countertop terminal for fixed checkout lanes.",
      isT650: true,
      quantity: 0
    },
    {
      id: "T650PORTABLE",
      name: "T650 Portable + Charging Base",
      description:
        "Wireless portable terminal with charging base — bring payment to the customer.",
      isPortable: true,
      quantity: 0
    }
  ];

  // Terminal toggle
  toggleTerminals() {
    this.terminalsEnabled = !this.terminalsEnabled;
  }

  // Gateway toggle
  toggleGateway() {
    this.gatewayEnabled = !this.gatewayEnabled;
  }

  // Terminal quantity management
  handleQuantityChange(event) {
    const productId = event.currentTarget.dataset.productId;
    const action = event.currentTarget.dataset.action;

    this.terminalProducts = this.terminalProducts.map((product) => {
      if (product.id === productId) {
        let quantity = product.quantity;

        if (action === "increase") {
          quantity++;
        } else if (action === "decrease" && quantity > 0) {
          quantity--;
        }

        return {
          ...product,
          quantity
        };
      }

      return product;
    });
  }

  // Ecommerce selection
  selectEcommerceYes() {
    this.ecommerceRequired = "Yes";
  }

  selectEcommerceNo() {
    this.ecommerceRequired = "No";
  }

  // Fees accordion
  toggleFees() {
    this.showFees = !this.showFees;
  }

  // Computed properties

  get terminalStatus() {
    return this.terminalsEnabled ? "Active" : "Inactive";
  }

  get gatewayStatus() {
    return this.gatewayEnabled ? "Active" : "Inactive";
  }

  get terminalToggleClass() {
    return this.terminalsEnabled ? "toggle-switch active" : "toggle-switch";
  }

  get gatewayToggleClass() {
    return this.gatewayEnabled ? "toggle-switch active" : "toggle-switch";
  }

  get terminalCardClass() {
    return this.terminalsEnabled ? "payment-card selected" : "payment-card";
  }

  get gatewayCardClass() {
    return this.gatewayEnabled ? "payment-card selected" : "payment-card";
  }

  get yesButtonClass() {
    return this.ecommerceRequired === "Yes"
      ? "option-button option-selected"
      : "option-button";
  }

  get noButtonClass() {
    return this.ecommerceRequired === "No"
      ? "option-button option-selected"
      : "option-button";
  }

  get feesToggleLabel() {
    return this.showFees ? "Hide fees ⌃" : "Show fees ⌄";
  }

  get showPricing() {
    return this.terminalsEnabled || this.gatewayEnabled;
  }

  // Footer actions (temporary placeholders)
  handleSave() {
    console.log("Save & Exit clicked");
  }

  handlePrevious() {
    console.log("Previous clicked");
  }

  handleContinue() {
    console.log("Continue clicked");
  }

  handleQuantityChange(event) {
    const productId = event.currentTarget.dataset.productId;
    const action = event.currentTarget.dataset.action;

    this.terminalProducts = this.terminalProducts.map((product) => {
      if (product.id === productId) {
        let quantity = product.quantity;

        if (action === "increase") {
          quantity++;
        } else if (action === "decrease" && quantity > 0) {
          quantity--;
        }

        return {
          ...product,
          quantity,
          disableDecrease: quantity === 0
        };
      }

      return product;
    });
  }
}
