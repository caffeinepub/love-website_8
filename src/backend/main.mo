import List "mo:core/List";

actor {
  type LoveLetter = {
    content : Text;
  };

  type Metadata = {
    title : Text;
    subtitle : Text;
  };

  let loveLetters = List.empty<LoveLetter>();
  var metadata : Metadata = {
    title = "Merin the Great";
    subtitle = "A 50-year love project";
  };

  public shared ({ caller }) func addLoveLetter(content : Text) : async () {
    loveLetters.add({ content });
  };

  public query ({ caller }) func getLoveLetters() : async [LoveLetter] {
    loveLetters.toArray();
  };

  public query ({ caller }) func getMetadata() : async Metadata {
    metadata;
  };

  let loveLetter1 = {
    content = "My beloved Merin,\n\nYou are the light in my life, the joy in my days, and the love that fills my heart. Your laughter is the music to my soul, and your smile warms the coldest of days. I cherish every moment we spend together and look forward to a lifetime of happiness with you.\n\nWith all my love,\n[Your Name]";
  };

  let loveLetter2 = {
    content = "I'll always choose you, over and over, without pause, without doubt. In a heartbeat, I'll keep choosing you.";
  };

  let loveLetter3 = {
    content = "My love for you knows no bounds. With each passing day, it grows stronger and deeper, like the roots of a mighty tree. You are my forever.";
  };

  let loveLetter4 = {
    content = "You are my anchor, my safe haven, and my greatest adventure. I am so grateful to have you by my side, supporting me through every challenge and celebrating every victory.";
  };

  let loveLetter5 = {
    content = "Our love is a masterpiece painted with the colors of trust, companionship, and unwavering devotion. Together, we create a beautiful tapestry of memories that will last a lifetime.";
  };

  let loveLetter6 = {
    content = "In your eyes, I see a reflection of my best self. You inspire me to be a better person and to chase my dreams fearlessly. With you, I am complete.";
  };

  let loveLetter7 = {
    content = "I promise to love you fiercely, to cherish you always, and to stand by your side through every storm. You are my forever, and I am forever yours.";
  };

  let loveLetter8 = {
    content = "You are not just my partner, but my soulmate. Our love transcends time and space, and I am grateful for every moment we share together.";
  };

  let loveLetter9 = {
    content = "When I say I love you, I mean it with every fiber of my being. You are my reason for waking up with a smile and my motivation to be the best version of myself.";
  };

  let loveLetter10 = {
    content = "Our love story is a testament to the power of faith, trust, and perseverance. Together, we can conquer anything that comes our way.";
  };
};
