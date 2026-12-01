import { afficherData } from "./afficherPlants.js"
import { containerPlants } from "./afficherPlants.js"
const plantNotFound = () => {
    containerPlants.textContent = ''
    let p = document.createElement('p')
    p.className = 'text-red-600 text-2xl'
    p.textContent = 'Aucun resultat 😢'
    containerPlants.append(p)
}
const rechrcherName = (event, data) => {
    let plantTarget = event.target.value.toLowerCase().trim()
    let dataFound = data.filter(plant => plant.name.toLowerCase().includes(plantTarget) || plant.scientificName.toLowerCase().includes(plantTarget))
    if (dataFound.length > 0) {
        afficherData(dataFound)
        return
    }
    
    plantNotFound()
}
export const eventRechrche = (data) => {
    document.getElementById('containerRechrche').addEventListener('input', event => { 
        if(event.target.classList.contains('RechercherPlantsName')){
            rechrcherName(event,data)
        }
     })
}