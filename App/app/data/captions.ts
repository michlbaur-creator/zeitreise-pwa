export type CaptionCue = { at: number; text: string };

// Relative Lesemarken für die neuen Aufnahmen; keine wortgenaue Ausrichtung.
export const captionTracks: Record<number, readonly CaptionCue[]> = {
  1: [
    { at: 0, text: "Tadaa! Du landest auf der jungen Erde. Was ist das? Der Boden glüht, Vulkane husten Asche, und aus allen Ritzen dampft es." },
    { at: 0.458333, text: "Meer? Wald? Kiosk? Fehlanzeige. Hier gibt es nur Feuer, Gestein und eine ziemlich ungemütliche Atmosphäre. Kaum zu glauben:" },
    { at: 0.833333, text: "Aus diesem chaotischen Glutball wird einmal dein Zuhause." },
  ],
  2: [
    { at: 0, text: "Aber zum Glück hat selbst ein Glutball irgendwann genug vom Dauerkochen. Die Erde kühlt ab, Wasserdampf sammelt sich in dicken, dicken Wolken – und dann öffnet der Himmel sämtliche Schleusen." },
    { at: 0.625, text: "Es regnet immer wieder, immer wieder über einen gewaltigen Zeitraum. Auf heißem Stein zischt das Wasser sofort los." },
  ],
  3: [
    { at: 0, text: "Jetzt wird es richtig nass. Der Regen findet jede Mulde. Aus Pfützen werden Seen, aus Seen Meere und schließlich riesige Ozeane." },
    { at: 0.362069, text: "Noch kein Fisch, kein Seetang, nicht einmal eine freche Qualle. Trotzdem: Das ist ein Volltreffer. Stoffe können sich darin lösen, begegnen und später miteinander reagieren." },
    { at: 0.793103, text: "Die Bühne ist bereitet. Jetzt fehlt nur noch eine Kleinigkeit: das Leben." },
  ],
  4: [
    { at: 0, text: "Willkommen in der berühmten Ursuppe. Klingt nach Mittagessen, schmeckt aber vermutlich nicht ganz so gut. Im warmen Wasser treiben Mineralstoffe und einfache Moleküle." },
    { at: 0.410714, text: "Blitze, Vulkanwärme und Sonnenlicht liefern Energie für immer neue Verbindungen. Eine fertige Zelle springt dabei nicht plötzlich aus dem Topf." },
    { at: 0.767857, text: "Wie Chemie tatsächlich zu Leben wurde, bleibt eines der spannendsten Rätsel der Forschung." },
  ],
  5: [
    { at: 0, text: "Und jetzt musst du sehr, sehr klein denken. Zwischen Mineralien bilden sich winzige Bläschen mit membranähnlichen Hüllen – sozusagen Einzimmerwohnungen für chemische Reaktionen." },
    { at: 0.365079, text: "Darin können Stoffe zusammenbleiben, obwohl draußen das übliche Urmeerchaos tobt. Wie daraus die erste echte Zelle entstand, wissen wir leider nicht so ganz genau." },
    { at: 0.746032, text: "Aber wir wissen: Irgendwann konnte sich etwas erhalten und vermehren. Glückwunsch, liebe Erde! Du hast Leben!" },
  ],
  6: [
    { at: 0, text: "Die erste Zelle ist kaum da, schon entdeckt sie den ältesten Wachstumstrick der Welt: Teilen, vermehren. Aus einer werden zwei, aus zwei vier und so weiter und so weiter – und niemand muss dafür" },
    { at: 0.539683, text: "einen Bauantrag stellen. Manche Zellen kleben an Felsen, andere treiben durchs Wasser. Noch ist alles mikroskopisch klein, aber das Leben hat offenbar nicht vor, eine seltene Erscheinung zu bleiben." },
  ],
  7: [
    { at: 0, text: "Die unscheinbaren Teppiche, die du hier siehst, sind echte Erfinder: Cyanobakterien. Sie nutzen Licht, Wasser und Kohlendioxid, bauen daraus energiereiche Stoffe und geben Sauerstoff ab." },
    { at: 0.423729, text: "Anfangs Bläschen für Bläschen. Für dich und für uns ist Sauerstoff eine Selbstverständlichkeit. Damals ist er eine völlig neue Zutat im planetarischen Kochstudio." },
    { at: 0.813559, text: "Und wie bei neuen Zutaten üblich, verträgt sie längst nicht jeder." },
  ],
  8: [
    { at: 0, text: "Der neu gebackene Sauerstoff hat jetzt erst einmal alle Hände voll zu tun. Im Meer reagiert er mit gelöstem Eisen und anderen Stoffen." },
    { at: 0.353846, text: "Erst viel, viel später sammelt er sich in der Luft. Für viele damalige Mikroben ist er das pure Gift. Viele sterben." },
    { at: 0.676923, text: "Andere lernen, mit ihm besonders viel Energie zu gewinnen. Die Erde wechselt ihre Atmosphäre – ohne Rücksicht auf die bisherigen Mieter." },
  ],
  9: [
    { at: 0, text: "Und jetzt passiert etwas völlig Verrücktes. Eine größere Zelle nimmt ein Bakterium auf und verdaut es ausnahmsweise nicht." },
    { at: 0.26087, text: "Das Bakterium liefert reichlich Energie, die große Zelle bietet Schutz und Verpflegung. Also bleiben sie zusammen." },
    { at: 0.492754, text: "Aus den Nachfahren der kleinen Mitbewohner werden später die Mitochondrien – die Kraftwerke auch deiner Zellen." },
    { at: 0.724638, text: "Die haben wir immer noch in uns. Denn diese Zweck-WG läuft tatsächlich bis heute. Und zwar: Sie läuft super." },
  ],
  10: [
    { at: 0, text: "Mit dieser neuen Energie werden Zellen zu kleinen Wunderpaketen. Manche jagen, andere betreiben Fotosynthese, wieder andere bauen ganze Kolonien." },
    { at: 0.311475, text: "Einen Chef oder Bauplan gibt es nicht. Zufällige erbliche Veränderungen liefern Varianten. Ganz wichtig: Die natürliche Auslese sortiert das Ganze." },
    { at: 0.639344, text: "Das dauert viele, viele Generationen. Aber Evolution hat eben keinen Feierabend. So füllt sich das Meer mit immer neuen Formen und Fähigkeiten." },
  ],
  11: [
    { at: 0, text: "Und bei der nächsten Teilung sagen manche Zellen anscheinend: „Ach, bleibt doch noch.“ Sie hängen tatsächlich zusammen, tauschen Signale aus und verteilen Aufgaben." },
    { at: 0.418182, text: "Eine Zelle kümmert sich ums Bewegen, eine andere um Nahrung oder Schutz. Plötzlich muss nicht mehr jede Zelle alles alleine schaffen." },
    { at: 0.8, text: "So entstehen Vielzeller. Teamarbeit, lange bevor irgendjemand das erste Sitzungsprotokoll erfand." },
  ],
  12: [
    { at: 0, text: "Schau dir das Bild an. Wenn du jetzt ins Meer tauchst, wirkt es wie eine Ausstellung sehr weicher Sofakissen. Manche Wesen sehen aus wie Blätter, andere wie Matten oder gerippte Scheiben." },
    { at: 0.5, text: "Augen, Beine und Zähne? Noch nicht im Sortiment. Einige sind wahrscheinlich Tiere, andere geben Forschenden bis heute Rätsel auf." },
    { at: 0.806452, text: "Willkommen in der Ediacara-Welt – fremdartig, weich und bis heute ziemlich rätselhaft." },
  ],
  13: [
    { at: 0, text: "Und jetzt wird das Meer zur großen Erfinderwerkstatt. In geologisch relativ kurzer Zeit erscheinen viele neue Körperformen." },
    { at: 0.274194, text: "Es gibt plötzlich so etwas wie Augen, Panzer, Greifarme und harte Schalen. Wer fressen will, muss Beute finden." },
    { at: 0.564516, text: "Wer nicht gefressen werden will, braucht wirksamen Schutz. Dieses evolutionäre Wettrüsten heißt Kambrische Explosion." },
    { at: 0.790323, text: "Keine Sorge, es knallt nichts – aber es ging einfach alles verdammt schnell." },
  ],
  14: [
    { at: 0, text: "Und irgendwann schaut sich eine kleine Pflanze das Festland an und denkt sich: „Puh, sieht eigentlich ganz gemütlich aus.“ Ganz schön mutig, denn hier oben gibt es weder Bademeister noch Nachschub" },
    { at: 0.484375, text: "aus dem Meer. Aber der Plan geht auf: Immer mehr Pflanzen ziehen an Land und machen aus grauen Felsen langsam eine grüne Welt." },
    { at: 0.84375, text: "Ganz nebenbei bereiten sie das größte Buffet der Erdgeschichte vor." },
  ],
  15: [
    { at: 0, text: "Und wo es etwas zu futtern gibt, da dauert es bekanntlich nicht lange. Kaum haben die Pflanzen das Land begrünt, stehen auch schon die ersten Gäste vor der Tür." },
    { at: 0.491525, text: "Zugegeben, besonders elegant sieht das jetzt noch nicht aus. Eher so wie: „Laufen? Muss ich das erst üben?“ Aber genau mit diesen wackeligen allerersten Schritten beginnt eine völlig neue Erfolgsgeschichte." },
  ],
  16: [
    { at: 0, text: "Okay, aber jetzt wird es richtig spannend. Dieser Fisch hat offenbar eine ziemlich verrückte Idee. Er möchte das Wasser verlassen." },
    { at: 0.266667, text: "Stell dir vor, deine Vorfahren hätten ihr ganzes Leben im Meer verbracht und plötzlich kommt einer auf die Idee:" },
    { at: 0.52, text: "„Da drüben auf dem Land schaue ich mich mal um.“ Verrückt? Vielleicht. Aber genau solche mutigen Experimente haben die Evolution vorangebracht." },
    { at: 0.8, text: "Aus solchen Pionieren entwickeln sich später Amphibien, Reptilien, Dinosaurier, Säugetiere und irgendwann sogar wir Menschen." },
  ],
  17: [
    { at: 0, text: "Und der erste Ausflug an Land hat offenbar richtig Spaß gemacht. Jetzt wollen manche Tiere gleich ganz umziehen." },
    { at: 0.327273, text: "Die Amphibien sind schon ziemlich mutig. Für das Kinderzimmer brauchen sie aber immer noch Wasser. Die Reptilien lösen das Problem ziemlich clever." },
    { at: 0.727273, text: "Sie bringen ihr eigenes Kinderzimmer einfach mit: das Ei! Nicht schlecht, Natur. Wirklich nicht schlecht!" },
  ],
  18: [
    { at: 0, text: "Tada! Jetzt betreten die absoluten Superstars der Urzeit die Bühne. Willkommen im Zeitalter der Giganten. Hier läuft nun alles herum:" },
    { at: 0.289855, text: "von winzigen Jägern bis zu Pflanzenfressern, die locker aus dem dritten Stock die Dachrinne putzen könnten. Alles Mögliche ist vertreten." },
    { at: 0.57971, text: "Und weißt du was? Die Dinosaurier bleiben nicht ein paar Jahre, nicht ein paar Millionen Jahre, sondern fast 170 Millionen Jahre." },
    { at: 0.884058, text: "Dagegen ist die Menschheit gerade erst mal eingezogen." },
  ],
  19: [
    { at: 0, text: "Es ist ein ganz gewöhnlicher Morgen. Keines dieser Tiere ahnt, dass sich heute alles – aber auch wirklich alles – verändern wird." },
    { at: 0.26506, text: "Hoch oben am Himmel erscheint ein winziger Lichtpunkt. Zunächst wirkt er harmlos, doch dieser Brocken ist mehrere Kilometer groß." },
    { at: 0.493976, text: "Er rast schneller und schneller auf die Erde zu – schneller als eine Gewehrkugel fliegt. Wenige Minuten später schlägt er im Gebiet des heutigen Mexiko ein." },
    { at: 0.807229, text: "In diesem Moment endet das Zeitalter der Dinosaurier. Gleichzeitig beginnt ein völlig neues Kapitel der Erdgeschichte." },
  ],
  20: [
    { at: 0, text: "Nach der Katastrophe wirkt die Erde gähnend leer. Aber nicht ganz leer. Denn wenn du genau hinguckst, dann siehst du irgendwo ein kleines Tierchen." },
    { at: 0.413793, text: "Es ist ein Säugetier. Denn jetzt kommt die Stunde der Säugetiere. Ganz klein, ganz unscheinbar. Während die Dinos Millionen Jahre die Erde beherrschten, führten sie eher ein Schattendasein." },
    { at: 0.896552, text: "Aber jetzt beginnt ihre große Zeit." },
  ],
  21: [
    { at: 0, text: "Diese Säugetiere sind zunächst winzig und unscheinbar, aber sie stehen vor einer riesengroßen Zukunft. Manche Säuger leben später in Bäumen, andere im Wasser oder in offenen Landschaften." },
    { at: 0.465517, text: "Sie sind extrem anpassungsfähig. Und unter ihren fernen Nachkommen entsteht schließlich eine Art, die Werkzeuge baut, Feuer nutzt und Fragen über ihre eigene Geschichte stellt." },
    { at: 0.896552, text: "Kommt dir das irgendwie bekannt vor?" },
  ],
  22: [
    { at: 0, text: "Viereinhalb Milliarden Jahre. Kaum vorstellbar, oder? Aus glühendem Gestein wurden Ozeane. Aus winzigen Zellen entstand die unglaubliche Vielfalt des Lebens." },
    { at: 0.227273, text: "Dinosaurier kamen und gingen, Säugetiere übernahmen die Bühne. Und irgendwann erschien ein Wesen, das begann, Fragen zu stellen:" },
    { at: 0.431818, text: "Warum gibt es Berge? Warum singen Vögel? Warum blühen Blumen? Warum bin ich überhaupt hier? Vielleicht ist genau das die erstaunlichste Entwicklung der ganzen Erdgeschichte:" },
    { at: 0.715909, text: "dass die Natur ein Lebewesen hervorgebracht hat, das neugierig genug ist, ihre Geschichte zu entdecken. Und genau diese Reise beginnt für uns jetzt erst richtig." },
  ],
};
