### @flyoutOnly true
### @hideIteration true
### @explicitHints true

# Įrankių gamyba

## Žingsnis
Išmokyk Agentą, kaip pagaminti kirvį, kirtiklį ir kastuvą. Jei reikia pagalbos, spausk lemputę. Kai norėsi tęsti, spausk paleidimo mygtuką.

#### ~ tutorialhint

Kirvio išdėstymas

![Kirvio išdėstymas](https://raw.githubusercontent.com/krisvas333/ra-pirmoji-naktis/4163ebf1c8a8ecd75a97229400611280a03be460/img/irankiai1.png "Kirvio išdėstymas")

Kirtiklio išdėstymas

![Kirtiklio išdėstymas](https://raw.githubusercontent.com/krisvas333/ra-pirmoji-naktis/4163ebf1c8a8ecd75a97229400611280a03be460/img/irankiai2.png "Kirtiklio išdėstymas")

Kastuvo išdėstymas

![Kastuvo išdėstymas](https://raw.githubusercontent.com/krisvas333/ra-pirmoji-naktis/4163ebf1c8a8ecd75a97229400611280a03be460/img/irankiai3.png "Kastuvo išdėstymas")


```ghost
raIn.gaminti(ra.tuscias())
raIn.gaminti(ra.mediena())
raIn.gaminti(ra.lazdele())
raIn.gaminti(ra.lava())
raIn.gaminti(ra.smelis())
raIn.tinklelis(ra.t3(`
    ...
    ...
    ...`))
raIn.mokymas(function () {})
```
```template
raIn.mokymas(function () {
    raIn.gaminti(ra.tuscias())
    raIn.gaminti(ra.tuscias())
    raIn.tinklelis(ra.t3(`
    ...
    .#.
    .#.`))
    raIn.tinklelis(ra.t3(`
    ...
    ...
    ...`))
    raIn.tinklelis(ra.t3(`
    .#.
    .#.
    .#.`))
})
```
```package
ra-pirmoji-naktis=github:krisvas333/ra-pirmoji-naktis#4163ebf1c8a8ecd75a97229400611280a03be460
```
