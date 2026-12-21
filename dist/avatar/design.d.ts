/** Labels and choice keys are shared by the editor, the public type and the artwork. */
export declare const choices: {
    face: {
        round: string;
        oval: string;
        square: string;
        heart: string;
        wide: string;
        angular: string;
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
    };
    hairColor: {
        black: string;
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
    };
    eyes: {
        bright: string;
        dots: string;
        wink: string;
        happy: string;
        sleepy: string;
        lashes: string;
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
    };
    glasses: {
        none: string;
        round: string;
        square: string;
        cat: string;
        sun: string;
        hearts: string;
    };
    shirt: {
        stripes: string;
        tee: string;
        overalls: string;
        hoodie: string;
        collar: string;
        scarf: string;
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
export type AvatarDesign = {
    [K in keyof typeof choices]: keyof (typeof choices)[K] & string;
};
export type Trait = keyof AvatarDesign;
export declare const initial: AvatarDesign;
export declare function keys<T extends object>(record: T): (keyof T)[];
export declare function optionLabel<K extends Trait>(key: K, value: AvatarDesign[K]): string;
export declare function designFrom(value?: Partial<AvatarDesign>): AvatarDesign;
export declare function shuffled(): AvatarDesign;
export declare function optionsFor<K extends Trait>(key: K): AvatarDesign[K][];
