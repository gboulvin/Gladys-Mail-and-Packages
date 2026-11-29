# Mail and Packages (Post und Pakete)

Mail and Packages liest die Versandbenachrichtigungen, die in Ihrem Postfach
eingehen, und teilt Gladys mit, welche Pakete unterwegs sind, heute ankommen,
auf Abholung warten, zugestellt wurden oder feststecken. Die Integration
versteht 36 Versanddienste und Marktplätze (DHL, Deutsche Post, Hermes, DPD,
GLS, UPS, FedEx, Amazon, Österreichische Post, Swiss Post, PostNL…) auf
Deutsch, Englisch, Französisch, Spanisch, Italienisch, Niederländisch und
Polnisch. Mit USPS Informed Delivery zählt sie außerdem die für den Tag
angekündigten Briefe.

Sie ist von der Home-Assistant-Integration
[Mail and Packages](https://github.com/moralmunky/Home-Assistant-Mail-And-Packages)
inspiriert.

## Datenschutz

- Das Postfach wird per IMAP **nur lesend** geöffnet: nichts wird verschoben,
  markiert, als gelesen gesetzt oder gelöscht.
- Nur die E-Mails der aktivierten Versanddienste werden heruntergeladen; alle
  anderen werden nur anhand von Absender und Betreff gesehen und nie
  gespeichert.
- Nichts verlässt Ihr Gladys: kein Drittanbieter, keine Tracking-API.
- Die Integration speichert eine kleine Datei (`/data/state.json`): die
  Kennungen der Benachrichtigungen, die Ihren Szenen bereits gemeldet wurden,
  damit ein Neustart sie nie doppelt auslöst. Kein E-Mail-Inhalt, kein
  Passwort.

## Einrichtung

1. Öffnen Sie den Tab **Konfiguration** der Integration.
2. Tragen Sie **IMAP-Server**, **Port** und **Sicherheit** Ihres Anbieters ein
   (siehe Tabelle unten), dann Ihren **Benutzernamen** (meist Ihre
   E-Mail-Adresse) und Ihr **Passwort**.
3. Wählen Sie die zu prüfenden **Ordner**: standardmäßig `INBOX`. Mehrere
   Ordner durch Kommas trennen, z. B. `INBOX, Einkäufe`. Gmail-Labels sind
   ebenfalls Ordner.
4. Deaktivieren Sie bei Bedarf die **Versanddienste**, die Sie nie nutzen.
   Shops oder lokale Versanddienste, die in der Liste fehlen, tragen Sie unter
   **Andere Absender** ein, als Adressen (`bestellung@shop.example`) oder
   Domains (`shop.example`).
5. Speichern Sie und klicken Sie auf **Verbindung testen**: Die Meldung unter
   der Schaltfläche zeigt, wie viele E-Mails des Zeitraums lesbar sind.
   **Postfach jetzt prüfen** liest es sofort, ohne auf die nächste Prüfung
   zu warten.
6. Öffnen Sie den Tab **Erkennung** und fügen Sie die gewünschten Geräte
   hinzu.

### Servereinstellungen je Anbieter

| Anbieter          | IMAP-Server              | Port | Sicherheit | Passwort                                                                                  |
| ----------------- | ------------------------ | ---- | ---------- | ----------------------------------------------------------------------------------------- |
| Gmail             | `imap.gmail.com`         | 993  | TLS        | [App-Passwort](https://support.google.com/accounts/answer/185833)                         |
| iCloud            | `imap.mail.me.com`       | 993  | TLS        | [App-Passwort](https://support.apple.com/de-de/102654)                                    |
| Yahoo             | `imap.mail.yahoo.com`    | 993  | TLS        | App-Passwort (Kontosicherheit)                                                            |
| Outlook / Hotmail | —                        | —    | —          | Microsoft akzeptiert keine Passwörter mehr per IMAP: an ein anderes Postfach weiterleiten |
| GMX               | `imap.gmx.net`           | 993  | TLS        | IMAP in den GMX-Einstellungen aktivieren                                                  |
| WEB.DE            | `imap.web.de`            | 993  | TLS        | IMAP in den WEB.DE-Einstellungen aktivieren                                               |
| T-Online          | `secureimap.t-online.de` | 993  | TLS        | E-Mail-Passwort (nicht das Kundencenter-Passwort)                                         |
| Eigener Server    | sein Name oder seine IP  | 993  | TLS        | **Selbstsigniertes Zertifikat akzeptieren** nur für ein selbst erstelltes Zertifikat      |

**Tipp – ein eigenes Postfach.** Sie müssen Gladys keinen Zugriff auf Ihr
Hauptpostfach geben: Legen Sie ein kostenloses Postfach nur für Gladys an und
richten Sie in Ihrem Hauptpostfach eine Weiterleitungsregel für die E-Mails
Ihrer Versanddienste ein. Die meisten Weiterleitungsregeln behalten den
ursprünglichen Absender („Umleiten“ in manchen Webmailern); falls nicht,
tragen Sie Ihre eigene Adresse unter **Andere Absender** ein.

### Erweiterte Einstellungen

- **Prüfintervall**: Das Postfach wird standardmäßig alle 5 Minuten gelesen.
- **Tage an E-Mails lesen**: Ein Paket wird verfolgt, solange seine E-Mails
  jünger sind (standardmäßig 10 Tage). Wer die E-Mails eines Pakets
  archiviert oder löscht, entfernt es bei der nächsten Prüfung aus den
  Zählern.
- **Sprache der Gerätenamen**: die Namen, die Gladys den Geräten beim
  Anlegen gibt. Sie können sie danach umbenennen.
- **Zeitzone**: legt fest, wann „heute“ beginnt. Leer: die Zeitzone des
  Gladys-Servers.

## Geräte

- **Post und Pakete** – die Zusammenfassung aller Versanddienste:
  - _Unterwegs_: jedes Paket, das noch unterwegs ist;
  - _Kommt heute_: Pakete, die heute als „in Zustellung“ angekündigt sind;
  - _Heute zugestellt_;
  - _Abholbereit_: Pakete in einer Packstation, einem Paketshop oder einer
    Filiale;
  - _Zustellprobleme_: Verspätungen, verpasste Zustellversuche,
    Rücksendungen;
  - _Heute erwartete Post_: die von USPS Informed Delivery angekündigten
    Briefe;
  - _Letzte Aktualisierung_: das letzte Paketereignis, als Text.
- **Pakete – _Versanddienst_** – dieselben fünf Zähler für einen
  Versanddienst.

Die Zähler werden bei jeder Prüfung aus dem Postfach neu berechnet: Eine
zweite Prüfung zählt dasselbe Paket nie doppelt.

## Szenen

### Auslöser

Im Szenen-Editor, Kategorie **Integrationen**:

| Auslöser                 | Wann                                                   |
| ------------------------ | ------------------------------------------------------ |
| Paket versandt           | eine Versandbestätigung geht ein                       |
| Paket in Zustellung      | ein Versanddienst kündigt eine Zustellung für heute an |
| Paket abholbereit        | ein Paket wartet in einer Packstation oder Filiale     |
| Paket zugestellt         | ein Versanddienst bestätigt eine Zustellung            |
| Zustellproblem           | Verspätung, verpasster Zustellversuch, Rücksendung     |
| Heute Briefpost erwartet | die Übersicht von USPS Informed Delivery geht ein      |

Jeder Paket-Auslöser lässt sich auf einen oder mehrere Versanddienste
filtern und stellt den folgenden Aktionen bereit:
`{{triggerEvent.data.carrier_name}}`, `{{triggerEvent.data.tracking}}`,
`{{triggerEvent.data.tracking_url}}`, `{{triggerEvent.data.pickup_code}}` und
`{{triggerEvent.data.subject}}`. Jeder Schritt eines Pakets löst genau einmal
aus, auch über Neustarts hinweg; die E-Mails, die bei der Installation schon
im Postfach liegen, lösen nichts aus.

Beispiel: _Paket abholbereit_ → die Nachricht „Dein
{{triggerEvent.data.carrier_name}}-Paket wartet, Code
{{triggerEvent.data.pickup_code}}“ senden.

### Aktionen

- **Postfach nach Paketen prüfen** – liest das Postfach jetzt und gibt die
  Zähler zurück.
- **Paketzähler abrufen** – sofort: die Zähler der letzten Prüfung.

Beide können einen Versanddienst gezielt abfragen und geben
`arriving_today`, `in_transit`, `pickup`, `delivered`, `exception`, `mail`,
`expected_today` (wahr, wenn heute ein Paket kommt oder auf Abholung wartet)
und `summary` zurück, einen versandfertigen Satz in der Sprache der
Konfiguration („Pakete: 2 kommt/kommen heute, 1 abholbereit.“). Beispiel:
jeden Morgen um 8 Uhr _Paketzähler abrufen_, dann „Nur fortfahren, wenn“
`expected_today` wahr ist, dann die `summary` an die Familie senden.

## Dashboard-Widgets

- **Pakete heute** – die Zähler als Kacheln, der Postfachstatus, die Uhrzeit
  der letzten Prüfung und eine Schaltfläche **Jetzt prüfen**.
- **Sendungsverfolgung** – die Pakete unterwegs und die heutigen
  Zustellungen, mit Sendungsnummer, Abholcode und Link zur
  Verfolgungsseite des Versanddienstes.

Beide zeigen alle Versanddienste oder nur einen (Widget-Einstellungen).

## Fehlerbehebung

- **„Der Mailserver hat Benutzername oder Passwort abgelehnt“**: Gmail,
  iCloud und Yahoo verlangen ein App-Passwort, und dafür muss die
  Zwei-Faktor-Authentifizierung aktiviert sein.
- **„Der Ordner … existiert nicht“**: Ordnernamen unterscheiden Groß- und
  Kleinschreibung; der Gmail-Ordner „Alle Nachrichten“ heißt
  `[Gmail]/Alle Nachrichten`.
- **Ein Paket wird nicht erkannt**: Prüfen Sie, ob sein Versanddienst
  aktiviert ist und ob die E-Mail in einem geprüften Ordner liegt und jünger
  als der gelesene Zeitraum ist. Versanddienste ändern ihre Formulierungen
  von Zeit zu Zeit: Eröffnen Sie ein Ticket auf
  [GitHub](https://github.com/gboulvin/Gladys-Mail-and-Packages/issues) mit
  der Absenderadresse und dem Betreff der E-Mail (entfernen Sie Ihre
  persönlichen Daten).
- **Logs**: Öffnen Sie in Gladys die Seite **Supervision** der Integration.
  Setzen Sie die Variable `LOG_LEVEL` auf `debug` für mehr Details; das
  Passwort wird nie protokolliert.
