import "./styles.css";

const button = document.querySelector<HTMLButtonElement>("button");

if (button) {
    button.addEventListener("click", () => {
        document.body.classList.toggle("light");
    });
}
