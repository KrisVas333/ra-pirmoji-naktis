// RA „Pirmoji naktis“: mokymo blokai lietuviškai. Vidinė bandomoji versija.
// Kiekvienas blokas prideda skaičių prie .suma; pasaulis pats palygina rezultatą.
class RaTinklelis {
    public constructor(public tekstas: string) { }
}

//% weight=200 color="#0096FF" icon="\uf126" block="Agento mokymas"
namespace raIn {
    /** mokymo modulis */
    //% block="mokymo modulis" blockId=ra_mokymo_modulis
    export function mokymas(kodas: () => void): void {
        player.execute("scoreboard players set .suma ra 0");
        kodas();
        player.execute("scoreboard players set .kodas ra 1");
    }

    /** klasifikuoti kaip medieną */
    //% block="klasifikuoti kaip medieną: %n" blockId=ra_klasifikuoti
    //% n.shadow="ra_tuscias"
    export function klasifikuoti(n: number): void {
        player.execute("scoreboard players add .suma ra " + n);
    }

    /** gaminti iš */
    //% block="gaminti iš: %n" blockId=ra_gaminti
    //% n.shadow="ra_tuscias"
    export function gaminti(n: number): void {
        player.execute("scoreboard players add .suma ra " + n);
    }

    /** patobulinti įrankį */
    //% block="patobulinti: %t medžiaga: %m" blockId=ra_patobulinti inlineInputMode=inline
    //% t.shadow="ra_tusciasIrankis" m.shadow="ra_tuscias"
    export function patobulinti(t: number, m: number): void {
        player.execute("scoreboard players add .suma ra " + (t + m));
    }

    /** statybinė medžiaga */
    //% block="statybinė medžiaga: %n" blockId=ra_statybine
    //% n.shadow="ra_tuscias"
    export function statybine(n: number): void {
        player.execute("scoreboard players add .suma ra " + n);
    }

    /** klasifikuoti kaip rūdą */
    //% block="klasifikuoti kaip rūdą: %n" blockId=ra_ruda
    //% n.shadow="ra_tuscias"
    export function ruda(n: number): void {
        player.execute("scoreboard players add .suma ra " + n);
    }

    /** gamybos tinklelis */
    //% block="gamybos tinklelis %t" blockId=ra_tinklelis
    export function tinklelis(t: RaTinklelis): void {
        player.execute("scoreboard players add .suma ra " + atpazinti(t.tekstas));
    }

    // Atpažįsta formą, kad ir kurioje tinklelio vietoje ji būtų (kaip žaidime ir originale).
    function atpazinti(tekstas: string): number {
        const eil = tekstas.split(" ").join("").trim().split("\n");
        let y0 = 9, y1 = -1, x0 = 9, x1 = -1, kiek = 0;
        for (let y = 0; y < eil.length; y++)
            for (let x = 0; x < eil[y].length; x++)
                if (eil[y].charAt(x) == "#") {
                    kiek++;
                    y0 = Math.min(y0, y); y1 = Math.max(y1, y);
                    x0 = Math.min(x0, x); x1 = Math.max(x1, x);
                }
        if (kiek == 0) return 200000000;
        let f = "";
        for (let y = y0; y <= y1; y++) {
            for (let x = x0; x <= x1; x++) f += eil[y].charAt(x) == "#" ? "#" : ".";
            if (y < y1) f += "/";
        }
        if (f == "#") return 40000;                                 // lentos
        if (f == "##/##") return 20000;                             // darbastalis
        if (f == "#/#") return 30000;                               // lazdelės, fakelas
        if (f == "###/.#./.#.") return 23000009;         // kirtiklis
        if (f == "##/##/.#" || f == "##/##/#.") return 29000033;   // kirvis
        if (f == "#/#/#") return 31000037;             // kastuvas
        if (f == "##/##/##") return 37000039;            // durys
        if (f == "###/#.#/###") return 41000051;      // krosnis
        if (f == "#./.#" || f == ".#/#.") return 43000063;      // žirklės
        if (f == "###/###") return 47000017;              // lova
        return 200000000;                                          // tokios formos nėra
    }
}

