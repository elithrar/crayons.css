/** Labels and choice keys are shared by the editor, the public type and the artwork. */
export const choices = {
    face: {
        round: "Round",
        oval: "Oval",
        square: "Square",
        heart: "Heart",
        wide: "Wide",
        angular: "Angular",
        chiseled: "Chiseled",
        oblong: "Oblong",
        broad: "Broad jaw",
    },
    skinTone: {
        porcelain: "Porcelain",
        peach: "Peach",
        sand: "Sand",
        gold: "Golden",
        tan: "Tan",
        bronze: "Bronze",
        sienna: "Sienna",
        umber: "Umber",
        brown: "Brown",
        deep: "Deep brown",
    },
    cheeks: {
        none: "None",
        blush: "Blush",
        freckles: "Freckles",
        rosy: "Rosy freckles",
        stars: "Stars",
        stripes: "Stripes",
    },
    hair: {
        bald: "Bald",
        buzz: "Buzz cut",
        crop: "Crop",
        curls: "Curls",
        afro: "Afro",
        quiff: "Quiff",
        bob: "Bob",
        waves: "Waves",
        buns: "Space buns",
        braids: "Braids",
        locs: "Locs",
        mohawk: "Mohawk",
        pixie: "Pixie cut",
        curtains: "Curtains",
        ponytail: "High ponytail",
        pigtails: "Pigtails",
        topknot: "Top knot",
        cornrows: "Cornrows",
        puffs: "Puffs",
        mullet: "Mullet",
        long: "Long and straight",
        undercut: "Undercut",
        flatTop: "Flat top",
        sideBraid: "Side braid",
        curlyBob: "Curly bob",
        sweptCurls: "Side-swept curls",
        flippedBob: "Flipped bob",
    },
    hairColor: {
        black: "Black",
        softBlack: "Soft black",
        espresso: "Espresso",
        chestnut: "Chestnut",
        ginger: "Ginger",
        blond: "Blond",
        silver: "Silver",
        white: "White",
        blue: "Blue",
        purple: "Purple",
        pink: "Pink",
    },
    beard: {
        none: "None",
        stubble: "Stubble",
        moustache: "Moustache",
        goatee: "Goatee",
        full: "Full beard",
        handlebar: "Handlebar",
        chops: "Mutton chops",
        walrus: "Walrus",
        soulPatch: "Soul patch",
        pointed: "Pointed beard",
    },
    eyes: {
        bright: "Bright",
        dots: "Dots",
        wink: "Wink",
        happy: "Happy",
        sleepy: "Sleepy",
        lashes: "Lashes",
    },
    brows: {
        natural: "Natural",
        straight: "Straight",
        angled: "Angled",
        bold: "Bold",
        arched: "Arched",
        raised: "One raised",
    },
    nose: {
        button: "Button",
        round: "Round",
        pointy: "Pointy",
        wide: "Wide",
        tiny: "Tiny",
        long: "Long",
    },
    mouth: {
        grin: "Grin",
        smile: "Smile",
        smirk: "Smirk",
        tongue: "Tongue out",
        surprised: "Surprised",
        frown: "Frown",
        gap: "Gap tooth",
        kiss: "Kiss",
        squiggle: "Squiggle",
        braces: "Braces",
        fangs: "Fangs",
        cat: "Cat smile",
    },
    glasses: {
        none: "None",
        round: "Round",
        square: "Square",
        cat: "Cat eye",
        sun: "Sunglasses",
        hearts: "Hearts",
        slimShades: "Slim shades",
        amber: "Amber sunglasses",
        winged: "Winged shades",
    },
    shirt: {
        stripes: "Stripes",
        tee: "T-shirt",
        overalls: "Overalls",
        hoodie: "Hoodie",
        collar: "Collar",
        scarf: "Scarf",
        bowTie: "Bow tie",
        varsity: "Varsity jacket",
        sailor: "Sailor",
        floral: "Flower shirt",
        biker: "Biker jacket",
        puffer: "Puffer jacket",
        linen: "Linen blouse",
        pinstripe: "Blue pinstripes",
        scoop: "Black scoop neck",
    },
    background: {
        paper: "Paper",
        yellow: "Yellow",
        orange: "Orange",
        red: "Red",
        pink: "Pink",
        purple: "Purple",
        blue: "Blue",
        teal: "Teal",
        green: "Green",
        graphite: "Graphite",
    },
};
export const initial = {
    face: "round",
    skinTone: "tan",
    cheeks: "rosy",
    hair: "curls",
    hairColor: "espresso",
    beard: "none",
    eyes: "bright",
    brows: "natural",
    nose: "button",
    mouth: "grin",
    glasses: "none",
    shirt: "stripes",
    background: "yellow",
};
// The keys of these module-owned records are exactly their declared choices.
export function keys(record) {
    return Object.keys(record);
}
export function optionLabel(key, value) {
    return String(choices[key][value]);
}
export function designFrom(value) {
    const result = { ...initial };
    function read(key) {
        const option = value?.[key];
        if (typeof option === "string" && Object.hasOwn(choices[key], option))
            result[key] = option;
    }
    keys(choices).forEach(read);
    return result;
}
export function shuffled() {
    const result = { ...initial };
    function draw(key) {
        const options = optionsFor(key);
        result[key] = options[Math.floor(Math.random() * options.length)] ?? initial[key];
    }
    keys(choices).forEach(draw);
    // Give bare faces a fair shot, too.
    if (Math.random() < 0.5)
        result.beard = "none";
    if (Math.random() < 0.5)
        result.glasses = "none";
    return result;
}
export function optionsFor(key) {
    // ResolvedDesign maps this same key to the literal keys of its choice record.
    return Object.keys(choices[key]);
}
