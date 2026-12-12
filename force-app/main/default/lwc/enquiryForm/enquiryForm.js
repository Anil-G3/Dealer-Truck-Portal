import { LightningElement, api, wire } from 'lwc';
import getCurrentUserDetails from '@salesforce/apex/TrucksworldController.getCurrentUserDetails';
import saveEnquiry from '@salesforce/apex/TrucksworldController.saveEnquiry';
import saveLead from '@salesforce/apex/TrucksworldController.saveLead';
import Toast from 'lightning/toast';

// Indian rupee format, for example ₹61,70,000.00
const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });

export default class EnquiryForm extends LightningElement {

    // Product and its Id, passed in from the details page
    @api product;
    @api productId

    // Dealer details, filled in from the logged-in user
    dealerName;
    dealerId;
    accountId;
    accountName;
    dealerEmail;

    // Quantity typed by the dealer
    quantity = '';
    errorMessage;

    // Get the logged-in dealer's details
    @wire(getCurrentUserDetails)
    wiredUser({ data, error }) {
        if (data) {
            this.dealerName = data.Name;
            this.accountId = data.AccountId;
            this.dealerId = data.ContactId;
            this.accountName = data.Account?.Name;
            this.dealerEmail = data.Email;
            console.log('Dealer Id: ' + this.dealerId);
            console.log('Product Id: ' + this.productId);
        } else if (error) {
            this.errorMessage = error.body.message;
        }
    }

    get dealerPrice() {
        return this.product.Dealer_Price__c || 0;
    }

    // Use 10% tax if the product has none
    get taxPercent() {
        return this.product.Tax_Percent__c != null ? this.product.Tax_Percent__c : 10;
    }

    // Quantity must be a whole number of 1 or more
    get isInvalid() {
        const qty = Number(this.quantity);
        return !Number.isInteger(qty) || qty < 1 || !this.dealerPrice;
    }

    get totalPrice() {
        return this.isInvalid
            ? 0
            : Math.round(
                this.dealerPrice * Number(this.quantity) * (1 + this.taxPercent / 100) * 100
            ) / 100;
    }

    get dealerPriceText() {
        return rupees.format(this.dealerPrice);
    }

    // Dealer price x quantity + tax, rounded to 2 decimals
    get totalPriceText() {
        return rupees.format(this.totalPrice);
    }

    handleQuantity(event) {
        this.quantity = event.target.value;
    }

    // Clear the quantity
    handleCancel() {
        this.quantity = '';
    }

    // Save as a Draft enquiry
    handleAddEnquiry() {

        saveEnquiry({
            name: this.dealerName + ' - Enquiry',
            productId: this.productId,
            accountId: this.accountId,
            dealerId: this.dealerId,
            status: 'Draft',
            quantity: this.quantity,
            taxPercent: this.taxPercent,
            totalPrice: this.totalPrice
        })
            .then(result => {
                Toast.show({
                    label: 'Success',
                    message: 'Enquiry added successfully',
                    variant: 'success', // 'info', 'success', 'warning', 'error'
                    mode: 'dismissible' // 'dismissible', 'pester', 'sticky'
                }, this);
                this.quantity = '';
            })
            .catch(error => {
                Toast.show({
                    label: 'Error',
                    message: 'Failed to add enquiry.',
                    variant: 'error',
                    mode: 'dismissible'
                }, this);
            })

    }

    // Create the lead first, then save the enquiry as Submitted
    handleSubmit() {

        let nameParts = this.dealerName.trim().split(/\s+/);

        let firstName = nameParts[0];
        let lastName = nameParts[nameParts.length - 1];

        saveLead({
            firstName: firstName,
            lastName: lastName,
            email: this.dealerEmail,
            companyName: this.accountName,
            leadSource: 'Web',
            status: 'Open - Not Contacted'
        })
            .then(result => {
                return saveEnquiry({
                    name: this.dealerName + ' - Enquiry',
                    productId: this.productId,
                    accountId: this.accountId,
                    dealerId: this.dealerId,
                    status: 'Submitted',
                    quantity: this.quantity,
                    taxPercent: this.taxPercent,
                    totalPrice: this.totalPrice
                });
            })
            .then(result => {
                Toast.show({
                    label: 'Success',
                    message: 'Enquiry Submitted Successfully',
                    variant: 'success',
                    mode: 'dismissible'
                }, this);
                this.quantity = '';
            })
            .catch(error => {
                console.log(error.body?.message);
                Toast.show({
                    label: 'Error',
                    message: 'Failed to submit enquiry.',
                    variant: 'error',
                    mode: 'dismissible'
                }, this);
            })
    }
}