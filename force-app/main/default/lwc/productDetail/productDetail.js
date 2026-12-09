import { LightningElement, wire } from 'lwc';
import { CurrentPageReference } from 'lightning/navigation';
import getProductById from '@salesforce/apex/TrucksworldController.getProductById';

export default class ProductDetail extends LightningElement {
    productId;
    product;
    errorMessage;

    @wire(CurrentPageReference)
    readUrl(pageRef) {
        this.productId = pageRef?.state?.c__productId;
    }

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