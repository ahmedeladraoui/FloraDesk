import { afficherData, containerPlants } from "./afficherPlants.js"
let linkedArray = []

const plantNotFound = () => {
    containerPlants.textContent = ''
    let p = document.createElement('p')
    p.className = 'text-red-600 text-2xl'
    p.textContent = 'Aucun resultat 😢'
    containerPlants.append(p)
}
const rechrcherName = (event, plants) => {
    let plantTarget = event.target.value.toLowerCase().trim()
    let plantFound = plants.filter(plant => plant.name.toLowerCase().includes(plantTarget) || plant.scientificName.toLowerCase().includes(plantTarget))
    if (plantFound.length > 0) {
        afficherData(plantFound)
        return
    }
    plantNotFound()
    return
}

const rechrcherCategory = (event, plants) => {
    let plantTarget = event.target.value.toLowerCase()
    linkedArray = plants.filter(plant => plant.category.toLowerCase() === plantTarget)
    if (plantTarget === '') {
        afficherData(plants)
    } else if (linkedArray.length > 0) {
        afficherData(linkedArray)
    }
}

const checkTrie = (plants,plantTarget,selectedPlants)=>{
    if (plantTarget === "A-Z") {
            let tri = [...selectedPlants].sort((a, b) => a.name.localeCompare(b.name))
            afficherData(tri)
        } else if (plantTarget === 'Z-A') {
            let tri = [...selectedPlants].sort((a, b) => b.name.localeCompare(a.name))
            afficherData(tri)
        } else if (plantTarget === 'PrixCroissant') {
            let tri = [...selectedPlants].sort((a, b) => a.price - b.price)
            console.log("prix", tri)
            afficherData(tri)
        } else if (plantTarget === 'PrixDecroissant') {
            let tri = [...selectedPlants].sort((a, b) => b.price - a.price)
            console.log("prix", tri)
            afficherData(tri)
        } else if (plantTarget === 'StockCroissant') {
            let tri = [...selectedPlants].sort((a, b) => a.quantity - b.quantity)
            console.log("prix", tri)
            afficherData(tri)
        } else if (plantTarget === 'StockDecroissant') {
            let tri = [...selectedPlants].sort((a, b) => b.quantity - a.quantity)
            console.log("prix", tri)
            afficherData(tri)
        } else if (plantTarget == '') {
            afficherData(plants)
        }
}

const triPlants = (event, plants) => {
    let plantTarget = event.target.value
    if (linkedArray.length > 0) {
        checkTrie(plants,plantTarget,linkedArray)
    } else {
        checkTrie(plants,plantTarget,plants)
    }
}

export const eventRechrche = (plants) => {
    document.getElementById('containerRechrche').addEventListener('input', event => {
        if (event.target.classList.contains('RechercherPlantsName')) rechrcherName(event, plants)
        if (event.target.classList.contains('selectCategories')) rechrcherCategory(event, plants)
        if (event.target.classList.contains('trier')) triPlants(event, plants)
    })
}