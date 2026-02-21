const regionsNames = [
    {
        isoCode: "Dimashq",
        cityInArabic: "الشام",
    },
    {
        isoCode: "Rīf Dimashq",
        cityInArabic: "ريف دمشق",
    },
    {
        isoCode: "Ḩalab",
        cityInArabic: "حلب",
    },
    {
        isoCode: "Ḩimş",
        cityInArabic: "حمص",
    },
    {
        isoCode: "Ḩamāh",
        cityInArabic: "حماه",
    },
    {
        isoCode: "Ar Raqqah",
        cityInArabic: "الرقة",
    },
    {
        isoCode: "Dayr az Zawr",
        cityInArabic: "دير الزور",
    },
    {
        isoCode: "Al Lādhiqīyah",
        cityInArabic: "اللاذقية",
    },
    {
        isoCode: "Ţarţūs",
        cityInArabic: "طرطوس",
    },
    {
        isoCode: "As Suwaydā'",
        cityInArabic: "سويداء",
    },
    {
        isoCode: "Al Ḩasakah",
        cityInArabic: "الحسكة",
    },
    {
        isoCode: "Dar'ā",
        cityInArabic: "درعا",
    },
    {
        isoCode: "Idlib",
        cityInArabic: "إدلب",
    },
    {
        isoCode: "Al Qunayţirah",
        cityInArabic: "القنيطرة",
    },
    
]

const cities = document.getElementById("cities");
const currentDateElement = document.getElementById("current_date");
const currentHijriElement = document.getElementById("current_hijri_date");

const getCities = () => {
    for (let regionsName of regionsNames) {
        cities.innerHTML += `<option value="${regionsName.isoCode}">${regionsName.cityInArabic}</option>`
    }
}

const getCurrentDate = () => {
    const weekday = ["السبت","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","الأحد"];
    let date = new Date();
    let today = weekday[date.getDay()];
    let [year, month, day] =  [date.getFullYear(), date.getMonth() + 1, date.getDate()];  
    return `${day}-${month}-${year} ${today}`
}

const displayCurrentDate = () => {  
    currentDateElement.innerHTML = getCurrentDate();  
}  

const fetchPrayerTimes = () => {
    let specificArea = cities.value;    
    let date = getCurrentDate();
    const apiUrl = `https://api.aladhan.com/v1/timingsByCity/${date}?city=${specificArea}&country=Syria`
    axios.get(apiUrl)
    .then((response) => {
        const prayerTime = response.data.data.timings;
        const hijriDate = response.data.data.date.hijri.date;
        getPrayerTimes(prayerTime, hijriDate);        
    })
    .catch(() => console.log("there is an error"))
}

const getPrayerTimes = (prayerTime, hijriDate) => {
    currentHijriElement.innerHTML = `${hijriDate}`
    const prayerNames = [
        {
            englishName: "Fajr",
            arabicName: "الفجر",
        },
        {
            englishName: "Sunrise",
            arabicName: "الشروق",
        },
        {
            englishName: "Dhuhr",
            arabicName: "الظهر",
        },
        {
            englishName: "Asr",
            arabicName: "العصر",
        },
        {
            englishName: "Sunset",
            arabicName: "الغروب",
        },
        {
            englishName: "Maghrib",
            arabicName: "المغرب",
        },
        {
            englishName: "Isha",
            arabicName: "العشاء",
        },
    ]
    const adhansTimes = document.getElementById("adhans_times");
    adhansTimes.innerHTML = "";
    for( let i = 0; i < prayerNames.length; i++) {
        adhansTimes.innerHTML += `
                    <div id="${prayerNames[i].englishName}">
                        <h3>${prayerNames[i].arabicName}</h3>
                        <span>${prayerTime[prayerNames[i].englishName]}</span>
                    </div>
        `
    }
    
}

const init = () => {
    getCities();
    displayCurrentDate();
    fetchPrayerTimes();
    cities.addEventListener("change", fetchPrayerTimes);
}

init();