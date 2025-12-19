import './App.css'
import {useState} from "react";
import {useAutoComplete, useLocation, useWeather} from "./hooks";

function App() {
    const [searchTerm, setSearchTerm] = useState("");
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
}


    return (
        <div className="App">

<h1>City Search</h1>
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
                <button className="button">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                         stroke="currentColor" className="w-6 h-6">
                        <path stroke-linecap="round" stroke-linejoin="round"
                              d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75"></path>
                    </svg>
                    <div className="text">
                        .
                    </div>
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
                            <div className="hourly">
                                {weather.hourly.time.map((t: string, i: number) => (
                                        <div key={t} className="hourlyCard">
                                            <h3>{new Date(t).toLocaleTimeString([], {hour: "numeric", minute: "2-digit"})}</h3>
                                            <p>Date and Time: {t}</p>
                                            <p>Temperature: {weather.hourly.temperature_2m?.[i]}°</p>
                                            <p>Feels Like: {weather.hourly.apparent_temperature?.[i]}°</p>
                                            <p>Humidity: {weather.hourly.relative_humidity_2m?.[i]}%</p>
                                            <p>Wind Speed: {weather.hourly.wind_speed_10m?.[i]} mph</p>
                                            <p>Wind Direction: {weather.hourly.wind_direction_10m?.[i]}°</p>
                                            <p>Precipitation: {weather.hourly.precipitation?.[i]}%</p>
                                            <p>Day: {weather.daily.time[i]}</p>
                                        </div>
                                    )
                                )}


                            </div>


                        </div>
                    )}

                </div>
            )}
        </div>

    )
}

export default App
