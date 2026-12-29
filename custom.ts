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
        const h = y1 - y0 + 1, w = x1 - x0 + 1;
        if (kiek == 1) return 40000;                       // lentos
        if (kiek == 4 && h == 2 && w == 2) return 20000;   // darbastalis
        if (kiek == 2 && h == 2 && w == 1) return 30000;   // lazdelės
        return 1000000;                                    // tokios formos nėra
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
    export function akmuo(): number { return 1000000; }

    /** žolė */
    //% block="`raicons.zole` žolė"
    //% blockId=ra_zole
    export function zole(): number { return 1000000; }

    /** lava */
    //% block="`raicons.lava` lava"
    //% blockId=ra_lava
    export function lava(): number { return 1000000; }

    /** sielų smėlis */
    //% block="`raicons.smelis` sielų smėlis"
    //% blockId=ra_smelis
    export function smelis(): number { return 1000000; }

    /** [tuščias blokas] */
    //% block="`raicons.tuscias`"
    //% blockId=ra_tuscias color="#8E8E8E"
    export function tuscias(): number { return 1000000; }

    /** 2x2 */
    //% blockId=ra_t2 block="2x2" imageLiteralColumns=2 imageLiteralRows=2 gridLiteral=1
    export function t2(forma: string): RaTinklelis { return new RaTinklelis(forma); }

    /** 3x3 */
    //% blockId=ra_t3 block="3x3" imageLiteralColumns=3 imageLiteralRows=3 gridLiteral=1
    export function t3(forma: string): RaTinklelis { return new RaTinklelis(forma); }
}
