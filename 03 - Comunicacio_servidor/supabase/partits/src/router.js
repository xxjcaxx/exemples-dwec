import { loginCard } from "./components/register.js";
import { registerCard } from "./components/register.js";
import { profileCard } from "./components/profile_card.js";
import { getTable, getTableObservable } from "./services/supaservice.js";
import { partitCard } from "./components/partit_card.js";

export function router(hash) {

    const appDiv = document.querySelector("#app");
    appDiv.innerHTML = ""; // Clear the app div before rendering new content
    let routeUrl = hash;

    if (hash.startsWith("#/search/")) {
        const searchTerm = hash.split("/")[2];
      
        // Here you can implement the logic to fetch and display search results based on the searchTerm
        appDiv.innerHTML = `<h1>Search Results for: ${searchTerm}</h1>`;
        return; // Exit the function after handling the search route
    }
    
    switch (routeUrl) {
        case "#/login":
            appDiv.append(loginCard());
            break;
        case "#/register":
            appDiv.append(registerCard());
            break;
        case "#/profile":
            const profileDiv = document.createElement("div");
            profileDiv.id = "profileDiv";
            appDiv.append(profileDiv);
            getTable("profiles", { id: `eq.${localStorage.getItem("userId")}` }).then((user) => {
                profileDiv.append(profileCard(user[0]));
            }).catch((error) => {
                console.error("Error fetching profile:", error);
                profileDiv.append(profileCard({ username: "John Doe", full_name: "John Doe", avatar_url: "", website: "" }));
            });
            break;
        case "#/partits":
            const partitsDiv = document.createElement("div");
            partitsDiv.id = "partitsDiv";
            appDiv.append(partitsDiv);
            console.log("Fetching partits...");
            const partitsObservable = getTableObservable("partits");
            const partitsObserver = {
                next: (partits) => {
                    partitsDiv.innerHTML = partits.map(partit => partitCard(partit)).join('');
                },
                error: (error) => {
                    console.error("Error fetching partits:", error);
                },
                complete: () => {
                    console.log("Completed fetching partits.");
                }
            };
            const partitsSubscription = partitsObservable.subscribe(partitsObserver);
            break;
            
        default:
            appDiv.innerHTML = "<h1>404 - Page Not Found</h1>";
            
            break;
    }

}
      