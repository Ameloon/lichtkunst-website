#!/usr/bin/env python3
"""Replace Germanized ASCII (ae/oe/ue/ss) with proper umlauts in known words only."""
import os
import re
import sys

REPLACEMENTS = [
    # Specific word pairs - order matters (longer first)
    ("Kuenstler*in", "Künstler*in"),
    ("Kuenstler*innen", "Künstler*innen"),
    ("Kuenstlern", "Künstlern"),
    ("Kuenstlerin", "Künstlerin"),
    ("Kuenstler", "Künstler"),
    ("kuenstler", "künstler"),
    ("Fuehrungen", "Führungen"),
    ("Fuehrung", "Führung"),
    ("fuehrung", "führung"),
    ("Regulaere", "Reguläre"),
    ("Regulaer", "Regulär"),
    ("regulaer", "regulär"),
    ("Haeufige", "Häufige"),
    ("haeufig", "häufig"),
    ("Moechtest", "Möchtest"),
    ("moechtest", "möchtest"),
    ("groesste", "größte"),
    ("Groesste", "Größte"),
    ("Eroeffnung", "Eröffnung"),
    ("moeglich", "möglich"),
    ("Moeglich", "Möglich"),
    ("gemaess", "gemäß"),
    ("waehrend", "während"),
    ("Waehrend", "Während"),
    ("Waehle", "Wähle"),
    ("waehle", "wähle"),
    ("waehlen", "wählen"),
    ("Zugaenge", "Zugänge"),
    ("Zugang", "Zugang"),  # no change, but keeping
    ("Fuer", "Für"),
    ("fuer", "für"),
    ("ueber", "über"),
    ("Ueber", "Über"),
    ("uebernommen", "übernommen"),
    ("Uebernommen", "Übernommen"),
    ("ueberpruef", "überprüf"),
    ("Gelaendes", "Geländes"),
    ("Gelaende", "Gelände"),
    ("Laerm", "Lärm"),
    ("laerm", "lärm"),
    ("Ohrstoepsel", "Ohrstöpsel"),
    ("Ausgaenge", "Ausgänge"),
    ("verguenstigt", "vergünstigt"),
    ("verguenstigter", "vergünstigter"),
    ("Getraenke", "Getränke"),
    ("Verguetung", "Vergütung"),
    ("gefaehrlich", "gefährlich"),
    ("gefaehrliche", "gefährliche"),
    ("ermoeglich", "ermöglich"),
    ("naechste", "nächste"),
    ("naechst", "nächst"),
    ("taeglich", "täglich"),
    ("Taeglich", "Täglich"),
    ("saemtliche", "sämtliche"),
    ("Saemtliche", "Sämtliche"),
    ("barrierefrei", "barrierefrei"),  # no umlaut needed
    ("Barrierefreiheit", "Barrierefreiheit"),  # no umlaut needed
    ("Barrierefre", "Barrierefre"),
    ("Schloesser", "Schlösser"),
    ("Schlossmauer", "Schlossmauer"),
    ("Veranstalter", "Veranstalter"),  # no umlaut
    ("Verguetung", "Vergütung"),
    ("Verguetungen", "Vergütungen"),
    ("Verhaeltnis", "Verhältnis"),
    ("Schlosshof", "Schlosshof"),  # no umlaut
    ("Kasematten", "Kasematten"),  # no umlaut
    ("Freiwillige", "Freiwillige"),  # no umlaut
    ("Bestellung", "Bestellung"),  # no umlaut
    ("Ausstellung", "Ausstellung"),  # no umlaut
    ("Abenkasse", "Abendkasse"),  # typo
    ("Abendkass", "Abendkass"),
    ("Einlasskontrolle", "Einlasskontrolle"),  # no umlaut
    ("Mauern", "Mauern"),  # no umlaut needed
    ("schoen", "schön"),
    ("Schoen", "Schön"),
    ("groessten", "größten"),
    ("groesseren", "größeren"),
    ("groesserer", "größerer"),
    ("groesser", "größer"),
    ("geoeffnet", "geöffnet"),
    ("Oeffnung", "Öffnung"),
    ("Raeume", "Räume"),
    ("Raeum", "Räum"),
    ("Laender", "Länder"),
    ("Haeuser", "Häuser"),
    ("Spaet", "Spät"),
    ("spaet", "spät"),
    ("zurueck", "zurück"),
    ("Zurueck", "Zurück"),
    ("gegenueber", "gegenüber"),
    ("Gegenueber", "Gegenüber"),
    ("natuerlich", "natürlich"),
    ("Natuerlich", "Natürlich"),
    ("tuer", "tür"),
    ("Tuer", "Tür"),
    ("Tueren", "Türen"),
    ("Stueck", "Stück"),
    ("stueck", "stück"),
    ("Pruefung", "Prüfung"),
    ("pruefen", "prüfen"),
    ("Pruefen", "Prüfen"),
    ("Buecher", "Bücher"),
    ("Erfuellen", "Erfüllen"),
    ("erfuellt", "erfüllt"),
    ("Auffuehrung", "Aufführung"),
    ("auffuehrung", "aufführung"),
    ("Aufbauzeit", "Aufbauzeit"),
    ("Aelter", "Älter"),
    ("aelter", "älter"),
    ("Aenderung", "Änderung"),
    ("aenderung", "änderung"),
    ("Aermeln", "Ärmeln"),
    ("aergerlich", "ärgerlich"),
    ("Aerger", "Ärger"),
    ("erklaert", "erklärt"),
    ("Erklaerung", "Erklärung"),
    ("fuehl", "fühl"),
    ("Fuehl", "Fühl"),
    ("fruehst", "frühst"),
    ("Fruehst", "Frühst"),
    ("Fruehs", "Frühs"),
    ("Frueh", "Früh"),
    ("frueh", "früh"),
    ("Kosten", "Kosten"),  # no change
    ("Flaechen", "Flächen"),
    ("flaeche", "fläche"),
    ("Flaeche", "Fläche"),
    ("Muehe", "Mühe"),
    ("muehe", "mühe"),
    ("Muelltrennung", "Mülltrennung"),
    ("Muell", "Müll"),
    ("Huellen", "Hüllen"),
    ("huelle", "hülle"),
    ("Buehne", "Bühne"),
    ("Buehnen", "Bühnen"),
    ("buehne", "bühne"),
    ("Straeucher", "Sträucher"),
    ("Straucher", "Sträucher"),
    ("Saal", "Saal"),  # no change
    ("Obervogtaisaal", "Obervogteisaal"),  # typo fix
    ("Obervogteisaal", "Obervogteisaal"),
    ("Brennzeiten", "Brennzeiten"),
    ("Grund", "Grund"),  # no change
    ("Unterstuetzung", "Unterstützung"),
    ("unterstuetzt", "unterstützt"),
    ("unterstuetzen", "unterstützen"),
    ("Praesent", "Präsent"),
    ("praesent", "präsent"),
    ("Anmeldung", "Anmeldung"),  # no change
    ("Untermalung", "Untermalung"),  # no change
    ("Installationen", "Installationen"),  # no change
    ("Interaktivitaet", "Interaktivität"),
    ("interaktivitaet", "interaktivität"),
    ("Qualitaet", "Qualität"),
    ("Aktivitaet", "Aktivität"),
    ("Aktivitaeten", "Aktivitäten"),
    ("Saelinger", "Sälinger"),
    ("Kuehler", "Kühler"),
    ("Kuehlbox", "Kühlbox"),
    ("Kuehlboxen", "Kühlboxen"),
    ("muessen", "müssen"),
    ("muesst", "müsst"),
    ("Muessen", "Müssen"),
    ("Muetze", "Mütze"),
    ("Benutzer", "Benutzer"),  # no change
    ("Lichtbildausweis", "Lichtbildausweis"),  # no change
    ("Sicherheitspersonal", "Sicherheitspersonal"),  # no change
    ("Muttizettel", "Muttizettel"),  # no change
    ("Untaeter", "Untäter"),
    ("Waffen", "Waffen"),  # no change
    ("Schluss", "Schluss"),  # no change
    ("einloesen", "einlösen"),
    ("loesen", "lösen"),
    ("oeffentlich", "öffentlich"),
    ("Oeffentlich", "Öffentlich"),
    ("Lieder", "Lieder"),  # no change
    ("Anfragen", "Anfragen"),  # no change
    ("Telefon", "Telefon"),  # no change
    ("Daten", "Daten"),  # no change
    ("Hausordnung", "Hausordnung"),  # no change
    ("Waldwegen", "Waldwegen"),  # no change
    ("ausserhalb", "außerhalb"),
    ("Ausserhalb", "Außerhalb"),
    ("strasse", "straße"),
    ("Strasse", "Straße"),
    ("Fussgaenger", "Fußgänger"),
    ("Fuss", "Fuß"),
    ("fussig", "füßig"),
    ("grosser", "großer"),
    ("grossen", "großen"),
    ("grosse", "große"),
    ("grossartig", "großartig"),
    ("gross", "groß"),
    ("Gross", "Groß"),
    ("heiss", "heiß"),
    ("Heiss", "Heiß"),
    ("weiss", "weiß"),
    ("Weiss", "Weiß"),
    ("muss", "muss"),  # keep - sharp s only in old spelling
    ("Muss", "Muss"),
    ("Feuchtigkeit", "Feuchtigkeit"),
    ("befoerdern", "befördern"),
    ("persoenlich", "persönlich"),
    ("Kuekchen", "Küchen"),
    ("Kuech", "Küch"),
    ("Doerfer", "Dörfer"),
    ("Schatten", "Schatten"),  # no change
    ("haben", "haben"),  # no change
    ("Parkplaetze", "Parkplätze"),
    ("parkplaetze", "parkplätze"),
    ("Freundlich", "Freundlich"),  # no change
    ("Flaesch", "Fläsch"),
    ("Glasbehaelter", "Glasbehälter"),
    ("Behaelter", "Behälter"),
    ("behaelter", "behälter"),
    ("Beschreibung", "Beschreibung"),  # no change
    ("Faellen", "Fällen"),
    ("Verlaenger", "Verlänger"),
    ("verlaenger", "verlänger"),
    ("Klaerung", "Klärung"),
    ("klaer", "klär"),
    ("Zusatz", "Zusatz"),  # no change
    ("Deutsch", "Deutsch"),  # no change
    ("Brennz", "Brennz"),
    ("Brenz", "Brenz"),  # city name, keep
    ("Regulaer", "Regulär"),
    ("vergnueg", "vergnüg"),
    ("Vergnueg", "Vergnüg"),
    ("Wuerstchen", "Würstchen"),
    ("Wuerd", "Würd"),
    ("wuerd", "würd"),
    ("Wuensch", "Wünsch"),
    ("wuensch", "wünsch"),
    ("Gluecklich", "Glücklich"),
    ("gluecklich", "glücklich"),
    ("Glueck", "Glück"),
    ("glueck", "glück"),
    ("Buerger", "Bürger"),
    ("buerger", "bürger"),
    ("Tuer", "Tür"),
    ("Foerder", "Förder"),
    ("foerder", "förder"),
    ("Oest", "Öst"),
    ("Maedchen", "Mädchen"),
    ("maedchen", "mädchen"),
    ("Waelder", "Wälder"),
    ("Koepfe", "Köpfe"),
    ("Hoer", "Hör"),
    ("hoer", "hör"),
    ("Soehne", "Söhne"),
    ("Koerper", "Körper"),
    ("koerper", "körper"),
    ("Moebel", "Möbel"),
    ("Loesung", "Lösung"),
    ("loesung", "lösung"),
    ("Stroemung", "Strömung"),
    ("stroemung", "strömung"),
    ("Kollektiv", "Kollektiv"),  # no change
    ("koennen", "können"),
    ("Koennen", "Können"),
    ("Moeglich", "Möglich"),
    ("Nebenan", "Nebenan"),  # no change
    ("Sae", "Sä"),  # aggressive
    ("Aera", "Ära"),
    ("Unterkunft", "Unterkunft"),  # no change
]

