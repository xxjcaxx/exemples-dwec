import { fromEvent, debounceTime, distinctUntilChanged, map } from 'rxjs';


export function navbar() {
    const template = `<nav class="navbar md:navbar-expand bg-1">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Partits</a>
    <button class="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#navbarDrawer" aria-controls="navbarDrawer" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon" aria-hidden="true"></span>
    </button>
    <dialog class="drawer drawer-end" id="navbarDrawer" aria-labelledby="navbarDrawerLabel">
      <div class="drawer-header">
        <h5 class="drawer-title" id="navbarDrawerLabel">Menu</h5>
        <button type="button" class="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
      </div>
      <div class="drawer-body mb-2 md:mb-0">
        <ul class="nav navbar-nav me-auto">
          <li class="nav-item">
            <a class="nav-link active" aria-current="page" href="#/partits">Partits</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#/login">Login</a>
          </li>
           <li class="nav-item">
            <a class="nav-link" href="#/register">Register</a>
          </li>
           <li class="nav-item">
            <a class="nav-link" href="#/profile">Profile</a>
          </li>
          <li class="nav-item">
            <button class="nav-link" type="button" data-bs-toggle="menu" aria-expanded="false">
              Menu
            </button>
            <div class="menu">
              <a class="menu-item" href="#">Action</a>
              <a class="menu-item" href="#">Another action</a>
              <hr class="menu-divider">
              <a class="menu-item" href="#">Something else here</a>
            </div>
          </li>
          <li class="nav-item">
            <a class="nav-link disabled" aria-disabled="true">Disabled</a>
          </li>
        </ul>
        <form class="hstack gap-2" role="search">
          <input id="searchInput" class="form-control" type="search" placeholder="Search" aria-label="Search"/>
          
        </form>
      </div>
    </dialog>
  </div>
</nav>`;
    const divNav = document.createElement('div');
    divNav.innerHTML = template;
    const searchInput = divNav.querySelector("#searchInput");
    const searchInput$ = fromEvent(searchInput, 'input').pipe(
        debounceTime(200), // espera una pausa de 200ms
        distinctUntilChanged(), // si el valor es el mismo, lo ignora
        map(event => event.target.value) // mapea el evento a sí mismo
    )
   

    divNav.firstElementChild.searchInput$ = searchInput$;
    return divNav.firstElementChild;
}