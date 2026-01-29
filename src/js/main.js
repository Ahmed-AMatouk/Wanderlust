let navItems = document.querySelectorAll(".nav-item");
let Items = document.querySelectorAll(".view");
let Title = document.querySelectorAll(".header-title");
function navigateTo(navItemsName) {
    for (let j = 0; j < navItems.length; j++) {
        navItems[j].classList.remove("active");
        Items[j].classList.remove("active");
        Title[j].classList.add("hidden");
    }
    navItems[navItemsName].classList.add("active");
    Items[navItemsName].classList.add("active"); 
    Title[navItemsName].classList.remove("hidden");
    
}
for (let i = 0; i < navItems.length; i++) {
    navItems[i].addEventListener("click",function() {
        navigateTo(i);
    })
}
document.getElementById("go-to-dashboard-btn").addEventListener("click", function() {
    navigateTo(0);
});
document.getElementById("go-to-dashboard-events-btn").addEventListener("click", function() {
    navigateTo(0);
});
document.getElementById("go-to-dashboard-weather-btn").addEventListener("click", function() {
    navigateTo(0);
});
document.getElementById("go-to-dashboard-long-weekends-btn").addEventListener("click", function() {
    navigateTo(0);
});
document.getElementById("go-to-dashboard-sun-times-btn").addEventListener("click", function() {
    navigateTo(0);
});
document.getElementById("start-exploring-btn").addEventListener("click", function() {
    navigateTo(0);
});

// current date and time

function updateDateTime() {
    const date = new Date();
    const formatted = date.toDateString().split(" ").slice(0, -1).join(", ") + ", " + date.toLocaleTimeString();
    document.getElementById("current-datetime").innerHTML = formatted;
}
setInterval(updateDateTime, 1000);







