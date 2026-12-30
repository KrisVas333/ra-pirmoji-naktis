### @flyoutOnly true
### @hideIteration true
### @explicitHints true

# Kodo langas

## Žingsnis
Pabandyk kodo langą. Nutempk bloką „mediena“ į bloką „gaminti iš“. Tada spustelėk visus 4 langelius, kad jie užsipildytų. Baigei? Spausk žalią paleidimo mygtuką.

#### ~ tutorialhint
Taip išdėliojamas darbastalis: mediena visuose 4 langeliuose.
![Darbastalio išdėstymas](https://raw.githubusercontent.com/krisvas333/ra-pirmoji-naktis/e6016db637fbedc6b08c114c90c17b7ad7524a15/img/darbastalis.png "Darbastalio išdėstymas")

```ghost
raIn.gaminti(ra.tuscias())
raIn.gaminti(ra.mediena())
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
