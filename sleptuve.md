### @flyoutOnly true
### @hideIteration true
### @explicitHints true

# Slėptuvės statyba

## Žingsnis
Išmokyk Agentą, kad skaldytas akmuo ir mediena tinka statyboms: klasifikuok juos kaip statybines medžiagas. Jei reikia pagalbos, spausk lemputę. Kai norėsi tęsti, spausk paleidimo mygtuką.

#### ~ tutorialhint
Slėptuvei statyti tinka skaldytas akmuo ir mediena. Teisingai juos klasifikuok Agentui.

```ghost
raIn.statybine(ra.tuscias())
raIn.statybine(ra.mediena())
raIn.statybine(ra.akmuo())
raIn.statybine(ra.zole())
raIn.statybine(ra.lava())
raIn.statybine(ra.smelis())
raIn.mokymas(function () {})
```
```template
raIn.mokymas(function () {
    raIn.statybine(ra.tuscias())
    raIn.statybine(ra.tuscias())
})
```
```package
ra-pirmoji-naktis=github:krisvas333/ra-pirmoji-naktis#e6016db637fbedc6b08c114c90c17b7ad7524a15
```
