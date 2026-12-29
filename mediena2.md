### @flyoutOnly true
### @hideIteration true
### @explicitHints true

# Papildyk jo modelį

## Žingsnis
``||raIn:Klasifikuok||`` ``||ra:beržo rąstą||`` irgi kaip medieną. Jei reikia pagalbos, spausk lemputę. Kai norėsi tęsti, spausk paleidimo mygtuką.

#### ~ tutorialhint
Dabar klasifikuok beržo rąstą kaip medieną: nutempk bloką ``||ra:beržo rąstas||`` į naują bloką ``||raIn:klasifikuoti kaip medieną||``.

```ghost
raIn.klasifikuoti(ra.tuscias())
raIn.klasifikuoti(ra.azuoloRastas())
raIn.klasifikuoti(ra.berzoRastas())
raIn.klasifikuoti(ra.zole())
raIn.klasifikuoti(ra.lava())
raIn.klasifikuoti(ra.smelis())
raIn.mokymas(function () {})
```
```template
raIn.mokymas(function () {
    raIn.klasifikuoti(ra.azuoloRastas())
    raIn.klasifikuoti(ra.tuscias())
})
```
```package
ra-pirmoji-naktis=github:krisvas333/ra-pirmoji-naktis#e6016db637fbedc6b08c114c90c17b7ad7524a15
```
