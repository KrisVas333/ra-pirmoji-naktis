### @flyoutOnly true
### @hideIteration true
### @explicitHints true

# Fakelų gamyba

## Žingsnis
Išmokyk Agentą, kaip pagaminti fakelus. Jei reikia pagalbos, spausk lemputę. Kai norėsi tęsti, spausk paleidimo mygtuką.

#### ~ tutorialhint

Fakelo išdėstymas

![Fakelo išdėstymas](https://raw.githubusercontent.com/krisvas333/ra-pirmoji-naktis/e6016db637fbedc6b08c114c90c17b7ad7524a15/img/fakelai.png "Fakelo išdėstymas")


```ghost
raIn.gaminti(ra.tuscias())
raIn.gaminti(ra.lazdele())
raIn.gaminti(ra.anglis())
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
    ...
    ...`))
})
```
```package
ra-pirmoji-naktis=github:krisvas333/ra-pirmoji-naktis#e6016db637fbedc6b08c114c90c17b7ad7524a15
```
