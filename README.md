# TrucksWorld Dealer Portal

A truck dealer portal built on Salesforce Experience Cloud with Lightning Web Components (LWC). Dealers browse truck products, view specifications and raise enquiries.

## Features

- **Home**: navigation bar and hero banner
- **Products**: featured product banner and product cards
- **Product Details**: spec icon strip, specification table and enquiry form
- **Enquiries**: list of the dealer's enquiries with Submit and Delete actions

## Tech Stack

| Layer | Technology |
|---|---|
| Platform | Salesforce Experience Cloud |
| UI | LWC, SLDS grid, custom CSS |
| Server side | Apex (`TrucksworldController`) |
| Data | `Product2` (custom fields), `Enquiry__c`, `Lead` |
| Assets | Static resources |

## Components

| Component | Purpose |
|---|---|
| `trucksWorldHome` | Parent component of the Home page |
| `portalNavBar` | Portal navigation |
| `homeheroBanner` | Home page hero banner |
| `ProductGrid` | Product cards, loaded through `getProducts` |
| `EnquiryList` | Enquiry table, loaded through `getMyEnquiries` |

## Enquiry Flow

| Action | Result |
|---|---|
| **Add to Enquiry** (form) | Creates a Draft enquiry |
| **Submit** (form) | Creates a Submitted enquiry and one Lead |
| **Submit** (Enquiries table) | Changes a Draft enquiry to Submitted, no Lead |

## Product Data

Trucks are stored in the standard `Product2` object with custom fields such as `Brand__c`, `Chassis__c` and `Is_Featured__c`. The data is imported from CSV using Data Loader or the Import Wizard.

The first batch has six featured models:

- Tata Prima E.28K
- Tata Signa 2821.K RMC
- Tata Signa 2832.K/.TK SRT
- Mahindra Blazo I-TRK-46 4X2 Tractor
- Eicher Pro 6040
- Volvo FMX

## Setup

1. Clone the repository.
2. Authorize your org: `sf org login web --set-default`
3. Deploy the source: `sf project deploy start --source-dir force-app`
4. Create the custom fields and objects if they are not part of the repository.
5. Import the product CSV into `Product2`.
6. Upload the images and spec icons as static resources.
7. Add the components to the pages in Experience Builder, then publish the site.

## Roadmap

- [ ] Mobile and tablet layouts
- [ ] Enable Submit and Delete for Draft enquiries only

## Author

[Anil-G3](https://github.com/Anil-G3)
