
const inventors = [
      { first: 'Albert', last: 'Einstein', year: 1879, passed: 1955 },
      { first: 'Isaac', last: 'Newton', year: 1643, passed: 1727 },
      { first: 'Galileo', last: 'Galilei', year: 1564, passed: 1642 },
      { first: 'Marie', last: 'Curie', year: 1867, passed: 1934 },
      { first: 'Johannes', last: 'Kepler', year: 1571, passed: 1630 },
      { first: 'Nicolaus', last: 'Copernicus', year: 1473, passed: 1543 },
      { first: 'Max', last: 'Planck', year: 1858, passed: 1947 },
      { first: 'Katherine', last: 'Blodgett', year: 1898, passed: 1979 },
      { first: 'Ada', last: 'Lovelace', year: 1815, passed: 1852 },
      { first: 'Sarah E.', last: 'Goode', year: 1855, passed: 1905 },
      { first: 'Lise', last: 'Meitner', year: 1878, passed: 1968 },
      { first: 'Hanna', last: 'Hammarström', year: 1829, passed: 1909 }
    ];

    // 1. Filter the list of inventors for those who were born in the 1500's
    const bornEarly = inventors.filter(inventor => inventor.year >=  1500 && inventor.year <= 1600)
    console.log(bornEarly)

    //  2. Give us an array of the inventors first and last names
    const firstNameLastNames = inventors.map(inventor => `${inventor.first} ${inventor.last}`)
      console.log(firstNameLastNames);

    // 3. Sort the inventors by birthdate, oldest to youngest
  
    const sortByYears = inventors.sort((a, b) => (a.passed - a.year) - (b.passed - b.year));
    console.log(sortByYears);
    
    // 4. How many years did all the inventors live all together?
    const inventorsYears = inventors.reduce((accumulator, inventor) => accumulator + (inventor.passed - inventor.year), 0);
    console.log(inventorsYears);

      //   // Sort the people alphabetically by last name
    const people = [
            'Bernhard, Sandra', 'Bethea, Erin', 'Becker, Carl', 'Bentsen, Lloyd', 'Beckett, Samuel', 'Blake, William', 'Berger, Ric', 'Beddoes, Mick', 'Beethoven, Ludwig',
            'Belloc, Hilaire', 'Begin, Menachem', 'Bellow, Saul', 'Benchley, Robert', 'Blair, Robert', 'Benenson, Peter', 'Benjamin, Walter', 'Berlin, Irving',
            'Benn, Tony', 'Benson, Leana', 'Bent, Silas', 'Berle, Milton', 'Berry, Halle', 'Biko, Steve', 'Beck, Glenn', 'Bergman, Ingmar', 'Black, Elk', 'Berio, Luciano',
            'Berne, Eric', 'Berra, Yogi', 'Berry, Wendell', 'Bevan, Aneurin', 'Ben-Gurion, David', 'Bevel, Ken', 'Biden, Joseph', 'Bennington, Chester', 'Bierce, Ambrose',
            'Billings, Josh', 'Birrell, Augustine', 'Blair, Tony', 'Beecher, Henry', 'Biondo, Frank'
        ];

    // returns the names without the array

    //  const lastNametoFirstName = people.forEach(person => {
    //         const [firstName, lastName] = person.split(', '); // creates an array with two elements, last name and first name
    //         const joinNames = [lastName, firstName].join(', '); // destructures the array into two variables, firstName and lastName and joins them with a comma and space
    //         console.log(joinNames);
    //         return `[lastName, firstName]`;
    // });

    // returns the names in an array after the firstName and the lastName have been swapped

    const swappedNames = people.map(person => {
        const splitPerson= person.split(', '); // when splited it destuctures the array into two elements
        console.log(splitPerson);
        const [lastName, firstName] = splitPerson;
        return `${firstName}, ${lastName}`;
    });
    console.log(swappedNames);

    // Sum up the instances of each of these
    const data = ['car', 'car', 'truck', 'truck', 'bike', 'walk', 'car', 'van', 'bike', 'walk', 'car', 'van', 'car', 'truck' ];

    const transportation = data.reduce((Obj, item) => {
      if(!Obj[item]){
        Obj[item] = 0;
      }
      Obj[item]++;
      return Obj;
    })

    console.log(transportation);

    // const category = document.querySelector('.mw-category');
    // // const links = [...document.querySelectorAll('a')];// convert to an array using the spread operator
    // const links = Array.from(category.querySelectorAll('a'));
    // const de =  links
    //                 .map(link => link.textContent)
    //                 .filter(streetName => streetName.includes('de'));


  // sort the peole aplhabetically by lastName
  const alpha = people.sort((lastOne, firstOne) => {
    const [aLast, aFirst] = lastOne.split(', ');
    const [bLast, bFirst] = firstOne.split(', ');
    return aLast > bLast ? 1 : -1;
  })
  console.log(alpha)

const dataArray = ['car', 'car', 'truck', 'truck', 'bike', 'walk', 'car', 'van', 'bike', 'walk', 'car', 'van', 'car', 'truck' ];

const transportationObj = dataArray.reduce((obj, item) => {
  if(!obj[item]){
    obj[item] = 0;
  }
  obj[item]++;
  return obj;
}, {})
console.log(transportationObj);





