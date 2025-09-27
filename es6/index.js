class Person {
    constructor(name, age) {
    this.name = name;
    this.age = age;
    }
}

class Prosecutor extends Person {
    constructor(name, age) {
        super(name, age);
    }

    prosecute(defendant, caseFile) {
        defendant.caseFile = caseFile;
    }
}

class Defendant extends Person {
    constructor(name, age) {
        super (name, age);
        this.caseFile = null;
    }
}

class Case {
    constructor(title, years, months, days, minAge, maxAge) {
    this.title = title;
    this.years = years;
    this.months = months;
    this.days = days;
    this.minAge = minAge;
    this.maxAge = maxAge;
    }

    computeReleaseDate(startDate = new Date()) {
        let release = new Date(startDate);
        release.setFullYear(release.getFullYear() + this.years);
        release.setMonth(release.getMonth() + this.months);
        release.setDate(release.getDate() + this.days);
        
        return release;
    }
}

class TrialCourt {
    static initiateTrial(defendant, prosecutor) {
        console.log(`Name: ${defendant.name}`);
        console.log(`Age: ${defendant.age} years old`);
        console.log(`Case Title: ${defendant.caseFile.title}`);
        console.log(`Filed by: ${prosecutor.name}`);
    this.getVerdict(defendant);
  }

    static getVerdict(defendant) {
        const caseFile = defendant.caseFile;
        if (defendant.age < caseFile.minAge || defendant.age > caseFile.maxAge) {
                console.log("Verdict: NOT GUILTY");
            } else {
                console.log("Verdict: GUILTY");
                let releaseDate = case1.computeReleaseDate(new Date("2020-12-18"));
                console.log("Release date: " + releaseDate.toDateString()
            );
        }
    }
}

let case1 = new Case ("Malicious Mischief", 3, 3, 3, 18, 75);
let prosecutor = new Prosecutor ("John", 30);
let defendant1 = new Defendant ("Girlie", 5);

prosecutor.prosecute(defendant1, case1);
TrialCourt.initiateTrial(defendant1, prosecutor);


// let case1 = new Case("Malicious Mischief", 3, 3, 3, 18, 75);
// let prosecutor = new Prosecutor ("John", 30);
// let defendant2 = new Defendant ("Onel", 25);

// prosecutor.prosecute(defendant2, case1);
// TrialCourt.initiateTrial(defendant2, prosecutor); 


