public with sharing class TrucksworldController {

    @AuraEnabled(cacheable=true)
    public static List<Product2> getFeaturedTruck() {
        return [SELECT Id, Name, Brand__c FROM Product2 WHERE Is_Featured__c = true LIMIT 1];
    }

}