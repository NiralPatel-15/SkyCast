import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";
import PropTypes from "prop-types";

function SearchBox({ updateInfo }) {
  const [city, setCity] = useState("");
  const [error, setError] = useState(false);

  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "c04129e9c5e2a82d63e74c495c8fdc52";

  // No try/catch here — let the caller handle errors
  const getWeatherInfo = async (q) => {
    const res = await fetch(
      `${API_URL}?q=${encodeURIComponent(q)}&appid=${API_KEY}&units=metric`
    );

    if (!res.ok) {
      // read message if available, otherwise throw status
      const body = await res.json().catch(() => ({}));
      throw new Error(body.message || `API returned ${res.status}`);
    }

    const jsonResponse = await res.json();

    return {
      city: q,
      temp: jsonResponse.main.temp,
      tempMin: jsonResponse.main.temp_min,
      tempMax: jsonResponse.main.temp_max,
      humidity: jsonResponse.main.humidity,
      feelsLike: jsonResponse.main.feels_like,
      weather: jsonResponse.weather[0].description,
    };
  };

  const handleChange = (evt) => {
    setCity(evt.target.value);
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    setError(false);

    try {
      const newInfo = await getWeatherInfo(city);
      updateInfo(newInfo);
      setCity("");
    } catch (err) {
      // use the error so ESLint won't complain and for easier debugging
      console.error("Failed to fetch weather:", err);
      setError(true);
    }
  };

  return (
    <div className="SearchBox">
      <form onSubmit={handleSubmit}>
        <TextField
          id="City"
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />
        <br />
        <br />

        <Button variant="contained" type="submit">
          Search
        </Button>
        {error && <p style={{ color: "red" }}>No such place exists!</p>}
      </form>
    </div>
  );
}

SearchBox.propTypes = {
  updateInfo: PropTypes.func.isRequired,
};

export default SearchBox;
