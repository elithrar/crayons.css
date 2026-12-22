/** Labels and choice keys are shared by the editor, the public type and the artwork. */
export declare const choices: {
    face: {
        round: string;
        oval: string;
        square: string;
        heart: string;
        wide: string;
        angular: string;
        chiseled: string;
        oblong: string;
        broad: string;
    };
    skinTone: {
        porcelain: string;
        peach: string;
        sand: string;
        gold: string;
        tan: string;
        bronze: string;
        sienna: string;
        umber: string;
        brown: string;
        deep: string;
    };
    cheeks: {
        none: string;
        blush: string;
        freckles: string;
        rosy: string;
        stars: string;
        stripes: string;
    };
    hair: {
        bald: string;
        buzz: string;
        crop: string;
        curls: string;
        afro: string;
        quiff: string;
        bob: string;
        waves: string;
        buns: string;
        braids: string;
        locs: string;
        mohawk: string;
        pixie: string;
        curtains: string;
        ponytail: string;
        pigtails: string;
        topknot: string;
        cornrows: string;
        puffs: string;
        mullet: string;
        long: string;
        undercut: string;
        flatTop: string;
        sideBraid: string;
        curlyBob: string;
        sweptCurls: string;
        flippedBob: string;
    };
    hairColor: {
        black: string;
        softBlack: string;
        espresso: string;
        chestnut: string;
        ginger: string;
        blond: string;
        silver: string;
        white: string;
        blue: string;
        purple: string;
        pink: string;
    };
    beard: {
        none: string;
        stubble: string;
        moustache: string;
        goatee: string;
        full: string;
        handlebar: string;
        chops: string;
        walrus: string;
        soulPatch: string;
        pointed: string;
    };
    eyes: {
        bright: string;
        dots: string;
        wink: string;
        happy: string;
        sleepy: string;
        lashes: string;
    };
    brows: {
        natural: string;
        straight: string;
        angled: string;
        bold: string;
        arched: string;
        raised: string;
    };
    nose: {
        button: string;
        round: string;
        pointy: string;
        wide: string;
        tiny: string;
        long: string;
    };
    mouth: {
        grin: string;
        smile: string;
        smirk: string;
        tongue: string;
        surprised: string;
        frown: string;
        gap: string;
        kiss: string;
        squiggle: string;
        braces: string;
        fangs: string;
        cat: string;
    };
    glasses: {
        none: string;
        round: string;
        square: string;
        cat: string;
        sun: string;
        hearts: string;
        slimShades: string;
        amber: string;
        winged: string;
    };
    shirt: {
        stripes: string;
        tee: string;
        overalls: string;
        hoodie: string;
        collar: string;
        scarf: string;
        bowTie: string;
        varsity: string;
        sailor: string;
        floral: string;
        biker: string;
        puffer: string;
        linen: string;
        pinstripe: string;
        scoop: string;
    };
    background: {
        paper: string;
        yellow: string;
        orange: string;
        red: string;
        pink: string;
        purple: string;
        blue: string;
        teal: string;
        green: string;
        graphite: string;
    };
};
export type ResolvedDesign = {
    [K in keyof typeof choices]: keyof (typeof choices)[K] & string;
};
/** Earlier portraits have no brow choice. Natural follows the eye expression. */
export type AvatarDesign = Omit<ResolvedDesign, "brows"> & {
    brows?: ResolvedDesign["brows"];
};
export type Trait = keyof AvatarDesign;
export declare const initial: ResolvedDesign;
export declare function keys<T extends object>(record: T): (keyof T)[];
export declare function optionLabel<K extends Trait>(key: K, value: ResolvedDesign[K]): string;
export declare function designFrom(value?: Partial<ResolvedDesign>): ResolvedDesign;
export declare function shuffled(): ResolvedDesign;
export declare function optionsFor<K extends Trait>(key: K): ResolvedDesign[K][];
