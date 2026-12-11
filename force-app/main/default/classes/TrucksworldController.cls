public with sharing class TrucksworldController {
    
    @AuraEnabled(cacheable=true)
    public static List<Product2> getFeaturedProduct() {
        return [SELECT Id, Name, Brand__c, 	Card_Image_URL__c FROM Product2 WHERE Is_Featured__c = true LIMIT 1];
    }
    
    @AuraEnabled(cacheable=true)
    public static List<Product2> getProducts() {
        return [SELECT Id, Name, Brand__c, Min_Price__c, Max_Price__c, 
            Banner_Image_URL__c FROM Product2 WHERE Banner_Image_URL__c <> null];
    }
    
    @AuraEnabled(cacheable=true)
    public static Product2 getProductById(Id productId) {
        return [SELECT Id, Name, ProductCode, Brand__c, Card_Image_URL__c,
                   Power_hp__c, Engine_Capacity_cc__c, GVW_kg__c, Banner_Image_URL__c,
                   Fuel_Tank_Capacity_Ltr__c, Payload_kg__c, Wheelbase_mm__c,
                   No_of_Tyres__c, Fuel_Type__c, Chassis__c, Max_Speed__c,
                   Mileage_kmpl__c, Engine_Type__c, Dealer_Price__c, Tax_Percent__c
            FROM Product2
            WHERE Id = :productId AND IsActive = true
            WITH USER_MODE
            LIMIT 1];
    }
    
    @AuraEnabled(cacheable=true)
    public static List<Enquiry__c> getMyEnquiries() {
        
        User user = [SELECT Id, Name, ContactId from User WHERE Id = :UserInfo.getUserId()];
        
        return [SELECT Id, Name, Product__r.Name, Account__r.Name, Dealer__r.Name, Quantity__c, Status__c, 
        Tax_Percent__c, Total_Price__c FROM Enquiry__c WHERE Dealer__c = :user.ContactId];
    }
    
    @AuraEnabled(cacheable=true)
    public static User getCurrentUserDetails() {
        return [SELECT Id, Name, ContactId, AccountId, Account.Name, Email FROM User WHERE Id = :UserInfo.getUserId() LIMIT 1];
    }
    
    @AuraEnabled
    public static void saveEnquiry(String name, String productId, String accountId,
    String dealerId, String status, Integer quantity, Integer taxPercent, Decimal totalPrice) {
        
        Enquiry__c enquiry = new Enquiry__c();
        enquiry.Name = name;
        enquiry.Product__c = productId;
        enquiry.Account__c = accountId;
        enquiry.Dealer__c = dealerId;
        enquiry.Status__c = status;
        enquiry.Quantity__c = quantity;
        enquiry.Tax_Percent__c = taxPercent;
        enquiry.Total_Price__c = totalPrice;
        
        try {
            insert enquiry;
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
        
    }
    
    @AuraEnabled
    public static void saveLead(String firstName, String lastName, String email, String companyName, String leadSource, String status) {
        
        if (String.isNotBlank(email) && [SELECT COUNT() FROM Lead WHERE Email = :email AND IsConverted = false] > 0) {
            return;
        }
        
        Lead lead = new Lead();
        lead.FirstName = firstName;
        lead.LastName = lastName;
        lead.Company = companyName;
        lead.LeadSource = leadSource;
        lead.Status = status;
        lead.Email = email;
        
        try {
            insert lead;
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
        
    }
    
    @AuraEnabled
    public static void updateSubmittedEnquiryStatus(String id) {
        
        if (String.isBlank(id)) {
            throw new AuraHandledException('Enquiry Id is missing.');
        }
        
        Enquiry__c enquiry = [SELECT Id, Status__c FROM Enquiry__c WHERE Id = :id AND Status__c = 'Draft'];
        enquiry.Status__c = 'Submitted';
        
        try {
            update enquiry;
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }

    @AuraEnabled
    public static void deleteDraftEnquiries(String id) {

        if (String.isBlank(id)) {
            throw new AuraHandledException('Enquiry Id is missing.');
        }

        Enquiry__c enquiry = [SELECT Id FROM Enquiry__c WHERE Id = :id AND Status__c = 'Draft'];

        try {
            delete enquiry;
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }

    }
    
    
}