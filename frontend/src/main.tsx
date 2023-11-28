import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { ApolloClient, InMemoryCache, ApolloProvider } from "@apollo/client";
import { ThemeContextProvider } from "./components/utilComponents/ThemeContextProvider.tsx";

const client = new ApolloClient({
    uri: "http://it2810-62.idi.ntnu.no:4000/",
    cache: new InMemoryCache(),
});

ReactDOM.createRoot(document.getElementById("root")!).render(
    <ApolloProvider client={client}>
        <ThemeContextProvider>
            <App />
        </ThemeContextProvider>
    </ApolloProvider>
);
