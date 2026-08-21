import axios from "axios";

const movieInstance = axios.create({
  baseURL: "http://api.themoviedb.org/3",
});
export { movieInstance };
