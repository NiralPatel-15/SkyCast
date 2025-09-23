import "./InfoBox.css"
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import WbSunnyIcon from "@mui/icons-material/WbSunny";

export default function InfoBox({info}) {
    const INIT_URL =
      "https://media.istockphoto.com/id/1391832007/photo/summer-blue-sky-cloud-gradient-light-white-background-beauty-clear-cloudy-in-sunshine-calm.webp?a=1&b=1&s=612x612&w=0&k=20&c=3peXgYsmXugjcT-FRQ6FqrdnvN6gnzjmsiPBHnbZur8=";

      const HOT_URL =
        "https://images.unsplash.com/photo-1466995937966-2e6f29c6ed60?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c3VtbWVyJTIwaG90fGVufDB8fDB8fHww";
      const COLD_URL =
        "https://images.unsplash.com/photo-1477601263568-180e2c6d046e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2ludGVyfGVufDB8fDB8fHww";
      const RAINY_URL =
        "https://images.unsplash.com/photo-1605035015406-54c130d0bf89?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8UmFpbnl8ZW58MHx8MHx8fDA%3D";

    return (
      <div className="InfoBox">
        <div className="cardContainer">
          <Card sx={{ maxWidth: 345 }}>
            <CardMedia
              sx={{ height: 140 }}
              image={
                info.humidity > 80
                  ? RAINY_URL
                  : info.temp > 15
                  ? HOT_URL
                  : AcUnitIcon
              }
              title="green iguana"
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                {info.city}{" "}
                {info.humidity > 80
                  ? <ThunderstormIcon/>
                  : info.temp > 15
                  ? <WbSunnyIcon/>
                  : <COLD_URL/>
                  }
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "text.secondary" }}
                component={"span"}
              >
                <p>Temperature = {info.temp}&deg;C</p>
                <p>Humidity = {info.humidity}</p>
                <p>Max Temp = {info.tempMax}&deg;C</p>
                <p>Min Temp = {info.tempMin}&deg;C</p>
                <p>
                  The weather can be describe as {info.weather} and feels like{" "}
                  {info.feelslike}&deg;C
                </p>
              </Typography>
            </CardContent>
          </Card>
        </div>
      </div>
    );
}