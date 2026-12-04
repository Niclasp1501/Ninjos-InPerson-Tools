# Ninjo's In-Person Tools

Foundry VTT for groups who play in the same room: the map stays on the TV, tablets show the
character sheet, and a second screen can show something of its own.

*(Scroll down for the German version / Weiter unten auf Deutsch)*

---

## 🇬🇧 English

If you play Foundry around a real table, you know the picture: the map is already up on the TV,
your players really only need their character sheets on their laptops and tablets, and yet every
single device downloads the same huge battlemap on every scene change. The Wi-Fi groans, the
batteries drain, and the tablet ends up showing a tiny corner of the map anyway.

In-Person Tools are built for exactly these games. They make sure every device only gets what it
actually needs, and they let two screens in the room show two different things. Every part works
on its own, so you only switch on what you need.

![The setup window: every feature is switched on separately, premium add-ons below](docs/images/features.png)

![The In-Person window with the displays and the players, each listed by their character](docs/images/panel.png)

### The map stays on the TV

Map blocking stops the background map of a scene from being downloaded to your players' devices
at all. Everything else arrives as usual: tokens, tiles, effects, portraits and handouts. The
canvas stays fully usable too, so your players can still move their token, target and measure.
The only thing missing is the map itself, which stays black.

I measured what this saves on a real server, with one player and a single click on "Preload
Scene":

| | Blocking off | Blocking on |
| --- | --- | --- |
| Transferred | **58.86 MB** | **0.00 MB** |
| Files | 71 | 0 |

With six players, that is roughly 500 MB that no longer has to cross your Wi-Fi on every scene
change.

Press `Shift+T` to open the controls. That is where you choose which players the blocking applies
to, and where **Measure** tells you how much a scene would cost each device without it. To find
out, the module only asks the server for the file sizes, which is a few hundred bytes even for a
35 MB map.

One detail Foundry's own "Disable Game Canvas" setting does not cover: it only prevents drawing,
not preloading. When you click "Preload Scene", every device still pulls the full scene, even one
without a canvas. Map blocking closes exactly that gap.

Music and ambient sound can be blocked the same way. That setting is off by default, because it
does not get along with *Monk's Sound Enhancements*.

### Two screens, two jobs

If you have a second screen next to the TV with the map, it can show something else entirely: the
tavern you are sitting in, the villain's portrait, or a mood scene while the fight goes on next
door. Set up two accounts in the module settings. The **battlemap display** follows every scene
you activate, as usual. The **scene display** can be pinned to a scene, and then it stays there
whatever else you do.

Right-click a scene to send it to the scene display, or hold Shift or Ctrl for the quick way. A
gold icon in the navigation bar always shows what is running there, and after a reload the display
returns to its own scene.

**Companion scenes** make it really comfortable. Decide once which scenes the scene display should
show with a particular battlemap, and from then on it switches to the first of them by itself
whenever you activate that map. The others, say the upper floor of a tower or the same square at
night, are one click away: a small bar docked at the edge of your screen lights up when you hover
over it and shows the companions of the active map, and a click sends one to the display. You set them up in the scene configuration, on the "At the
table" tab. For every map without a companion of its own, you can set a default.
The same tab lets the companions of a map take turns on the display after a time you choose,
with any of them left out: the full intro stays a companion you send by hand, while the
pictures change by themselves.

**Maps with several levels** (a ground floor, a roof, a cellar) are handled for you too. Foundry on
its own lets the battlemap display follow every single character that changes level, so one scout
climbing a roof takes the whole television with him. Here the display shows the level of the
character whose turn it is in combat, otherwise the level of the player character you last selected,
and until you select one, the level where most of the party stands. The layers button among the token tools on the left, or Shift+O,
opens the controls to switch to Foundry's own behaviour or to pick a level by hand for the moment;
selecting a player character returns to automatic. Roofs open over the player characters on the display just as they do at your
desk, and the same window tells you if the display is missing permission to see through someone's
eyes.

Both displays are automatically exempt from map blocking, by the way. A black TV is the last
thing you want on game night.

