### @flyoutOnly true
### @hideIteration true
### @explicitHints true

# Agentas išmoko

## Žingsnis
DI agentas išmoko, kad ``||ra:akacijos rąstas||`` irgi yra mediena. Jei reikia pagalbos, spausk lemputę. Kai norėsi tęsti, spausk paleidimo mygtuką.

#### ~ tutorialhint
Patikrink, ar ``||raIn:klasifikuoti||`` visų trijų rūšių rąstai, ir spausk paleidimo mygtuką.

```ghost
raIn.klasifikuoti(ra.tuscias())
raIn.klasifikuoti(ra.azuoloRastas())
raIn.klasifikuoti(ra.berzoRastas())
raIn.klasifikuoti(ra.akacijosRastas())
raIn.klasifikuoti(ra.zole())
raIn.klasifikuoti(ra.lava())
raIn.klasifikuoti(ra.smelis())
raIn.mokymas(function () {})
```
```template
raIn.mokymas(function () {
    raIn.klasifikuoti(ra.azuoloRastas())
    raIn.klasifikuoti(ra.berzoRastas())
    raIn.klasifikuoti(ra.tuscias())
})
```
```package
ra-pirmoji-naktis=github:krisvas333/ra-pirmoji-naktis#e6016db637fbedc6b08c114c90c17b7ad7524a15
```
