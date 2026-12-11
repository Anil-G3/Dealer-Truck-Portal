import { LightningElement, wire } from 'lwc';
import getProducts from '@salesforce/apex/TrucksworldController.getProducts';
import { NavigationMixin } from 'lightning/navigation';

export default class ProductGrid extends NavigationMixin(LightningElement) {

    // Products shown in the grid
    productList;

    // Load all products
    @wire(getProducts)
    wiredGetProducts({ data, error }) {
        if (data) {

            // Convert rupees to lakh, show "-" if there is no price
            const toLakh = value => value ? (value / 100000).toFixed(2) : '-';

            // Keep only the details each card needs
            this.productList = data.map(product => ({
                Id: product.Id,
                Name: product.Name,
                Brand: product.Brand__c,
                Image: product.Banner_Image_URL__c,
                MinPrice: toLakh(product.Min_Price__c),
                MaxPrice: toLakh(product.Max_Price__c)
            }));
        } else if (error) {
            console.log(error.body.message);
        }
    }

    // Open the details page and pass the product Id in the URL
    handleViewProduct(event) {
        this[NavigationMixin.Navigate]({
            type: 'comm__namedPage',
            attributes: { name: 'Product_Detail__c' },   
            state: { c__productId: event.target.dataset.id }
        });
    }

}