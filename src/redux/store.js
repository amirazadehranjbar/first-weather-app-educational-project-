import {configureStore} from "@reduxjs/toolkit";
import getWeather from "./weatherReducer.js";


const store = configureStore({
    reducer:{
        weatherReducer:getWeather,
    }
});

export default store;