module {
  /// A single memory scene (1-6)
  public type MemoryScene = {
    id : Nat;
    theme : Text;
    assetKey : ?Text;   // optional photo/video asset key
    caption : Text;
    displayOrder : Nat;
  };

  /// Finale content: love letter + optional right-side photo key
  public type FinaleContent = {
    loveLetter : Text;
    photoKey : ?Text;
  };
};
