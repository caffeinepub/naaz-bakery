module {
  public type QuoteId = Nat;

  public type QuoteRequest = {
    id : QuoteId;
    customerName : Text;
    email : Text;
    phone : Text;
    occasion : Text;
    preferredDate : Text;
    flavorPreferences : Text;
    budgetRange : Text;
    specialRequests : Text;
    submittedAt : Int;
  };

  public type QuoteRequestInput = {
    customerName : Text;
    email : Text;
    phone : Text;
    occasion : Text;
    preferredDate : Text;
    flavorPreferences : Text;
    budgetRange : Text;
    specialRequests : Text;
  };
};
