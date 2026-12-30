### @flyoutOnly true
### @hideIteration true
### @explicitHints true

# Žirklių gamyba

## Žingsnis
Išmokyk Agentą, kaip pagaminti žirkles. Jei reikia pagalbos, spausk lemputę. Kai norėsi tęsti, spausk paleidimo mygtuką.

#### ~ tutorialhint

Žirklių išdėstymas

![Žirklių išdėstymas](https://raw.githubusercontent.com/krisvas333/ra-pirmoji-naktis/e6016db637fbedc6b08c114c90c17b7ad7524a15/img/zirkles.png "Žirklių išdėstymas")


```ghost
raIn.gaminti(ra.tuscias())
raIn.gaminti(ra.mediena())
raIn.gaminti(ra.akmuo())
raIn.gaminti(ra.anglis())
raIn.gaminti(ra.luitas())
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
