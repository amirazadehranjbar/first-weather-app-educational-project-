import moment from "moment-jalaali"
const weekDays = [
    "یکشنبه",   // Sunday
    "دوشنبه",   // Monday
    "سه‌شنبه",  // Tuesday
    "چهارشنبه", // Wednesday
    "پنج‌شنبه", // Thursday
    "جمعه",     // Friday
    "شنبه"      // Saturday
];

const moonths=[
    "فروردین",   // Farvardin
    "اردیبهشت", // Ordibehesht
    "خرداد",     // Khordad
    "تیر",       // Tir
    "مرداد",     // Mordad
    "شهریور",    // Shahrivar
    "مهر",       // Mehr
    "آبان",      // Aban
    "آذر",       // Azar
    "دی",        // Dey
    "بهمن",      // Bahman
    "اسفند"      // Esfand
]


const useGetDate = () => {
    const d = moment();
    const date = `${weekDays[d.day()]} ${d.jDate()} ${moonths[d.jMonth()]} ${d.jYear()}`;
    const time = d.format("HH:mm");
    const monthIndex = d.jMonth();
    return { date, time, monthIndex };
};

export default useGetDate;
