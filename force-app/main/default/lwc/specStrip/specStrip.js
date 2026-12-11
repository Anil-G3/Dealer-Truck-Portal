import { LightningElement, api } from 'lwc';
import TRUCKSWORLD from '@salesforce/resourceUrl/trucksworld';

export default class SpecStrip extends LightningElement {

    // Product passed in from the details page
    @api product;

    // Build the six specs shown in the strip
    get specs() {
        const p = this.product;
        return [
            { label: 'Power', icon: 'power', value: p.Power_hp__c, unit: 'hp' },
            { label: 'Engine', icon: 'engine', value: p.Engine_Capacity_cc__c, unit: 'cc' },
            { label: 'GVW', icon: 'gvw', value: p.GVW_kg__c, unit: 'kg' },
            { label: 'Fuel Tank', icon: 'fuel-tank', value: p.Fuel_Tank_Capacity_Ltr__c, unit: 'Ltr' },
            { label: 'Payload', icon: 'payload', value: p.Payload_kg__c, unit: 'kg' },
            { label: 'Wheelbase', icon: 'wheelbase', value: p.Wheelbase_mm__c, unit: 'mm' }
        ].map(spec => ({ // Add the icon path and display text, "-" if there is no value
            ...spec, // copies all existing properties
            iconUrl: `${TRUCKSWORLD}/icons/${spec.icon}.svg`,
            text: spec.value != null ? `${spec.value} ${spec.unit}` : '-'
        }));
    }
}