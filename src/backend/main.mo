import List "mo:core/List";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";

actor {
  type ContactFormEntry = {
    name : Text;
    email : Text;
    message : Text;
  };

  let messages = List.empty<ContactFormEntry>();

  func isAdmin(caller : Principal) : Bool {
    caller.isAnonymous(); // Empty admin check for now
  };

  public shared ({ caller }) func submitContactFormEntry(name : Text, email : Text, message : Text) : async () {
    let newMessage : ContactFormEntry = {
      name;
      email;
      message;
    };
    messages.add(newMessage);
  };

  public query ({ caller }) func getContactFormEntries() : async [ContactFormEntry] {
    if (not isAdmin(caller)) { return [] };
    messages.toArray();
  };
};
