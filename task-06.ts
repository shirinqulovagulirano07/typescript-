const ismlar: Array<string> = [ 'Ali', 'Bilol', 'Aziz', 'Sardor', 'Akmal' ];
function kattaHarf(arr: Array<string>): Array<string> {
    return arr.map(ismlar => ismlar.toUpperCase());
}
function harfBilan(arr: string[], harf: string): string[]{
    return arr.filter(ismlar => ismlar.startsWith(harf));
};
console.log(ismlar);
console.log(kattaHarf(ismlar));
console.log(harfBilan(ismlar, "A"));


