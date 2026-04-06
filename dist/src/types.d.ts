export interface Street {
    street: string;
    code: string;
}
export interface LGA {
    name: string;
    default_code: string | null;
    streets: Street[];
}
export interface StateData {
    state: string;
    lgas: LGA[];
}
//# sourceMappingURL=types.d.ts.map