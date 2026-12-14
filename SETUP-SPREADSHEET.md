# Koppeling met je nieuwe spreadsheet

1. Maak in Google Sheets een **nieuwe** spreadsheet (niet je oude) en kies *Bestand → Importeren → Uploaden* met `collectie-import.csv`. Kies "Nieuw blad maken" en noem het blad **Collectie**.
2. Open *Extensies → Apps Script*, plak de inhoud van `apps-script.gs` en sla op.
3. Kies *Implementeren → Nieuwe implementatie → Web-app*. Uitvoeren als: **Ik**. Toegang: **Iedereen**. Implementeer en autoriseer.
4. Kopieer de URL die op `/exec` eindigt.
5. De URL zit al versleuteld in de database (ontsleuteld met je wachtwoord). Alleen bij een nieuwe implementatie met een nieuwe URL moet de pagina opnieuw worden gebouwd.

Daarna komt elk album dat je met **＋ Gekocht** toevoegt (of wijzigt/verwijdert) automatisch in het blad terecht, op basis van reeks + nummer. Lukt het even niet, dan blijft het in de wachtrij staan.

Let op: iedereen met de URL kan rijen toevoegen. Deel hem dus niet.
