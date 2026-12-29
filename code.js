const files = new Map([
    ["legospider15", "legospider15.html"],
    ["Breck Yunits", "breck.html"]
])

const options = [...files.keys()]

const input = document.getElementById("search")
const suggestions = document.getElementById("suggestions")

input.addEventListener("input", () => {
    const query = input.value.trim().toLowerCase();

    suggestions.replaceChildren();

    if (!query) {
        suggestions.hidden = true;
        return;
    }

    const matches = options.filter(option =>
        option.toLowerCase().includes(query)
    );

    if (matches.length === 0) {
        suggestions.hidden = true;
        return;
    }

    for (const match of matches) {
        const item = document.createElement("li");
        item.textContent = match;

      item.addEventListener("mousedown", () => {
            input.value = match;
            suggestions.hidden = true;
        })

        suggestions.appendChild(item);
    }

    suggestions.hidden = false;
})


input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault()

        window.location.href = files.has(input.value) ? "accounts/" +  files.get(input.value) : "404.html"
    }
})