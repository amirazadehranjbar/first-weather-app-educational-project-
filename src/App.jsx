import {useEffect, useState} from "react";
import useGetDate from "./hooks/useGetDate.js";
import {useDispatch, useSelector} from "react-redux";
import {getWeather} from "./redux/weatherReducer.js";


const App = () => {
    const [season, setSeason] = useState("winter");
    const { date, time, monthIndex } = useGetDate();
    const { isLoading, data, isErorr } = useSelector(state => state.weatherReducer);
    const dispatch = useDispatch();

    const handleSetSeason = (monthIdx) => {
        if ([0, 1, 2].includes(monthIdx)) {
            setSeason("spring");
        } else if ([3, 4, 5].includes(monthIdx)) {
            setSeason("summer");
        } else if ([6, 7, 8].includes(monthIdx)) {
            setSeason("fall");
        } else {
            setSeason("winter");
        }
    };

    useEffect(() => {
        dispatch(getWeather());
    }, [dispatch]);

    useEffect(() => {
        handleSetSeason(monthIndex);
    }, [monthIndex]);

    return (
        <div className={`app ${season}`}>

            <div className="container">
                <input placeholder="شهر یا کشور را وارد کنید"/>
                <div className="date">
                    <p>{date}</p>
                    <p>{time}</p>
                </div>

                <div className="temp">
                    {isLoading ? <div>loading...</div> 
                        : isErorr ? <div>error</div> 
                        : <div>{data.temperature} <span>°C</span></div>}
                </div>

            </div>

        </div>
    )
}
export default App
