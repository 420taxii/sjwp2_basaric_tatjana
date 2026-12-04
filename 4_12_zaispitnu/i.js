

    const osoba = {

ime: "Marko",

predstaviSe() {

console.log(this.ime); // Marko

},

pogresno: () => {

console.log(this.ime); // nije osoba.ime

}

};

osoba.predstaviSe();

osoba.pogresno();
    
