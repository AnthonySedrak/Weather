import {useState, useEffect} from 'react'


export function useAutoComplete(searchTerm: string){
    const [result, setResult] = useState<string[]>([])

    useEffect(()=>{
if (searchTerm.length < 2){
    setResult([]);
    return;
}
        fetch(`https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(searchTerm)}&type=city&limit=10&filter=countrycode%3Aus&format=json&apiKey=b8568cb9afc64fad861a69edbddb2658`)
            .then(res => res.json())
            .then(data => {
                const names = (data.results || []).map((r: any) => {
                    const city = r.city || r.name;
                    const state = r.state || r.region;
                    return state ? `${city}, ${state}` : city;
                });
            setResult(names);
            });
    }, [searchTerm]);
return result;
}

export function useLocation(cityName: string){
    const [coords, setCoords] = useState<{lat: number; lon: number} | null>(null);
useEffect(() => {
    if (!cityName)
        return;
    fetch(`https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(cityName)}&lang=en&limit=1&type=city&filter=countrycode:us&format=json&apiKey=b8568cb9afc64fad861a69edbddb2658`)
        .then(res => res.json())
        .then(data => {
            const r = data.results?.[0];
            if (!r) return;
            setCoords({lat: r.lat, lon: r.lon});
        });
}, [cityName]);
return coords;
}
export function useWeather(lat?: number, lon?: number){
    const[weather, setWeather] = useState<any | null>(null);

    useEffect(() => {
        if (!lat || !lon) return;
        fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` + `&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,wind_direction_10m,precipitation` + `&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,wind_direction_10m,precipitation_probability` + `&daily=temperature_2m_max,precipitation_sum` + `&forecast_days=7&timezone=auto` + '&temperature_unit=fahrenheit' + '&windspeed_unit=mph' + '&precipitation_unit=inch')
            .then(res => res.json())
            .then(data => setWeather(data));
    }, [lat, lon]);
        return weather;
    }