let countryCode="";
let year = "2026";
async function dashboard(){
    let httpCon = await fetch("https://date.nager.at/api/v3/AvailableCountries");
    let dataCon = await httpCon.json();
    for (let i = 0; i < dataCon.length; i++) {
        document.querySelector(".custom-select-options").innerHTML += `
        <div class="custom-select-option" data-value="${dataCon[i].countryCode}" data-name="${dataCon[i].name}">
        <img src="https://flagcdn.com/w40/${dataCon[i].countryCode.toLowerCase()}.png" alt="${dataCon[i].countryCode}" class="flag-img" onerror="this.style.display='none'">
        <span class="country-name">${dataCon[i].name}</span>
        <span class="country-code">${dataCon[i].countryCode}</span>
        </div>
        `;
        
    }
    // select country custom dropdown
    let countryCustom = document.getElementById("global-country-custom");
    countryCustom.addEventListener("click", function(e) {
        e.currentTarget.querySelector(".custom-select-trigger").classList.toggle("open");
        e.currentTarget.querySelector(".custom-select-dropdown").classList.toggle("open");
    });
    let searchcustom = countryCustom.querySelector(".custom-select-search");
    searchcustom.addEventListener("click", function(e) {
        e.stopPropagation();
    });
    document.addEventListener("click", function(e) {
        if (!countryCustom.contains(e.target)) {
            document.querySelector(".custom-select-trigger").classList.remove("open");
            document.querySelector(".custom-select-dropdown").classList.remove("open");
            
        }
    });

    let searchInput = countryCustom.querySelector(".custom-select-search input");
    let itemsInput = countryCustom.querySelectorAll(".custom-select-option");
    searchInput.addEventListener("input", function(e) {
        let filter = e.target.value.toLowerCase();
        itemsInput.forEach(function(item) {
            let text = item.textContent.toLowerCase();
            if (text.includes(filter)) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }
        });
    });
    let countryRec = document.getElementById("selected-destination");
    itemsInput.forEach(function(item) {
        item.addEventListener("click",async function(e) {
            countryCustom.querySelector(".custom-select-trigger .selected-text").textContent = item.querySelector(".country-name").textContent;
            countryCustom.querySelector(".flag").innerHTML = "";
            countryCustom.querySelector(".flag").appendChild(item.querySelector(".flag-img").cloneNode(true));
            countryCode = item.dataset.value;
            hoidays(countryCode, year);
            events(countryCode);
            weather(countryCode);
            longWeekend(countryCode , year);
            suntimes(countryCode);
            console.log(countryCode);

            // Fetch capital of selected country
            let httpCap = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode.toLocaleLowerCase()}`);
            let dataCap = await httpCap.json();
            
            console.log(dataCap[0].capital[0]);
            
            let cityOption = cityCustom.querySelector(".simple-select-option");
            cityOption.textContent = dataCap[0].capital[0];
            cityOption.classList.remove("no-results");
            cityCustom.querySelector(".simple-select-trigger .selected-text").textContent = dataCap[0].capital[0];

            countryRec.classList.add("selected-destination");
            countryRec.classList.remove("hidden");
            countryRec.innerHTML = `
                <div class="selected-flag">
                  <img id="selected-country-flag" src="https://flagcdn.com/w80/${countryCode.toLowerCase()}.png" alt="${countryCode}" onerror="this.style.display='none'">
                </div>
                <div class="selected-info">
                  <span class="selected-country-name" id="selected-country-name">${dataCap[0].name.common}</span>
                  <span class="selected-city-name" id="selected-city-name">• ${dataCap[0].capital[0]}</span>
                </div>
                <button class="clear-selection-btn" id="clear-selection-btn">
                  <i class="fa-solid fa-xmark"></i>
                </button>
            `
        });
    });

    let yearCustom = document.getElementById("global-year-simple");
    yearCustom.addEventListener("click", function(e) {
        e.currentTarget.querySelector(".simple-select-trigger").classList.toggle("open");
        e.currentTarget.querySelector(".simple-select-dropdown").classList.toggle("open");
    });
    document.addEventListener("click", function(e) {
        if (!yearCustom.contains(e.target)) {
            yearCustom.querySelector(".simple-select-trigger").classList.remove("open");
            yearCustom.querySelector(".simple-select-dropdown").classList.remove("open");
            
        }
    });

    // year selection
    let yearAll = yearCustom.querySelectorAll(".simple-select-option");
    yearAll.forEach(function(item) {
        item.addEventListener("click",function(e) {
            yearAll.forEach(function(i) {
                i.classList.remove("selected");
            });
            yearCustom.querySelector(".simple-select-trigger .selected-text").textContent = item.textContent;
            year = item.dataset.value;
            if (countryCode !== "") {
                hoidays(countryCode, year);
                longWeekend(countryCode , year);
            };
            e.currentTarget.classList.add("selected");


        });
    });
    
    
    // city selection
    let cityCustom = document.getElementById("global-city-simple");
    cityCustom.querySelector(".simple-select-option").innerHTML = "Select a country first";
    cityCustom.querySelector(".simple-select-option").classList.add("no-results");
    cityCustom.addEventListener("click", function(e) {
        e.currentTarget.querySelector(".simple-select-trigger").classList.toggle("open");
        e.currentTarget.querySelector(".simple-select-dropdown").classList.toggle("open");
    });
    document.addEventListener("click", function(e) {
        if (!cityCustom.contains(e.target)) {
            cityCustom.querySelector(".simple-select-trigger").classList.remove("open");
            cityCustom.querySelector(".simple-select-dropdown").classList.remove("open");
            
        }
    });

    
    document.getElementById("global-search-btn").addEventListener("click", async function() {
        if (countryCode === "") {
            const Toast = Swal.mixin({
                toast: true,
                position: "bottom-end",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                didOpen: (toast) => {
                    toast.onmouseenter = Swal.stopTimer;
                    toast.onmouseleave = Swal.resumeTimer;
                }
            });
            Toast.fire({
                background: "#5a0303",
                color: "#fff",
                icon: "error",
                title: "please select a country first",
                
            });
        }
        else {
            
            let httpCouontry = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode.toLocaleLowerCase()}`);
            let dataCountry = await httpCouontry.json();
            document.getElementById("dashboard-country-info-section").classList.remove("hidden");
            const Toast = Swal.mixin({
                toast: true,
                position: "bottom-end",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                didOpen: (toast) => {
                    toast.onmouseenter = Swal.stopTimer;
                    toast.onmouseleave = Swal.resumeTimer;
                }
            });
            Toast.fire({
                background: "#059669",
                color: "#fff",
                icon: "success",
                title: `Exploring ${dataCountry[0].name.common}, ${dataCountry[0].capital}!`,
                
            });

            
            let dashboardCountry = document.getElementById("dashboard-country-info");
            dashboardCountry.querySelector(".dashboard-country-title h3").innerHTML = dataCountry[0].name.common;
            dashboardCountry.querySelector(".dashboard-country-title .official-name").innerHTML = dataCountry[0].name.official;
            dashboardCountry.querySelector(".dashboard-country-title .region").innerHTML = `${dataCountry[0].region} • ${dataCountry[0].subregion}`;
            dashboardCountry.querySelector(".dashboard-local-time .local-time-zone").innerHTML = dataCountry[0].timezones[0];
            dashboardCountry.querySelector(".dashboard-country-detail .country").innerHTML = dataCountry[0].name.common;
            dashboardCountry.querySelector(".dashboard-country-detail .population").innerHTML = dataCountry[0].population;
            dashboardCountry.querySelector(".dashboard-country-detail .area").innerHTML = dataCountry[0].area;
            dashboardCountry.querySelector(".dashboard-country-detail .continent").innerHTML = dataCountry[0].continents[0];
            dashboardCountry.querySelector(".dashboard-country-detail .calling-code").innerHTML = dataCountry[0].idd.root;
            dashboardCountry.querySelector(".dashboard-country-detail .driving-side").innerHTML = dataCountry[0].car.side;
            dashboardCountry.querySelector(".dashboard-country-detail .week-start").innerHTML = dataCountry[0].startOfWeek;
            dashboardCountry.querySelector(".dashboard-country-extra .currency").innerHTML = dataCountry[0].currencies[Object.keys(dataCountry[0].currencies)[0]].name + ` (${Object.keys(dataCountry[0].currencies)[0]} ${dataCountry[0].currencies[Object.keys(dataCountry[0].currencies)[0]].symbol})`;
            dashboardCountry.querySelector(".dashboard-country-extra .language").innerHTML = Object.values(dataCountry[0].languages)[0];
            dashboardCountry.querySelector(".dashboard-country-extra .neighbors").innerHTML = dataCountry[0].borders ? dataCountry[0].borders.map(code => `<span class="extra-tag">${code}</span>`).join('') : "No neighbors";
            dashboardCountry.querySelector(".dashboard-country-actions .btn-map-link").href = dataCountry[0].maps.googleMaps;

            setInterval(() => {
                dashboardCountry.querySelector("#country-local-time").innerHTML = country(dataCountry[0].timezones[0]);
            }, 1000);
            dashboardCountry.querySelector(".dashboard-country-header img").src = `https://flagcdn.com/w160/${countryCode.toLowerCase()}.png`;
        }



    });
}


