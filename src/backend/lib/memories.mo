import Types "../types/memories";
import Array "mo:core/Array";

module {
  public type MemoryScene = Types.MemoryScene;
  public type FinaleContent = Types.FinaleContent;

  /// Return default placeholder memory scenes (scenes 1-6)
  public func defaultScenes() : [MemoryScene] {
    [
      {
        id = 1;
        theme = "FlowerGarden";
        assetKey = ?"memory-1.png";
        caption = "The exact moment everything started feeling real. Our very first \"us\" photo.";
        displayOrder = 1;
      },
      {
        id = 2;
        theme = "SunsetSky";
        assetKey = null;
        caption = "Every sunset reminds me of the golden warmth you bring into my life ✨";
        displayOrder = 2;
      },
      {
        id = 3;
        theme = "ScrapbookFantasy";
        assetKey = null;
        caption = "These pages hold our story — the laughter, the little moments, the magic we created together 💕";
        displayOrder = 3;
      },
      {
        id = 4;
        theme = "LuxuryGift";
        assetKey = null;
        caption = "You are the most precious gift the universe ever gave me — wrapped in light and love 🎀";
        displayOrder = 4;
      },
      {
        id = 5;
        theme = "LavenderDream";
        assetKey = null;
        caption = "In my dreams, it is always lavender fields and you — forever gentle, forever beautiful 💜";
        displayOrder = 5;
      },
      {
        id = 6;
        theme = "EmotionalFinale";
        assetKey = null;
        caption = "Every chapter of my life that matters begins and ends with you — happy birthday, my love ❤️";
        displayOrder = 6;
      },
    ];
  };

  /// Return default finale content
  public func defaultFinale() : FinaleContent {
    {
      loveLetter = "My dearest love,\n\nOn this beautiful day, I want you to know that you are the reason my world is filled with colour, warmth, and endless wonder. Every moment with you feels like a dream I never want to wake from.\n\nYou make ordinary days extraordinary simply by being in them. Your smile is my favourite sight, your laugh is my favourite sound, and your heart is the most beautiful thing I have ever known.\n\nThank you for being you — for every hug, every laugh, every quiet moment we share. You are my home.\n\nHappy Birthday, my love. May this year bring you all the joy and magic you deserve.\n\nForever yours, with all my heart ❤️";
      photoKey = null;
    };
  };

  /// Verify the admin password
  public func checkPassword(stored : Text, provided : Text) : Bool {
    stored == provided;
  };

  /// Update caption for a given scene id inside scenes list
  public func updateCaption(scenes : [MemoryScene], sceneId : Nat, caption : Text) : ?[MemoryScene] {
    var found = false;
    let updated = scenes.map(
      func(s) {
        if (s.id == sceneId) {
          found := true;
          { s with caption };
        } else { s };
      },
    );
    if (found) { ?updated } else { null };
  };
};
