export function parsePositiveInt(value: any, defaultValue: number) {
    const num = Number(value);
    if (!Number.isFinite(num) || num <= 0 || !Number.isInteger(num)) {
        return defaultValue;
    }
    return num;
}