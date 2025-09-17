import {fetchWeatherApi} from 'openmeteo';


const useGetWeather = async () => {
    const params = {
        latitude: [52.54],
        longitude: [13.41],
        current: 'temperature_2m,weather_code,wind_speed_10m,wind_direction_10m',
        hourly: 'temperature_2m,precipitation',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min'
    };
    const url = 'https://api.open-meteo.com/v1/forecast';
    const responses = await fetchWeatherApi(url, params);

    const response = responses[0];


    const utcOffsetSeconds = response.utcOffsetSeconds();

    const current = response.current()

    const weatherData = {
        current: {
            time: new Date((Number(current.time()) + utcOffsetSeconds) * 1000),
            temperature: current.variables(0).value(), // Current is only 1 value, therefore `.value()`
            weatherCode: current.variables(1).value(),
            windSpeed: current.variables(2).value(),
            windDirection: current.variables(3).value()
        }
    }

    return {
        temperature,
        weatherCode,
        windSpeed,
        windDirection,
    };
};
export default useGetWeather;
