var titles = [
    "@",
    "@H",
    "@He",
    "@Hen",
    "@Henr",
    "@Henry",
    "@HenryN",
    "@HenryNe",
    "@HenryNer",
    "@HenryNerv",
    "@HenryNervo",
    "@HenryNervou",
    "@HenryNervous",
    "@HenryNervou",
    "@HenryNervo",
    "@HenryNerv",
    "@HenryNer",
    "@HenryNe",
    "@HenryN",
    "@Henry",
    "@Henr",
    "@Hen",
    "@He",
    "@H",
    "@"
];
function changeTitle() {
  var index = 0;

  setInterval(function() {
      document.title = titles[index];
      index = (index + 1) % titles.length;
  }, 1000);
}

changeTitle();
