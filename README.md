# Darths Deluxe

Darts eredményjelző telefonra, táblagépre és számítógépre. Legfeljebb 12 játékos, nyolc játékmód, statisztika, 40 gépi ellenfél (köztük 8 speciális és 16 valódi dartsjátékos a nyilvános átlagával), 15 téma. Az első megnyitás után internet nélkül is fut, az adatok a készüléken maradnak.

**Megnyitás:** `https://FELHASZNÁLÓNÉV.github.io/TÁROLÓNÉV/`

## Közzététel a GitHubon (egyszer kell)

1. Jelentkezz be a [github.com](https://github.com) oldalon, majd a **+** menüben válaszd a **New repository** sort.
2. Adj neki nevet, például `darths-deluxe`, hagyd **Public** beállításon, és kattints a **Create repository** gombra.
3. Az üres tárolóban kattints az **uploading an existing file** hivatkozásra (később: **Add file**, majd **Upload files**).
4. Csomagold ki ezt a zipet, nyisd meg a mappát, jelöld ki az **összes** fájlt és mappát, és húzd át őket a böngészőbe. A `fonts` mappa is kell.
5. Várd meg, amíg mindegyik feltöltődik, majd kattints a **Commit changes** gombra. Ha választani kell, maradjon a **main** ág.
6. A tárolóban nyisd meg a **Settings**, majd a **Pages** oldalt. A **Source** legyen **Deploy from a branch**, a **Branch** pedig **main** és **/ (root)**. Kattints a **Save** gombra.
7. Pár perc múlva ugyanitt megjelenik az oldal címe. Ez a cím bárkinek elküldhető.

## Telepítés iPhone-ra

1. Nyisd meg a fenti címet a **Safariban**.
2. Koppints a **Megosztás** gombra. Ha nem látod, előbb az **Oldalmenü** gombra.
3. Válaszd a **Hozzáadás a Főképernyőhöz** sort. Ha nincs a listában, a lista alján a **Műveletek szerkesztése** alatt tudod bekapcsolni.
4. A **Megnyitás webappként** maradjon bekapcsolva, majd koppints a **Hozzáadás** gombra.
5. Innentől az ikonról indítsd. Az első indítás után internet nélkül is működik.

Androidos Chrome-ban és számítógépes Chrome-ban vagy Edge-ben a kezdőlapon megjelenő **Telepítés** gomb teszi ki az ikont.

## Frissítés új verzióra

Töltsd fel ugyanígy az új fájlokat a régiek helyére. Az app a következő megnyitáskor észreveszi, és felajánlja a **Frissítés** gombot. A meccsek és a statisztikák megmaradnak.

## Nem mozognak az animációk?

Az appban a **Beállítások**, majd az **Animációk** és az **Élő háttér** kapcsolja őket. Az iPhone saját **Mozgás csökkentése** beállítása a 3.1-es verziótól nem kapcsolja ki az app animációit.

## Mozdulatok

- Oldalra húzás: lapozás a főoldalak között és a gépi ellenfelek fülein.
- Meccs közben két ujjal balra: visszavonás. Két ujjal fel vagy le: váltás a beviteli módok között.
- Hosszú nyomás egy játékos csempéjén: a statisztikája.
- Rázás a kezdőlapon: az app kisorsolja, ki kezd. iPhone-on előbb be kell kapcsolni a beállításoknál, és engedélyezni a mozgásérzékelőt.

Mind kikapcsolható a **Beállítások → Mozdulatok** résznél.

## Fehér a felső sáv iPhone-on?

A 3.1.2-es verziótól a sáv a téma színét kapja. Ha frissítés után is fehér marad, az iPhone a régi beállítást őrzi az ikonnal együtt: ilyenkor az ikont törölni kell, és Safariból újra kitenni. Ez a készüléken tárolt játékosokat és statisztikát is törölheti.

## Valódi játékosok

A „Sztárok” fülön a gép valódi dartsjátékosok nyilvános háromnyilas átlagával dob. Ez szimuláció: nem ők játszanak, és az app nem áll kapcsolatban sem velük, sem versenyszervezőkkel.

## Licencek

A felhasznált betűtípusok SIL Open Font License, a QR-kód készítő MIT, a QR-olvasó Apache 2.0 licencű. A teljes szövegek a `Licencek.txt` fájlban vannak.
