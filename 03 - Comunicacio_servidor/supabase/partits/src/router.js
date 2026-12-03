import { loginCard } from "./components/register.js";
import { registerCard } from "./components/register.js";
import { profileCard } from "./components/profile_card.js";
import {
  getTable,
  getTableObservable,
  filterPartitsObservable,
  partitsSubject,
  filterPartits,
  getTableSubject,
} from "./services/supaservice.js";
import { partitCard } from "./components/partit_card.js";

import { Subject } from "rxjs";

const appDivSubject = new Subject();

appDivSubject.subscribe((content) => {
  console.log("App div updated:", content);
  const appDiv = document.querySelector("#app");
  appDiv.innerHTML = ""; // Clear the app div before rendering new content
  appDiv.appendChild(content);
});

const partitsDiv = document.createElement("div");
partitsDiv.id = "partitsDiv";

partitsSubject.subscribe({
  next: (partits) => {
    partitsDiv.innerHTML = partits.map((partit) => partitCard(partit)).join("");
    appDivSubject.next(partitsDiv);
  },
  error: (error) => {
    console.error("Error fetching partits:", error);
  },
  complete: () => {
    console.log("Completed fetching partits.");
  },
});

export function router(hash) {
  let routeUrl = hash;

  if (hash.startsWith("#/search/")) {
    const searchTerm = hash.split("/")[2];
    console.log("Fetching partits...");
    filterPartits("partits", searchTerm);
    return; // Exit the function after handling the search route
  }

  switch (routeUrl) {
    case "#/login":
      appDivSubject.next(loginCard());
      break;
    case "#/register":
      appDivSubject.next(registerCard());
      break;
    case "#/profile":
      const profileDiv = document.createElement("div");
      profileDiv.id = "profileDiv";
      appDivSubject.next(profileDiv);
      getTable("profiles", { id: `eq.${localStorage.getItem("userId")}` })
        .then((user) => {
          profileDiv.append(profileCard(user[0]));
        })
        .catch((error) => {
          console.error("Error fetching profile:", error);
          profileDiv.append(
            profileCard({
              username: "John Doe",
              full_name: "John Doe",
              avatar_url: "",
              website: "",
            }),
          );
        });
      break;
    case "#/partits":
      getTableSubject("partits");
      break;

    default:
      appDiv.innerHTML = "<h1>404 - Page Not Found</h1>";

      break;
  }
}
