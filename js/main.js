import { afficherData } from "./afficherPlants.js"
import { eventRechrche } from "./rechrcher.js"
import { containerPlants } from "./afficherPlants.js"
import { supprimerPlant } from "./supprimerPlant.js"

const containerPlantsEvent = (data) => {
    containerPlants.addEventListener('click', event => {
        if (event.target.classList.contains('supprimerPlant')) {
            supprimerPlant(event,data)
        }
    })
}
const getData = async () => {
    const res = await fetch('./data/plants.json')
    const data = await res.json()

    console.log(data.plants)
    remplirSelectCategory(data.plants)
    afficherData(data.plants)
    eventRechrche(data.plants)
    containerPlantsEvent(data.plants)
}

const remplirSelectCategory = (plants) => {
    let containerCategories = document.getElementById('Categories')
    const categories = new Set()
    plants.forEach(plant => {
        categories.add(plant.category)
    })
    categories.forEach(category => {
        let option = document.createElement('option')
        option.setAttribute('value', category)
        option.textContent = category
        containerCategories.append(option)
    })
}
getData()