//% weight=199 color="#008106" icon="\uf1b2" block="Medžiagos"
namespace ra {
    /** ąžuolo rąstas */
    //% block="`raicons.azuoloRastas` ąžuolo rąstas"
    //% blockId=ra_azuoloRastas
    export function azuoloRastas(): number { return 1; }

    /** beržo rąstas */
    //% block="`raicons.berzoRastas` beržo rąstas"
    //% blockId=ra_berzoRastas
    export function berzoRastas(): number { return 10; }

    /** akacijos rąstas */
    //% block="`raicons.akacijosRastas` akacijos rąstas"
    //% blockId=ra_akacijosRastas
    export function akacijosRastas(): number { return 100; }

    /** mediena */
    //% block="`raicons.mediena` mediena"
    //% blockId=ra_mediena
    export function mediena(): number { return 1000; }

    /** skaldytas akmuo */
    //% block="`raicons.akmuo` skaldytas akmuo"
    //% blockId=ra_akmuo
    export function akmuo(): number { return 3000017; }

    /** žolė */
    //% block="`raicons.zole` žolė"
    //% blockId=ra_zole
    export function zole(): number { return 200000000; }

    /** lava */
    //% block="`raicons.lava` lava"
    //% blockId=ra_lava
    export function lava(): number { return 200000000; }

    /** sielų smėlis */
    //% block="`raicons.smelis` sielų smėlis"
    //% blockId=ra_smelis
    export function smelis(): number { return 200000000; }

    /** [tuščias blokas] */
    //% block="`raicons.tuscias`"
    //% blockId=ra_tuscias color="#8E8E8E"
    export function tuscias(): number { return 200000000; }

    /** lazdelė */
    //% block="`raicons.lazdele` lazdelė"
    //% blockId=ra_lazdele
    export function lazdele(): number { return 5000011; }

    /** anglis */
    //% block="`raicons.anglis` anglis"
    //% blockId=ra_anglis
    export function anglis(): number { return 7000003; }

    /** geležies luitas */
    //% block="`raicons.luitas` geležies luitas"
    //% blockId=ra_luitas
    export function luitas(): number { return 11300027; }

    /** vilna */
    //% block="`raicons.vilna` vilna"
    //% blockId=ra_vilna
    export function vilna(): number { return 13000021; }

    /** anglies rūda */
    //% block="`raicons.angliesRuda` anglies rūda"
    //% blockId=ra_angliesRuda
    export function angliesRuda(): number { return 17000023; }

    /** geležies rūda */
    //% block="`raicons.geleziesRuda` geležies rūda"
    //% blockId=ra_geleziesRuda
    export function geleziesRuda(): number { return 19000013; }

    /** kirtiklis */
    //% block="`raicons.kirtiklis` kirtiklis"
    //% blockId=ra_kirtiklis
    export function kirtiklis(): number { return 53000071; }

    /** kirvis */
    //% block="`raicons.kirvis` kirvis"
    //% blockId=ra_kirvis
    export function kirvis(): number { return 59000029; }

    /** kastuvas */
    //% block="`raicons.kastuvas` kastuvas"
    //% blockId=ra_kastuvas
    export function kastuvas(): number { return 61000051; }

    /** [tuščias įrankis] */
    //% block="`raicons.tusciasIrankis`"
    //% blockId=ra_tusciasIrankis color="#8E8E8E"
    export function tusciasIrankis(): number { return 200000000; }

    /** 2x2 */
    //% blockId=ra_t2 block="2x2" imageLiteralColumns=2 imageLiteralRows=2 gridLiteral=1
    export function t2(forma: string): RaTinklelis { return new RaTinklelis(forma); }

    /** 3x3 */
    //% blockId=ra_t3 block="3x3" imageLiteralColumns=3 imageLiteralRows=3 gridLiteral=1
    export function t3(forma: string): RaTinklelis { return new RaTinklelis(forma); }
}