async function hoidays(code, year) {
    let emptyView = document.getElementById("holidays-without-content");
    let cards = document.getElementById("holidays-content");
    if (code === 0) {
        emptyView.classList.remove("hidden");
        cards.classList.add("hidden");
        return;
    }
    let httpHoli = await fetch(
        `https://date.nager.at/api/v3/PublicHolidays/${year}/${code}`
    );
    let dataHoli = await httpHoli.json();

    
        
    

    emptyView.classList.add("hidden");
    cards.classList.remove("hidden");

    let selectionHoli = document.getElementById("holidays-selection");
    selectionHoli.querySelector(".current-selection-badge img").src =
        `https://flagcdn.com/w40/${code.toLowerCase()}.png`;

    let country = await fetch(
        `https://restcountries.com/v3.1/alpha/${code.toLowerCase()}`
    );
    let countryData = await country.json();

    selectionHoli.querySelector("span.coun").textContent =
        countryData[0].name.common;
    selectionHoli.querySelector("span.selection-year").textContent = year;

    let monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    cards.innerHTML = "";

    dataHoli.forEach((holiday, index) => {
        let dayDate = new Date(holiday.date);

        cards.insertAdjacentHTML("beforeend", `
            <div class="holiday-card">
                <div class="holiday-card-header">
                    <div class="holiday-date-box">
                        <span class="day">${holiday.date.split("-")[2]}</span>
                        <span class="month">${monthNames[parseInt(holiday.date.split("-")[1]) - 1]}</span>
                    </div>
                    <button class="holiday-action-btn" data-index="${index}">
                        <i class="fa-regular fa-heart"></i>
                    </button>
                </div>

                <h3>${holiday.localName}</h3>
                <p class="holiday-name">${holiday.name}</p>

                <div class="holiday-card-footer">
                    <span class="holiday-day-badge">
                        <i class="fa-regular fa-calendar"></i>
                        ${days[dayDate.getDay()]}
                    </span>
                    <span class="holiday-type-badge">${holiday.types[0]}</span>
                </div>
            </div>
        `);
    });

    cards.querySelectorAll(".holiday-action-btn").forEach(btn => {
        btn.addEventListener("click", e => {
            let i = e.currentTarget.dataset.index;
            let holiday = dataHoli[i];
            addMyPlans("holiday",holiday.localName,holiday.date,countryData[0].name.common);
        });
    });
}

async function events(code) {
    let emptyView = document.getElementById("events-without-content");
    let cards = document.getElementById("events-content");
    if (!code) {
        emptyView.classList.remove("hidden");
        cards.classList.add("hidden");
        return;
    }
    let httpEve = await fetch(
        `https://app.ticketmaster.com/discovery/v2/events.json?apikey=pg8GFdHELRYBczZ56vi8BMMKF0wAiYwP&countryCode=${code}`
    );
    let dataEve = await httpEve.json();

    let selectionEve = document.getElementById("events-view");
    selectionEve.querySelector("img").src =
        `https://flagcdn.com/w40/${code.toLowerCase()}.png`;

    let country = await fetch(`https://restcountries.com/v3.1/alpha/${code.toLowerCase()}`);
    let countryData = await country.json();

    selectionEve.querySelector("span.coun").textContent =
        countryData[0].name.common;
    selectionEve.querySelector("span.selection-city").textContent =
        countryData[0].capital?.[0] || "";

    

    if (!dataEve._embedded || !Array.isArray(dataEve._embedded.events)) {
        emptyView.classList.remove("hidden");
        cards.classList.add("hidden");
        return;
    }

    emptyView.classList.add("hidden");
    cards.classList.remove("hidden");
    cards.innerHTML = "";

    dataEve._embedded.events.forEach((event, index) => {
        cards.insertAdjacentHTML("beforeend", `
            <div class="event-card">
                <div class="event-card-image">
                    <img src="${event.images?.[0]?.url || ''}">
                    <span class="event-card-category">
                        ${event.classifications?.[0]?.genre?.name || ''}
                    </span>
                    <button class="event-card-save" data-index="${index}">
                        <i class="fa-regular fa-heart"></i>
                    </button>
                </div>

                <div class="event-card-body">
                    <h3>${event.name}</h3>

                    <div class="event-card-info">
                        <div>
                            <i class="fa-regular fa-calendar"></i>
                            ${event.dates.start.localDate}
                        </div>
                        <div>
                            <i class="fa-solid fa-location-dot"></i>
                            ${event._embedded.venues[0].name},
                            ${event._embedded.venues[0].city.name}
                        </div>
                    </div>

                    <div class="event-card-footer">
                        <button class="btn-event" data-index="${index}">
                            <i class="fa-regular fa-heart"></i> Save
                        </button>
                        <a href="${event.url}" target="_blank" class="btn-buy-ticket">
                            <i class="fa-solid fa-ticket"></i> Buy Tickets
                        </a>
                    </div>
                </div>
            </div>
        `);
    });

    cards.querySelectorAll(".event-card-save, .btn-event").forEach(btn => {
        btn.addEventListener("click", e => {
            let i = e.currentTarget.dataset.index;
            let event = dataEve._embedded.events[i];

            addMyPlans("event",event.name,event.dates.start.localDate,countryData[0].name.common
            );
        });
    });
}