REPLACEMENTS += [
    ("Rueckblick", "Rückblick"),
    ("rueckblick", "rückblick"),
    ("Haengende", "Hängende"),
    ("haengende", "hängende"),
    ("Lichtsaeule", "Lichtsäule"),
    ("Gegenstaende", "Gegenstände"),
    ("gegenstaende", "gegenstände"),
    ("Verstoss", "Verstoß"),
    ("verstoss", "verstoß"),
    ("gueltiger", "gültiger"),
    ("gueltig", "gültig"),
    ("mitzufuehren", "mitzuführen"),
    ("ausgeuebt", "ausgeübt"),
    ("Sachbeschaedigung", "Sachbeschädigung"),
    ("Belaestigungen", "Belästigungen"),
    ("belaestigung", "belästigung"),
    ("Lautstaerken", "Lautstärken"),
    ("Lautstaerke", "Lautstärke"),
    ("Gehörschaeden", "Gehörschäden"),
    ("Gehoerschaeden", "Gehörschäden"),
    ("Gehoerschutz", "Gehörschutz"),
    ("Naehe", "Nähe"),
    ("naehe", "nähe"),
    ("geschuetzte", "geschützte"),
    ("geschuetzt", "geschützt"),
    ("Veranstaltungsgelaende", "Veranstaltungsgelände"),
    ("Notausgaenge", "Notausgänge"),
    ("Fundgegenstaende", "Fundgegenstände"),
    ("Maerz", "März"),
    ("Geschaeftsbedingungen", "Geschäftsbedingungen"),
    ("geschaeft", "geschäft"),
    ("Kuerze", "Kürze"),
    ("Unterstuetze", "Unterstütze"),
    ("unterstuetze", "unterstütze"),
    ("waere", "wäre"),
    ("Waere", "Wäre"),
    ("verrueckter", "verrückter"),
    ("verrueckt", "verrückt"),
    ("Verrueckt", "Verrückt"),
    ("Interaktivitaet", "Interaktivität"),
    ("Vorfaelle", "Vorfälle"),
    ("vorfaelle", "vorfälle"),
    ("verfaellt", "verfällt"),
    ("Gaeste", "Gäste"),
    ("gaeste", "gäste"),
    ("Staende", "Stände"),
    ("staende", "stände"),
    ("Gelaende", "Gelände"),
    ("gelaende", "gelände"),
    ("Unterstuetzung", "Unterstützung"),
    ("unterstuetzung", "unterstützung"),
    ("auszuueben", "auszuüben"),
    ("Beruehrung", "Berührung"),
    ("beruehr", "berühr"),
    ("uebermaessig", "übermäßig"),
    ("maessig", "mäßig"),
    ("ordentlich", "ordentlich"),
    ("ordnungsgemaess", "ordnungsgemäß"),
    ("gemaess", "gemäß"),
    ("beruecksicht", "berücksicht"),
    ("Beruecksicht", "Berücksicht"),
    ("ungefaehr", "ungefähr"),
    ("gefaehrd", "gefährd"),
    ("Zaune", "Zäune"),
    ("Zaun", "Zaun"),  # no change
    ("Saetze", "Sätze"),
    ("Satze", "Sätze"),
    ("Faelle", "Fälle"),
    ("Falle", "Falle"),  # no change when alone
    ("Staedte", "Städte"),
    ("Stadt", "Stadt"),  # no change
    ("Haus", "Haus"),  # no change
    ("Haende", "Hände"),
    ("Baeume", "Bäume"),
    ("zutraeglich", "zuträglich"),
    ("Traeger", "Träger"),
    ("traeger", "träger"),
    ("Paesse", "Pässe"),
    ("Paess", "Päss"),
    ("tickets", "tickets"),  # no change
    ("hauptsaechlich", "hauptsächlich"),
    ("gemuetlich", "gemütlich"),
    ("Schluss", "Schluss"),  # no change
    ("anhaengig", "anhängig"),
    ("Anhaenger", "Anhänger"),
]

# Filter out no-change mappings to speed up
REPLACEMENTS = [(a, b) for a, b in REPLACEMENTS if a != b]

# Dedupe while preserving order
seen = set()
uniq = []
for a, b in REPLACEMENTS:
    if a not in seen:
        uniq.append((a, b))
        seen.add(a)
REPLACEMENTS = uniq

def process_file(path):
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()
    original = content
    for a, b in REPLACEMENTS:
        content = content.replace(a, b)
    if content != original:
        with open(path, "w", encoding="utf-8") as f:
            f.write(content)
        return True
    return False

if __name__ == "__main__":
    roots = ["src"]
    changed = []
    for root in roots:
        for dirpath, _, files in os.walk(root):
            for fn in files:
                if fn.endswith((".tsx", ".ts", ".md")):
                    p = os.path.join(dirpath, fn)
                    if process_file(p):
                        changed.append(p)
    print(f"Changed {len(changed)} files:")
    for c in changed:
        print(f"  {c}")
