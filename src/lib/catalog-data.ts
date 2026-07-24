// Catálogo de la discografía de estudio de Rammstein (8 álbumes, 88 canciones).
// Duraciones tomadas de las ediciones estándar de cada álbum.

export type CatalogSong = {
  title: string;
  album: string;
  trackNumber: number;
  durationSeconds: number;
};

function mmss(mm: number, ss: number) {
  return mm * 60 + ss;
}

export const CATALOG: CatalogSong[] = [
  // Herzeleid (1995)
  { title: "Wollt ihr das Bett in Flammen sehen", album: "Herzeleid", trackNumber: 1, durationSeconds: mmss(5, 17) },
  { title: "Der Meister", album: "Herzeleid", trackNumber: 2, durationSeconds: mmss(4, 8) },
  { title: "Weißes Fleisch", album: "Herzeleid", trackNumber: 3, durationSeconds: mmss(3, 35) },
  { title: "Asche zu Asche", album: "Herzeleid", trackNumber: 4, durationSeconds: mmss(3, 51) },
  { title: "Seemann", album: "Herzeleid", trackNumber: 5, durationSeconds: mmss(4, 48) },
  { title: "Du riechst so gut", album: "Herzeleid", trackNumber: 6, durationSeconds: mmss(4, 49) },
  { title: "Das alte Leid", album: "Herzeleid", trackNumber: 7, durationSeconds: mmss(5, 44) },
  { title: "Heirate mich", album: "Herzeleid", trackNumber: 8, durationSeconds: mmss(4, 44) },
  { title: "Herzeleid", album: "Herzeleid", trackNumber: 9, durationSeconds: mmss(3, 41) },
  { title: "Laichzeit", album: "Herzeleid", trackNumber: 10, durationSeconds: mmss(4, 20) },
  { title: "Rammstein", album: "Herzeleid", trackNumber: 11, durationSeconds: mmss(4, 25) },

  // Sehnsucht (1997)
  { title: "Sehnsucht", album: "Sehnsucht", trackNumber: 1, durationSeconds: mmss(4, 4) },
  { title: "Engel", album: "Sehnsucht", trackNumber: 2, durationSeconds: mmss(4, 24) },
  { title: "Tier", album: "Sehnsucht", trackNumber: 3, durationSeconds: mmss(3, 47) },
  { title: "Bestrafe mich", album: "Sehnsucht", trackNumber: 4, durationSeconds: mmss(3, 38) },
  { title: "Du hast", album: "Sehnsucht", trackNumber: 5, durationSeconds: mmss(3, 55) },
  { title: "Bück dich", album: "Sehnsucht", trackNumber: 6, durationSeconds: mmss(3, 22) },
  { title: "Spiel mit mir", album: "Sehnsucht", trackNumber: 7, durationSeconds: mmss(4, 46) },
  { title: "Klavier", album: "Sehnsucht", trackNumber: 8, durationSeconds: mmss(4, 24) },
  { title: "Alter Mann", album: "Sehnsucht", trackNumber: 9, durationSeconds: mmss(4, 24) },
  { title: "Eifersucht", album: "Sehnsucht", trackNumber: 10, durationSeconds: mmss(3, 37) },
  { title: "Küss mich (Fellfrosch)", album: "Sehnsucht", trackNumber: 11, durationSeconds: mmss(3, 30) },

  // Mutter (2001)
  { title: "Mein Herz brennt", album: "Mutter", trackNumber: 1, durationSeconds: mmss(4, 39) },
  { title: "Links 2 3 4", album: "Mutter", trackNumber: 2, durationSeconds: mmss(3, 36) },
  { title: "Sonne", album: "Mutter", trackNumber: 3, durationSeconds: mmss(4, 32) },
  { title: "Ich will", album: "Mutter", trackNumber: 4, durationSeconds: mmss(3, 37) },
  { title: "Feuer frei!", album: "Mutter", trackNumber: 5, durationSeconds: mmss(3, 11) },
  { title: "Mutter", album: "Mutter", trackNumber: 6, durationSeconds: mmss(4, 32) },
  { title: "Spieluhr", album: "Mutter", trackNumber: 7, durationSeconds: mmss(4, 46) },
  { title: "Zwitter", album: "Mutter", trackNumber: 8, durationSeconds: mmss(4, 17) },
  { title: "Rein raus", album: "Mutter", trackNumber: 9, durationSeconds: mmss(3, 9) },
  { title: "Adiós", album: "Mutter", trackNumber: 10, durationSeconds: mmss(3, 49) },
  { title: "Nebel", album: "Mutter", trackNumber: 11, durationSeconds: mmss(4, 54) },

  // Reise, Reise (2004)
  { title: "Reise, Reise", album: "Reise, Reise", trackNumber: 1, durationSeconds: mmss(4, 11) },
  { title: "Mein Teil", album: "Reise, Reise", trackNumber: 2, durationSeconds: mmss(4, 32) },
  { title: "Dalai Lama", album: "Reise, Reise", trackNumber: 3, durationSeconds: mmss(5, 38) },
  { title: "Keine Lust", album: "Reise, Reise", trackNumber: 4, durationSeconds: mmss(3, 43) },
  { title: "Los", album: "Reise, Reise", trackNumber: 5, durationSeconds: mmss(4, 24) },
  { title: "Amerika", album: "Reise, Reise", trackNumber: 6, durationSeconds: mmss(3, 47) },
  { title: "Moskau", album: "Reise, Reise", trackNumber: 7, durationSeconds: mmss(4, 16) },
  { title: "Morgenstern", album: "Reise, Reise", trackNumber: 8, durationSeconds: mmss(4, 0) },
  { title: "Stein um Stein", album: "Reise, Reise", trackNumber: 9, durationSeconds: mmss(3, 52) },
  { title: "Ohne dich", album: "Reise, Reise", trackNumber: 10, durationSeconds: mmss(4, 31) },
  { title: "Amour", album: "Reise, Reise", trackNumber: 11, durationSeconds: mmss(4, 51) },

  // Rosenrot (2005)
  { title: "Benzin", album: "Rosenrot", trackNumber: 1, durationSeconds: mmss(3, 46) },
  { title: "Mann gegen Mann", album: "Rosenrot", trackNumber: 2, durationSeconds: mmss(3, 50) },
  { title: "Rosenrot", album: "Rosenrot", trackNumber: 3, durationSeconds: mmss(3, 54) },
  { title: "Spring", album: "Rosenrot", trackNumber: 4, durationSeconds: mmss(5, 24) },
  { title: "Wo bist du", album: "Rosenrot", trackNumber: 5, durationSeconds: mmss(3, 55) },
  { title: "Stirb nicht vor mir", album: "Rosenrot", trackNumber: 6, durationSeconds: mmss(4, 5) },
  { title: "Zerstören", album: "Rosenrot", trackNumber: 7, durationSeconds: mmss(5, 28) },
  { title: "Hilf mir", album: "Rosenrot", trackNumber: 8, durationSeconds: mmss(4, 43) },
  { title: "Te quiero puta!", album: "Rosenrot", trackNumber: 9, durationSeconds: mmss(3, 55) },
  { title: "Feuer und Wasser", album: "Rosenrot", trackNumber: 10, durationSeconds: mmss(5, 17) },
  { title: "Ein Lied", album: "Rosenrot", trackNumber: 11, durationSeconds: mmss(3, 43) },

  // Liebe ist für alle da (2009)
  { title: "Rammlied", album: "Liebe ist für alle da", trackNumber: 1, durationSeconds: mmss(5, 19) },
  { title: "Ich tu dir weh", album: "Liebe ist für alle da", trackNumber: 2, durationSeconds: mmss(5, 2) },
  { title: "Waidmanns Heil", album: "Liebe ist für alle da", trackNumber: 3, durationSeconds: mmss(3, 33) },
  { title: "Haifisch", album: "Liebe ist für alle da", trackNumber: 4, durationSeconds: mmss(3, 45) },
  { title: "Bückstabü", album: "Liebe ist für alle da", trackNumber: 5, durationSeconds: mmss(4, 15) },
  { title: "Frühling in Paris", album: "Liebe ist für alle da", trackNumber: 6, durationSeconds: mmss(4, 45) },
  { title: "Wiener Blut", album: "Liebe ist für alle da", trackNumber: 7, durationSeconds: mmss(3, 53) },
  { title: "Pussy", album: "Liebe ist für alle da", trackNumber: 8, durationSeconds: mmss(4, 0) },
  { title: "Liebe ist für alle da", album: "Liebe ist für alle da", trackNumber: 9, durationSeconds: mmss(3, 26) },
  { title: "Mehr", album: "Liebe ist für alle da", trackNumber: 10, durationSeconds: mmss(4, 9) },
  { title: "Roter Sand", album: "Liebe ist für alle da", trackNumber: 11, durationSeconds: mmss(3, 59) },

  // Rammstein (2019)
  { title: "Deutschland", album: "Rammstein (2019)", trackNumber: 1, durationSeconds: mmss(5, 23) },
  { title: "Radio", album: "Rammstein (2019)", trackNumber: 2, durationSeconds: mmss(4, 37) },
  { title: "Zeig dich", album: "Rammstein (2019)", trackNumber: 3, durationSeconds: mmss(4, 15) },
  { title: "Ausländer", album: "Rammstein (2019)", trackNumber: 4, durationSeconds: mmss(3, 51) },
  { title: "Sex", album: "Rammstein (2019)", trackNumber: 5, durationSeconds: mmss(3, 56) },
  { title: "Puppe", album: "Rammstein (2019)", trackNumber: 6, durationSeconds: mmss(4, 33) },
  { title: "Was ich liebe", album: "Rammstein (2019)", trackNumber: 7, durationSeconds: mmss(4, 29) },
  { title: "Diamant", album: "Rammstein (2019)", trackNumber: 8, durationSeconds: mmss(2, 34) },
  { title: "Weit weg", album: "Rammstein (2019)", trackNumber: 9, durationSeconds: mmss(4, 20) },
  { title: "Tattoo", album: "Rammstein (2019)", trackNumber: 10, durationSeconds: mmss(4, 11) },
  { title: "Hallomann", album: "Rammstein (2019)", trackNumber: 11, durationSeconds: mmss(4, 11) },

  // Zeit (2022)
  { title: "Armee der Tristen", album: "Zeit", trackNumber: 1, durationSeconds: mmss(3, 25) },
  { title: "Zeit", album: "Zeit", trackNumber: 2, durationSeconds: mmss(5, 21) },
  { title: "Schwarz", album: "Zeit", trackNumber: 3, durationSeconds: mmss(4, 18) },
  { title: "Giftig", album: "Zeit", trackNumber: 4, durationSeconds: mmss(3, 8) },
  { title: "Zick Zack", album: "Zeit", trackNumber: 5, durationSeconds: mmss(4, 4) },
  { title: "OK", album: "Zeit", trackNumber: 6, durationSeconds: mmss(4, 3) },
  { title: "Meine Tränen", album: "Zeit", trackNumber: 7, durationSeconds: mmss(3, 57) },
  { title: "Angst", album: "Zeit", trackNumber: 8, durationSeconds: mmss(3, 44) },
  { title: "Dicke Titten", album: "Zeit", trackNumber: 9, durationSeconds: mmss(3, 38) },
  { title: "Lügen", album: "Zeit", trackNumber: 10, durationSeconds: mmss(3, 49) },
  { title: "Adieu", album: "Zeit", trackNumber: 11, durationSeconds: mmss(4, 39) },

  // Raritäten (2015) — recopilación de lados B, covers y versiones raras (1994-2012)
  { title: "Feuerräder (Demo Version 1994)", album: "Raritäten", trackNumber: 1, durationSeconds: mmss(4, 47) },
  { title: "Wilder Wein (Demo Version 1994)", album: "Raritäten", trackNumber: 2, durationSeconds: mmss(5, 40) },
  { title: "Das Modell", album: "Raritäten", trackNumber: 3, durationSeconds: mmss(4, 44) },
  { title: "Kokain", album: "Raritäten", trackNumber: 4, durationSeconds: mmss(3, 8) },
  { title: "Stripped", album: "Raritäten", trackNumber: 5, durationSeconds: mmss(4, 24) },
  { title: "Halleluja", album: "Raritäten", trackNumber: 6, durationSeconds: mmss(3, 45) },
  { title: "Mutter (Vocoder Mix)", album: "Raritäten", trackNumber: 7, durationSeconds: mmss(4, 32) },
  { title: "5/4", album: "Raritäten", trackNumber: 8, durationSeconds: mmss(5, 30) },
  { title: "Mein Land", album: "Raritäten", trackNumber: 9, durationSeconds: mmss(3, 52) },
  { title: "Vergiss uns nicht", album: "Raritäten", trackNumber: 10, durationSeconds: mmss(4, 10) },
  { title: "Gib mir deine Augen", album: "Raritäten", trackNumber: 11, durationSeconds: mmss(3, 44) },
  { title: "Mein Herz brennt (Piano Version)", album: "Raritäten", trackNumber: 12, durationSeconds: mmss(4, 31) },
];

export const ALBUM_ORDER = [
  "Herzeleid",
  "Sehnsucht",
  "Mutter",
  "Reise, Reise",
  "Rosenrot",
  "Liebe ist für alle da",
  "Rammstein (2019)",
  "Zeit",
  "Raritäten",
];
