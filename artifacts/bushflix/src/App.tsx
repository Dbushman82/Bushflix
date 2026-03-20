import { Switch, Route, Router as WouterRouter } from "wouter";
import LoginPage from "@/pages/LoginPage";
import ProfilePage from "@/pages/ProfilePage";
import HomePage from "@/pages/HomePage";
import MoviePage from "@/pages/MoviePage";
import SeriesPage from "@/pages/SeriesPage";
import LivePage from "@/pages/LivePage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LoginPage} />
      <Route path="/profile" component={ProfilePage} />
      <Route path="/home" component={HomePage} />
      <Route path="/movie" component={MoviePage} />
      <Route path="/series" component={SeriesPage} />
      <Route path="/live" component={LivePage} />
    </Switch>
  );
}

export default function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Router />
    </WouterRouter>
  );
}
