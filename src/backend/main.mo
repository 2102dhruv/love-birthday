import Types "types/memories";
import MemoriesLib "lib/memories";
import MemoriesApi "mixins/memories-api";

actor {
  let appState = {
    var scenes : [Types.MemoryScene] = MemoriesLib.defaultScenes();
    var finale : Types.FinaleContent = MemoriesLib.defaultFinale();
    var adminPassword : Text = "birthday2025";
  };

  include MemoriesApi(appState);
};
