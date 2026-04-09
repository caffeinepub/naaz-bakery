import Types "../types/quotes";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public type QuoteRequest = Types.QuoteRequest;
  public type QuoteRequestInput = Types.QuoteRequestInput;

  public func submitQuote(
    quotes : List.List<QuoteRequest>,
    nextId : Nat,
    input : QuoteRequestInput,
  ) : QuoteRequest {
    let quote : QuoteRequest = {
      id = nextId;
      customerName = input.customerName;
      email = input.email;
      phone = input.phone;
      occasion = input.occasion;
      preferredDate = input.preferredDate;
      flavorPreferences = input.flavorPreferences;
      budgetRange = input.budgetRange;
      specialRequests = input.specialRequests;
      submittedAt = Time.now();
    };
    quotes.add(quote);
    quote;
  };

  public func listQuotes(quotes : List.List<QuoteRequest>) : [QuoteRequest] {
    quotes.toArray();
  };

  public func getQuote(quotes : List.List<QuoteRequest>, id : Types.QuoteId) : ?QuoteRequest {
    quotes.find(func(q) { q.id == id });
  };
};
