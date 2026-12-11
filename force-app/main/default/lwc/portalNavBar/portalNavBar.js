import { LightningElement, wire } from 'lwc';
import { NavigationMixin, CurrentPageReference } from 'lightning/navigation';
import trucksworldpics from '@salesforce/resourceUrl/trucksworld';
import getCurrentUserDetails from '@salesforce/apex/TrucksworldController.getCurrentUserDetails'

export default class PortalNavBar extends NavigationMixin(LightningElement) {

    // Dealer name to show on menu
    currentUserName;

    // Which menu item to highlight
    activePage;

    // Get the logged-in user's name
    @wire(getCurrentUserDetails)
    wiredGetCurrentUserDetails({ data, error }) {
        if (data) {
            this.currentUserName = data.Name;
            console.log(data);
        } else if (error) {
            console.log(error.body.message);
        }
    }

    // Check which page is open
    @wire(CurrentPageReference)
    getPageReference(pageRef) {
        if (pageRef) {
            const pageName = pageRef.attributes.name;

            if (pageName === 'Home') {
                this.activePage = 'Home';
            }
            else if (pageName === 'products__c') {
                this.activePage = 'Products';
            }
            else if (pageName === 'Enquiries__c') {
                this.activePage = 'Enquiries';
            }
        }
    }

    // Logo from the static resource
    logo = trucksworldpics + '/logo/trucksworld_logo2.png';

    // Navigation between pages in site for menu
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


    // Mark the current page's button as active to apply white bg pill style
    get homePage() {
        return this.activePage === 'Home' ? 'active' : '';
    }

    get productsPage() {
        return this.activePage === 'Products' ? 'active' : '';
    }

    get enquiriesPage() {
        return this.activePage === 'Enquiries' ? 'active' : '';
    }


}