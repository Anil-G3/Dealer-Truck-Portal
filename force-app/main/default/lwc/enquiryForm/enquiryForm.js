import { LightningElement, api, wire } from 'lwc';
import getCurrentUserDetails from '@salesforce/apex/TrucksworldController.getCurrentUserDetails';

const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });

export default class EnquiryForm extends LightningElement {
    @api product;
    dealerName;
    accountId;
    quantity = '';
    errorMessage;

    @wire(getCurrentUserDetails)
    wiredUser({ data, error }) {
        if (data) {
            this.dealerName = data.Name;
            this.accountId = data.Contact?.AccountId;
        } else if (error) {
            this.errorMessage = error.body.message;
        }
    }

    get dealerPrice() {
        return this.product.Dealer_Price__c || 0;
    }

    get taxPercent() {
        return this.product.Tax_Percent__c != null ? this.product.Tax_Percent__c : 10;
    }

    get isInvalid() {
        const qty = Number(this.quantity);
        return !Number.isInteger(qty) || qty < 1 || !this.dealerPrice;
    }

    get totalPrice() {
        return this.isInvalid ? 0 : this.dealerPrice * Number(this.quantity) * (1 + this.taxPercent / 100);
    }

    get dealerPriceText() {
        return rupees.format(this.dealerPrice);
    }

    get totalPriceText() {
        return rupees.format(this.totalPrice);
    }

    handleQuantity(event) {
        this.quantity = event.target.value;
    }

    handleCancel() {
        this.quantity = '';
    }
}