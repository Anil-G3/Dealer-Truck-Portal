// Tests for TrucksworldController: product listing, enquiries and lead capture
@isTest
public with sharing class TrucksworldControllerTest {
    
    // Creates common test data required by all test methods.
    @TestSetup
    static void setup() {
        
        Product2 product = new Product2(
            Name = 'Test Truck',
        Brand__c = 'TATA',
        IsActive = true,
        Is_Featured__c = true,
        Banner_Image_URL__c = 'https://example.com/banner.jpg',
        Card_Image_URL__c = 'https://example.com/card.jpg',
        Min_Price__c = 1000000,
        Max_Price__c = 2000000,
        Dealer_Price__c = 1500000,
        Tax_Percent__c = 10
            );
        
        insert product;
        
        Account account = new Account(Name = 'Test Dealer Account');
        insert account;
        
        Contact dealer = new Contact(LastName = 'Dealer', AccountId = account.Id);
        insert dealer;
        
        List<Enquiry__c> enquiryList = new List<Enquiry__c>();
        
        for (String status : new List<String>{'Draft', 'Submitted', 'Approved'}) {
            
            enquiryList.add(new Enquiry__c(
                Name = status + ' Enquiry',
                Product__c = product.Id,
                Account__c = account.Id,
                Status__c = status,
                Quantity__c = 2,
                Tax_Percent__c = 10,
                Total_Price__c = 3300000
            ));
            
        }
        
        insert enquiryList;
        
    }
    
    // Verifies that only featured trucks are retrieved.
    @isTest
    static void getFeaturedProductReturnsFeaturedTruck() {
        
        List<Product2> productList = TrucksworldController.getFeaturedProduct();
        
        System.assertEquals(1, productList.size());
        System.assertEquals('Test Truck', productList[0].Name);
        
    }
    
    // Verifies that trucks with banner images are retrieved for product listings.
    @isTest
    static void getProductsReturnsTrucksWithImage() {
        
        List<Product2> productList = TrucksworldController.getProducts();
        
        System.assertEquals(1, productList.size());
        System.assertEquals('Test Truck', productList[0].Name);
        
    }
    
    // Verifies that the correct truck details are retrieved using its Product Id.
    @isTest
    static void getProductByIdReturnsMatchingTruck() {
        
        Product2 product = [SELECT Id FROM Product2 WHERE Name = 'Test Truck' LIMIT 1];
        
        Product2 result = TrucksworldController.getProductById(product.Id);
        
        System.assertEquals(product.Id, result.Id);
        System.assertEquals('Test Truck', result.Name);
        
    }
    
    // Verifies that enquiries belonging to the logged-in dealer are retrieved.
    @isTest
    static void getMyEnquiriesReturnsEnquiries() {
        
        List<Enquiry__c> enquiryList = TrucksworldController.getMyEnquiries();
        
        System.assertEquals(3, enquiryList.size());
        
    }
    
    // Verifies that inactive trucks cannot be retrieved.
    @isTest
    static void getProductByIdFailsForInactiveTruck() {
        
        Product2 inactiveTruck = new Product2(Name = 'Inactive Truck', IsActive = false);
        insert inactiveTruck;
        
        Boolean errorThrown = false;
        
        try {
            TrucksworldController.getProductById(inactiveTruck.Id);
        } catch (Exception e) {
            errorThrown = true;
        }
        
        System.assertEquals(true, errorThrown);
        
    }
    
    // Verifies that the logged-in user's details are retrieved correctly.
    @isTest
    static void getCurrentUserDetailsReturnsLoggedInUser() {
        
        User user = TrucksworldController.getCurrentUserDetails();
        
        System.assertEquals(UserInfo.getUserId(), user.Id);
        
    }
    
    // Verifies that a new enquiry is successfully created with the provided details.
    @isTest
    static void saveEnquiryCreatesSubmittedEnquiry() {
        
        Product2 product = [SELECT Id FROM Product2 WHERE Name = 'Test Truck' LIMIT 1];
        Account account = [SELECT Id FROM Account WHERE Name = 'Test Dealer Account' LIMIT 1];
        Contact dealer = [SELECT Id FROM Contact WHERE Name = 'Dealer' LIMIT 1];
        
        TrucksworldController.saveEnquiry('New Enquiry', product.Id, account.Id, dealer.Id, 'Submitted', 3, 10, 4900000);
        
        List<Enquiry__c> savedEnquiry = [SELECT Id, Status__c, Quantity__c FROM Enquiry__c WHERE Dealer__c = :dealer.Id];
        
        System.assertEquals(1, savedEnquiry.size());
        System.assertEquals('Submitted', savedEnquiry[0].Status__c);
        System.assertEquals(3, savedEnquiry[0].Quantity__c);
        
    }
    
    // Verifies that an enquiry cannot be created with an invalid Product Id.
    @isTest
    static void saveEnquiryFailsForInvalidProduct() {
        
        Account account = [SELECT Id FROM Account WHERE Name = 'Test Dealer Account' LIMIT 1];
        Contact dealer = [SELECT Id FROM Contact WHERE LastName = 'Dealer' LIMIT 1];
        
        Boolean errorThrown = false;
        
        try {
            TrucksworldController.saveEnquiry('Bad Enquiry', account.Id, account.Id, dealer.Id,
            'Draft', 1, 10, 1650000);
        } catch (AuraHandledException e) {
            errorThrown = true;
        }
        
        System.assertEquals(true, errorThrown);
        
    }
    
    // Verifies that duplicate leads with the same email address are prevented.
    @isTest
    static void saveLeadCreatesOnlyOneLeadForSameEmail() {
        
        TrucksworldController.saveLead('Ravi', 'Kumar', 'ravi@example.com', 'Test Company', 'Web', 'Open - Not Contacted');
        TrucksworldController.saveLead('Ravi', 'Kumar', 'ravi@example.com', 'Test Company', 'Web', 'Open - Not Contacted');
        
        List<Lead> leadList = [SELECT Id FROM Lead WHERE Email = 'ravi@example.com'];
        
        System.assertEquals(1, leadList.size());
        
    }
    
    // Verifies that a lead cannot be created without a Last Name.
    @isTest
    static void saveLeadFailsWithoutLastName() {
        
        Boolean errorThrown = false;
        
        try {
            TrucksworldController.saveLead('Ravi', null, 'ravi@example.com', 'Test Company', 'Web', 'Open - Not Contacted');
        } catch (Exception e) {
            errorThrown = true;
        }
        
        System.assertEquals(true, errorThrown);
        
    }
    
    // Verifies that a Draft enquiry can be successfully changed to Submitted.
    @isTest
    static void submitEnquiryChangesDraftToSubmitted() {
        
        Enquiry__c enquiry = [SELECT Id, Status__c FROM Enquiry__c WHERE Status__c = 'Draft' LIMIT 1];
        
        TrucksworldController.updateSubmittedEnquiryStatus(enquiry.Id);
        
        Enquiry__c updatedEnquiry = [SELECT Id, Status__c FROM Enquiry__c WHERE Id = :enquiry.Id];
        
        System.assertEquals('Submitted', updatedEnquiry.Status__c);
        
    }
    
    // Verifies that an enquiry cannot be submitted without a valid Id.
    @isTest
    static void submitEnquiryFailsForBlankId() {
        
        Boolean errorThrown = false;
        
        try {
            TrucksworldController.updateSubmittedEnquiryStatus('');
        } catch (Exception e) {
            errorThrown = true;
        }
        
        System.assertEquals(true, errorThrown);
        
    }
    
    // Verifies that enquiries other than Draft cannot be submitted.
    @isTest
    static void submitEnquiryFailsForNonDraft() {
        
        Enquiry__c approved = [SELECT Id FROM Enquiry__c WHERE Status__c = 'Approved' LIMIT 1];
        
        Boolean errorThrown = false;
        
        try {
            TrucksworldController.updateSubmittedEnquiryStatus(approved.Id);
        } catch (QueryException e) {
            errorThrown = true;
        }
        
        System.assertEquals(true, errorThrown);
        
    }
    
    // Verifies that a Draft enquiry can be successfully deleted.
    @isTest
    static void deleteDraftEnquiryRemovesIt() {
        
        Enquiry__c draft = [SELECT Id FROM Enquiry__c WHERE Status__c = 'Draft' LIMIT 1];
        
        TrucksworldController.deleteDraftEnquiries(draft.Id);
        
        // Setup had 3 enquiries, so 2 should remain
        List<Enquiry__c> remaining = [SELECT Id FROM Enquiry__c];
        
        System.assertEquals(2, remaining.size());
        
    }
    
    // Verifies that an enquiry cannot be deleted without a valid Id.
    @isTest
    static void deleteDraftEnquiryFailsForBlankId() {
        
        Boolean errorThrown = false;
        
        try {
            TrucksworldController.deleteDraftEnquiries('');
        } catch (AuraHandledException e) {
            errorThrown = true;
        }
        
        System.assertEquals(true, errorThrown);
        
    }
    
    // Verifies that enquiries other than Draft cannot be deleted.
    @isTest
    static void deleteDraftEnquiryFailsForNonDraft() {
        
        Enquiry__c approved = [SELECT Id FROM Enquiry__c WHERE Status__c = 'Approved' LIMIT 1];
        
        Boolean errorThrown = false;
        
        try {
            TrucksworldController.deleteDraftEnquiries(approved.Id);
        } catch (QueryException e) {
            errorThrown = true;
        }
        
        System.assertEquals(true, errorThrown);
        
    }
    
}