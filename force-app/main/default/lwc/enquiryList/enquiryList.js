import { LightningElement, wire } from 'lwc';
import getMyEnquiries from '@salesforce/apex/TrucksworldController.getMyEnquiries';
import updateSubmittedEnquiryStatus from '@salesforce/apex/TrucksworldController.updateSubmittedEnquiryStatus';
import deleteDraftEnquiries from '@salesforce/apex/TrucksworldController.deleteDraftEnquiries';
import trucksworldpics from '@salesforce/resourceUrl/trucksworld';
import Toast from 'lightning/toast';
import { refreshApex } from '@salesforce/apex';
import { NavigationMixin } from 'lightning/navigation'

const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', trailingZeroDisplay: 'stripIfInteger' });

export default class EnquiryList extends NavigationMixin(LightningElement) {

    enquiryList;
    wiredResult;

    enquiryBanner = trucksworldpics + '/bgimages/my_enquiries_banner.jpg';
    footerBanner = trucksworldpics + '/bgimages/Dusk_Highway_with_Red_Truck.jpg';

    @wire(getMyEnquiries)
    wiredGetMyEnquiries(result) {
        this.wiredResult = result;

        if (result.data) {
            this.enquiryList = result.data.map(enq => ({
                Id: enq.Id,
                Name: enq.Name,
                ProductName: enq.Product__r?.Name,
                AccountName: enq.Account__r?.Name,
                DealerName: enq.Dealer__r.Name,
                Quantity: enq.Quantity__c,
                Status: enq.Status__c,
                TaxPercent: enq.Tax_Percent__c,
                TotalPrice: enq.Total_Price__c != null ? rupees.format(enq.Total_Price__c) : null,
                isDraft: enq.Status__c === 'Draft',
                isApproved: enq.Status__c === 'Approved',
                isRejected: enq.Status__c === 'Rejected'
            }));
        } else if (result.error) {
            console.error(result.error.body.message);
        }
    }

    handleSubmitEnquiry(event) {
        updateSubmittedEnquiryStatus({ id: event.target.dataset.id })
            .then(result => {
                Toast.show({
                    label: 'Success',
                    message: 'Enquiry submitted successfully',
                    variant: 'success',
                    mode: 'dismissible'
                }, this);
                refreshApex(this.wiredResult);
            })
            .catch(error => {
                console.log(error.body?.message);
                Toast.show({
                    label: 'Error',
                    message: 'Failed to submitt enquiry',
                    variant: 'error',
                    mode: 'dismissible'
                }, this);
            })
    }

    handleDeleteEnquiry(event) {
        console.log('Delete button clicked');

        deleteDraftEnquiries({ id: event.target.dataset.id })
            .then(result => {
                Toast.show({
                    label: 'Success',
                    message: 'Enquiry deleted successfully',
                    variant: 'success',
                    mode: 'dismissible'
                }, this);
                refreshApex(this.wiredResult);
            })
            .catch(error => {
                console.log(error.body?.message);
                Toast.show({
                    label: 'Error',
                    message: 'Failed to delete enquiry',
                    variant: 'error',
                    mode: 'dismissible'
                }, this);
            })
    }

    handleBrowseProducts() {
        this[NavigationMixin.Navigate] ({
            type: 'comm__namedPage',
            attributes: {
                name: 'products__c'
            }
        });
    }

    get hasEnquiries() {
        return this.enquiryList && this.enquiryList.length > 0;
    }



}