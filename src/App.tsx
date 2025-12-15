import {MainFrame} from "./modules/sections/MainFrame";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

const STALE_TIME = 5 * 60 * 1000;
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: STALE_TIME,
            retry: 1,
            refetchOnWindowFocus: false,
        },
    },
});

function App() {

    return (
        <QueryClientProvider client={queryClient}>
            <MainFrame/>
        </QueryClientProvider>
    )
}

export default App
