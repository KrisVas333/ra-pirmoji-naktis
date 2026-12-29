### @flyoutOnly true
### @hideIteration true
### @explicitHints true

# Medinės lentos

## Žingsnis
Išmokyk Agentą, kaip pagaminti medines lentas. Jei reikia pagalbos, spausk lemputę. Kai norėsi tęsti, spausk paleidimo mygtuką.

#### ~ tutorialhint
Medinių lentų išdėstymas
![Medinių lentų išdėstymas](https://raw.githubusercontent.com/krisvas333/ra-pirmoji-naktis/e6016db637fbedc6b08c114c90c17b7ad7524a15/img/lentos.png "Medinių lentų išdėstymas")

```ghost
raIn.gaminti(ra.tuscias())
raIn.gaminti(ra.azuoloRastas())
raIn.gaminti(ra.berzoRastas())
raIn.gaminti(ra.akacijosRastas())
raIn.gaminti(ra.lava())
raIn.gaminti(ra.smelis())
raIn.tinklelis(ra.t2(`
    ..
    ..`))
raIn.mokymas(function () {})
```
```template
raIn.mokymas(function () {
    raIn.gaminti(ra.tuscias())
    raIn.tinklelis(ra.t2(`
    ..
    ..`))
})
```
```package
ra-pirmoji-naktis=github:krisvas333/ra-pirmoji-naktis#e6016db637fbedc6b08c114c90c17b7ad7524a15
```
