export type Language = "en" | "hi" | "mr";

export interface Dictionary {
  common: {
    home: string;
    library: string;
    bookmarks: string;
    categories: string;
    articles: string;
    profile: string;
    search: string;
    settings: string;
    language: string;
    viewAll: string;
    audiobook: string;
    version: string;
  };
  home: {
    hero: {
      eyebrow: string;
      titleLine1: string;
      titleLine2: string;
      description: string;
      exploreLibrary: string;
      startListening: string;
    };
    continueListening: {
      title: string;
      subtitle: string;
    };
    featuredAudiobooks: {
      title: string;
      subtitle: string;
    };
    categories: {
      title: string;
      subtitle: string;
      itemCount: string;
    };
    recentTeachings: {
      title: string;
      subtitle: string;
    };
    guidedMeditation: {
      title: string;
      subtitle: string;
    };
    quoteOfTheDay: {
      title: string;
      source: string;
    };
  };
  settings: {
    title: string;
    general: string;
    language: string;
    selectLanguage: string;
    playback: string;
    playbackSpeed: string;
    autoPlayNext: string;
    sleepTimer: string;
    downloads: string;
    downloadWifiOnly: string;
    downloadQuality: string;
    about: string;
    aboutText: string;
    openSource: string;
    versionLabel: string;
    developerAttribution: string;
  };
  profile: {
    title: string;
    guestUser: string;
    guestSubtitle: string;
    settings: string;
    bookmarks: string;
    downloads: string;
    about: string;
  };
  player: {
    play: string;
    pause: string;
    next: string;
    previous: string;
    speed: string;
    sleepTimer: string;
    expand: string;
    close: string;
  };
}
