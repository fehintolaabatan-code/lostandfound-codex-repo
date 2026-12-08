function getMonthName(mn) {
    const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ];

    if (mn < 1 || mn > 12) {
        return "Invalid Month";
    }

    return months[mn - 1];
}

module.exports = getMonthName;