### @flyoutOnly true
### @hideIteration true
### @explicitHints true

# Klasifikuok geležį

## Žingsnis
Išmokyk Agentą, kad geležis irgi yra rūda. Jei reikia pagalbos, spausk lemputę. Kai norėsi tęsti, spausk paleidimo mygtuką.

#### ~ tutorialhint
Nutempk bloką ``||ra:geležies rūda||`` į bloką ``||raIn:klasifikuoti kaip rūdą||``. Anglies rūdos nepašalink.

```ghost
raIn.ruda(ra.tuscias())
raIn.ruda(ra.mediena())
raIn.ruda(ra.zole())
raIn.ruda(ra.lava())
raIn.ruda(ra.smelis())
raIn.ruda(ra.angliesRuda())
raIn.ruda(ra.geleziesRuda())
raIn.mokymas(function () {})
```
```template
raIn.mokymas(function () {
    raIn.ruda(ra.angliesRuda())
    raIn.ruda(ra.tuscias())
})
```
```package
ra-pirmoji-naktis=github:krisvas333/ra-pirmoji-naktis#e6016db637fbedc6b08c114c90c17b7ad7524a15
```