async function weather(code) {
    let selectionWea = document.getElementById("weather-view");
    if (!code) {
        selectionWea.querySelector(".empty-state").classList.remove("hidden");
        selectionWea.querySelector("#weather-content").classList.add("hidden");
        return;
    }
    let httpweather = await fetch(`https://restcountries.com/v3.1/alpha/${code.toLocaleLowerCase()}`);
    let dataweather = await httpweather.json();
    let httpWea = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${dataweather[0].capitalInfo.latlng[0]}&longitude=${dataweather[0].capitalInfo.latlng[1]}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=auto`)
    let dataWea = await httpWea.json();

    if (dataWea.error || dataWea === undefined) {
        selectionWea.querySelector(".empty-state").classList.remove("hidden");
        selectionWea.querySelector("#weather-content").classList.add("hidden");
    }
    else{
        selectionWea.querySelector(".empty-state").classList.add("hidden");
        selectionWea.querySelector("#weather-content").classList.remove("hidden");
        selectionWea.querySelector("img").src = `https://flagcdn.com/w40/${code.toLowerCase()}.png`;
        let country = await fetch(`https://restcountries.com/v3.1/alpha/${code.toLocaleLowerCase()}`);
        let countryData = await country.json();
        selectionWea.querySelector("span.coun").innerHTML = countryData[0].name.common;
        selectionWea.querySelector("span.selection-city").innerHTML = ` ${countryData[0].capital[0]}`;
        selectionWea.querySelector(".cityWeather").innerHTML = ` ${countryData[0].capital[0]}`;
        let date = new Date();
        let options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        selectionWea.querySelector(".weather-time").innerHTML = date.toLocaleDateString(undefined, options);
        selectionWea.querySelector(".weather-hero-main .temp-value").innerHTML = dataWea.current.temperature_2m;
        
        let weatherCode = dataWea.current.weather_code;
        
        selectionWea.querySelector(".weather-hero-icon i").className = `fa-solid ${getWeatherInfo(weatherCode).icon}`;
        selectionWea.querySelector(".weather-hero-card").className = `weather-hero-card ${getWeatherInfo(weatherCode).class}`;
        selectionWea.querySelector(".weather-condition").innerHTML = getWeatherInfo(weatherCode).text;
        selectionWea.querySelector(".weather-feels").innerHTML = `We feel like ${dataWea.current.apparent_temperature}°C`;
        
        selectionWea.querySelector(".weather-high-low .high").innerHTML = `<i class="fa-solid fa-arrow-up"></i> ${dataWea.daily.temperature_2m_max[0]}°C`;
        selectionWea.querySelector(".weather-high-low .low").innerHTML = `<i class="fa-solid fa-arrow-down"></i> ${dataWea.daily.temperature_2m_min[0]}°C`;
        console.log(dataWea.current.relative_humidity_2m);
        
        selectionWea.querySelector(".weather-detail-card .vlueOfHumidity").innerHTML = `${dataWea.current.relative_humidity_2m}%`;
        selectionWea.querySelector(".weather-detail-card .valueOfWind").innerHTML = `${dataWea.current.wind_speed_10m} km/h`;
        selectionWea.querySelector(".weather-detail-card .valueOfUV").innerHTML = dataWea.current.uv_index;
        selectionWea.querySelector(".weather-detail-card .valueOfPrecip").innerHTML =  `${dataWea.daily.precipitation_sum[0]} mm`;
        
        
        let hourlyCards = selectionWea.querySelector(".weather-section .hourly-scroll")
        hourlyCards.innerHTML = "";
        let timeNow = new Date();
        let currentHour = timeNow.getHours();
        for (let i = currentHour; i < currentHour+24; i++) {
            hourlyCards.innerHTML += `
                <div class="hourly-item ${i === currentHour?`now`:`''`}">
                    <span class="hourly-time">${i === currentHour?`now`: dataWea.hourly.time[i].split('T')[1].slice(0, 5)}</span>
                    <div class="hourly-icon"><i class="fa-solid ${getWeatherInfo(dataWea.hourly.weather_code[i]).icon}"></i></div>
                    <span class="hourly-temp">${dataWea.hourly.temperature_2m[i]}°C</span>
                </div>
            `
            
        }

        let dailyCards = selectionWea.querySelector(".weather-section .forecast-list")
        dailyCards.innerHTML = "";
        let days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        for (let i = 0; i < dataWea.daily.time.length; i++) {
            let day = new Date(dataWea.daily.time[i]);
            dailyCards.innerHTML += `
                <div class="forecast-day ${i === 0?`today`:``}">
                    <div class="forecast-day-name"><span class="day-label">${i === 0 ? "Today" : days[day.getDay()]}</span><span class="day-date">${day.getDate()} ${day.toLocaleString('default', { month: 'short' })}</span>
                    </div>
                    <div class="forecast-icon"><i class="fa-solid ${getWeatherInfo(dataWea.daily.weather_code[i]).icon}"></i></div>
                    <div class="forecast-temps"><span class="temp-max">${dataWea.daily.temperature_2m_max[i]}°</span><span class="temp-min">${dataWea.daily.temperature_2m_min[i]}°</span></div>
                    <div class="forecast-precip"></div>
                </div>
            `
            
        }
    }



}

function getWeatherInfo(code) {
  if (code === 0) {
    return {
      text: "Clear Sky",
      class: "weather-sunny",
      icon: "fa-solid fa-sun"
    };
  }

  if ([1, 2, 3].includes(code)) {
    const textMap = {
      1: "Mainly Clear",
      2: "Partly Cloudy",
      3: "Overcast"
    };
    return {
      text: textMap[code],
      class: "weather-cloudy",
      icon: "fa-solid fa-cloud"
    };
  }

  if ([45, 48].includes(code)) {
    return {
      text: "Foggy",
      class: "weather-foggy",
      icon: "fa-solid fa-smog"
    };
  }

  if ([51, 53, 55].includes(code)) {
    return {
      text: "Drizzle",
      class: "weather-rainy",
      icon: "fa-solid fa-cloud-rain"
    };
  }

  if ([61, 63, 65].includes(code)) {
    const textMap = {
      61: "Light Rain",
      63: "Moderate Rain",
      65: "Heavy Rain"
    };
    return {
      text: textMap[code],
      class: "weather-rainy",
      icon: "fa-solid fa-cloud-showers-heavy"
    };
  }

  if ([71, 73, 75].includes(code)) {
    const textMap = {
      71: "Light Snow",
      73: "Moderate Snow",
      75: "Heavy Snow"
    };
    return {
      text: textMap[code],
      class: "weather-snowy",
      icon: "fa-solid fa-snowflake"
    };
  }

  if ([80, 81, 82].includes(code)) {
    return {
      text: "Rain Showers",
      class: "weather-rainy",
      icon: "fa-solid fa-cloud-showers-heavy"
    };
  }

  if ([95, 96, 99].includes(code)) {
    return {
      text: "Thunderstorm",
      class: "weather-stormy",
      icon: "fa-solid fa-cloud-bolt"
    };
  }

  return {
    text: "Unknown Weather",
    class: "weather-default",
    icon: "fa-solid fa-cloud"
  };
}



