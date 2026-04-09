import Types "types/quotes";
import List "mo:core/List";
import QuotesMixin "mixins/quotes-api";



actor {
  let quotes = List.empty<Types.QuoteRequest>();
  let nextQuoteIdRef = { var value : Nat = 0 };

  include QuotesMixin(quotes, nextQuoteIdRef);
};
