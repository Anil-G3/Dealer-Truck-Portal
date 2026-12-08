import { LightningElement, wire } from 'lwc';
import trucksworldpics from '@salesforce/resourceUrl/trucksworld';
import getFeaturedTruck from '@salesforce/apex/TrucksworldController.getFeaturedTruck';

export default class HomeHeroBanner extends LightningElement {

    heroBanner = trucksworldpics + '/bgimages/Tata_Hero_Bg.jpg';
    transportImage = trucksworldpics + '/bgimages/Transport_image.jpg';
    truckTileImage = trucksworldpics + '/bgimages/Truck_tiles_bg.jpg';
    serviceTileImage = trucksworldpics + '/bgimages/Services_tile_bg.jpg';

    featuredTruckName;
    featuredTruckBrand;

    @wire(getFeaturedTruck) 
    wiredGetFeaturedTruck({ data, error }) {
        if (data && data.length > 0) {
            this.featuredTruckName = data[0].Name;
            this.featuredTruckBrand = data[0].Brand__c;
        } else if (error) {
            console.log(error.body.message);
        }
    }

}