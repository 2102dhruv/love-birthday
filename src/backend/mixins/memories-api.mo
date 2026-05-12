import Common "../types/common";
import Types "../types/memories";
import MemoriesLib "../lib/memories";

mixin (state : { var scenes : [Types.MemoryScene]; var finale : Types.FinaleContent; var adminPassword : Text }) {

  /// Public query: return all 6 memory scenes ordered by displayOrder
  public query func getMemories() : async [Types.MemoryScene] {
    state.scenes;
  };

  /// Public query: return finale love letter and photo key
  public query func getFinaleMessage() : async Types.FinaleContent {
    state.finale;
  };

  /// Verify admin password — returns Bool
  public func checkAdminPassword(password : Text) : async Bool {
    MemoriesLib.checkPassword(state.adminPassword, password);
  };

  /// Admin: update caption for a given scene
  public func updateMemoryCaption(sceneId : Nat, caption : Text, password : Text) : async Common.Result {
    if (not MemoriesLib.checkPassword(state.adminPassword, password)) {
      return #err "Incorrect password";
    };
    switch (MemoriesLib.updateCaption(state.scenes, sceneId, caption)) {
      case (?updated) { state.scenes := updated; #ok };
      case null { #err "Scene not found" };
    };
  };

  /// Admin: update the finale love letter
  public func updateFinaleMessage(loveLetter : Text, password : Text) : async Common.Result {
    if (not MemoriesLib.checkPassword(state.adminPassword, password)) {
      return #err "Incorrect password";
    };
    state.finale := { state.finale with loveLetter };
    #ok;
  };

};
