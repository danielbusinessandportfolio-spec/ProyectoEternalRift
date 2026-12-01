import {
    Routes,
    Route
} from "react-router-dom"

import TopBar from "./TopBar/TopBar"
import TrendingCarousel from "./MainMenu/MainMenu"
import Login from "./Login/login"
import User from "./UserProfile/UserProfile"
import GameSearch from "./GameSearch"
import MatchResultScreen from "./MatchResult"
import Store from "./Store/Store"
import RankingURL from "./Ranking/Ranking"
import MatchResultURL from "@/tsx/MatchList"

export default function App() {

    return (

        <>

            <TopBar />

            <Routes>

                <Route
                    path="/"
                    element={<TrendingCarousel />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                {/* FIX IMPORTANTE: ruta en minúsculas */}
                <Route
                    path="/UserProfile"
                    element={<User />}
                />

                {/* InQueue*/}
                <Route
                    path="/GameSearch"
                    element={<GameSearch />}
                />

                {/* Match Result*/}
                <Route
                    path="/MatchResult"
                    element={<MatchResultScreen />}
                />

                {/* Store*/}
                <Route
                    path="/Store"
                    element={<Store />}
                />
                {/* Ranking*/}
                <Route
                    path="/Ranking"
                    element={<RankingURL />}
                />

                <Route
                    path="/MatchList"
                    element={<MatchResultURL />}
                />

            </Routes>

        </>

    )
}