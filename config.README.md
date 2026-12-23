# Uređivanje teksta layera

Javni tekst pricing sekcije mijenja se u `config.json`, u `layers.pricing`:

- `label`: mali tekst iznad naslova, npr. `02 / Web studio`.
- `title`: veliki naslov, npr. `Pricing`.
- `items`: redovi kartice; svaki ima `title` i `description`.
- `note.text`: rečenica ispod kartice. `{link}` označava mjesto linka.
- `note.link.text`: tekst linka.
- `note.link.url`: njegova puna HTTP(S) adresa ili putanja, npr. `/pricing`.

Sačuvaj JSON i osvježi stranicu. Za kasnije promjene ovih tekstova ne treba
mijenjati HTML/JavaScript. Ostavi navodnike i zareze u ispravnom JSON obliku.
Možeš mijenjati postojeće redove ili dodati nove, do 8; tri kraća reda najbolje
odgovaraju postojećem rasporedu. Ako izbaciš `{link}` iz rečenice, prikazuje se
samo tekst bez linka.

Sadašnji sadržaj ostavljen je kao početna vrijednost. Ako JSON nedostaje ili je
neispravan, stranica koristi tekst iz HTML-a. Animacije se pripremaju tek nakon
učitavanja teksta, a link ostaje klikabilan.

`config.json` se učitava u browseru i služi samo za javni tekst stranice.
