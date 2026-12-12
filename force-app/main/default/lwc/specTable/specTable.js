import { LightningElement, api } from 'lwc';

export default class SpecTable extends LightningElement {

    // Product passed in from the details page
    @api product;

    // Build the table rows, showing "-" if a value is missing
    get rows() {
        const p = this.product;

        // Adds the unit after the value, for example "500 hp"
        const show = (value, unit = '') => value != null ? `${value} ${unit}` : '-';

        return [
            { label: 'Power', value: show(p.Power_hp__c, 'hp') },
            { label: 'No of Tyres', value: show(p.No_of_Tyres__c) },
            { label: 'Fuel Type', value: show(p.Fuel_Type__c) },
            { label: 'Fuel Tank Capacity', value: show(p.Fuel_Tank_Capacity_Ltr__c, 'Ltr') },
            { label: 'Chassis', value: show(p.Chassis__c) },
            { label: 'Max Speed', value: show(p.Max_Speed__c, 'km/h') },
            { label: 'Mileage', value: show(p.Mileage_kmpl__c, 'kmpl') },
            { label: 'Engine Type', value: show(p.Engine_Type__c) },
            { label: 'Payload', value: show(p.Payload_kg__c, 'kg') },
            { label: 'Engine Capacity', value: show(p.Engine_Capacity_cc__c, 'cc') }
        ];
    }
}