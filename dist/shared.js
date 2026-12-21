export function cx(...classes) {
    return classes.filter(Boolean).join(" ");
}
/** Preserve the base artwork when adding a class or a state-dependent class. */
export function part(base, custom) {
    return typeof custom === "function"
        ? (state) => cx(base, custom(state))
        : cx(base, custom);
}
