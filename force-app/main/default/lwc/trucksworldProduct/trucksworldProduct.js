import { LightningElement, wire } from 'lwc';

// Apex method that returns the featured truck
import getFeaturedProduct from '@salesforce/apex/TrucksworldController.getFeaturedProduct';

export default class TrucksworldProduct extends LightningElement {

    // Banner details of the featured truck
    featuredProductName;
    featuredProductBrand;
    featuredProductImage;

    // Load the featured truck details to display in the banner
    @wire(getFeaturedProduct)
    wiredGetFeaturedProduct({ data, error }) {
        if (data?.length) {
            // The query returns a list, so we take the first record
            this.featuredProductName = data[0].Name;
            this.featuredProductBrand = data[0].Brand__c;
            this.featuredProductImage = data[0].Card_Image_URL__c;
        } else if (error) {
            console.log(error.body.message); // Log the reason if loading fails
        }
    }

}