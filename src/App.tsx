import './App.css'
import {useState} from "react";
import {useAutoComplete, useLocation, useWeather} from "./hooks";

function App() {
    const [searchTerm, setSearchTerm] = useState("");
    const [openDay, setOpenDay] = useState<string | null>(null);
const [selectedCity, setSelectedCity] = useState<string>("");
const suggestions = useAutoComplete(searchTerm);
const coords = useLocation(selectedCity);
const weather = useWeather(coords?.lat, coords?.lon);
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
};
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchTerm.trim()){
        setSelectedCity(searchTerm.trim());
    }
};
const handleSelectSuggestion = (name: string) => {
    setSelectedCity(name);
    setSearchTerm(name);
    setOpenDay(null);
}
const times: string[] = weather?.hourly?.time || [];
const byDay: Record<string, number[]> = {};
times.forEach((t, i) => {
    const dayKey = t.slice(0, 10);
    (byDay[dayKey] ??= []).push(i);
});
const dayKeys = Object.keys(byDay).sort();

    return (
        <div className="App">

            <h1>Weather App</h1>
            <form onSubmit={handleSubmit} className="search-form">
                <div className="group">
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="search-icon">
                        <g>
                            <path
                                d="M21.53 20.47l-3.66-3.66C19.195 15.24 20 13.214 20 11c0-4.97-4.03-9-9-9s-9 4.03-9 9 4.03 9 9 9c2.215 0 4.24-.804 5.808-2.13l3.66 3.66c.147.146.34.22.53.22s.385-.073.53-.22c.295-.293.295-.767.002-1.06zM3.5 11c0-4.135 3.365-7.5 7.5-7.5s7.5 3.365 7.5 7.5-3.365 7.5-7.5 7.5-7.5-3.365-7.5-7.5z"
                            ></path>
                        </g>
                    </svg>

                    <input
                        id="query"
                        className="input"
                        placeholder="Search..."
                        name="searchbar"
                        type="text"
                        value={searchTerm}
                        onChange={handleChange}
                    />
                </div>
                <button className="btn">
                    Search
                </button>
            </form>
            {searchTerm.length >= 2 && suggestions.length > 0 && (
                <ul className={"autocomplete-list"}>
                    {suggestions.map((name) => (
                        <li key={name} className="autocomplete" onClick={() => handleSelectSuggestion(name)}>
                            {name}
                        </li>
                    ))}
                </ul>
            )}
            {selectedCity && (
                <div>
                    <h2>
                        {selectedCity}
                    </h2>
                    {!coords && <p>Finding Location</p>}
                    {coords && !weather && <p>Loading Weather</p>}
                    {weather?.hourly && (
                        <div>

                            <p>Max Temperature Today: {weather.daily?.temperature_2m_max?.[0]}°</p>
                            <div className="daily">
                                {dayKeys.map((dayKey: string) => (
                                    <div
                                        key={dayKey}
                                        className="dailyCard"
                                        onClick={() => setOpenDay(openDay === dayKey ? null : dayKey)}
                                    >
                                        <h3>
                                            {new Date(dayKey).toLocaleDateString([], {
                                                weekday: "short",
                                                month: "short",
                                                day: "numeric"
                                            })}
                                        </h3>

                                        <p>Max
                                            Temperature: {weather.daily?.temperature_2m_max?.[weather.daily?.time?.indexOf(dayKey) ?? -1]}°</p>
                                        <p>Precipitation: {weather.daily?.precipitation_sum?.[weather.daily?.time?.indexOf(dayKey) ?? -1]} in</p>
                                        {openDay === dayKey && (
                                            <div className="dayHours">
                                                {byDay[dayKey].map((hourIndex: number) => {
                                                    const t = weather.hourly.time[hourIndex];
                                                    return (
                                                        <div key={t} className="hourRow">
                                                            <h4>{new Date(t).toLocaleTimeString([], {
                                                                hour: "numeric",
                                                                minute: "2-digit"
                                                            })}</h4>
                                                            <p>Temperature: {weather.hourly.temperature_2m?.[hourIndex]}°</p>
                                                            <p>Feels
                                                                Like: {weather.hourly.apparent_temperature?.[hourIndex]}°</p>
                                                            <p>Humidity: {weather.hourly.relative_humidity_2m?.[hourIndex]}%</p>
                                                            <p>Wind
                                                                Speed: {weather.hourly.wind_speed_10m?.[hourIndex]} mph</p>
                                                            <p>Wind
                                                                Direction: {weather.hourly.wind_direction_10m?.[hourIndex]}°</p>
                                                            <p>Precipitation:
                                                                Probibility: {weather.hourly.precipitation_probability?.[hourIndex]}%</p>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>




                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
export default App;