function correctPolishLetters(string) {
  return string.replace(
    /[ąćęłńóśźż]/g,
    (match) => "acelnoszz"["ąćęłńóśźż".indexOf(match)]
  );
}

console.log(correctPolishLetters("Jędrzej Błądziński"));
console.log(correctPolishLetters("Lech Wałęsa"));
console.log(correctPolishLetters("Maria Skłodowska-Curie"));