async function longWeekend(code, year) {
    let selectionLongWeekend = document.getElementById("long-weekends-view");
    if (!code) {
        selectionLongWeekend.querySelector(".empty-state").classList.remove("hidden");
        selectionLongWeekend.querySelector("#lw-content").classList.add("hidden");
        return;
    }
    let httpLong = await fetch(`https://date.nager.at/api/v3/LongWeekend/${year}/${code}`);
    let dataLong = await httpLong.json();


    if (!Array.isArray(dataLong) || dataLong.length === 0) {
        selectionLongWeekend.querySelector(".empty-state").classList.remove("hidden");
        selectionLongWeekend.querySelector("#lw-content").classList.add("hidden");
        return;
    }

    selectionLongWeekend.querySelector(".empty-state").classList.add("hidden");
    selectionLongWeekend.querySelector("#lw-content").classList.remove("hidden");

    selectionLongWeekend.querySelector(".current-selection-badge img").src =
        `https://flagcdn.com/w40/${code.toLowerCase()}.png`;

    let country = await fetch(`https://restcountries.com/v3.1/alpha/${code.toLowerCase()}`);
    let countryData = await country.json();

    selectionLongWeekend.querySelector("span.coun").textContent =
        countryData[0].name.common;
    selectionLongWeekend.querySelector("span.selection-year").textContent = year;

    let cards = document.getElementById("lw-content");
    let days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
    cards.innerHTML = "";

    dataLong.forEach((item, i) => {
        let date = new Date(item.startDate);

        cards.insertAdjacentHTML("beforeend", `
            <div class="lw-card">
                <div class="lw-card-header">
                    <span class="lw-badge">
                        <i class="fa-solid fa-calendar-days"></i> ${item.dayCount} Days
                    </span>
                    <button class="holiday-action-btn" data-index="${i}">
                        <i class="fa-regular fa-heart"></i>
                    </button>
                </div>

                <h3>Long Weekend #${i + 1}</h3>

                <div class="lw-dates">
                    <i class="fa-regular fa-calendar"></i>
                    ${item.startDate} - ${item.endDate}
                </div>

                ${
                    item.needBridgeDay
                        ? `<div class="lw-info-box warning">
                            <i class="fa-solid fa-circle-info"></i>
                            Requires taking a bridge day off
                          </div>`
                        : `<div class="lw-info-box success">
                            <i class="fa-solid fa-check-circle"></i>
                            No extra days off needed!
                          </div>`
                }

                <div class="lw-days-visual">
                    ${
                        Array.from({ length: item.dayCount }, (_, index) => {
                            let dayDate = new Date(date);
                            dayDate.setDate(dayDate.getDate() + index);
                            return `
                                <div class="lw-day ${[0,6].includes(dayDate.getDay()) ? 'weekend' : ''}">
                                    <span class="name">${days[dayDate.getDay()]}</span>
                                    <span class="day-type num">${dayDate.getDate()}</span>
                                </div>
                            `;
                        }).join("")
                    }
                </div>
            </div>
        `);
    });

    cards.querySelectorAll(".holiday-action-btn").forEach(btn => {
        btn.addEventListener("click", e => {
            let i = e.currentTarget.dataset.index;
            addMyPlans(
                "longweekend",
                `Long Weekend from ${dataLong[i].startDate} to ${dataLong[i].endDate}`,
                `${dataLong[i].startDate} to ${dataLong[i].endDate}`,
                countryData[0].name.common
            );
        });
    });
}


async function curcurrencyConverter() {
    let result = document.getElementById("currency-result");
    result.classList.add("hidden");
    document.getElementById("swap-currencies-btn").addEventListener("click", function() {
        let fromCurrency = document.getElementById("currency-from").value;
        let toCurrency = document.getElementById("currency-to").value;
        document.getElementById("currency-from").value = toCurrency;
        document.getElementById("currency-to").value = fromCurrency;
    });
    
    let populers = document.getElementById("popular-currencies");
    populers.querySelectorAll(".popular-currency-card").forEach(function(item) {
        item.addEventListener("click", () => document.getElementById("currency-to").value =item.querySelector(".code").textContent);
        
    });
    document.getElementById("convert-btn").addEventListener("click", async function() {
        let fromCurrency = document.getElementById("currency-from").value;
        let toCurrency = document.getElementById("currency-to").value;
        let amount = document.getElementById("currency-amount").value;
        let httpConv = await fetch(`https://v6.exchangerate-api.com/v6/266ce81cb1865166f22d32a7/pair/${fromCurrency}/${toCurrency}/${amount}`);
        let dataConv = await httpConv.json();
        if (dataConv.result === "success") {
            result.classList.remove("hidden");
            result.querySelector(".conversion-from .amount").innerHTML = amount;
            result.querySelector(".conversion-from .currency-code").innerHTML = fromCurrency;
            result.querySelector(".conversion-to .amount").innerHTML = dataConv.conversion_result;
            result.querySelector(".conversion-to .currency-code").innerHTML = toCurrency;
            result.querySelector(".exchange-rate-info p").innerHTML = `1 ${fromCurrency} = ${dataConv.conversion_rate} ${toCurrency}`;
            result.querySelector(".exchange-rate-info small").innerHTML = `Last updated: ${dataConv.time_last_update_utc}`;
        }
    });
}

async function suntimes(code) {
    let suntimes = document.getElementById("sun-times-view");
    if (!code) {
        suntimes.querySelector(".empty-state").classList.remove("hidden");
        suntimes.querySelector(".sun-times-layout").classList.add("hidden");
        return;
    }
    let country = await fetch(`https://restcountries.com/v3.1/alpha/${code.toLocaleLowerCase()}`);
    let countryData = await country.json();
    
    const today = new Date().toISOString().split("T")[0];
    let httpSun = await fetch(`https://api.sunrise-sunset.org/json?lat=${countryData[0].capitalInfo.latlng[0]}&lng=${countryData[0].capitalInfo.latlng[1]}&date=${today}&formatted=0`);
    let dataSun = await httpSun.json();
    console.log(dataSun);
    if (dataSun.status !== "OK" || dataSun === undefined) {
        suntimes.querySelector(".empty-state").classList.remove("hidden");
        suntimes.querySelector(".sun-times-layout").classList.add("hidden");
    }
    else{
        suntimes.querySelector(".empty-state").classList.add("hidden");
        suntimes.querySelector(".sun-times-layout").classList.remove("hidden");
    
        suntimes.querySelector(".current-selection-badge img").src = `https://flagcdn.com/w40/${code.toLowerCase()}.png`;
        
        suntimes.querySelector("span.coun").innerHTML = countryData[0].name.common;
        suntimes.querySelector("span.selection-city").innerHTML = ` ${countryData[0].capital[0]}`;
        suntimes.querySelector(".sun-location h2").innerHTML = countryData[0].name.common;
        const date = new Date();
        const formatted = date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric"
        });
        suntimes.querySelector(".sun-date-display .date").innerHTML = formatted;
        suntimes.querySelector(".sun-date-display .day").innerHTML = date.toLocaleDateString("en-US", { weekday: 'long' });


        let dawn = new Date(dataSun.results.civil_twilight_begin);
        let sunrise = new Date(dataSun.results.sunrise);
        let solarNoon = new Date(dataSun.results.solar_noon);
        let sunset = new Date(dataSun.results.sunset);
        let dusk = new Date(dataSun.results.civil_twilight_end);
        let dayLength = dataSun.results.day_length;

        suntimes.querySelector(".sun-time-card.dawn .time").innerHTML = dawn.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        suntimes.querySelector(".sun-time-card.sunrise .time").innerHTML = sunrise.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        suntimes.querySelector(".sun-time-card.sunset .time").innerHTML = sunset.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        suntimes.querySelector(".sun-time-card.noon .time").innerHTML = solarNoon.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        suntimes.querySelector(".sun-time-card.dusk .time").innerHTML = dusk.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        let hours = Math.floor(dayLength / 3600);
        let minutes = Math.floor((dayLength % 3600) / 60);
        suntimes.querySelector(".sun-time-card.daylight .time").innerHTML = `${hours}h ${minutes}m`;
        
        suntimes.querySelector(".day-length-card .day-progress-fill").style = `width: ${(hours / 24) * 100}%`;
        suntimes.querySelectorAll(".day-length-card .day-length-stats .value")[0].innerHTML = `${hours}h ${minutes}m`;
        suntimes.querySelectorAll(".day-length-card .day-length-stats .value")[1].innerHTML = `${((hours / 24) * 100).toFixed(2)}%`;
        suntimes.querySelectorAll(".day-length-card .day-length-stats .value")[2].innerHTML = `${(24 - hours)}h ${(60 - minutes)}m`;

    }
}

