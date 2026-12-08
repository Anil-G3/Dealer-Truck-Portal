import { LightningElement } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import trucksworldpics from '@salesforce/resourceUrl/trucksworld';

export default class PortalNavBar extends NavigationMixin(LightningElement) {

    logo = trucksworldpics + '/logo/trucksworld_logo2.png';

    handleProductsClick() {
        this[NavigationMixin.Navigate]({
            type: 'comm__namedPage',
            attributes: {
                name: 'products__c'
            }
        });
    }

    handleHomeClick() {
        this[NavigationMixin.Navigate]({
            type: 'comm__namedPage',
            attributes: {
                name: 'Home'
            }
        });
    }

    handleEnquiriesClick() {
        this[NavigationMixin.Navigate]({
            type: 'comm__namedPage',
            attributes: {
                name: 'Enquiries__c'
            }
        });
    }


}