const moment = require('moment');
const Enums = require('./enums')

const momentDateFormat = (date, dateFormat) => {
    if (date != null && date != "") {
        return moment(date).format(dateFormat);
    } else {
        return '-'
    }
}

//get utc date time stamp
exports.getUTCTimestamp = () => {
    var d1 = new Date();
    var utcDate = d1.toUTCString();
    var timeStamp = new Date(utcDate).getTime() / 1000;
    return Math.floor(timeStamp);
};

//get utc date time stamp
exports.convertTimestampToUTCDate = (timeStamp) => {
    var date = new Date(timeStamp * 1000);
    return date.toUTCString();
};

//Add minutes in date
exports.addMinutes = (timeStamp, minutes) => {
    return timeStamp + (minutes * 60 * 1000);
};

//Add hours in date
exports.addHours = (timeStamp, hours) => {
    return timeStamp + (hours * 60 * 60 * 1000);
};

//Add days in date
exports.addDays = (timeStamp, days) => {
    return timeStamp + (days * 24 * 60 * 60 * 1000);
};

//get utc date time stamp
exports.convertTimeStampToFormatDate = (timeStamp) => {
    var date = new Date(timeStamp * 1000);
    return moment(date).format('MMM DD, YYYY');
};

//get utc date time stamp
exports.formatDate = (date, dateFormat) => {
    return moment(date).format(dateFormat);
};

//get formatted local date
exports.getFormattedTodayDate = () => {

    return moment().format('YYYY-MM-DD');
};

exports.convertDateToRelativeDisplayText = (time) => {
    time = time * 1000
    if (time != '' && time != null && time != undefined) {
        let now = new Date();
        let now_utc = getUTCTimestamp(now) * 1000;

        let date = new Date(time),
            diff = ((now_utc - time) / 1000),
            day_diff = Math.floor(diff / 86400);

        if (isNaN(day_diff)/* || day_diff < 0 || day_diff >= 31*/)
            return "--";
        return day_diff == 0 && (
            diff < 60 && "just now" ||
            diff < 120 && "1 min ago" ||
            diff < 3600 && Math.floor(diff / 60) + " mins ago" ||
            diff < 7200 && "1 hr ago" ||
            diff < 86400 && Math.floor(diff / 3600) + " hrs ago") ||
            day_diff < 0 && diff < 60 && "just now" ||
            day_diff == 1 && "Yesterday" ||
            day_diff > 0 && day_diff < 2 && day_diff + " days ago" ||
            momentDateFormat(time, "YYYY-MM-DD");
    } else {
        return "--";
    }

};

exports.checkDateGreater = (fromDate, endDate) => {
    var diffDays = ((Date.parse(endDate) - Date.parse(fromDate)) / 1000);
    if (diffDays > 0) {
        return true;
    } else {
        return false;
    }
}

exports.checkDateGreaterEqual = (fromDate, endDate) => {
    var startDate1 = moment(fromDate, Enums.enmDateFormat.DDMMYYYY);
    var endDate1 = moment(endDate, Enums.enmDateFormat.DDMMYYYY);
    var result = endDate1.diff(startDate1, 'days');

    if (result >= 0) {
        return true;
    } else {
        return false;
    }
}

exports.getDayDifference = (fromDate, endDate) => {
    var diff = Math.abs(endDate - fromDate);
    return Number(Math.floor(diff / (60 * 60 * 24))).toFixed(0);
}

exports.localDate = (date, dateFormat = "YYYY-MM-DD") => {
    return momentDateFormat((date * 1000), dateFormat);
}

exports.getTimeDifference = (startTime, endTime) => {
    const difference = endTime - startTime;
    const differenceInMinutes = difference / 1000 / 60;
    let hours = Math.floor(differenceInMinutes / 60);
    if (hours < 0) {
        hours = 24 + hours;
    }
    let minutes = Math.floor(differenceInMinutes % 60);
    if (minutes < 0) {
        minutes = 60 + minutes;
    }
    const hoursAndMinutes = hours + ":" + (minutes < 10 ? '0' : '') + minutes;
    return hoursAndMinutes;
}

//get day start time
exports.getTodayStartTime = () => {
    return moment().utc().startOf('day').format('X');
};

//get day emd time
exports.getTodayEndTime = () => {
    return moment().utc().endOf('day').format('X');
};

//get month start time
exports.getMonthStartTime = (month, year) => {
    return moment().month(month).year(year).utc().startOf('month').format('X');
};

//get month end time
exports.getMonthEndTime = (month, year) => {
    return moment().month(month).year(year).utc().endOf('month').format('X');
};

//get days of the month
exports.getMonthDays = (month, year) => {
    return moment().month(month).year(year).daysInMonth();
};

//get today's day of the month
exports.getTodayDayNumber = (month, year) => {
    let currentMonth = moment().utc().format('MMMM');
    let currentYear = moment().utc().format('YYYY');
    if ((month.toLowerCase() == currentMonth.toLocaleLowerCase()) && (year == currentYear)) {
        return moment().utc().format('DD');
    } else {
        return moment().month(month).year(year).utc().endOf('month').format('DD');
    }
};
