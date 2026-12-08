import { LightningElement, wire } from 'lwc';
import trucksworldpics from '@salesforce/resourceUrl/trucksworld';
import getFeaturedProduct from '@salesforce/apex/TrucksworldController.getFeaturedProduct';

export default class TrucksworldProduct extends LightningElement {

    featuredProductName;
    featuredProductBrand;
    featuredProductImage;

    @wire(getFeaturedProduct)
    wiredGetFeaturedProduct({ data, error }) {
        if (data) {
            this.featuredProductName = data[0].Name;
            this.featuredProductBrand = data[0].Brand__c;
            this.featuredProductImage = data[0].Card_Image_URL__c;
        } else if (error) {
            console.log(error.body.message);
        }
    }

}