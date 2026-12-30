### @flyoutOnly true
### @hideIteration true
### @explicitHints true

# Durų gamyba

## Žingsnis
Išmokyk Agentą, kaip pagaminti duris. Jei reikia pagalbos, spausk lemputę. Kai norėsi tęsti, spausk paleidimo mygtuką.

#### ~ tutorialhint

Durų išdėstymas

![Durų išdėstymas](https://raw.githubusercontent.com/krisvas333/ra-pirmoji-naktis/4163ebf1c8a8ecd75a97229400611280a03be460/img/durys.png "Durų išdėstymas")


```ghost
raIn.gaminti(ra.tuscias())
raIn.gaminti(ra.mediena())
raIn.gaminti(ra.akmuo())
raIn.gaminti(ra.zole())
raIn.tinklelis(ra.t3(`
    ...
    ...
    ...`))
raIn.mokymas(function () {})
```
```template
raIn.mokymas(function () {
    raIn.gaminti(ra.tuscias())
    raIn.tinklelis(ra.t3(`
    ...
    ...
    ...`))
})
```
```package
ra-pirmoji-naktis=github:krisvas333/ra-pirmoji-naktis#4163ebf1c8a8ecd75a97229400611280a03be460
```
