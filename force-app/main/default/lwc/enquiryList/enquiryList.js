import { LightningElement, wire } from 'lwc';
import getMyEnquiries from '@salesforce/apex/TrucksworldController.getMyEnquiries';
import trucksworldpics from '@salesforce/resourceUrl/trucksworld';

export default class EnquiryList extends LightningElement {

    enquiryList;

    enquiryBanner = trucksworldpics + '/bgimages/my_enquiries_banner.jpg';

    @wire(getMyEnquiries) 
    wiredGetMyEnquiries({ data, error }) {
        if (data) {
            this.enquiryList = data.map(enq => ({
                Id: enq.Id,
                Name: enq.Name,
                ProductName: enq.Product__r?.Name,
                AccountName: enq.Account__r?.Name,
                DealerName: enq.Dealer__r.Name,
                Quantity: enq.Quantity__c,
                Status: enq.Status__c,
                TaxPercent: enq.Tax_Percent__c,
                TotalPrice: enq.Total_Price__c || null
            }));
        } else if (error) {
            console.error(error.body.message);
        }
    } 

    

}