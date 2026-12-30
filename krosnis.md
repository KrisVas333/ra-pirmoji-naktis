### @flyoutOnly true
### @hideIteration true
### @explicitHints true

# Krosnių gamyba

## Žingsnis
Išmokyk Agentą, kaip pagaminti krosnį. Jei reikia pagalbos, spausk lemputę. Kai norėsi tęsti, spausk paleidimo mygtuką.

#### ~ tutorialhint

Krosnies išdėstymas

![Krosnies išdėstymas](https://raw.githubusercontent.com/krisvas333/ra-pirmoji-naktis/e6016db637fbedc6b08c114c90c17b7ad7524a15/img/krosnis.png "Krosnies išdėstymas")


```ghost
raIn.gaminti(ra.tuscias())
raIn.gaminti(ra.mediena())
raIn.gaminti(ra.akmuo())
raIn.gaminti(ra.zole())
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
    raIn.tinklelis(ra.t3(`
    ...
    ...
    ...`))
})
```
```package
ra-pirmoji-naktis=github:krisvas333/ra-pirmoji-naktis#e6016db637fbedc6b08c114c90c17b7ad7524a15
```
