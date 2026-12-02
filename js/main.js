import { afficherData } from "./afficherPlants.js"
import { eventRechrche } from "./rechrcher.js"
import { containerPlants } from "./afficherPlants.js"
import { supprimerPlant } from "./supprimerPlant.js"
import { ajouterPlants } from "./ajouterPlant.js"
export const formPlant = document.forms.formPlant
let plants = []


const containerPlantsEvent = (data) => {
    containerPlants.addEventListener('click', event => {
        if (event.target.classList.contains('supprimerPlant')) {
            supprimerPlant(event, data)
        }
    })
}
const getData = async () => {
    const res = await fetch('./data/plants.json')
    const data = await res.json()

    plants = data.plants
    console.log(plants)
    remplirSelectCategory(plants)
    afficherData(plants)
    eventRechrche(plants)
    containerPlantsEvent(plants)
    formPlant.addEventListener('submit',event=>ajouterPlants(event,plants))
}

const remplirSelectCategory = (plants) => {
    let containerCategories = document.querySelectorAll('.selectCategories')
    console.log(containerCategories)
    const categories = new Set()
    plants.forEach(plant => {
        categories.add(plant.category)
    })
    containerCategories.forEach(element => {
        categories.forEach(category => {
            let option = document.createElement('option')
            option.setAttribute('value', category)
            option.textContent = category
            element.append(option)
        })
    })
}


// document.getElementById('close-modal').addEventListener('click',()=>{
//     document.getElementById('my_modal_5').classList.add('hidden')
// })
// document.getElementById('show-modal').addEventListener('click',()=>{
//     document.getElementById('my_modal_5').classList.remove('hidden')
// })

getData()