### @flyoutOnly true
### @hideIteration true
### @explicitHints true

# Patobulink įrankius

## Žingsnis
Išmokyk Agentą, kad įrankius galima patobulinti kitomis medžiagomis. Patobulink kirvį, kirtiklį ir kastuvą: paversk juos akmeniniais. Jei reikia pagalbos, spausk lemputę. Kai norėsi tęsti, spausk paleidimo mygtuką.

#### ~ tutorialhint
Kiekvieną įrankį patobulink skaldytu akmeniu.
Kirtiklis

![Kirtiklis](https://raw.githubusercontent.com/krisvas333/ra-pirmoji-naktis/4163ebf1c8a8ecd75a97229400611280a03be460/img/akmeniniai1.png "Kirtiklis")

Kirvis

![Kirvis](https://raw.githubusercontent.com/krisvas333/ra-pirmoji-naktis/4163ebf1c8a8ecd75a97229400611280a03be460/img/akmeniniai2.png "Kirvis")

Kastuvas

![Kastuvas](https://raw.githubusercontent.com/krisvas333/ra-pirmoji-naktis/4163ebf1c8a8ecd75a97229400611280a03be460/img/akmeniniai3.png "Kastuvas")


```ghost
raIn.patobulinti(ra.tusciasIrankis(), ra.tuscias())
raIn.patobulinti(ra.kirtiklis(), ra.akmuo())
raIn.patobulinti(ra.kirtiklis(), ra.mediena())
raIn.patobulinti(ra.kirvis(), ra.akmuo())
raIn.patobulinti(ra.kastuvas(), ra.akmuo())
raIn.mokymas(function () {})
```
```template
raIn.mokymas(function () {
    raIn.patobulinti(ra.kirvis(), ra.tuscias())
    raIn.patobulinti(ra.tusciasIrankis(), ra.tuscias())
    raIn.patobulinti(ra.tusciasIrankis(), ra.tuscias())
})
```
```package
ra-pirmoji-naktis=github:krisvas333/ra-pirmoji-naktis#4163ebf1c8a8ecd75a97229400611280a03be460
```
