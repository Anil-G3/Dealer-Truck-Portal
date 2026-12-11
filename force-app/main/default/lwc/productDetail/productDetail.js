import { LightningElement, wire } from 'lwc';
import { CurrentPageReference } from 'lightning/navigation';
import getProductById from '@salesforce/apex/TrucksworldController.getProductById';

export default class ProductDetail extends LightningElement {

    // Stores product Id comes from the URL and products loaded by getProductById wire
    productId;
    product;

    errorMessage;

    // Read the product Id from the URL
    @wire(CurrentPageReference)
    readUrl(pageRef) {
        this.productId = pageRef?.state?.c__productId;
    }

    // Load that product's details
    @wire(getProductById, { productId: '$productId' })
    wiredProduct({ data, error }) {
        if (data) {
            this.product = data;
        } else if (error) {
            console.error(error.body.message);
            this.errorMessage = error.body.message;
        }
    }

}