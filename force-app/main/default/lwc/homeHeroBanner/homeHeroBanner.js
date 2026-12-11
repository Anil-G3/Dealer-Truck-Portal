import { LightningElement, wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import trucksworldpics from '@salesforce/resourceUrl/trucksworld';
import getFeaturedTruck from '@salesforce/apex/TrucksworldController.getFeaturedProduct';

export default class HomeHeroBanner extends NavigationMixin(LightningElement) {

    // Background images from the static resource
    heroBanner = trucksworldpics + '/bgimages/Tata_Hero_Bg.jpg';
    transportImage = trucksworldpics + '/bgimages/Transport_image.jpg';
    truckTileImage = trucksworldpics + '/bgimages/Truck_tiles_bg.png';
    serviceTileImage = trucksworldpics + '/bgimages/Services_tile_bg.jpg';

    truckBuilderImage = trucksworldpics + '/bgimages/Truck_Builder_bg.jpg';

    // Featured truck details shown on the hero banner
    featuredTruckName;
    featuredTruckBrand;

    // Load the featured truck
    @wire(getFeaturedTruck)
    wiredGetFeaturedTruck({ data, error }) {
        if (data && data.length > 0) {
            this.featuredTruckName = data[0].Name;
            this.featuredTruckBrand = data[0].Brand__c;
        } else if (error) {
            console.log(error.body.message);
        }
    }

    // Navigaton: Clicking the Trucks tile opens the Products page
    handleTruckTileClick() {
        this[NavigationMixin.Navigate]({
            type: 'comm__namedPage',
            attributes: {
                name: 'products__c'
            }
        });
    }

    // Background images for the two tiles
    get truckTileStyle() {
        return `background-image: url('${this.truckTileImage}')`;
    }

    get serviceTileStyle() {
        return `background-image: url('${this.serviceTileImage}')`;
    }

    // Transport picture, used as the text background on mobile
    get transportStyle() {
        return `--transport-bg: url('${this.transportImage}')`;
    }

}