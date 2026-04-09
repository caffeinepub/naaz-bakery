import Types "../types/quotes";
import QuotesLib "../lib/quotes";
import List "mo:core/List";

mixin (
  quotes : List.List<Types.QuoteRequest>,
  nextQuoteIdRef : { var value : Nat },
) {
  public func submitQuoteRequest(input : Types.QuoteRequestInput) : async Types.QuoteRequest {
    let id = nextQuoteIdRef.value;
    nextQuoteIdRef.value += 1;
    QuotesLib.submitQuote(quotes, id, input);
  };

  public query func getQuoteRequests() : async [Types.QuoteRequest] {
    QuotesLib.listQuotes(quotes);
  };

  public query func getQuoteRequest(id : Types.QuoteId) : async ?Types.QuoteRequest {
    QuotesLib.getQuote(quotes, id);
  };
};
