const findTheOldest = function (people) {
    const currentYear = new Date().getFullYear();
    // const sorted = [...people].sort((a, b) => {
    //     const ageB = (b.yearOfDeath || currentYear) - b.yearOfBirth;
    //     const ageA = (a.yearOfDeath || currentYear) - a.yearOfBirth;

    //     return ageB - ageA;
    // });

    // return sorted[0];
    return people.reduce((oldest, currentPerson) => {
        const currentAge = (currentPerson.yearOfDeath || currentYear) - currentPerson.yearOfBirth;
        const oldestAge = (oldest.yearOfDeath || currentYear) - oldest.yearOfBirth;

        if (currentAge > oldestAge) return currentPerson;
        return oldest;
    });
}

// Do not edit below this line
module.exports = findTheOldest;