If your second screen is an OLED, **burn-in protection** helps. When nobody has done anything for
a while, a black cover with a slowly drifting dot settles over the picture. Black pixels on an
OLED are genuinely off and do not wear. As soon as someone moves again, the scene is right back.
Instead of the cover, the display can wander through a folder of other scenes during the quiet
time, and the drifting dot can be an image of your own.

**Foundry's interface on the displays** is up to you. For each display you choose which of
Foundry's bars disappear: scene controls, player list, scene navigation, macro bar, sidebar, chat
pop-ups, camera views and the overlays of other modules. Pictures and journals you show appear
large and without a window frame, and they can close by themselves after a time you set. A
button in the companion bar closes whatever is shown on both displays at once. If you already
manage your displays with another module such as *Monk's Common Display*, In-Person leaves them
alone and the setup window tells you so.

![Choosing per display which parts of Foundry's interface disappear](docs/images/display-interface.png)

### Portrait maps across a wide screen

Plenty of maps are drawn in portrait, but your TV is wide. Set a rotation of 90, 180 or 270
degrees in the scene configuration and the map fills the screen. The rotation belongs to the
scene, so it applies to everyone. Mouse clicks, token menus, ruler labels and chat bubbles still
land exactly where they belong, and the text stays upright and readable.

### Bring just the people you need

Out of the box, Foundry only knows "pull all players here". That drags the displays along too and
yanks players out of their character sheets while they were just reading up on a spell. Right-
click a scene and choose **Bring players here** to pick who comes along instead. Next to every
name you see where that person is right now. The scene display is left where it is, and Foundry's
own "pull everyone" leaves a pinned scene display alone as well.

### The tablet belongs to the character sheet

The **sheet view** is made for your players' tablets and is still marked as beta. Pick the
accounts, and on those devices Foundry's interface disappears. What remains is the character
sheet across the whole screen and a small menu bar with everything a player needs during the
evening: their characters, the chat, the journal, the trade table, and the buttons of other
modules such as FANG and the DnD Reference Sheet. Text size, volume and fullscreen sit in a
second bar next to it.

![Choosing the tablets for the sheet view, listed by character](docs/images/sheet-view-setup.png)

Both bars can be moved with a long press and resized. Each tablet remembers its layout separately
for portrait and landscape. In combat, **"You're up next"** appears in good time, followed by
**"Your turn!"**, so nobody misses their move.

Everything about the sheet view is built for fingers. When the on-screen keyboard comes up, the
page slides up so the field you are typing in stays visible. Windows can be dragged with a finger
and never open larger than the screen.

When a player finds a letter or a map, they can **show** that page from their journal to the
others. Everyone else gets a small request first and decides whether to look, so nobody loses
their screen in the middle of reading. The TV gets the page straight away. You can end any showing
for everyone with one click.

![Showing a letter: the players are listed by their character](docs/images/show.png)

A tablet lying on the table while its owner fetches a drink is an open book. **Privacy** helps:
players can blur parts of their own sheet (actions, inventory, spells, features, effects,
biography and their own notes). A tap reveals a part, and 30 seconds after the last touch it
blurs again. One button in the bar covers the whole screen, and the cover only lifts when held,
so a passing hand does not open it. If they like, the tablet covers itself after a few idle
minutes. You decide in the setup whether players may use it.

![The privacy settings on the tablet](docs/images/privacy.png)

![Blurred until tapped, and the whole screen covered](docs/images/self-cover.png)

Above the sheet there can also be a slim bar with the **date, time and weather**, together with a
little sky dome: the sun by day, and the moon in its real phase by night. Rain, snow, fog and
thunderstorms appear in it as soon as a calendar module such as *Calendaria* reports them.
Without a calendar module the bar shows Foundry's own time.

### Older iPads

Foundry 14 asks for Safari 18.4. Every browser on an iPad uses Safari's engine, Chrome
included, so an iPad that stops at iPadOS 17 does not even get to the login page. This module
cannot change that: Foundry has to be running before any module starts. What it takes:

1. **The server fills in what the browser lacks.** The missing functions are added before
   Foundry loads, and only where a browser does not have them yet. Up to now these are
   `Map.getOrInsert`, the iterator helpers and a few others that Foundry 14 and dnd5e 6 use.
   This is a change to the server, not part of this module.
2. **"Support for older iPads"** in the sheet view settings, under "Older tablets". It switches
   the canvas off before Foundry draws the first scene. Without it, an old iPad hangs on a scene
   with a video background, because iOS does not load a video before the screen is touched.
3. If something still does not work, **"Error report from players' devices"** next to it lets each
   device store its first errors on its own user, so they can be read without a console.

Both switches are off by default.

### Working with other modules

In-Person Tools need no other module, but they work well with a few.

- **Lock View** decides what your displays look at. For rotated maps, this module converts Lock
  View's fitting and view frame correctly, so a map fills the screen exactly instead of being cut
  off at the edges.
- **Sheet Only** gets the date and weather bar too, and if you like, the actor directory can dock
  beside it as a side panel.
- **Ninjo's DnD Shops & Trade** provides the trade table the sheet view opens. Without it, the
  button tells you where to find the feature.

### Installation

The module is in the official Foundry package catalogue. In Foundry, open the **Add-on Modules**
tab, click **Install Module** and search for *Ninjo's In-Person Tools*. Then enable it in your
world's module settings.

You can also use this manifest URL:
`https://github.com/Niclasp1501/Ninjos-InPerson-Tools/releases/latest/download/module.json`

You need Foundry VTT v13 or v14, and the module works with any game system. **libWrapper** is
recommended but not required.

### For the curious: why nothing is downloaded at all

Map blocking does not just hide the map. The request to the server is never made in the first
place. That works because every image Foundry puts on the canvas passes through one single place
in its code, whether it is drawn, preloaded or loaded later. That is where the module steps in and
hands back a tiny black texture for blocked maps. The scene keeps its exact dimensions, because
Foundry works out the size from the scene settings and never from the image. So tokens, walls and
lights all stay precisely where they were.

### Status

The sheet view is still marked as beta while I keep testing it on tablets. It is best to switch it
on first for players sitting next to you, so you notice straight away if something catches.

The quickest way to report a problem is an issue on GitHub.

### Languages

The module speaks English and German. Translations into French, Spanish, Brazilian Portuguese,
Italian, Polish, Russian, Czech and Dutch exist as well, made with the help of an AI. They are kept
on the branch [`translations-unreviewed`](https://github.com/Niclasp1501/Ninjos-InPerson-Tools/tree/translations-unreviewed/lang)
and are not part of the module for now: Foundry's
[AI policy](https://foundryvtt.com/article/ai-policy/) (section 4.1) asks that a translation is
reviewed before publication by someone who speaks the language fluently. Until then, anyone using
one of these languages sees the English texts.

If you speak one of them fluently and would like the module in your language, look over its file
on that branch and get in touch through an
[issue or a pull request](https://github.com/Niclasp1501/Ninjos-InPerson-Tools/issues), or on
Discord with n1nj0. After that review, the language comes back.

---

## 🇩🇪 Deutsch

Wer mit Foundry am echten Tisch spielt, kennt das: Die Karte hängt längst am Fernseher, die
Spieler brauchen auf ihren Laptops und Tablets eigentlich nur noch ihr Charakterblatt, und
trotzdem lädt bei jedem Szenenwechsel jedes Gerät dieselbe riesige Battlemap herunter. Das WLAN
ächzt, die Akkus leeren sich, und das Tablet zeigt am Ende doch nur ein winziges Stück Karte.

Die In-Person Tools sind genau für diese Runden gebaut. Sie sorgen dafür, dass jedes Gerät nur
das bekommt, was es wirklich braucht, und dass zwei Bildschirme im Raum zwei verschiedene Dinge
zeigen können. Jeder Bereich funktioniert für sich, du schaltest also nur ein, was du brauchst.

![Das Einrichtungsfenster: Jede Funktion wird einzeln eingeschaltet, darunter die Premium-Erweiterungen](docs/images/features.png)

![Das In-Person-Fenster mit den Monitoren und den Spielern, jeder unter seinem Charakter](docs/images/panel.png)

### Die Karte bleibt auf dem Fernseher

Die Kartensperre verhindert, dass die Hintergrundkarte einer Szene auf den Geräten deiner
Spieler überhaupt heruntergeladen wird. Alles andere kommt ganz normal an: Token, Kacheln,
Effekte, Porträts und Handzettel. Auch das Spielfeld selbst bleibt voll bedienbar, deine Spieler
können also weiter ihre Figur bewegen, zielen und messen. Nur dort, wo sonst die Karte liegt,
bleibt es schwarz.

Was das bringt, habe ich auf einem echten Server nachgemessen, mit einem Spieler und einem
einzigen Klick auf „Szene vorladen":

| | Sperre aus | Sperre an |
| --- | --- | --- |
| Übertragen | **58,86 MB** | **0,00 MB** |
| Dateien | 71 | 0 |

Bei sechs Spielern sind das rund 500 MB, die bei jedem Szenenwechsel nicht mehr durch dein WLAN
müssen.

Mit `Shift+T` öffnest du die Steuerung. Dort legst du fest, für welche Spieler die Sperre gilt,
und kannst mit **Vermessen** nachsehen, wie viel eine Szene jedes Gerät ohne Sperre kosten würde.
Dafür fragt das Modul beim Server nur die Dateigrößen ab, das sind selbst bei einer 35 MB großen
Karte nur ein paar hundert Byte.

Ein Detail, das Foundrys eigene Einstellung „Spielfeld deaktivieren" nicht abdeckt: Sie
verhindert nur das Zeichnen, nicht das Vorladen. Klickst du auf „Szene vorladen", zieht sich
deshalb trotzdem jedes Gerät die volle Szene, auch eines ganz ohne Spielfeld. Die Kartensperre
schließt genau diese Lücke.

Auch Musik und Geräusche lassen sich auf diese Weise sperren. Diese Einstellung ist ab Werk
ausgeschaltet, weil sie sich mit dem Modul *Monk's Sound Enhancements* nicht verträgt.

### Zwei Bildschirme, zwei Aufgaben

Hast du neben dem Fernseher für die Karte noch einen zweiten Bildschirm, kann der etwas ganz
anderes zeigen: die Taverne, in der ihr gerade sitzt, das Porträt des Schurken oder eine
Stimmungsszene, während auf dem ersten Bildschirm gekämpft wird. Dafür legst du in den
Moduleinstellungen zwei Konten an. Der **Battlemap-Monitor** folgt wie gewohnt jeder Szene, die du
aktivierst. Den **Szenen-Monitor** kannst du auf einer Szene festhalten, und dann bleibt er dort,
egal was du sonst tust.

Per Rechtsklick auf eine Szene schickst du sie auf den Szenen-Monitor, mit gedrückter Umschalt-
oder Strg-Taste geht es noch schneller. Ein goldenes Symbol in der Navigationsleiste zeigt dir
jederzeit, was gerade dort läuft, und nach einem Neuladen kehrt der Monitor zu seiner Szene
zurück.

Besonders bequem wird es mit **Begleitszenen**. Du legst einmal fest, welche Szenen der
Szenen-Monitor zu einer bestimmten Battlemap zeigen soll, und ab dann wechselt er beim
Aktivieren der Karte von selbst auf die erste. Die übrigen, etwa das obere Stockwerk eines
Turms oder derselbe Platz bei Nacht, sind einen Klick entfernt: Eine kleine Leiste am Rand
deines Bildschirms wird hell, wenn du mit der Maus darüberfährst, und zeigt die Begleitszenen
der aktiven Karte; ein Klick schickt eine davon auf den Monitor. Eingerichtet werden sie in der Szenen-Konfiguration, im Reiter „Am Tisch“. Für
alle Karten ohne eigene Begleitszene kannst du eine Standardszene bestimmen.
Im selben Reiter lässt du die Begleitszenen einer Karte nach einer Zeit deiner Wahl auf dem
Monitor durchwechseln und nimmst einzelne davon aus: Das volle Intro bleibt eine Begleitszene,
die du von Hand schickst, während die Bilder von selbst wechseln.

**Karten mit mehreren Ebenen** (Erdgeschoss, Dach, Keller) nimmt dir das Modul ebenfalls ab.
Foundry lässt den Battlemap-Monitor sonst jeder einzelnen Figur folgen, die die Ebene wechselt:
Klettert einer aufs Dach, geht der ganze Fernseher mit. Hier zeigt der Monitor im Kampf die
Ebene der Figur, die am Zug ist, sonst die Ebene der Spielerfigur, die du zuletzt angeklickt hast,
und solange du noch keine angeklickt hast, die, auf der die meisten Spielerfiguren stehen. Über den Ebenen-Knopf bei
den Figuren-Werkzeugen links, oder mit Shift+O, schaltest du auf Foundrys eigenes Verhalten um
oder gibst für den Moment eine Ebene von Hand vor;
sobald du eine Spielerfigur anklickst, ist wieder Automatik. Dächer öffnen sich über den
Spielerfiguren wie bei dir am Schreibtisch, und dasselbe Fenster sagt dir, wenn dem Monitor das
Recht fehlt, durch die Augen einer Figur zu sehen.

Beide Monitore sind übrigens automatisch von der Kartensperre ausgenommen. Ein schwarzer
Fernseher wäre schließlich das Letzte, was du an einem Spielabend brauchst.

Läuft dein zweiter Bildschirm mit OLED, hilft der **Schutz gegen Einbrennen**. Wenn eine Weile
niemand etwas tut, legt sich eine schwarze Blende mit einem langsam wandernden Punkt über das
Bild. Schwarze Pixel sind auf einem OLED tatsächlich aus und nutzen sich nicht ab. Sobald sich am
Tisch wieder etwas regt, ist die Szene sofort zurück. Statt der Blende kann der Monitor in der
Ruhezeit auch durch einen Ordner mit anderen Szenen wandern, und statt des Punktes darf ein
eigenes Bild über den Schirm ziehen.

**Foundrys Oberfläche auf den Monitoren** bestimmst du selbst. Je Monitor wählst du, welche
Leisten verschwinden: Szenen-Werkzeuge, Spielerliste, Szenennavigation, Makroleiste,
Seitenleiste, Chat-Einblendungen, Kamerabilder und die Einblendungen anderer Module. Gezeigte
Bilder und Journale erscheinen groß und ohne Fensterrahmen, und auf Wunsch schließen sie sich nach
einer Zeit deiner Wahl von selbst. Ein Knopf in der Begleitleiste schließt das Gezeigte auf beiden
Monitoren auf einmal. Kümmert sich bei dir schon ein anderes Modul wie *Monk's Common Display* um
die Monitore, lässt In-Person sie in Ruhe, und das Einrichtungsfenster sagt dir das.

![Je Monitor wählen, welche Teile von Foundrys Oberfläche verschwinden](docs/images/display-interface.png)

### Hochkante Karten quer auf den Bildschirm

Viele Karten sind hochkant gezeichnet, dein Fernseher ist aber breit. Stell in der
Szenenkonfiguration eine Drehung um 90, 180 oder 270 Grad ein, und die Karte füllt den
Bildschirm. Die Drehung gilt für die Szene und damit für alle am Tisch. Mausklicks, Token-Menüs,
Linealbeschriftungen und Sprechblasen landen trotzdem genau dort, wo sie hingehören, und die
Schrift bleibt lesbar aufrecht.

### Nur die holen, die du brauchst

Foundry kennt von Haus aus nur „alle Spieler hierher holen". Das reißt auch die Monitore mit
und holt Spieler aus ihrem Charakterblatt, obwohl sie gerade nur ihre Zauber nachlesen wollten.
Mit einem Rechtsklick auf eine Szene und **Spieler hierher holen** wählst du stattdessen aus,
wer mitkommen soll. Neben jedem Namen siehst du, wo derjenige gerade ist. Den Szenen-Monitor
lässt das Modul von sich aus stehen, und auch Foundrys eigenes „alle holen" lässt einen
festgehaltenen Szenen-Monitor in Ruhe.

### Das Tablet gehört dem Charakterblatt

Die **Blattansicht** ist für die Tablets deiner Spieler gedacht und noch als Beta gekennzeichnet.
Du wählst die Konten aus, und auf diesen Geräten verschwindet Foundrys Oberfläche. Übrig bleibt
das Charakterblatt über den ganzen Bildschirm und eine kleine Menüleiste mit allem, was ein
Spieler am Abend braucht: seine Charaktere, der Chat, die Notizen, der Tauschtisch und die Knöpfe
anderer Module wie FANG und dem DnD Reference Sheet. Schriftgröße, Lautstärke und Vollbild
liegen in einer zweiten Leiste daneben.

![Die Tablets für die Blattansicht auswählen, aufgeführt nach Charakter](docs/images/sheet-view-setup.png)

Beide Leisten lassen sich mit einem langen Druck verschieben und in der Größe anpassen. Jedes
Tablet merkt sich die Einstellung getrennt für hochkant und quer. Im Kampf erscheint rechtzeitig
**„Gleich bist du dran"** und dann **„Du bist dran!"**, damit niemand den eigenen Zug verpasst.

Alles an der Blattansicht ist für Finger gebaut. Wenn die Bildschirmtastatur aufgeht, rutscht
die Seite nach oben, damit das Eingabefeld sichtbar bleibt. Fenster lassen sich mit dem Finger
verschieben und öffnen nie größer als der Bildschirm.

Findet ein Spieler einen Brief oder eine Karte, kann er die Seite aus seinen Notizen den anderen
**zeigen**. Die bekommen zuerst eine kleine Anfrage und entscheiden selbst, ob sie hinschauen
wollen, damit niemandem mitten beim Nachlesen der Bildschirm weggenommen wird. Der Fernseher
bekommt die Seite dagegen sofort. Du kannst jedes Zeigen mit einem Klick für alle beenden.

![Einen Brief zeigen: Die Spieler stehen unter ihrem Charakter in der Liste](docs/images/show.png)

Ein Tablet, das auf dem Tisch liegt, während sein Besitzer etwas zu trinken holt, ist ein offenes
Buch. Dafür gibt es den **Sichtschutz**: Spieler können Teile ihres Blatts unscharf stellen
(Aktionen, Inventar, Zauber, Merkmale, Effekte, Biografie und die eigenen Notizen). Ein Tippen
deckt einen Teil auf, und 30 Sekunden nach der letzten Berührung wird er wieder unscharf. Ein
Knopf in der Leiste deckt den ganzen Bildschirm ab, und die Abdeckung geht nur auf, wenn man ihn
gedrückt hält, damit eine vorbeistreifende Hand sie nicht öffnet. Auf Wunsch deckt sich das
Tablet nach ein paar Minuten Ruhe von selbst ab. Ob Spieler das nutzen dürfen, legst du in der
Einrichtung fest.

![Die Einstellungen zum Sichtschutz auf dem Tablet](docs/images/privacy.png)

![Unscharf bis zum Antippen, und der ganze Bildschirm abgedeckt](docs/images/self-cover.png)

Über dem Blatt kann außerdem eine schmale Leiste mit **Datum, Uhrzeit und Wetter** stehen, dazu
eine kleine Himmelskuppel mit Sonne am Tag und dem Mond in seiner echten Phase bei Nacht. Regen,
Schnee, Nebel und Gewitter tauchen darin auf, sobald ein Kalendermodul wie *Calendaria* sie
meldet. Ohne Kalendermodul zeigt die Leiste Foundrys eigene Zeit.

### Ältere iPads

Foundry 14 verlangt Safari 18.4. Jeder Browser auf dem iPad nutzt Safaris Technik, auch Chrome,
und ein iPad, das bei iPadOS 17 stehen bleibt, kommt deshalb nicht einmal bis zur Anmeldung.
Daran kann dieses Modul nichts ändern, denn Foundry muss laufen, bevor ein Modul startet. Nötig
ist Folgendes:

1. **Der Server ergänzt, was dem Browser fehlt.** Die fehlenden Funktionen werden vor Foundry
   nachgerüstet, und nur dort, wo ein Browser sie noch nicht hat. Bisher sind das
   `Map.getOrInsert`, die Iterator-Helfer und einige weitere, die Foundry 14 und dnd5e 6
   benutzen. Das ist eine Änderung am Server und nicht Teil dieses Moduls.
2. **„Unterstützung für ältere iPads"** in den Einstellungen der Blattansicht, unter „Ältere
   Tablets". Sie schaltet das Spielfeld ab, bevor Foundry die erste Szene zeichnet. Ohne sie
   bleibt ein altes iPad bei einer Szene mit Videohintergrund hängen, weil iOS ein Video erst
   lädt, wenn jemand den Bildschirm berührt.
3. Klappt danach noch etwas nicht, legt **„Fehlerbericht der Spielergeräte"** daneben die ersten
   Fehler jedes Geräts an dessen eigenem Benutzerkonto ab. So lassen sie sich ohne Konsole lesen.

Beide Schalter sind von Haus aus aus.

### Zusammen mit anderen Modulen

Die In-Person Tools brauchen kein anderes Modul, sie arbeiten aber gut mit einigen zusammen.

- **Lock View** bestimmt, was deine Monitore zeigen. Bei gedrehten Karten rechnet das Modul die
  Einpassung und den Ansichtsrahmen von Lock View richtig um, damit eine Karte den Bildschirm
  genau ausfüllt, statt an den Rändern abgeschnitten zu werden.
- **Sheet Only** bekommt ebenfalls die Leiste mit Datum und Wetter, und auf Wunsch lässt sich
  das Akteursverzeichnis als Seitenleiste daneben einblenden.
- **Ninjo's DnD Shops & Trade** stellt den Tauschtisch, den die Blattansicht öffnet. Ohne das
  Modul sagt der Knopf, wo es die Funktion gibt.

### Installation

Das Modul steht im offiziellen Foundry-Paketkatalog. Öffne in Foundry den Reiter
**Add-on-Module**, klicke auf **Modul installieren** und suche nach *Ninjo's In-Person Tools*.
Danach aktivierst du es in den Moduleinstellungen deiner Welt.

Du kannst auch diese Manifest-Adresse verwenden:
`https://github.com/Niclasp1501/Ninjos-InPerson-Tools/releases/latest/download/module.json`

Du brauchst Foundry VTT v13 oder v14, das Modul funktioniert mit jedem Spielsystem.
**libWrapper** wird empfohlen, ist aber nicht nötig.

### Für Neugierige: warum wirklich nichts heruntergeladen wird

Die Kartensperre blendet die Karte nicht bloß aus. Die Anfrage an den Server wird gar nicht erst
gestellt. Das funktioniert, weil in Foundry jedes Bild für das Spielfeld durch eine einzige Stelle
im Code läuft, ganz gleich, ob es gezeichnet, vorgeladen oder nachgeladen wird. Genau dort setzt
das Modul an und gibt für gesperrte Karten eine winzige schwarze Fläche zurück. Die Szene behält
dabei ihre exakten Maße, weil Foundry die Größe aus den Szeneneinstellungen berechnet und nie aus
dem Bild. Deshalb stehen Token, Wände und Lichter weiterhin genau an ihrem Platz.

### Stand

Die Blattansicht trägt noch die Kennzeichnung Beta, weil ich sie auf Tablets weiter teste.
Schalte sie am besten zuerst für Spieler ein, neben denen du sitzt, dann siehst du sofort, wenn
etwas hakt.

Fehler meldest du am schnellsten über ein Issue auf GitHub.

### Sprachen

Das Modul spricht Deutsch und Englisch. Übersetzungen ins Französische, Spanische, brasilianische
Portugiesisch, Italienische, Polnische, Russische, Tschechische und Niederländische gibt es auch,
entstanden mit Hilfe einer KI. Sie liegen auf dem Zweig
[`translations-unreviewed`](https://github.com/Niclasp1501/Ninjos-InPerson-Tools/tree/translations-unreviewed/lang)
und gehören vorerst nicht zum Modul: Nach Foundrys
[KI-Richtlinie](https://foundryvtt.com/article/ai-policy/) (Abschnitt 4.1) muss eine Übersetzung vor
der Veröffentlichung von jemandem geprüft sein, der die Sprache fließend spricht. Bis dahin sieht,
wer eine dieser Sprachen eingestellt hat, die englischen Texte.

Sprichst du eine davon fließend und möchtest das Modul in deiner Sprache, dann sieh dir ihre Datei
auf diesem Zweig an und melde dich über ein
[Issue oder einen Pull Request](https://github.com/Niclasp1501/Ninjos-InPerson-Tools/issues) oder auf
Discord bei n1nj0. Nach dieser Prüfung kommt die Sprache zurück.

---

## Support / Unterstützen

The core modules are free and stay free. On [Patreon](https://www.patreon.com/ninjosforge) you support my work and get the premium modules with great extras on top. What you get there is on the [premium page of Ninjo's Forge](https://ninjos-forge.web.app/en/premium).

Die Grundmodule sind kostenlos und bleiben es. Auf [Patreon](https://www.patreon.com/ninjosforge) unterstützt du meine Arbeit und bekommst die Premium-Module mit tollen Erweiterungen dazu. Was es dort gibt, steht auf der [Premium-Seite der Forge](https://ninjos-forge.web.app/premium).

Thank you to the [Legends](https://ninjos-forge.web.app/en/legends) who support these modules on Patreon at the highest tier: **AaronShep**.

Danke an die [Legends](https://ninjos-forge.web.app/legends), die diese Module auf Patreon in der höchsten Stufe unterstützen: **AaronShep**.

---

## Technical notes

`PIXI.Assets.load` appears exactly once in the entire Foundry client (`canvas/loader.mjs`),
inside `TextureLoader#loadTexture`. Drawing, preloading and on-demand loading all funnel through
it, so the wrapper sits there and returns a placeholder before that line: no request is aborted,
none is ever made. Scene geometry is unaffected because `Scene#getDimensions()` derives everything
from `width`, `height`, `grid` and `padding`, never from the image.

Pinning a display wraps `Scene#_onActivate` rather than `view()`, because `view()` is also how a
display is moved on purpose. Both directions are suppressed: activating scene B fires
`_onActivate(true)` on B and `_onActivate(false)` on the previously active scene A, and the second
call runs `unview()`.

Deliberate exceptions: spritesheets (`.json`) are never replaced, SVG files and `icons/` pass
through for token status markers, and `ParticleEffect#lookupTexture` bypasses the wrapper through
`PIXI.Texture.from`. That only affects the weather art under `ui/particles/`, 68 KB in total,
cached and served locally.

Other modules can add buttons to the sheet view bar through
`game.modules.get("ninjos-inperson-tools").api.sheetView.registerButton()`. The full notes are in
`AGENTS.md`.

## License / Lizenz

In-Person Tools is free to install and use, including for paid games, but it is **not open source**. For every version after 14.2611.74, all rights are reserved except those granted in [LICENSE](LICENSE): you may use it and modify it for your own table, but not redistribute, rebundle or sell it. Versions up to and including 14.2611.74 were released under the MIT License and stay under it. The Ninjo logo (`assets/ninjo.png`) is not covered by any licence.

Die In-Person Tools sind kostenlos und dürfen auch für bezahlte Runden benutzt werden, sind aber **nicht Open Source**. Für jede Version nach 14.2611.74 sind alle Rechte vorbehalten, außer denen in der [LICENSE](LICENSE): Nutzen und für den eigenen Tisch anpassen ja, weitergeben, in andere Pakete packen oder verkaufen nein. Die Versionen bis einschließlich 14.2611.74 sind unter der MIT-Lizenz erschienen und bleiben es. Das Ninjo-Logo (`assets/ninjo.png`) fällt unter keine Lizenz.
