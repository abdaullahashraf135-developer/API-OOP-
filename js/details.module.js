import { Ui } from "./ui.js";

const rapidApiOptions = {
    method: "GET",
    headers: {
        "x-rapidapi-key": "2c814a195amshac1b5ff4a622da3p1dc2b5jsn1259baa61930",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com"
    },
};

export class Details {
    constructor(id) {
        this.ui = new Ui();
        document.getElementById("btnClose").addEventListener("click", () => {
            document.querySelector(".games").classList.remove("d-none");
            document.querySelector(".details").classList.add("d-none");
        });
        this.getDetails(id);
    }
    async getDetails(idGames) {
        const loading = document.querySelector(".loading");
        loading.classList.remove("d-none");
        try {
            const api = await fetch(`
        https://free-to-play-games-database.p.rapidapi.com/api/game?id=${idGames}`,
                rapidApiOptions
            );
            if (!api.ok) throw new Error(api.status);
            const data = await api.json();
            this.ui.displayDetails(data);
        } catch (err) {
            console.error(err);
        } finally {
            loading.classList.add("d-none");
        }
    }
}