function addMyPlans(cat, local, date, notes) {
    let savedPlan = {
        category: cat,
        localName: local,
        date: date,
        notes: notes
    }
    let plans = JSON.parse(localStorage.getItem("myPlans")) || [];
    plans.push(savedPlan);
    localStorage.setItem("myPlans", JSON.stringify(plans));
    displayAll();

    const Toast = Swal.mixin({
                toast: true,
                position: "bottom-end",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                didOpen: (toast) => {
                    toast.onmouseenter = Swal.stopTimer;
                    toast.onmouseleave = Swal.resumeTimer;
                }
            });
            Toast.fire({
                background: "#059669",
                color: "#fff",
                icon: "success",
                title: `Added successfully!`,
                
            });
            updateFilterCounts();
}

function displayAll() {
    let plans = JSON.parse(localStorage.getItem("myPlans")) || [];
    let plansContainer = document.getElementById("plans-content");
    if (plans.length === 0) {
        plansContainer.querySelector(".empty-state").classList.remove("hidden");
        plansContainer.querySelector(".plans-grid").classList.add("hidden");
    }
    else{
        plansContainer.querySelector(".empty-state").classList.add("hidden");
        plansContainer.querySelector(".plans-grid").classList.remove("hidden");
        let cards = plansContainer.querySelector(".plans-grid");
        cards.innerHTML = "";
        for (let i = 0; i < plans.length; i++) {
            cards.innerHTML += `
                <div class="plan-card">
                    <span class="plan-card-type ${plans[i].category.toLowerCase()}">${plans[i].category}</span>
                    <div class="plan-card-content">
                    
                    <h4>${plans[i].localName}</h4>
                    <div class="plan-card-details">
                    <div><i data-fa-i2svg=""><svg class="svg-inline--fa fa-calendar" aria-hidden="true" focusable="false" data-prefix="far" data-icon="calendar" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M152 24c0-13.3-10.7-24-24-24s-24 10.7-24 24V64H64C28.7 64 0 92.7 0 128v16 48V448c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V192 144 128c0-35.3-28.7-64-64-64H344V24c0-13.3-10.7-24-24-24s-24 10.7-24 24V64H152V24zM48 192H400V448c0 8.8-7.2 16-16 16H64c-8.8 0-16-7.2-16-16V192z"></path></svg></i>${plans[i].date}</div>
                    <div><i data-fa-i2svg=""><svg class="svg-inline--fa fa-circle-info" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="circle-info" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336h24V272H216c-13.3 0-24-10.7-24-24s10.7-24 24-24h48c13.3 0 24 10.7 24 24v88h8c13.3 0 24 10.7 24 24s-10.7 24-24 24H216c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"></path></svg></i>${plans[i].notes}</div>
                    </div>
                
                    <div class="plan-card-actions">
                        <button class="btn-plan-remove" data-index="${i}>
                        <i data-fa-i2svg=""><svg class="svg-inline--fa fa-trash" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="trash" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M135.2 17.7L128 32H32C14.3 32 0 46.3 0 64S14.3 96 32 96H416c17.7 0 32-14.3 32-32s-14.3-32-32-32H320l-7.2-14.3C307.4 6.8 296.3 0 284.2 0H163.8c-12.1 0-23.2 6.8-28.6 17.7zM416 128H32L53.2 467c1.6 25.3 22.6 45 47.9 45H346.9c25.3 0 46.3-19.7 47.9-45L416 128z"></path></svg></i> Remove
                        </button>
                    </div>
                    </div>
                </div>
            `;
        }
    }
}
function displayHolidays() {
    let plans = JSON.parse(localStorage.getItem("myPlans")) || [];
    let plansContainer = document.getElementById("plans-content");
    let counter =  0;
    if (plans.length === 0) {
        plansContainer.querySelector(".empty-state").classList.remove("hidden");
        plansContainer.querySelector(".plans-grid").classList.add("hidden");
    }
    else{
        plansContainer.querySelector(".empty-state").classList.add("hidden");
        plansContainer.querySelector(".plans-grid").classList.remove("hidden");
        let cards = plansContainer.querySelector(".plans-grid");
        cards.innerHTML = "";
        for (let i = 0; i < plans.length; i++) {
            if (plans[i].category !== "holiday") continue;
            counter++;
            cards.innerHTML += `
                <div class="plan-card">
                    <span class="plan-card-type ${plans[i].category.toLowerCase()}">${plans[i].category}</span>
                    <div class="plan-card-content">
                    
                    <h4>${plans[i].localName}</h4>
                    <div class="plan-card-details">
                    <div><i data-fa-i2svg=""><svg class="svg-inline--fa fa-calendar" aria-hidden="true" focusable="false" data-prefix="far" data-icon="calendar" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M152 24c0-13.3-10.7-24-24-24s-24 10.7-24 24V64H64C28.7 64 0 92.7 0 128v16 48V448c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V192 144 128c0-35.3-28.7-64-64-64H344V24c0-13.3-10.7-24-24-24s-24 10.7-24 24V64H152V24zM48 192H400V448c0 8.8-7.2 16-16 16H64c-8.8 0-16-7.2-16-16V192z"></path></svg></i>${plans[i].date}</div>
                    <div><i data-fa-i2svg=""><svg class="svg-inline--fa fa-circle-info" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="circle-info" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336h24V272H216c-13.3 0-24-10.7-24-24s10.7-24 24-24h48c13.3 0 24 10.7 24 24v88h8c13.3 0 24 10.7 24 24s-10.7 24-24 24H216c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"></path></svg></i>${plans[i].notes}</div>
                    </div>
                
                    <div class="plan-card-actions">
                        <button class="btn-plan-remove" data-index="${i}>
                        <i data-fa-i2svg=""><svg class="svg-inline--fa fa-trash" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="trash" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M135.2 17.7L128 32H32C14.3 32 0 46.3 0 64S14.3 96 32 96H416c17.7 0 32-14.3 32-32s-14.3-32-32-32H320l-7.2-14.3C307.4 6.8 296.3 0 284.2 0H163.8c-12.1 0-23.2 6.8-28.6 17.7zM416 128H32L53.2 467c1.6 25.3 22.6 45 47.9 45H346.9c25.3 0 46.3-19.7 47.9-45L416 128z"></path></svg></i> Remove
                        </button>
                    </div>
                    </div>
                </div>
            `;
        }
        if (!counter) {
            plansContainer.querySelector(".empty-state").classList.remove("hidden");
            plansContainer.querySelector(".plans-grid").classList.add("hidden");
        }
    }
}
function displayEvents() {
    let plans = JSON.parse(localStorage.getItem("myPlans")) || [];
    let plansContainer = document.getElementById("plans-content");
    let counter =  0;
    if (plans.length === 0) {
        plansContainer.querySelector(".empty-state").classList.remove("hidden");
        plansContainer.querySelector(".plans-grid").classList.add("hidden");
    }
    else{
        plansContainer.querySelector(".empty-state").classList.add("hidden");
        plansContainer.querySelector(".plans-grid").classList.remove("hidden");
        let cards = plansContainer.querySelector(".plans-grid");
        cards.innerHTML = "";
        for (let i = 0; i < plans.length; i++) {
            if (plans[i].category !== "event") continue;
            counter++;
            cards.innerHTML += `
                <div class="plan-card">
                    <span class="plan-card-type ${plans[i].category.toLowerCase()}">${plans[i].category}</span>
                    <div class="plan-card-content">
                    
                    <h4>${plans[i].localName}</h4>
                    <div class="plan-card-details">
                    <div><i data-fa-i2svg=""><svg class="svg-inline--fa fa-calendar" aria-hidden="true" focusable="false" data-prefix="far" data-icon="calendar" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M152 24c0-13.3-10.7-24-24-24s-24 10.7-24 24V64H64C28.7 64 0 92.7 0 128v16 48V448c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V192 144 128c0-35.3-28.7-64-64-64H344V24c0-13.3-10.7-24-24-24s-24 10.7-24 24V64H152V24zM48 192H400V448c0 8.8-7.2 16-16 16H64c-8.8 0-16-7.2-16-16V192z"></path></svg></i>${plans[i].date}</div>
                    <div><i data-fa-i2svg=""><svg class="svg-inline--fa fa-circle-info" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="circle-info" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336h24V272H216c-13.3 0-24-10.7-24-24s10.7-24 24-24h48c13.3 0 24 10.7 24 24v88h8c13.3 0 24 10.7 24 24s-10.7 24-24 24H216c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"></path></svg></i>${plans[i].notes}</div>
                    </div>
                
                    <div class="plan-card-actions">
                        <button class="btn-plan-remove" data-index="${i}>
                        <i data-fa-i2svg=""><svg class="svg-inline--fa fa-trash" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="trash" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M135.2 17.7L128 32H32C14.3 32 0 46.3 0 64S14.3 96 32 96H416c17.7 0 32-14.3 32-32s-14.3-32-32-32H320l-7.2-14.3C307.4 6.8 296.3 0 284.2 0H163.8c-12.1 0-23.2 6.8-28.6 17.7zM416 128H32L53.2 467c1.6 25.3 22.6 45 47.9 45H346.9c25.3 0 46.3-19.7 47.9-45L416 128z"></path></svg></i> Remove
                        </button>
                    </div>
                    </div>
                </div>
            `;
        }
        if (!counter) {
            plansContainer.querySelector(".empty-state").classList.remove("hidden");
            plansContainer.querySelector(".plans-grid").classList.add("hidden");
        }
    }
}
function displayLongWeekends() {
    let plans = JSON.parse(localStorage.getItem("myPlans")) || [];
    let plansContainer = document.getElementById("plans-content");
    let counter =  0;
    if (plans.length === 0) {
        plansContainer.querySelector(".empty-state").classList.remove("hidden");
        plansContainer.querySelector(".plans-grid").classList.add("hidden");
    }
    else{
        plansContainer.querySelector(".empty-state").classList.add("hidden");
        plansContainer.querySelector(".plans-grid").classList.remove("hidden");
        let cards = plansContainer.querySelector(".plans-grid");
        cards.innerHTML = "";
        for (let i = 0; i < plans.length; i++) {
            if (plans[i].category !== "longweekend") continue;
            counter++;
            cards.innerHTML += `
                <div class="plan-card">
                    <span class="plan-card-type ${plans[i].category.toLowerCase()}">${plans[i].category}</span>
                    <div class="plan-card-content">
                    
                    <h4>${plans[i].localName}</h4>
                    <div class="plan-card-details">
                    <div><i data-fa-i2svg=""><svg class="svg-inline--fa fa-calendar" aria-hidden="true" focusable="false" data-prefix="far" data-icon="calendar" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M152 24c0-13.3-10.7-24-24-24s-24 10.7-24 24V64H64C28.7 64 0 92.7 0 128v16 48V448c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V192 144 128c0-35.3-28.7-64-64-64H344V24c0-13.3-10.7-24-24-24s-24 10.7-24 24V64H152V24zM48 192H400V448c0 8.8-7.2 16-16 16H64c-8.8 0-16-7.2-16-16V192z"></path></svg></i>${plans[i].date}</div>
                    <div><i data-fa-i2svg=""><svg class="svg-inline--fa fa-circle-info" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="circle-info" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336h24V272H216c-13.3 0-24-10.7-24-24s10.7-24 24-24h48c13.3 0 24 10.7 24 24v88h8c13.3 0 24 10.7 24 24s-10.7 24-24 24H216c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"></path></svg></i>${plans[i].notes}</div>
                    </div>
                
                    <div class="plan-card-actions">
                        <button class="btn-plan-remove" data-index="${i}>
                        <i data-fa-i2svg=""><svg class="svg-inline--fa fa-trash" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="trash" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M135.2 17.7L128 32H32C14.3 32 0 46.3 0 64S14.3 96 32 96H416c17.7 0 32-14.3 32-32s-14.3-32-32-32H320l-7.2-14.3C307.4 6.8 296.3 0 284.2 0H163.8c-12.1 0-23.2 6.8-28.6 17.7zM416 128H32L53.2 467c1.6 25.3 22.6 45 47.9 45H346.9c25.3 0 46.3-19.7 47.9-45L416 128z"></path></svg></i> Remove
                        </button>
                    </div>
                    </div>
                </div>
            `;
        }
        if (!counter) {
            plansContainer.querySelector(".empty-state").classList.remove("hidden");
            plansContainer.querySelector(".plans-grid").classList.add("hidden");
        }
    }
}

