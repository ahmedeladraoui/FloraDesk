import { afficherData } from "./afficherPlants.js"
import { eventRechrche } from "./rechrcher.js"
import { containerPlants } from "./afficherPlants.js"
import { supprimerPlant } from "./supprimerPlant.js"
import { ajouterPlants } from "./ajouterPlant.js"
import { moddiferPlants } from "./modification.js"
import { remplirFormModify } from "./modification.js"
import { kpis } from "./kpis.js"
export const formPlant = document.forms.formPlant
let plants = []


const containerPlantsEvent = (plants) => {
    containerPlants.addEventListener('click', event => {
        if (event.target.classList.contains('supprimerPlant')) supprimerPlant(event, plants)
        

        if(event.target.classList.contains('modifyPlant'))  remplirFormModify(plants)
    })
}
const getData = async () => {
    const res = await fetch('./data/plants.json')
    const data = await res.json()

    plants = data.plants

    console.log(plants)
    kpis(plants)
    remplirSelectCategory(plants)
    afficherData(plants)
    eventRechrche(plants)
    containerPlantsEvent(plants)

    formPlant.addEventListener('submit',event=>{
        if(formPlant.checkId.value == ''){
            console.log(formPlant.checkId.value)
            console.log('ajouter')
            ajouterPlants(event,plants)
        }
        if(formPlant.checkId.value !== ''){
            console.log('mdf')
            moddiferPlants(event,plants)
        }
    })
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


getData()