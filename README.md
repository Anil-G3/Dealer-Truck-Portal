# TrucksWorld Dealer Portal

A truck dealer portal built on Salesforce Experience Cloud with Lightning Web Components (LWC). Dealers log in, browse trucks, view full specifications and raise purchase enquiries.

Product data and product images come from Product2 records. Logo, background images and spec icons come from a static resource.

## Pages

| Page | What the dealer sees |
|---|---|
| **Home** | Header, hero banner with the featured truck, transport solutions section, Trucks and Services tiles, Truck Builder section |
| **Products** | Featured truck banner and a grid of product cards with the dealer price range in Lakh |
| **Product Details** | Hero banner, spec icon strip, specification table and enquiry form |
| **Enquiries** | The dealer's own enquiries, with Submit and Delete for Draft records |

The header is common to all pages. It shows the logo, the Home, Products and Enquiries menu with the active page highlighted, and the logged-in user's name. The Trucks tile and the View Product button handle navigation using NavigationMixin.

## Tech Stack

| Layer | Technology |
|---|---|
| Platform | Salesforce Experience Cloud |
| UI | LWC, SLDS grid, custom CSS (desktop, tablet and mobile) |
| Server side | Apex (TrucksworldController) |
| Data | Product2 (custom fields), Enquiry__c, Lead |
| Assets | Static resource named trucksworld |

## Components

### Page components

These are the components to drag onto pages in Experience Builder.

| Component | Page | Purpose |
|---|---|---|
| **trucksworldHome** | Home | Combines the header and the home content |
| **trucksworldProduct** | Products | Header, featured truck banner and product grid |
| **productDetail** | Product Details | Reads the product Id from the URL, loads the product and passes it to the child components |
| **enquiryList** | Enquiries | Header, page banner, enquiry table and a link back to Products |

### Child components

| Component | Used in | Purpose |
|---|---|---|
| **portalNavBar** | All pages | Header and navigation menu |
| **homeHeroBanner** | trucksworldHome | Hero banner, transport section, tiles and Truck Builder |
| **productGrid** | trucksworldProduct | Product cards and View Product navigation |
| **specStrip** | productDetail | Power, Engine, GVW, Fuel Tank, Payload and Wheelbase with icons |
| **specTable** | productDetail | Truck image and specification table |
| **enquiryForm** | productDetail | Quantity input, total price calculation, save and submit |

## Apex

**TrucksworldController** runs with sharing. Product and enquiry queries use user mode, and record changes run as the user, so object and field permissions are enforced.

| Method | Purpose |
|---|---|
| **getFeaturedProduct** | Featured truck for the Home and Products banners |
| **getProducts** | Products that have a banner image, for the cards |
| **getProductById** | Full specifications of one active product |
| **getCurrentUserDetails** | Name, contact, account and email of the logged-in user |
| **getMyEnquiries** | Enquiries of the logged-in dealer only |
| **saveEnquiry** | Saves a Draft or Submitted enquiry |
| **saveLead** | Creates a Lead, unless an unconverted Lead already has the same email |
| **updateSubmittedEnquiryStatus** | Changes a Draft enquiry to Submitted |
| **deleteDraftEnquiries** | Deletes a Draft enquiry |

**TrucksworldControllerTest** covers these methods, including failure cases, with coverage above 90%.

## Data Model

### Product2 (standard object)

Name and ProductCode are standard fields. The rest are custom.

| Group | Fields |
|---|---|
| Identity | Name, ProductCode, Brand__c |
| Pricing | Min_Price__c, Max_Price__c, Dealer_Price__c, Tax_Percent__c |
| Specifications | Power_hp__c, Engine_Capacity_cc__c, GVW_kg__c, Fuel_Tank_Capacity_Ltr__c, Payload_kg__c, Wheelbase_mm__c, No_of_Tyres__c, Max_Speed__c, Mileage_kmpl__c |
| Picklist and text | Fuel_Type__c, Chassis__c, Engine_Type__c |
| Display | Is_Featured__c, Card_Image_URL__c, Banner_Image_URL__c |

- **Banner_Image_URL__c** is used on product cards and the Product Details hero. A product without it does not appear in the grid.
- **Card_Image_URL__c** is used on the Products featured banner and beside the specification table.
- **Is_Featured__c** selects the banner truck. If several are ticked, only one is shown.

### Enquiry__c (custom object)

| Field | Description |
|---|---|
| Product__c | Lookup to Product2 |
| Account__c | Lookup to Account |
| Dealer__c | Lookup to Contact |
| Quantity__c | Whole number, minimum 1 |
| Tax_Percent__c | Tax applied (10 if the product has none) |
| Total_Price__c | Dealer price x quantity, plus tax |
| Status__c | Draft, Submitted, Approved or Rejected |

## Enquiry Flow

| Action | Result |
|---|---|
| **Cancel** (form) | Clears the quantity |
| **Add to Enquiries** (form) | Creates a Draft enquiry |
| **Submit** (form) | Creates a Lead if needed, then a Submitted enquiry |
| **Submit** (Enquiries table) | Changes a Draft enquiry to Submitted, no Lead |
| **Delete** (Enquiries table) | Removes a Draft enquiry |

Add to Enquiries and Submit stay disabled until the quantity is valid. A toast message reports success or failure.

## Static Resource

Upload a zip named **trucksworld** with this structure:

| Folder | Files |
|---|---|
| logo | trucksworld_logo2.png |
| icons | power.svg, engine.svg, gvw.svg, fuel-tank.svg, payload.svg, wheelbase.svg |
| bgimages | Tata_Hero_Bg.jpg, Transport_image.jpg, Truck_tiles_bg.png, Services_tile_bg.jpg, Truck_Builder_bg.jpg, my_enquiries_banner.jpg, Dusk_Highway_with_Red_Truck.jpg |

## Sample Products

Product records are imported from CSV using Data Loader or the Import Wizard. The first batch has six models:

- Tata Prima E.28K
- Tata Signa 2821.K RMC
- Tata Signa 2832.K/.TK SRT
- Mahindra Blazo I-TRK-46 4X2 Tractor
- Eicher Pro 6040
- Volvo FMX

A new Product2 record with a banner image appears on the Products page without any code change.

## Setup

1. Clone the repository.

       git clone https://github.com/Anil-G3/Dealer-Truck-Portal.git
       cd Dealer-Truck-Portal

2. Enable Digital Experiences in your org.
3. Authorize the org.

       sf org login web --set-default

4. Create the Product2 custom fields and the Enquiry__c object listed above. The repository contains only the Apex classes and LWC components.
5. Upload the static resource.
6. Deploy the source.

       sf project deploy start --source-dir force-app

7. Import the product CSV into Product2.
8. Create an Experience Cloud site with these page API names:

   | Page | API name |
   |---|---|
   | Home | Home |
   | Products | products__c |
   | Product Details | Product_Detail__c |
   | Enquiries | Enquiries__c |

9. Add the four page components to their pages and publish the site.
10. Give the dealer profile access to the Apex class, Product2, Enquiry__c and Lead. The dealer user must be linked to a Contact and an Account.
11. If product image URLs point to an external domain, add it to Trusted URLs.

## Author

[Anil-G3](https://github.com/Anil-G3)
