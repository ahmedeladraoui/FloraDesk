import { afficherData } from "./afficherPlants.js"
import { eventRechrche } from "./rechrcher.js"
function getData() {
    fetch('./data/plants.json')
        .then(res => res.json())
        .then(res => {
            let plants = res.plants
            console.log(res.plants)
            afficherData(res.plants)
            eventRechrche(res.plants)
        })
}

getData()