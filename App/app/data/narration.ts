export const narrationVoice = {
  provider: "OpenAI",
  model: "gpt-4o-mini-tts",
  voice: "cedar",
  displayName: "Cedar",
  character: "Männlich · warm und natürlich",
  language: "Deutsch",
  disclosure: "KI-generierte Stimme",
  direction:
    "Warm, klar und natürlich. Neugierig, freundlich und leicht humorvoll, niemals belehrend. Direkte Du-Ansprache, ruhiges mittleres Tempo, deutliche Aussprache und kurze natürliche Pausen.",
} as const;

export const michaNarrationVoice = {
  provider: "Fish Audio",
  model: "s3-pro-free",
  voice: "micha",
  displayName: "Micha",
  displayLabel: "Micha",
  character: "Persönlich · warm und natürlich",
  language: "Deutsch",
  disclosure: "KI-generiert mit Michas eigener geklonter Stimme",
  direction:
    "Natürlich, freundlich und humorvoll. Direkte Du-Ansprache mit persönlichen Betonungen und Sprechpausen.",
} as const;

export function narrationVoiceForScene(sceneId: number) {
  void sceneId;
  return michaNarrationVoice;
}

export const narrationTracks: Record<number, string> = {
  1: "/assets/fish-micha-v1/E01_S01.mp3",
  2: "/assets/fish-micha-v1/E01_S02.mp3",
  3: "/assets/fish-micha-v1/E01_S03.mp3",
  4: "/assets/fish-micha-v1/E01_S04.mp3",
  5: "/assets/fish-micha-v1/E01_S05.mp3",
  6: "/assets/fish-micha-v1/E01_S06.mp3",
  7: "/assets/fish-micha-v1/E01_S07.mp3",
  8: "/assets/fish-micha-v1/E01_S08.mp3",
  9: "/assets/fish-micha-v1/E01_S09.mp3",
  10: "/assets/fish-micha-v1/E01_S10.mp3",
  11: "/assets/fish-micha-v1/E01_S11.mp3",
  12: "/assets/fish-micha-v1/E01_S12.mp3",
  13: "/assets/fish-micha-v1/E01_S13.mp3",
  14: "/assets/fish-micha-v1/E01_S14.mp3",
  15: "/assets/fish-micha-v1/E01_S15.mp3",
  16: "/assets/fish-micha-v1/E01_S16.mp3",
  17: "/assets/fish-micha-v1/E01_S17.mp3",
  18: "/assets/fish-micha-v1/E01_S18.mp3",
  19: "/assets/fish-micha-v1/E01_S19.mp3",
  20: "/assets/fish-micha-v1/E01_S20.mp3",
  21: "/assets/fish-micha-v1/E01_S21.mp3",
  22: "/assets/fish-micha-v1/E01_S22.mp3",
};

export const humanNarrationSamples = {
  micha: "/assets/episode1/scene14/sprecher-micha-test-v1.m4a",
  rosi: "/assets/episode1/scene14/sprecher-rosi-test-v1.m4a",
} as const;