let allFilters = document.querySelectorAll(".plans-filter-bar .plan-filter")
for (let i = 0; i < allFilters.length; i++) {
    allFilters[i].addEventListener("click", function() {
        document.querySelector(".plans-filter-bar .plan-filter.active").classList.remove("active");
        this.classList.add("active");
        let filterType = this.dataset.filter;
        if (filterType === "all") displayAll();
        else if (filterType === "holiday") displayHolidays();
        else if (filterType === "event") displayEvents();
        else if (filterType === "longweekend") displayLongWeekends();

    });
}

function removePlan(index) {
    let plans = JSON.parse(localStorage.getItem("myPlans")) || [];
    plans.splice(index, 1);
    localStorage.setItem("myPlans", JSON.stringify(plans));
    updateFilterCounts();
    displayAll();
}

document.addEventListener("click", function (e) {
  if (e.target.classList.contains("btn-plan-remove")) {
    const index = e.target.dataset.index;
    removePlan(index);
  }
});


function updateFilterCounts() {
    let plans = JSON.parse(localStorage.getItem("myPlans")) || [];

    let all = plans.length;
    let holidays = 0;
    let events = 0;
    let longweekends = 0;

    plans.forEach(p => {
        if (p.category === "holiday") holidays++;
        if (p.category === "event") events++;
        if (p.category === "longweekend") longweekends++;
    });

    document.getElementById("filter-all-count").textContent = all;
    document.getElementById("filter-holiday-count").textContent = holidays;
    document.getElementById("filter-event-count").textContent = events;
    document.getElementById("filter-lw-count").textContent = longweekends;
}
updateFilterCounts();


