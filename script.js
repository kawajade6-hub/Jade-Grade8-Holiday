function sayHello(){
    alert("Welcome to Mind Masters");
}
function toggleTheme(){
    let page = document.documentElement;
    if (page.getAttribute("data-bs-theme")==="dark") {
        page.setAttribute("data-bs-theme", "light");
    } else {
        page.setAttribute("data-bs-theme", "dark");
    }
}