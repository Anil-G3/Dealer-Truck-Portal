import { LightningElement, wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import trucksworldpics from '@salesforce/resourceUrl/trucksworld';
import getCurrentUserDetails from '@salesforce/apex/TrucksworldController.getCurrentUserDetails'

export default class PortalNavBar extends NavigationMixin(LightningElement) {

    currentUserName;

    @wire(getCurrentUserDetails)
    wiredGetCurrentUserDetails({ data, error }) {
        if (data) {
            this.currentUserName = data.Name;
            console.log(data);
        } else if (error) {
            console.log(error.body.message);
        }
    }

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