document.getElementById("clear-all-plans-btn").addEventListener("click", function() {
    Swal.fire({
        title: 'Are you sure?',
        text: "This will remove all your plans.",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, clear all plans'
    }).then((result) => {
        if (result.isConfirmed) {
            localStorage.removeItem("myPlans");
            updateFilterCounts();
            displayAll();
        }
    });
});

displayAll();
curcurrencyConverter();
async function sortOfFun()
{
    await dashboard();

};


// clearGlobalSelection();


clearGlobalSelection();
function clearGlobalSelection(){
    document.addEventListener("click", function(e) {
        if (e.target.closest("#clear-selection-btn")) {
            document.getElementById("dashboard-country-info-section").classList.add("hidden");
            document.getElementById("global-country-custom").querySelector(".custom-select-trigger .selected-text").textContent = "Select Country";
            document.getElementById("global-country-custom").querySelector(".flag").innerHTML = "";
            document.querySelector(".cityyy").innerHTML = "Select City";
            document.getElementById("selected-destination").classList.add("hidden");

            
            hoidays(0, 0);
            events(0);
            weather(0);
            longWeekend(0 , 0);
            suntimes(0);
        }
        
    });
}



function country(offset) {
    const date = new Date();
    let hours = date.getHours() + date.getTimezoneOffset()/60 + Number(offset.slice(3,6));
    let minutes = date.getMinutes() + date.getTimezoneOffset()%60 + Number(offset.slice(7,9));
    let seconds = date.getSeconds() < 10? "0" + date.getSeconds() : date.getSeconds();
    let priod = hours >= 12 && hours < 24 || hours === 0 ? "PM" : "AM";
    
    // bonded minutes
    if (minutes >= 60) {
        hours += Math.floor(minutes / 60);
        minutes = minutes % 60;
    }
    else if (minutes < 0) {
    hours -= Math.ceil(Math.abs(minutes) / 60);
    minutes = 60 - (Math.abs(minutes) % 60);
    }
    if (minutes < 10) minutes = "0" + minutes;

    
    // bonded hours
    if(hours > 24) hours = hours % 24;
    else if (hours > 12) hours = hours - 12;
    else if (hours < 0) hours = 12 + hours;
    else if (hours === 0 || hours === 24) hours = 12;
    if (hours < 10) hours = "0" + hours;

    return hours + ":" + minutes + ":" + seconds + " " + priod;
}

sortOfFun();