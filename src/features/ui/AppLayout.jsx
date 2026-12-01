import Header from "./Header"
import Loader from "./Loader"
import CartOverview from "../cart/CartOverview"
import { Outlet, useNavigation } from "react-router-dom"

function AppLayout() {
    const navigation = useNavigation();
    const isLoading = navigation.state === "loading";

    return (
        <div className="grid grid-rows-[auto_1fr_auto] h-screen">

            {isLoading && <Loader />}
            {/* {true && <Loader />} */}

            <Header />
            <div className="overflow-auto">
                <main className="mx-auto max-w-3xl">
                    <Outlet />
                </main>
            </div>

            <CartOverview />
        </div >
    )
}

export default AppLayout