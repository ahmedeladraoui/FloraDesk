import { afficherData } from "./afficherPlants.js"
import { containerPlants } from "./afficherPlants.js"
const plantNotFound = () => {
    containerPlants.textContent = ''
    let p = document.createElement('p')
    p.className = 'text-red-600 text-2xl'
    p.textContent = 'Aucun resultat 😢'
    containerPlants.append(p)
}
const rechrcherName = (event, plants) => {
    let plantTarget = event.target.value.toLowerCase().trim()
    let dataFound = plants.filter(plant => plant.name.toLowerCase().includes(plantTarget) || plant.scientificName.toLowerCase().includes(plantTarget))
    if (dataFound.length > 0) {
        afficherData(dataFound)
        return
    }
    plantNotFound()
}

const rechrcherCategory = (event, plants) => {
    let plantTarget = event.target.value.toLowerCase()
    let plantFound = plants.filter(plant => plant.category.toLowerCase() === plantTarget)
    if (plantTarget === '') {
        afficherData(plants)
    } else if (plantFound.length > 0) {
        afficherData(plantFound)
    }
}

const triPlants = (event, plants) => {
    let plantTarget = event.target.value
    if (plantTarget === "A-Z") {
        let tri = plants.sort((a, b) => a.name.localeCompare(b.name))
        afficherData(tri)
    }else if(plantTarget === 'Z-A'){
        let tri = plants.sort((a,b)=>b.name.localeCompare(a.name))
        afficherData(tri)
    }else if(plantTarget === 'PrixCroissant'){
        let tri = plants.sort((a, b) => a.price - b.price)
        console.log("prix",tri)
        afficherData(tri)
    }else if(plantTarget === 'PrixDecroissant'){
        let tri = plants.sort((a, b) => b.price - a.price)
        console.log("prix",tri)
        afficherData(tri)
    }else if(plantTarget === 'StockCroissant'){
        let tri = plants.sort((a, b) => a.quantity - b.quantity)
        console.log("prix",tri)
        afficherData(tri)
    }else if(plantTarget === 'StockDecroissant'){
        let tri = plants.sort((a, b) => b.quantity - a.quantity)
        console.log("prix",tri)
        afficherData(tri)
    }else if(plantTarget == ''){
        afficherData(plants)
    }
}

export const eventRechrche = (plants) => {
    document.getElementById('containerRechrche').addEventListener('input', event => {
        if (event.target.classList.contains('RechercherPlantsName')) rechrcherName(event, plants)
        if (event.target.classList.contains('selectCategories')) rechrcherCategory(event, plants)
        if (event.target.classList.contains('trier')) triPlants(event, plants)
    })
}