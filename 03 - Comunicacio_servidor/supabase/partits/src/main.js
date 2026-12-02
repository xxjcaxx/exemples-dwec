import './style.scss'
import * as bootstrap from "bootstrap";
import {getTable} from "./services/supaservice"
import {partitCard} from "./components/partit_card"
import { registerCard, loginCard } from './components/register';
import { profileCard } from './components/profile_card';
import { navbar } from './components/navbar';
import { router } from './router';

document.addEventListener("DOMContentLoaded",()=>{

  const navbarDiv = document.querySelector("#navbar");
  const navbarElement = navbar();
  navbarDiv.append(navbarElement);
  const searchInput$ = navbarElement.searchInput$;
  const searchInputSubscription = searchInput$.subscribe({
      next: (searchCriteria) => {
        window.location.hash = `#/search/${searchCriteria}`;
      },
      error: (err) => console.error('Error:', err),
      complete: () => console.log('Completed')
    });
    

  //window.location.hash = "#";

  window.addEventListener("hashchange", () => {
    console.log("Hash changed to:", window.location.hash);
   router(window.location.hash);
});


});