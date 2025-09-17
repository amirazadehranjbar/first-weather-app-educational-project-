import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axios from "axios";

export const getWeather = createAsyncThunk(
    "weather/getWeather",
    async (
        {lat = 52.54, lon = 13.41, current_weather = true, timezone = "Europe/Berlin"} = {},
        thunkAPI
    ) => {
        try {
            const res = await axios.get("https://api.open-meteo.com/v1/forecast", {
                params: {
                    latitude: lat,
                    longitude: lon,
                    current_weather: current_weather,
                    timezone: timezone
                }
            });

            return res.data.current_weather;
        } catch (e) {

            const message = e.response?.data || e.message || "Unknown error";
            return thunkAPI.rejectWithValue(message);
        }
    }
);

const init = {
    isLoading: false,
    isErorr: false,
    data: [],
}

const weatherSlice = createSlice(
    {
        name: "getWeather",
        initialState: init,

        extraReducers: builder => {
            builder.addCase(getWeather.pending, weatherData => {

                weatherData.isLoading = true;
                weatherData.isErorr = false;
            })

                .addCase(getWeather.fulfilled, (weatherData, action) => {
                    weatherData.isLoading = false;
                    weatherData.isErorr = false;
                    weatherData.data = action.payload;
                })

                .addCase(getWeather.rejected, weatherData => {
                    weatherData.isErorr = true;
                    weatherData.isLoading=false;
                })
        }
    }
)

export default weatherSlice.reducer;















